import "server-only";

import { after } from "next/server";

import { configGeral } from "@/lib/config";
import { EnvioBloqueado, enviarMensagem } from "@/lib/conversa";
import { db } from "@/lib/db";
import { NOME_ETAPA, type Etapa } from "@/lib/etapas";
import { chamarIa, ErroIa, iaLigada } from "@/lib/ia/modelo";
import { checarTexto } from "@/lib/lista-negra";
import { registrarEvento } from "@/lib/negocios";
import { inicioDoDia } from "@/lib/regras";
import { vozLigada } from "@/lib/voz";
import { lerAgente } from "@/lib/ia/config";
import { resumoPorPrevia } from "@/lib/rastreamento";

/**
 * A IA que responde as conversas (issue #2). Quando chega uma resposta humana:
 *   espera um atraso humano → confere se ninguém respondeu nesse meio tempo →
 *   monta o contexto (skills ativas, lista negra, ficha, conversa) → pede a
 *   resposta → passa pela lista negra (reescreve até 2 vezes) → envia pelas
 *   mesmas travas da API (modo automático) ou deixa rascunho (modo rascunho).
 * Nunca responde resposta automática, conversa parada ou quem pediu humano.
 */

type Decisao = { acao: "responder" | "aguardar" | "humano"; mensagem?: string; nota?: string };

const pendentes = new Set<string>();
const dorme = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Chamado por receberMensagem. Não bloqueia o webhook. */
export function agendarResposta(negocioId: string, eventoId: string, veioDeAudio: boolean) {
  const tarefa = async () => {
    const cfg = await lerAgente();
    if (cfg.modo === "desligado" || !(await iaLigada())) return;
    const { lerTravas } = await import("@/lib/travas");
    const seg = (await lerTravas()).iaAtraso.ligado ? cfg.atrasoMinSeg + Math.random() * Math.max(0, cfg.atrasoMaxSeg - cfg.atrasoMinSeg) : 3;
    await dorme(seg * 1000);
    await responderAgora(negocioId, { eventoId, veioDeAudio }).catch((e) => console.error("[ia]", e instanceof Error ? e.message : e));
  };
  try {
    after(tarefa);
  } catch {
    void tarefa();
  }
}

export type ResultadoIa = { feito: "enviada" | "rascunho" | "aguardar" | "humano" | "ignorado"; mensagem: string; texto?: string; eventoId?: string };

/**
 * Gera (e, no modo automático, envia) a resposta para um negócio.
 * `forcarRascunho`: só sugere (botão "Sugerir com IA" no painel), qualquer que seja o modo.
 */
export async function responderAgora(negocioId: string, opcoes: { eventoId?: string; veioDeAudio?: boolean; forcarRascunho?: boolean; instrucao?: string } = {}): Promise<ResultadoIa> {
  if (pendentes.has(negocioId)) return { feito: "ignorado", mensagem: "A IA já está escrevendo para este negócio." };
  pendentes.add(negocioId);
  try {
    return await responder(negocioId, opcoes);
  } finally {
    pendentes.delete(negocioId);
  }
}

