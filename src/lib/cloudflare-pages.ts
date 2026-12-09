import "server-only";

import fs from "node:fs";
import path from "node:path";

import { blake3Hex } from "@/lib/blake3";
import { enderecoPublico, integracao } from "@/lib/config";
import { db } from "@/lib/db";
import { paginaSimples } from "@/lib/html-seguro";
import { renderizarPrevia } from "@/lib/previas";
import { comRastreio, scriptRastreio } from "@/lib/rastreamento";

/**
 * Prévias no Cloudflare Pages (upload direto, o mesmo caminho do `wrangler pages deploy`):
 * cada prévia é um deploy num branch próprio do projeto, então ganha o endereço
 * <slug>.<projeto>.pages.dev e fica no ar mesmo com o Garimpo desligado.
 */

const API = "https://api.cloudflare.com/client/v4";
const PROJETO_PADRAO = "garimpo-previas";

type Cfg = { accountId: string; apiToken: string; projeto: string; automatico: boolean };
type Resposta<T> = { success: boolean; errors?: { code: number; message: string }[]; result: T };

export class CloudflareErro extends Error {}

export async function configPages(): Promise<Cfg | null> {
  const v = await integracao("publicacao", "cloudflare_pages");
  if (!v?.accountId || !v?.apiToken) return null;
  const projeto = String(v.projeto ?? "").trim().toLowerCase() || PROJETO_PADRAO;
  return { accountId: String(v.accountId).trim(), apiToken: String(v.apiToken).trim(), projeto, automatico: v.automatico === true };
}

