import "server-only";

import { classificarSite } from "@/lib/site";

export type DadosNegocioVerificacao = {
  nome: string;
  telefone?: string | null;
  whatsapp?: string | null;
  cidade?: string | null;
  endereco?: string | null;
  site?: string | null;
  instagram?: string | null;
};

export type ResultadoBusca = {
  titulo: string;
  url: string;
  snippet: string;
};

export type ResultadoVerificacaoSite = {
  jaTinhaSiteProprio: boolean;
  siteEncontrado: string | null;
  confianca: "alta" | "media" | "baixa" | null;
  motivos: string[];
  origem: "agregador" | "duckduckgo" | "instagram_bio" | null;
  instagramEncontrado: string | null;
  linkBioEncontrado: string | null;
  candidatosAvaliados: number;
};

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const DIRETORIOS_IGNORADOS = [
  /(^|\.)(apontador|guiamais|telelistas|solutudo|hagah|paginasamarelas|kekanto|listamais|encontrabrasilia|brasiliaaqui)\.com\.br$/i,
  /(^|\.)(doctoralia|boaconsulta|catalogo|catalogomed|medicosbrasil)\.com(\.br)?$/i,
  /(^|\.)(jusbrasil|escavador|oab|advogados)\.com(\.br)?$/i,
  /(^|\.)(reclameaqui|tripadvisor|yelp|foursquare|restaurantguru|menuweb|degusta)\.com(\.br)?$/i,
  /(^|\.)(econodata|cnpj\.biz|casadosdados|consultasocio|empresas\.serasaexperian|transparencia\.cc|informecadastral)\.com(\.br)?$/i,
  /(^|\.)(google|bing|yahoo|duckduckgo|wikipedia|linkedin|glassdoor|indeed|catho|gupy|infojobs|olx|mercadolivre|amazon|shopee|magazineluiza)\.com(\.br)?$/i,
  /(^|\.)(gov\.br|org\.br|edu\.br)$/i,
  /(^|\.)(g1\.globo|uol|terra|metropoles|correiobraziliense|r7|estadao|folha\.uol)\.com\.br$/i,
];

const AGREGADORES_BIO =
  /(^|\.)(linktr\.ee|bio\.link|beacons\.ai|carrd\.co|taplink\.cc|linkr\.bio|campsite\.bio|lnk\.bio|msha\.ke|allmylinks\.com|linksinsta\.me|linkbio\.co|linkme\.bio|instabio\.cc)$/i;

function normalizarTexto(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extrairDigitosTelefone(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const d = raw.replace(/\D/g, "");
  if (d.length < 8) return [];
  const variantes = new Set<string>();
  variantes.add(d.slice(-8));
  if (d.length >= 9) variantes.add(d.slice(-9));
  if (d.length >= 10) variantes.add(d.slice(-10));
  if (d.length >= 11) variantes.add(d.slice(-11));
  return [...variantes];
}

function ehDiretorioIgnorado(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "");
    return DIRETORIOS_IGNORADOS.some((rx) => rx.test(host));
  } catch {
    return true;
  }
}

function limparHtmlParaTexto(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ");
}

function extrairUrlsDeTexto(texto: string): string[] {
  const matches = texto.match(/https?:\/\/[^\s"'<>)\]]+/gi) ?? [];
  const dominiosSoltos = texto.match(/\b(?:www\.)?[a-z0-9-]+\.(?:com\.br|com|net\.br|adv\.br|med\.br|arq\.br|cnt\.br|odo\.br|br)\b/gi) ?? [];
  const todos = [...matches, ...dominiosSoltos.map((d) => (d.startsWith("http") ? d : `https://${d}`))];
  const unicos = new Set<string>();
  for (const raw of todos) {
    try {
      const u = new URL(raw.replace(/[.,;:!?]+$/, ""));
      if (u.protocol === "http:" || u.protocol === "https:") {
        unicos.add(u.href);
      }
    } catch {
      // ignora URL inválida
    }
  }
  return [...unicos];
}

async function fetchSeguro(url: string, init?: RequestInit, timeoutMs = 8000): Promise<Response | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
        ...(init?.headers ?? {}),
      },
    });
    return res;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function lerTextoLimitado(res: Response, maxBytes = 250_000): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return (await res.text()).slice(0, maxBytes);
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      chunks.push(value);
      total += value.byteLength;
    }
  } finally {
    reader.cancel().catch(() => null);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    merged.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
}