async function responder(negocioId: string, o: { eventoId?: string; veioDeAudio?: boolean; forcarRascunho?: boolean; instrucao?: string }): Promise<ResultadoIa> {
  const cfg = await lerAgente();
  const n = await db.negocio.findUnique({
    where: { id: negocioId },
    include: {
      eventos: { where: { tipo: { in: ["MENSAGEM_ENVIADA", "RESPOSTA_RECEBIDA", "NOTA"] } }, orderBy: { criadoEm: "desc" }, take: 40 },
      previas: { where: { status: { not: "DESCARTADA" } }, orderBy: { criadoEm: "desc" }, take: 1 },
    },
  });
  if (!n) return { feito: "ignorado", mensagem: "Negócio não encontrado." };

  if (!o.forcarRascunho) {
    if (n.conversaPausada) return { feito: "ignorado", mensagem: "Conversa parada." };
    if (n.etapa === "DESCARTADO" || n.etapa === "FECHADO") return { feito: "ignorado", mensagem: "Negócio fora da conversa." };
    const ultima = n.eventos.find((e) => e.tipo !== "NOTA");
    // Chegou outra mensagem (ou alguém respondeu) durante a espera: a vez é de outro job.
    if (o.eventoId && ultima?.id !== o.eventoId) return { feito: "ignorado", mensagem: "A conversa andou durante a espera." };
    if (ultima?.tipo !== "RESPOSTA_RECEBIDA" || ultima.automatica) return { feito: "ignorado", mensagem: "Nada humano para responder." };
    const [hojeConversa, hojeTotal] = await Promise.all([
      db.evento.count({ where: { negocioId, porIa: true, tipo: "MENSAGEM_ENVIADA", criadoEm: { gte: inicioDoDia() } } }),
      db.evento.count({ where: { porIa: true, tipo: "MENSAGEM_ENVIADA", criadoEm: { gte: inicioDoDia() } } }),
    ]);
    const { lerTravas } = await import("@/lib/travas");
    const tv = await lerTravas();
    if (tv.iaPorConversa.ligado && hojeConversa >= cfg.limitePorConversa) return nota(negocioId, `IA parou: ${cfg.limitePorConversa} mensagens hoje nesta conversa. Assuma daqui.`);
    if (tv.iaPorDia.ligado && hojeTotal >= cfg.limiteDia) return nota(negocioId, `IA parou: limite de ${cfg.limiteDia} mensagens por dia.`);
  }

  const conversa = [...n.eventos].reverse();
  const mensagensReais = conversa.filter((e) => e.tipo === "MENSAGEM_ENVIADA" || e.tipo === "RESPOSTA_RECEBIDA");
  const ultimaMsg = mensagensReais[mensagensReais.length - 1];
  const ehPrimeiraMensagem = !mensagensReais.some((e) => e.tipo === "MENSAGEM_ENVIADA");
  const horasDesdeUltima = ultimaMsg ? (Date.now() - ultimaMsg.criadoEm.getTime()) / 3_600_000 : 0;
  const ehFollowUp = !ehPrimeiraMensagem && ultimaMsg?.tipo === "MENSAGEM_ENVIADA" && horasDesdeUltima >= 24;
  const momento: MomentoConversa = ehPrimeiraMensagem ? "abertura" : ehFollowUp ? "followup" : "negociacao";

  const sistema = await montarSistema(cfg.instrucoes, momento);
  const historico = conversa
    .map((e) => {
      const quem = e.tipo === "NOTA" ? "[nota interna]" : e.tipo === "MENSAGEM_ENVIADA" ? "NÓS" : "LEAD";
      const txt = e.midia === "audio" ? `(áudio) ${e.transcricao ?? "[sem transcrição]"}` : e.texto;
      return `${quem}${e.automatica ? " (resposta automática)" : ""} [${tempoRelativo(e.criadoEm)}]: ${txt}`;
    })
    .join("\n");
  const base = (await configGeral()).appUrl || process.env.APP_URL || "";
  const previaRecente = n.previas[0];
  const linkPrevia =
    previaRecente?.linkPublico ||
    (previaRecente && base && !/localhost|127\.0\.0\.1/i.test(base) ? `${base.replace(/\/+$/, "")}/p/${previaRecente.slug}` : "");
  const rastreioPrevia = previaRecente ? (await resumoPorPrevia([previaRecente.id])).get(previaRecente.id) : undefined;
  const visitasTotal = Math.max(previaRecente?.visitas ?? 0, rastreioPrevia?.visitas ?? 0);
  const engajamentoPrevia = previaRecente
    ? visitasTotal > 0
      ? [
          `Engajamento na prévia: ${visitasTotal} ${visitasTotal === 1 ? "visita" : "visitas"}`,
          (rastreioPrevia?.ultimo ?? previaRecente.vistaEm) && `última ${tempoRelativo((rastreioPrevia?.ultimo ?? previaRecente.vistaEm)!)}`,
          rastreioPrevia?.rolagemMedia !== null && rastreioPrevia?.rolagemMedia !== undefined && `rolagem média ${rastreioPrevia.rolagemMedia}%`,
          rastreioPrevia?.tempoMedio !== null && rastreioPrevia?.tempoMedio !== undefined && `tempo médio ${rastreioPrevia.tempoMedio}s`,
          rastreioPrevia && rastreioPrevia.contatos > 0 && `${rastreioPrevia.contatos} ${rastreioPrevia.contatos === 1 ? "clique" : "cliques"} em contato`,
        ]
          .filter(Boolean)
          .join(", ")
      : "Engajamento na prévia: gerada, ainda não foi aberta pelo lead."
    : "";
  const ficha = [
    `Negócio: ${n.nome}`,
    n.categoria && `Categoria: ${n.categoria}`,
    n.cidade && `Cidade: ${n.cidade}`,
    n.nota && `Nota no Google: ${n.nota} (${n.avaliacoes ?? 0} avaliações)`,
    n.site ? `Site: ${n.site}` : "Não tem site próprio.",
    n.instagram && `Instagram: ${n.instagram}`,
    `Etapa: ${NOME_ETAPA[n.etapa as Etapa] ?? n.etapa}`,
    `Momento da conversa: ${momento === "abertura" ? "1ª abordagem fria (PROIBIDO mandar link ou preço)" : momento === "followup" ? `Follow-up (${Math.round(horasDesdeUltima)}h sem resposta do lead)` : "Negociação ativa (lead já respondeu)"}`,
    n.observacoes && `Observações: ${n.observacoes}`,
    linkPrevia && (ehPrimeiraMensagem ? `Prévia pronta (NÃO envie este link na 1ª mensagem; espere o lead autorizar): ${linkPrevia}` : `Prévia pronta: ${linkPrevia}`),
    engajamentoPrevia,
  ]
    .filter(Boolean)
    .join("\n");

  const ordem = o.instrucao
    ? `O DONO PEDIU: "${o.instrucao.slice(0, 1000)}"\nEscreva a mensagem NOSSA que faz exatamente isso, no tom da conversa${o.veioDeAudio ? ", pensada para ser falada em áudio (frases curtas, sem link, sem lista)" : ""}. Use acao "responder". Responda só o JSON.`
    : "Escreva a próxima mensagem NOSSA. Responda só o JSON.";
  let pedido = `FICHA\n${ficha}\n\nCONVERSA (mais antiga primeiro)\n${historico || "(vazia)"}\n\n${ordem}`;
  let tokens = 0;
  let ultimaFalha = "";
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    let r;
    try {
      r = await chamarIa({ sistema, mensagens: [{ papel: "usuario", texto: pedido }], maxTokens: 900, uso: { tipo: o.forcarRascunho ? (o.instrucao ? "ia_escreve" : "sugestao") : "resposta", negocioId } });
    } catch (e) {
      if (o.forcarRascunho) throw e;
      return nota(negocioId, `IA não respondeu: ${e instanceof ErroIa ? e.message : e}`);
    }
    tokens += r.tokensEntrada + r.tokensSaida;
    const d = lerDecisao(r.texto);
    if (!d) {
      ultimaFalha = "a IA não devolveu o formato combinado";
      pedido += `\n\nSua resposta anterior não era um JSON válido. Responda SÓ o JSON.`;
      continue;
    }
    if (d.acao === "humano") {
      if (o.forcarRascunho) return { feito: "humano", mensagem: d.nota ?? "A IA acha que é melhor uma pessoa responder." };
      await db.negocio.update({ where: { id: negocioId }, data: { conversaPausada: true } });
      return nota(negocioId, `IA passou para você: ${d.nota ?? "melhor uma pessoa responder."} Conversa parada.`, "humano");
    }
    if (d.acao === "aguardar" || !d.mensagem?.trim()) {
      if (o.forcarRascunho) return { feito: "aguardar", mensagem: d.nota ?? "A IA acha melhor esperar o lead." };
      return { feito: "aguardar", mensagem: d.nota ?? "IA decidiu esperar." };
    }
    const texto = d.mensagem.trim().slice(0, 1500);
    // Travas determinísticas da 1ª abordagem (quando o dono não deu ordem explícita em contrário):
    // zero URL (protege o chip contra bloqueio) e mensagem curta (máx. 4 linhas / 420 chars).
    if (ehPrimeiraMensagem && !o.instrucao) {
      if (/https?:\/\/|www\.|\.pages\.dev\b/i.test(texto)) {
        ultimaFalha = "primeira mensagem continha link";
        pedido += `\n\nSua mensagem continha um link na primeira abordagem. É PROIBIDO enviar link na primeira mensagem. Reescreva sem nenhum link, apenas pedindo permissão para mostrar.`;
        continue;
      }
      const linhas = texto.split(/\n+/).filter((l) => l.trim().length > 0).length;
      if (linhas > 4 || texto.length > 420) {
        ultimaFalha = "primeira mensagem longa demais";
        pedido += `\n\nSua mensagem ficou longa demais para primeira abordagem (${linhas} linhas, ${texto.length} caracteres). Reescreva em no máximo 3 linhas curtas (até 350 caracteres).`;
        continue;
      }
    }
    const lista = await checarTexto(texto);
    if (!lista.ok) {
      ultimaFalha = `lista negra: ${lista.violacoes.map((v) => `"${v.trecho}"`).join(", ")}`;
      pedido += `\n\nSua mensagem usou termos proibidos (${lista.violacoes.map((v) => `"${v.trecho}"${v.substituicao ? ` → use "${v.substituicao}"` : ""}`).join(", ")}). Reescreva sem eles.`;
      continue;
    }
    if (o.forcarRascunho) return { feito: "rascunho", mensagem: "Sugestão pronta.", texto };

    const emAudio = (cfg.voz === "sempre" || (cfg.voz === "espelhar" && !!o.veioDeAudio)) && !!(await vozLigada());
    if (cfg.modo === "rascunho") return rascunho(negocioId, texto, tokens, "Modo rascunho: aprove para enviar.");
    try {
      const env = await enviarMensagem(negocioId, texto, { agente: "IA", agenteNome: `IA · ${r.modelo}` }, { porIa: true, tokens, emAudio });
      return { feito: "enviada", mensagem: "Enviada pela IA.", texto, eventoId: env.eventoId };
    } catch (e) {
      if (e instanceof EnvioBloqueado) return rascunho(negocioId, texto, tokens, `Não saiu: ${e.message}`);
      throw e;
    }
  }
  if (o.forcarRascunho) return { feito: "aguardar", mensagem: `A IA não conseguiu uma resposta boa (${ultimaFalha}).` };
  return nota(negocioId, `IA desistiu depois de 3 tentativas (${ultimaFalha}). Responda você.`);
}