async function chamar<T>(cfg: Cfg | { apiToken: string }, caminho: string, init: RequestInit = {}, token?: string): Promise<{ status: number; corpo: Resposta<T> }> {
  const r = await fetch(`${API}${caminho}`, {
    ...init,
    headers: { authorization: `Bearer ${token ?? cfg.apiToken}`, ...(init.body && typeof init.body === "string" ? { "content-type": "application/json" } : {}), ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(60_000),
    cache: "no-store",
  });
  const corpo = (await r.json().catch(() => ({ success: false, errors: [{ code: r.status, message: `HTTP ${r.status}` }] }))) as Resposta<T>;
  return { status: r.status, corpo };
}

const erroDe = (c: Resposta<unknown>, status: number) => c.errors?.map((e) => e.message).join(" · ") || `Cloudflare respondeu ${status}.`;

async function garantirProjeto(cfg: Cfg) {
  const caminho = `/accounts/${cfg.accountId}/pages/projects/${cfg.projeto}`;
  const r = await chamar<{ name: string; subdomain: string }>(cfg, caminho);
  if (r.corpo.success) return r.corpo.result;
  if (r.status !== 404) throw new CloudflareErro(erroDe(r.corpo, r.status));
  const c = await chamar<{ name: string; subdomain: string }>(cfg, `/accounts/${cfg.accountId}/pages/projects`, { method: "POST", body: JSON.stringify({ name: cfg.projeto, production_branch: "main" }) });
  if (!c.corpo.success) throw new CloudflareErro(`Não consegui criar o projeto "${cfg.projeto}": ${erroDe(c.corpo, c.status)}`);
  return c.corpo.result;
}

type Arquivo = { caminho: string; conteudo: string | Buffer; tipo: string };

/** Hash que o Pages usa para cada arquivo: BLAKE3(base64 do conteúdo + extensão), 32 hex. */
function hashDo(a: Arquivo) {
  const b64 = Buffer.from(a.conteudo).toString("base64");
  const ext = a.caminho.includes(".") ? a.caminho.slice(a.caminho.lastIndexOf(".") + 1) : "";
  return { b64, hash: blake3Hex(Buffer.from(b64 + ext)).slice(0, 32) };
}

/** Sobe os arquivos e cria o deploy no branch. Devolve o endereço fixo do branch. */
async function publicar(cfg: Cfg, branch: string, arquivos: Arquivo[], mensagem: string, headers?: string): Promise<string> {
  const projeto = await garantirProjeto(cfg);
  const tk = await chamar<{ jwt: string }>(cfg, `/accounts/${cfg.accountId}/pages/projects/${cfg.projeto}/upload-token`);
  if (!tk.corpo.success) throw new CloudflareErro(erroDe(tk.corpo, tk.status));
  const jwt = tk.corpo.result.jwt;
  const itens = arquivos.map((a) => ({ a, ...hashDo(a) }));
  const hashes = itens.map((i) => i.hash);

  const faltam = await chamar<string[]>(cfg, "/pages/assets/check-missing", { method: "POST", body: JSON.stringify({ hashes }) }, jwt);
  if (!faltam.corpo.success) throw new CloudflareErro(erroDe(faltam.corpo, faltam.status));
  const subir = itens.filter((i) => faltam.corpo.result.includes(i.hash));
  if (subir.length) {
    const up = await chamar<unknown>(
      cfg,
      "/pages/assets/upload",
      { method: "POST", body: JSON.stringify(subir.map((i) => ({ key: i.hash, value: i.b64, metadata: { contentType: i.a.tipo }, base64: true }))) },
      jwt,
    );
    if (!up.corpo.success) throw new CloudflareErro(erroDe(up.corpo, up.status));
  }
  await chamar(cfg, "/pages/assets/upsert-hashes", { method: "POST", body: JSON.stringify({ hashes }) }, jwt).catch(() => null);

  const form = new FormData();
  form.append("manifest", JSON.stringify(Object.fromEntries(itens.map((i) => [`/${i.a.caminho}`, i.hash]))));
  form.append("branch", branch);
  form.append("commit_message", mensagem.slice(0, 300));
  form.append("commit_dirty", "true");
  // _headers não é arquivo do site: vai como campo do deploy (como o wrangler faz).
  if (headers) form.append("_headers", new Blob([headers], { type: "text/plain" }), "_headers");
  const d = await chamar<{ url: string; aliases?: string[] | null }>(cfg, `/accounts/${cfg.accountId}/pages/projects/${cfg.projeto}/deployments`, { method: "POST", body: form });
  if (!d.corpo.success) throw new CloudflareErro(erroDe(d.corpo, d.status));
  const subdominio = projeto.subdomain || `${cfg.projeto}.pages.dev`;
  if (branch === "main") return `https://${subdominio}`;
  // O alias do branch não muda entre deploys (o url de cada deploy muda).
  return d.corpo.result.aliases?.[0] || `https://${branchDoSlug(branch)}.${subdominio}`;
}

/** Nome de branch que vira subdomínio: minúsculas, números e hífen, até 28 caracteres. */
function branchDoSlug(slug: string) {
  return (
    slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 28)
      .replace(/-+$/g, "") || "previa"
  );
}

/** Endereço público do painel (https), se houver: sem ele a prévia no Cloudflare não tem para onde avisar. */
async function basePublica() {
  const base = await enderecoPublico().catch(() => "");
  return /^https:\/\//.test(base) && !/localhost|127\.0\.0\.1/.test(base) ? base : "";
}

/** Contador de visitas e rastreamento (cliques, rolagem, tempo): só com endereço público em https. */
async function pixelDeVisita(slug: string) {
  const base = await basePublica();
  if (!base) return "";
  return scriptRastreio(`${base}/p/${encodeURIComponent(slug)}/evento`, "cloudflare") + `<img src="${base}/p/${encodeURIComponent(slug)}/visita" alt="" width="1" height="1" style="position:absolute;left:-9999px" referrerpolicy="no-referrer-when-downgrade">`;
}

const MIME: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

