import "server-only";

import { db } from "@/lib/db";

export type Violacao = { id: string; termo: string; tipo: string; trecho: string; substituicao: string | null; motivo: string | null };

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const normalizar = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "");

/**
 * Confere um texto contra a lista negra. PALAVRA e FRASE casam como texto
 * inteiro, sem diferenciar maiúsculas e acentos; REGEX é expressão regular;
 * REGRA não é conferida aqui (vai como instrução para os agentes).
 */
export async function checarTexto(texto: string): Promise<{ ok: boolean; violacoes: Violacao[]; regras: string[] }> {
  const itens = await db.itemListaNegra.findMany({ where: { ativo: true } });
  const violacoes: Violacao[] = [];
  const alvo = normalizar(texto);
  for (const i of itens) {
    if (i.tipo === "REGRA") continue;
    let re: RegExp;
    try {
      re = i.tipo === "REGEX" ? new RegExp(i.termo, "iu") : new RegExp(`(?<![\\p{L}\\p{N}])${escapar(normalizar(i.termo))}(?![\\p{L}\\p{N}])`, "iu");
    } catch {
      continue;
    }
    const m = (i.tipo === "REGEX" ? texto : alvo).match(re);
    if (m) violacoes.push({ id: i.id, termo: i.termo, tipo: i.tipo, trecho: m[0], substituicao: i.substituicao, motivo: i.motivo });
  }
  return { ok: violacoes.length === 0, violacoes, regras: itens.filter((i) => i.tipo === "REGRA").map((i) => i.termo) };
}

/** Troca o que tem substituição sugerida; o resto continua apontado. */
export async function limparTexto(texto: string) {
  let saida = texto;
  const { violacoes } = await checarTexto(texto);
  for (const v of violacoes) {
    if (v.substituicao === null || v.tipo === "REGEX") continue;
    saida = saida.replace(new RegExp(escapar(v.trecho), "giu"), v.substituicao);
  }
  return { texto: saida, ...(await checarTexto(saida)) };
}

/** Itens de partida: vícios de texto de IA, jargões da Skill 06 e abordagem fria robótica. */
export const LISTA_INICIAL: { termo: string; tipo: string; substituicao?: string; motivo: string }[] = [
  { termo: "espero que esteja bem", tipo: "FRASE", motivo: "Abertura de robô; ninguém fala assim no WhatsApp." },
  { termo: "espero que este e-mail o encontre bem", tipo: "FRASE", motivo: "Clichê de cold mail traduzido." },
  { termo: "venho por meio desta", tipo: "FRASE", motivo: "Formal demais para mensagem fria." },
  { termo: "vim através deste", tipo: "FRASE", motivo: "Formal demais para WhatsApp." },
  { termo: "gostaria de apresentar", tipo: "FRASE", motivo: "Tom de telemarketing / pitch frio." },
  { termo: "posso roubar 2 minutos", tipo: "FRASE", motivo: "Clichê de SDR robótico." },
  { termo: "vi seu perfil e fiquei impressionado", tipo: "FRASE", motivo: "Elogio genérico falso." },
  { termo: "alavancar", tipo: "PALAVRA", substituicao: "aumentar", motivo: "Jargão de marketing." },
  { termo: "potencializar", tipo: "PALAVRA", substituicao: "melhorar", motivo: "Jargão de marketing." },
  { termo: "maximizar", tipo: "PALAVRA", substituicao: "aumentar", motivo: "Jargão de marketing." },
  { termo: "transformação digital", tipo: "FRASE", motivo: "Clichê corporativo vazio." },
  { termo: "sinergia", tipo: "PALAVRA", motivo: "Jargão corporativo." },
  { termo: "ecossistema", tipo: "PALAVRA", motivo: "Jargão corporativo." },
  { termo: "disruptivo", tipo: "PALAVRA", motivo: "Jargão corporativo." },
  { termo: "virada de chave", tipo: "FRASE", motivo: "Clichê de marketing." },
  { termo: "próximo nível", tipo: "FRASE", motivo: "Clichê de marketing." },
  { termo: "solução inovadora", tipo: "FRASE", motivo: "Vazio; diga o que faz." },
  { termo: "solução completa", tipo: "FRASE", motivo: "Clichê genérico." },
  { termo: "otimização 360", tipo: "FRASE", motivo: "Jargão de agência." },
  { termo: "alta performance", tipo: "FRASE", motivo: "Clichê de palestra." },
  { termo: "agregar valor", tipo: "FRASE", motivo: "Vazio; mostre o benefício real." },
  { termo: "no mundo atual", tipo: "FRASE", motivo: "Clichê de texto gerado por IA." },
  { termo: "parceria de sucesso", tipo: "FRASE", motivo: "Clichê." },
  { termo: "parceria estratégica", tipo: "FRASE", motivo: "Clichê corporativo." },
  { termo: "imperdível", tipo: "PALAVRA", motivo: "Cara de spam." },
  { termo: "últimas vagas", tipo: "FRASE", motivo: "Escassez artificial." },
  { termo: "promoção relâmpago", tipo: "FRASE", motivo: "Pressão falsa / spam." },
  { termo: "não perca essa chance", tipo: "FRASE", motivo: "Cara de spam." },
  { termo: "—", tipo: "FRASE", substituicao: ",", motivo: "Travessão longo denuncia texto de IA." },
  { termo: "\\bgr[aá]tis\\b.*\\bgr[aá]tis\\b", tipo: "REGEX", motivo: "\"Grátis\" repetido cai no filtro de spam." },
  { termo: "Nunca mande mais de 3 linhas na primeira mensagem.", tipo: "REGRA", motivo: "Mensagem fria longa não é lida." },
  { termo: "Nunca prometa resultado com número (\"dobre suas vendas\").", tipo: "REGRA", motivo: "Promessa que você não controla." },
];