async function rascunho(negocioId: string, texto: string, tokens: number, motivo: string): Promise<ResultadoIa> {
  await db.evento.deleteMany({ where: { negocioId, tipo: "RASCUNHO_IA" } });
  const e = await registrarEvento({ negocioId, agente: "IA", agenteNome: "IA", tipo: "RASCUNHO_IA", texto, porIa: true, tokens, transcricao: motivo });
  return { feito: "rascunho", mensagem: motivo, texto, eventoId: e.id };
}

async function nota(negocioId: string, texto: string, feito: ResultadoIa["feito"] = "ignorado"): Promise<ResultadoIa> {
  await registrarEvento({ negocioId, agente: "IA", agenteNome: "IA", tipo: "NOTA", texto });
  return { feito, mensagem: texto };
}

function lerDecisao(t: string): Decisao | null {
  const m = t.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try {
    const d = JSON.parse(m[0]) as Decisao;
    if (!["responder", "aguardar", "humano"].includes(d.acao)) return null;
    return d;
  } catch {
    return null;
  }
}

type MomentoConversa = "abertura" | "followup" | "negociacao";

/** Skills técnicas/API que não servem para conversar com o cliente no WhatsApp. */
const SKILLS_TECNICAS = new Set(["00-operador-garimpo", "08-arquitetura-operacao-24-7"]);