/** Coleta imagens e fontes locais (/modelos/...) usadas no HTML para subir junto com o index.html. */
function ativosLocais(html: string): Arquivo[] {
  const pastaPublic = path.resolve(process.cwd(), "public");
  const caminhos = [...new Set(html.match(/\/modelos\/[a-zA-Z0-9._/-]+/g) ?? [])];
  const saida: Arquivo[] = [];
  for (const rel of caminhos) {
    const semBarra = rel.replace(/^\/+/, "");
    const abs = path.resolve(pastaPublic, semBarra);
    if (!abs.startsWith(pastaPublic + path.sep) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) continue;
    const ext = path.extname(abs).toLowerCase();
    saida.push({ caminho: semBarra, conteudo: fs.readFileSync(abs), tipo: MIME[ext] ?? "application/octet-stream" });
  }
  return saida;
}

/** Publica (ou republica) uma prévia no Cloudflare Pages e guarda o endereço. */
export async function publicarPrevia(previaId: string): Promise<{ link: string }> {
  const cfg = await configPages();
  if (!cfg) throw new CloudflareErro("Ligue o Cloudflare Pages em Conexões → Publicação.");
  const p = await db.previa.findUnique({ where: { id: previaId }, select: { id: true, slug: true, negocio: { select: { nome: true } } } });
  if (!p) throw new CloudflareErro("Prévia não encontrada.");
  const html = await renderizarPrevia(p.slug, false);
  if (html === null || html === "expirada") throw new CloudflareErro("Essa prévia está expirada ou descartada: gere outra para publicar.");
  const pixel = await pixelDeVisita(p.slug);
  const final = pixel ? comRastreio(html, pixel) : html;
  const arquivos: Arquivo[] = [{ caminho: "index.html", conteudo: final, tipo: "text/html" }, ...ativosLocais(final)];
  const link = await publicar(
    cfg,
    branchDoSlug(p.slug),
    arquivos,
    `Prévia de ${p.negocio.nome}`,
    "/*\n  X-Robots-Tag: noindex\n  Referrer-Policy: strict-origin-when-cross-origin\n\n/\n  Cache-Control: no-cache\n\n/index.html\n  Cache-Control: no-cache\n",
  );
  await db.previa.update({ where: { id: p.id }, data: { linkPublico: link, publicadaEm: new Date() } });
  return { link };
}

/** Troca a prévia publicada por um aviso de "fora do ar" (expirada ou descartada). */
export async function tirarPreviaDoAr(previaId: string) {
  const cfg = await configPages();
  const p = await db.previa.findUnique({ where: { id: previaId }, select: { id: true, slug: true, linkPublico: true } });
  if (!cfg || !p?.linkPublico) return;
  await publicar(cfg, branchDoSlug(p.slug), [{ caminho: "index.html", conteudo: paginaSimples("Prévia fora do ar", "Esta prévia ficou no ar pelo tempo combinado. Peça um link novo."), tipo: "text/html" }], "Prévia retirada");
  await db.previa.update({ where: { id: p.id }, data: { publicadaEm: null, linkPublico: null } });
}

const escAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Sanitiza nome de projeto do Cloudflare Pages (minúsculas, números e hífen, até 58 chars). */
export function sanitizarProjeto(nome: string, fallback = "lp-site"): string {
  const limpo = nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 58)
    .replace(/-+$/g, "");
  return limpo || fallback;
}

/** Sanitiza domínio customizado (remove protocolo, barras e espaços). */
export function sanitizarDominio(raw?: string | null): string {
  const limpo = String(raw ?? "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "")
    .replace(/\.$/, "");
  if (!limpo) return "";
  if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(limpo)) {
    throw new CloudflareErro(`Domínio inválido: "${raw}". Use apenas o domínio, ex.: clinicasorriso.com.br`);
  }
  return limpo;
}

type DadosSchemaLocal = {
  nome: string;
  url: string;
  categoria?: string | null;
  descricao?: string;
  telefone?: string | null;
  whatsapp?: string | null;
  endereco?: string | null;
  cidade?: string | null;
  instagram?: string | null;
  linkMaps?: string | null;
  nota?: number | null;
  avaliacoes?: number | null;
  foto?: string | null;
};