function decodificarUrlDuckDuckGo(href: string): string | null {
  try {
    const absoluto = href.startsWith("//") ? `https:${href}` : href.startsWith("/") ? `https://duckduckgo.com${href}` : href;
    const u = new URL(absoluto);
    const uddg = u.searchParams.get("uddg");
    if (uddg) return decodeURIComponent(uddg);
    if (u.hostname.includes("duckduckgo.com")) return null;
    return u.href;
  } catch {
    return null;
  }
}

/** Busca gratuita via DuckDuckGo HTML (sem chave de API). */
export async function buscarDuckDuckGo(query: string, limite = 8): Promise<ResultadoBusca[]> {
  const body = new URLSearchParams({ q: query, kl: "br-pt" });
  const res = await fetchSeguro(
    "https://html.duckduckgo.com/html/",
    {
      method: "POST",
      body: body.toString(),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: "https://html.duckduckgo.com/",
      },
    },
    9000,
  );
  if (!res || !res.ok) return [];
  const html = await lerTextoLimitado(res, 350_000);

  const resultados: ResultadoBusca[] = [];
  const blocos = html.split(/class="result__body"/i).slice(1);

  for (const bloco of blocos) {
    const linkMatch = bloco.match(/class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!linkMatch) continue;
    const url = decodificarUrlDuckDuckGo(linkMatch[1].replace(/&amp;/g, "&"));
    if (!url) continue;
    const titulo = limparHtmlParaTexto(linkMatch[2]).trim();
    const snippetMatch = bloco.match(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>|class="result__snippet"[^>]*>([\s\S]*?)<\/div>/i);
    const snippet = snippetMatch ? limparHtmlParaTexto(snippetMatch[1] ?? snippetMatch[2] ?? "").trim() : "";

    resultados.push({ titulo, url, snippet });
    if (resultados.length >= limite) break;
  }

  return resultados;
}

/** Extrai links de domínio próprio de páginas agregadoras (Linktree, Beacons, Bio.link etc.). */
export async function extrairLinksDeAgregador(urlAgregador: string): Promise<string[]> {
  const res = await fetchSeguro(urlAgregador, undefined, 8000);
  if (!res || !res.ok) return [];
  const html = await lerTextoLimitado(res, 200_000);

  const hrefs = [...html.matchAll(/href="(https?:\/\/[^"]+)"/gi)].map((m) => m[1]);
  const proprios = new Set<string>();
  for (const href of hrefs) {
    if (ehDiretorioIgnorado(href)) continue;
    if (AGREGADORES_BIO.test(new URL(href).hostname)) continue;
    const c = classificarSite(href);
    if (c.tipo === "proprio" && c.url) {
      proprios.add(c.url);
    }
  }
  return [...proprios];
}