/** Prioridade de skills por momento da conversa (evita truncar a skill principal). */
const SKILLS_POR_MOMENTO: Record<MomentoConversa, string[]> = {
  abertura: ["01-prospeccao-fria", "02-pesquisa-de-lead", "07-psicologia-por-perfil", "06-lista-negra-e-governanca"],
  followup: ["05-follow-up-e-reconquista", "03-negociacao-whatsapp", "07-psicologia-por-perfil", "06-lista-negra-e-governanca"],
  negociacao: ["03-negociacao-whatsapp", "04-quebra-de-objecoes", "07-psicologia-por-perfil", "06-lista-negra-e-governanca"],
};

function tempoRelativo(data: Date): string {
  const diffMin = Math.max(0, Math.round((Date.now() - data.getTime()) / 60_000));
  if (diffMin < 2) return "agora";
  if (diffMin < 60) return `há ${diffMin} min`;
  const h = Math.round(diffMin / 60);
  if (h < 24) return `há ${h}h`;
  const d = Math.round(h / 24);
  return d === 1 ? "há 1 dia" : `há ${d} dias`;
}

async function montarSistema(instrucoes: string, momento: MomentoConversa) {
  const { configOferta } = await import("@/lib/config");
  const { ofertaParaIa } = await import("@/lib/oferta");
  const oferta = ofertaParaIa(await configOferta());
  const [todasSkills, itens] = await Promise.all([
    db.skill.findMany({ where: { ativa: true }, select: { slug: true, nome: true, conteudo: true }, orderBy: { slug: "asc" } }),
    db.itemListaNegra.findMany({ where: { ativo: true } }),
  ]);
  const proibidos = itens.filter((i) => i.tipo !== "REGRA" && i.tipo !== "REGEX").map((i) => `"${i.termo}"`);
  const regras = itens.filter((i) => i.tipo === "REGRA").map((i) => `- ${i.termo}`);

  // Seleciona apenas as skills relevantes para este momento + skills customizadas do dono,
  // excluindo manuais de API/infra (00 e 08) para não desperdiçar contexto nem truncar a negociação.
  const permitidasPadrao = new Set(SKILLS_POR_MOMENTO[momento]);
  const skills = todasSkills.filter((s) => {
    if (SKILLS_TECNICAS.has(s.slug)) return false;
    if (/^0[0-8]-/.test(s.slug)) return permitidasPadrao.has(s.slug);
    return true;
  });
  const ordem = SKILLS_POR_MOMENTO[momento];
  skills.sort((a, b) => {
    const ia = ordem.indexOf(a.slug);
    const ib = ordem.indexOf(b.slug);
    if (ia === -1 && ib === -1) return a.slug.localeCompare(b.slug);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  const TETO_MANUAL = 28_000;
  const limpas = skills.map((s) => ({ nome: s.nome, corpo: s.conteudo.replace(/^---[\s\S]*?---\s*/, "").trim() }));
  const totalChars = limpas.reduce((acc, s) => acc + s.corpo.length, 0);
  const manual = limpas
    .map((s) => {
      const limite = totalChars <= TETO_MANUAL ? s.corpo.length : Math.max(2500, Math.floor((s.corpo.length / totalChars) * TETO_MANUAL));
      return `### ${s.nome}\n${s.corpo.slice(0, limite)}`;
    })
    .join("\n\n")
    .slice(0, TETO_MANUAL + 1500);
  return `Você é quem conversa no WhatsApp em nome do dono deste sistema de prospecção. Você escreve como uma pessoa brasileira escreve no WhatsApp: curto, direto, simpático, sem cara de robô, sem emoji em excesso, sem markdown, sem travessão.

O QUE O DONO VENDE / COMO QUER QUE VOCÊ AJA
${oferta}
${instrucoes || "(o dono não escreveu instruções; seja breve e leve a conversa para mostrar a prévia e fechar pelo próprio WhatsApp)"}

REGRAS DE ESCRITA (obrigatórias)
${regras.join("\n") || "- Mensagens de no máximo 3 linhas."}
- Nunca use: ${proibidos.join(", ") || "(nada cadastrado)"}.
- Nunca invente preço, prazo ou promessa que não esteja nas instruções.
- Se o lead mandou áudio, você recebe a transcrição: responda ao que ele disse, sem comentar que era áudio.
- Evite ligação ou reunião por vídeo: nunca sugira ligação; conduza e feche a conversa pelo próprio WhatsApp.

QUANDO NÃO RESPONDER
- Pediu para falar com uma pessoa, ficou bravo, fez pergunta que você não sabe responder com segurança, ou quer fechar/pagar: acao "humano".
- Se o cliente pedir ou insistir em fazer uma ligação/call: não combine horário nem prometa ligar; devolva acao "humano" com uma nota avisando o dono antes.
- A última mensagem não pede resposta (ex.: "ok", "👍" depois de você já ter combinado algo): acao "aguardar".

MANUAL DO DONO (skills)
${manual || "(sem skills ativas)"}

FORMATO DA RESPOSTA: só um JSON, nada antes ou depois:
{"acao":"responder","mensagem":"texto que vai no WhatsApp"}
{"acao":"aguardar","nota":"por que esperar"}
{"acao":"humano","nota":"o que o dono precisa saber"}`;
}