/** Escolhe subtipo Schema.org mais específico para SEO local no Google. */
function tipoSchemaLocal(categoria?: string | null): string {
  const c = (categoria ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (!c) return "LocalBusiness";
  if (/odonto|dentist|ortodont|implant/.test(c)) return "Dentist";
  if (/veterinar/.test(c)) return "VeterinaryCare";
  if (/pet\s*shop|banho e tosa/.test(c)) return "PetStore";
  if (/advog|advocacia|juridic|escritorio de direito/.test(c)) return "LegalService";
  if (/contab|arquitet|engenh|consultor/.test(c)) return "ProfessionalService";
  if (/estetic|salao|cabeleireir|barbear|sobrancelh|manicure|spa|beleza|harmoniz/.test(c)) return "BeautySalon";
  if (/medic|clinic|saude|fisioterap|nutri|psicolog|terap|dermat|laborator/.test(c)) return "MedicalClinic";
  if (/restaur|pizzar|hamburg|lanchon|bistro|cafeter|padar|confeit|gastronom|churrasc|sushi|docer/.test(c)) return "Restaurant";
  if (/oficina|mecanic|auto\s*eletric|funilar|estetica automotiva|borrachar|pneu/.test(c)) return "AutoRepair";
  if (/academ|pilates|crossfit|personal|treinamento|studio fitness/.test(c)) return "ExerciseGym";
  return "LocalBusiness";
}

/** Extrai perguntas e respostas de blocos <details><summary>…</summary>…</details> para FAQPage JSON-LD. */
function extrairFaqDoHtml(html: string): { pergunta: string; resposta: string }[] {
  const limpar = (s: string) =>
    s
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, " ")
      .trim();
  const itens: { pergunta: string; resposta: string }[] = [];
  for (const m of html.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/gi)) {
    const bloco = m[1];
    const sum = bloco.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    if (!sum) continue;
    const pergunta = limpar(sum[1]);
    const resposta = limpar(bloco.replace(sum[0], ""));
    if (pergunta.length >= 6 && resposta.length >= 12) {
      itens.push({ pergunta: pergunta.slice(0, 200), resposta: resposta.slice(0, 600) });
    }
    if (itens.length >= 10) break;
  }
  return itens;
}