/** Abre um domínio candidato e verifica se pertence ao negócio (telefone, WhatsApp, nome + cidade). */
export async function validarDominioProprio(
  url: string,
  negocio: DadosNegocioVerificacao,
): Promise<{ valido: boolean; confianca: "alta" | "media" | "baixa"; motivos: string[]; urlFinal: string }> {
  const res = await fetchSeguro(url, undefined, 8000);
  if (!res || !res.ok) {
    return { valido: false, confianca: "baixa", motivos: [], urlFinal: url };
  }

  const urlFinal = res.url || url;
  if (classificarSite(urlFinal).tipo !== "proprio" || ehDiretorioIgnorado(urlFinal)) {
    return { valido: false, confianca: "baixa", motivos: [], urlFinal };
  }

  const html = await lerTextoLimitado(res, 250_000);
  const textoLimpo = limparHtmlParaTexto(html);
  const textoNorm = normalizarTexto(textoLimpo);
  const digitosPagina = html.replace(/\D/g, "");

  const motivos: string[] = [];

  // 1. Verificação por telefone / WhatsApp (sinal mais forte)
  const telefones = [
    ...extrairDigitosTelefone(negocio.whatsapp),
    ...extrairDigitosTelefone(negocio.telefone),
  ];
  const bateuTelefone = telefones.some((t) => t.length >= 8 && digitosPagina.includes(t));
  if (bateuTelefone) {
    motivos.push("Telefone/WhatsApp do Google Maps encontrado na página");
  }

  // 2. Verificação por nome do negócio no <title> ou conteúdo
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const tituloNorm = normalizarTexto(titleMatch ? limparHtmlParaTexto(titleMatch[1]) : "");
  const palavrasNome = normalizarTexto(negocio.nome)
    .split(" ")
    .filter((p) => p.length >= 3 && !["ltda", "eireli", "clinica", "restaurante", "barbearia", "oficina", "espaco", "studio", "salao"].includes(p));

  const acertosNomeTitulo = palavrasNome.filter((p) => tituloNorm.includes(p)).length;
  const acertosNomeTexto = palavrasNome.filter((p) => textoNorm.includes(p)).length;
  const bateuNome =
    palavrasNome.length > 0 &&
    (acertosNomeTitulo >= Math.min(2, palavrasNome.length) || acertosNomeTexto >= Math.min(2, palavrasNome.length));

  if (bateuNome) {
    motivos.push("Nome do negócio encontrado no site");
  }

  // 3. Verificação por cidade / DF
  const cidadeNorm = normalizarTexto(negocio.cidade ?? "");
  const bateuCidade =
    (cidadeNorm.length >= 3 && textoNorm.includes(cidadeNorm)) ||
    (cidadeNorm.includes("brasilia") && (textoNorm.includes("brasilia") || textoNorm.includes(" df ") || textoNorm.includes("asa sul") || textoNorm.includes("asa norte") || textoNorm.includes("aguas claras")));

  if (bateuCidade) {
    motivos.push("Cidade/região compatível com o perfil");
  }

  // 4. Verificação por handle do Instagram linkado na página
  if (negocio.instagram) {
    const handle = negocio.instagram.replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "").toLowerCase();
    if (handle.length >= 3 && html.toLowerCase().includes(handle)) {
      motivos.push(`Instagram @${handle} vinculado no site`);
      return { valido: true, confianca: "alta", motivos, urlFinal };
    }
  }

  if (bateuTelefone) {
    return { valido: true, confianca: "alta", motivos, urlFinal };
  }
  if (bateuNome && bateuCidade) {
    return { valido: true, confianca: "media", motivos, urlFinal };
  }
  return { valido: false, confianca: "baixa", motivos, urlFinal };
}