/** Gera data-URI de favicon SVG limpo com as iniciais do negócio. */
function faviconIniciais(nome: string): string {
  const iniciais =
    nome
      .split(/\s+/)
      .filter((p) => p.length > 2)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join("") ||
    nome.slice(0, 2).toUpperCase() ||
    "LP";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#18181b"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="700" font-size="26">${escAttr(iniciais)}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Resolve melhor imagem para og:image / Schema (foto do negócio ou primeira imagem /modelos/ do HTML). */
function imagemSocial(html: string, urlBase: string, foto?: string | null): string | null {
  const f = (foto ?? "").trim();
  if (/^https?:\/\//i.test(f)) return f;
  const imgLocal = html.match(/\/modelos\/[a-zA-Z0-9._/-]+\.(?:webp|png|jpe?g)/i)?.[0];
  if (imgLocal) return `${urlBase}${imgLocal}`;
  return null;
}

function prepararHtmlProducao(
  html: string,
  opts: { urlBase: string; seoTitulo?: string; seoDescricao?: string; incluirSchema?: boolean; negocio: DadosSchemaLocal },
): string {
  // Remove qualquer meta robots anterior (especialmente noindex).
  let saida = html.replace(/<meta\b[^>]*\bname\s*=\s*["']robots["'][^>]*>\s*/gi, "");
  // Remove canonical anterior para evitar duplicado.
  saida = saida.replace(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>\s*/gi, "");
  // Remove OG / Twitter anteriores para evitar duplicação ao republicar.
  saida = saida.replace(/<meta\b[^>]*\b(?:property\s*=\s*["']og:[^"']+["']|name\s*=\s*["']twitter:[^"']+["'])[^>]*>\s*/gi, "");

  const tags: string[] = [
    `<meta name="robots" content="index, follow">`,
    `<link rel="canonical" href="${escAttr(opts.urlBase)}/">`,
  ];

  const tituloAtual = saida.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() ?? "";
  const tituloFinal = opts.seoTitulo?.trim() || tituloAtual || opts.negocio.nome;

  if (opts.seoTitulo?.trim()) {
    const tituloEsc = escAttr(opts.seoTitulo.trim());
    if (/<title[^>]*>[\s\S]*?<\/title>/i.test(saida)) {
      saida = saida.replace(/<title[^>]*>[\s\S]*?<\/title>/i, `<title>${tituloEsc}</title>`);
    } else {
      tags.unshift(`<title>${tituloEsc}</title>`);
    }
  }

  const descAtual = saida.match(/<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*\bcontent\s*=\s*["']([^"']*)["'][^>]*>/i)?.[1]?.trim() ?? "";
  const descFinal = opts.seoDescricao?.trim() || descAtual;

  if (opts.seoDescricao?.trim()) {
    const descEsc = escAttr(opts.seoDescricao.trim());
    saida = saida.replace(/<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*>\s*/gi, "");
    tags.push(`<meta name="description" content="${descEsc}">`);
  }

  // Favicon com iniciais caso o modelo não defina um.
  if (!/<link\b[^>]*\brel\s*=\s*["'][^"']*icon[^"']*["']/i.test(saida)) {
    tags.push(`<link rel="icon" type="image/svg+xml" href="${faviconIniciais(opts.negocio.nome)}">`);
  }

  // Open Graph + Twitter Card (para compartilhamento rico no WhatsApp, Instagram e Facebook).
  const ogImg = imagemSocial(saida, opts.urlBase, opts.negocio.foto);
  tags.push(
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="pt_BR">`,
    `<meta property="og:site_name" content="${escAttr(opts.negocio.nome)}">`,
    `<meta property="og:url" content="${escAttr(opts.urlBase)}/">`,
    `<meta property="og:title" content="${escAttr(tituloFinal)}">`,
  );
  if (descFinal) tags.push(`<meta property="og:description" content="${escAttr(descFinal)}">`);
  if (ogImg) tags.push(`<meta property="og:image" content="${escAttr(ogImg)}">`);
  tags.push(
    `<meta name="twitter:card" content="${ogImg ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${escAttr(tituloFinal)}">`,
  );
  if (descFinal) tags.push(`<meta name="twitter:description" content="${escAttr(descFinal)}">`);
  if (ogImg) tags.push(`<meta name="twitter:image" content="${escAttr(ogImg)}">`);

  if (opts.incluirSchema) {
    const fone = (opts.negocio.whatsapp || opts.negocio.telefone || "").replace(/\D/g, "");
    const ld: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": tipoSchemaLocal(opts.negocio.categoria),
      name: opts.negocio.nome,
      url: `${opts.urlBase}/`,
    };
    if (descFinal) ld.description = descFinal;
    if (fone) ld.telephone = fone.startsWith("+") ? fone : `+${fone}`;
    if (ogImg) ld.image = ogImg;
    if (opts.negocio.linkMaps) ld.hasMap = opts.negocio.linkMaps;
    const ig = (opts.negocio.instagram ?? "").trim();
    if (ig) {
      ld.sameAs = [/^https?:\/\//i.test(ig) ? ig : `https://instagram.com/${ig.replace(/^@/, "")}`];
    }
    if (opts.negocio.endereco || opts.negocio.cidade) {
      ld.address = {
        "@type": "PostalAddress",
        ...(opts.negocio.endereco ? { streetAddress: opts.negocio.endereco } : {}),
        ...(opts.negocio.cidade ? { addressLocality: opts.negocio.cidade } : {}),
        addressCountry: "BR",
      };
    }
    if (opts.negocio.nota && opts.negocio.avaliacoes) {
      ld.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: Number(opts.negocio.nota.toFixed(1)),
        reviewCount: opts.negocio.avaliacoes,
      };
    }
    const jsonLd = JSON.stringify(ld).replace(/<\//g, "<\\/");
    tags.push(`<script type="application/ld+json">${jsonLd}</script>`);

    // FAQPage Schema automático quando a LP tiver bloco de perguntas frequentes (<details>).
    const faqs = extrairFaqDoHtml(saida);
    if (faqs.length >= 2) {
      const faqLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.pergunta,
          acceptedAnswer: { "@type": "Answer", text: f.resposta },
        })),
      };
      tags.push(`<script type="application/ld+json">${JSON.stringify(faqLd).replace(/<\//g, "<\\/")}</script>`);
    }
  }

  const bloco = `\n  ${tags.join("\n  ")}\n`;
  if (/<\/head>/i.test(saida)) return saida.replace(/<\/head>/i, `${bloco}</head>`);
  return `${bloco}${saida}`;
}

export type OpcoesProducao = {
  projeto: string;
  dominio?: string;
  seoTitulo?: string;
  seoDescricao?: string;
  incluirSchema?: boolean;
  descartarPrevia?: boolean;
};

/**
 * Promove uma prévia para um projeto separado no Cloudflare Pages (branch main):
 * - sem X-Robots-Tag: noindex e sem pixel de rastreamento do Garimpo;
 * - com robots.txt, sitemap.xml, canonical, meta robots index/follow e JSON-LD LocalBusiness;
 * - opcionalmente vincula domínio próprio e tira a prévia temporária do ar.
 */
export async function publicarProducao(
  previaId: string,
  opcoes: OpcoesProducao,
): Promise<{ link: string; projeto: string; dominio: string | null; avisoDominio?: string }> {
  const cfgBase = await configPages();
  if (!cfgBase) throw new CloudflareErro("Ligue o Cloudflare Pages em Conexões → Publicação.");

  const p = await db.previa.findUnique({
    where: { id: previaId },
    include: { negocio: true },
  });
  if (!p) throw new CloudflareErro("Prévia não encontrada.");

  const projeto = sanitizarProjeto(opcoes.projeto, sanitizarProjeto(`lp-${p.negocio.nome}`));
  if (projeto === cfgBase.projeto) {
    throw new CloudflareErro(`Escolha um nome diferente do projeto de prévias ("${cfgBase.projeto}") para publicar em produção.`);
  }
  const dominio = sanitizarDominio(opcoes.dominio);

  const htmlBruto = await renderizarPrevia(p.slug, false, { ignorarValidade: true });
  if (htmlBruto === null || htmlBruto === "expirada") {
    throw new CloudflareErro("Essa prévia está descartada: reative ou gere outra antes de publicar.");
  }

  const urlBase = dominio ? `https://${dominio}` : `https://${projeto}.pages.dev`;
  const htmlFinal = prepararHtmlProducao(htmlBruto, {
    urlBase,
    seoTitulo: opcoes.seoTitulo,
    seoDescricao: opcoes.seoDescricao,
    incluirSchema: opcoes.incluirSchema ?? true,
    negocio: {
      nome: p.negocio.nome,
      url: urlBase,
      categoria: p.negocio.categoria,
      descricao: opcoes.seoDescricao,
      telefone: p.negocio.telefone,
      whatsapp: p.negocio.whatsapp,
      endereco: p.negocio.endereco,
      cidade: p.negocio.cidade,
      instagram: p.negocio.instagram,
      linkMaps: p.negocio.linkMaps,
      nota: p.negocio.nota,
      avaliacoes: p.negocio.avaliacoes,
      foto: p.negocio.foto,
    },
  });

  const hoje = new Date().toISOString().slice(0, 10);
  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${urlBase}/sitemap.xml\n`;
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${escAttr(urlBase)}/</loc>\n    <lastmod>${hoje}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
  const headersProd = [
    "/*",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  X-Content-Type-Options: nosniff",
    "",
    "/modelos/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "",
  ].join("\n");

  const arquivos: Arquivo[] = [
    { caminho: "index.html", conteudo: htmlFinal, tipo: "text/html" },
    { caminho: "robots.txt", conteudo: robotsTxt, tipo: "text/plain" },
    { caminho: "sitemap.xml", conteudo: sitemapXml, tipo: "application/xml" },
    ...ativosLocais(htmlFinal),
  ];

  const cfgProd: Cfg = { ...cfgBase, projeto };
  const urlPagesDev = await publicar(cfgProd, "main", arquivos, `Produção: ${p.negocio.nome}`, headersProd);

  let avisoDominio: string | undefined;
  if (dominio) {
    const domRes = await chamar<{ name: string; status?: string }>(
      cfgProd,
      `/accounts/${cfgProd.accountId}/pages/projects/${projeto}/domains`,
      { method: "POST", body: JSON.stringify({ name: dominio }) },
    );
    if (!domRes.corpo.success) {
      const msg = erroDe(domRes.corpo, domRes.status);
      const jaExiste = domRes.status === 409 || /already/i.test(msg);
      if (!jaExiste) {
        avisoDominio = `Site no ar em ${urlPagesDev}, mas não consegui vincular "${dominio}" automaticamente (${msg}). Vincule em Cloudflare Pages → ${projeto} → Custom domains.`;
      }
    } else {
      avisoDominio = `Domínio "${dominio}" adicionado ao projeto "${projeto}". Se o DNS não estiver no Cloudflare, aponte um CNAME para ${projeto}.pages.dev.`;
    }
  }

  const linkFinal = dominio ? `https://${dominio}` : urlPagesDev;

  if (opcoes.descartarPrevia && p.linkPublico) {
    await tirarPreviaDoAr(p.id).catch(() => null);
  }

  await db.previa.update({
    where: { id: p.id },
    data: {
      status: "APROVADA",
      projetoProducao: projeto,
      dominioProducao: dominio || null,
      linkProducao: linkFinal,
      producaoEm: new Date(),
      seoTitulo: opcoes.seoTitulo?.trim() || null,
      seoDescricao: opcoes.seoDescricao?.trim() || null,
    },
  });

  return { link: linkFinal, projeto, dominio: dominio || null, avisoDominio };
}