function esperar(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Pipeline completo gratuito (DuckDuckGo + validação HTTP):
 * 1. Checa se já tem site próprio ou agregador (Linktree/Bio) cadastrado.
 * 2. Busca no DuckDuckGo por domínio próprio + perfil do Instagram.
 * 3. Valida candidatos conferindo telefone/WhatsApp, nome e cidade na página.
 */
export async function verificarPresencaWeb(negocio: DadosNegocioVerificacao): Promise<ResultadoVerificacaoSite> {
  const atual = classificarSite(negocio.site);
  if (atual.tipo === "proprio" && atual.url) {
    return {
      jaTinhaSiteProprio: true,
      siteEncontrado: atual.url,
      confianca: "alta",
      motivos: ["Domínio próprio já cadastrado no perfil"],
      origem: null,
      instagramEncontrado: negocio.instagram ?? null,
      linkBioEncontrado: null,
      candidatosAvaliados: 0,
    };
  }

  let instagramEncontrado: string | null = negocio.instagram ?? null;
  let linkBioEncontrado: string | null = null;
  let candidatosAvaliados = 0;

  // Passo 1: Se o site do Maps já for um agregador (Linktree, Beacons, etc.), extrai links de lá primeiro
  if (atual.url && AGREGADORES_BIO.test(new URL(atual.url).hostname)) {
    linkBioEncontrado = atual.url;
    const links = await extrairLinksDeAgregador(atual.url);
    for (const link of links.slice(0, 3)) {
      candidatosAvaliados++;
      const v = await validarDominioProprio(link, negocio);
      if (v.valido) {
        return {
          jaTinhaSiteProprio: false,
          siteEncontrado: v.urlFinal,
          confianca: v.confianca,
          motivos: ["Link encontrado no agregador da bio", ...v.motivos],
          origem: "agregador",
          instagramEncontrado,
          linkBioEncontrado,
          candidatosAvaliados,
        };
      }
    }
  }

  const cidade = (negocio.cidade ?? "Brasília").trim();
  const candidatos = new Set<string>();
  const agregadoresParaChecar = new Set<string>();

  // Passo 2: Busca geral no DuckDuckGo
  const resultadosGerais = await buscarDuckDuckGo(`"${negocio.nome}" ${cidade}`, 8);
  for (const r of resultadosGerais) {
    const c = classificarSite(r.url);
    if (c.tipo === "social" && c.rotulo === "só Instagram" && !instagramEncontrado) {
      instagramEncontrado = r.url;
    } else if (c.url && AGREGADORES_BIO.test(new URL(c.url).hostname)) {
      agregadoresParaChecar.add(c.url);
    } else if (c.tipo === "proprio" && c.url && !ehDiretorioIgnorado(c.url)) {
      candidatos.add(c.url);
    }
  }

  // Passo 3: Busca específica do Instagram no DuckDuckGo (para pegar perfil e links no snippet da bio)
  await esperar(1100);
  const resultadosIg = await buscarDuckDuckGo(`site:instagram.com "${negocio.nome}" ${cidade}`, 5);
  for (const r of resultadosIg) {
    if (!instagramEncontrado && /instagram\.com\/[^/]+\/?$/i.test(r.url) && !/\/(p|reel|explore|stories)\//i.test(r.url)) {
      instagramEncontrado = r.url;
    }
    const urlsSnippet = extrairUrlsDeTexto(`${r.titulo} ${r.snippet}`);
    for (const u of urlsSnippet) {
      if (ehDiretorioIgnorado(u)) continue;
      const c = classificarSite(u);
      if (c.url && AGREGADORES_BIO.test(new URL(c.url).hostname)) {
        agregadoresParaChecar.add(c.url);
        if (!linkBioEncontrado) linkBioEncontrado = c.url;
      } else if (c.tipo === "proprio" && c.url) {
        candidatos.add(c.url);
        if (!linkBioEncontrado) linkBioEncontrado = c.url;
      }
    }
  }

  // Passo 4: Se achou agregador (Linktree/Beacons) na busca ou bio, extrai domínios próprios dele
  for (const ag of [...agregadoresParaChecar].slice(0, 2)) {
    const links = await extrairLinksDeAgregador(ag);
    for (const l of links) candidatos.add(l);
  }

  // Passo 5: Valida os melhores candidatos (até 3) checando telefone/nome/cidade
  for (const cand of [...candidatos].slice(0, 3)) {
    candidatosAvaliados++;
    const v = await validarDominioProprio(cand, { ...negocio, instagram: instagramEncontrado });
    if (v.valido) {
      const veioDaBio = linkBioEncontrado && cand.includes(new URL(linkBioEncontrado).hostname);
      return {
        jaTinhaSiteProprio: false,
        siteEncontrado: v.urlFinal,
        confianca: v.confianca,
        motivos: v.motivos,
        origem: veioDaBio ? "instagram_bio" : "duckduckgo",
        instagramEncontrado,
        linkBioEncontrado,
        candidatosAvaliados,
      };
    }
  }

  return {
    jaTinhaSiteProprio: false,
    siteEncontrado: null,
    confianca: null,
    motivos: ["Nenhum domínio próprio validado encontrado via DuckDuckGo/Instagram"],
    origem: null,
    instagramEncontrado,
    linkBioEncontrado,
    candidatosAvaliados,
  };
}