/** Link que vai para o cliente: o do Cloudflare quando houver, senão o do painel. */
export async function linkParaCliente(p: { slug: string; linkPublico?: string | null }, req?: Request) {
  return p.linkPublico || `${await enderecoPublico(req)}/p/${p.slug}`;
}

/** Teste da conexão: confere o token e o acesso aos projetos, sem publicar nada. */
export async function testarPages(): Promise<{ ok: boolean; mensagem: string }> {
  const cfg = await configPages();
  if (!cfg) return { ok: false, mensagem: "Preencha o Account ID e o API token." };
  const r = await chamar<{ name: string; subdomain: string }>(cfg, `/accounts/${cfg.accountId}/pages/projects/${cfg.projeto}`);
  if (r.corpo.success) return { ok: true, mensagem: `Conectado. As prévias vão para *.${r.corpo.result.subdomain}.` };
  if (r.status === 404) {
    const lista = await chamar<unknown[]>(cfg, `/accounts/${cfg.accountId}/pages/projects`);
    if (lista.corpo.success) return { ok: true, mensagem: `Conectado. O projeto "${cfg.projeto}" ainda não existe: é criado na primeira publicação (${cfg.projeto}.pages.dev).` };
    return { ok: false, mensagem: erroDe(lista.corpo, lista.status) };
  }
  return { ok: false, mensagem: r.status === 403 || r.status === 401 ? "O Cloudflare recusou o token: ele precisa da permissão Cloudflare Pages → Edit nesta conta." : erroDe(r.corpo, r.status) };
}
