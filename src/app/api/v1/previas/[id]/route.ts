import { z } from "zod";

import { corpo, ErroApi, ok, rota } from "@/lib/api";
import { CloudflareErro, publicarPrevia, publicarProducao, tirarPreviaDoAr } from "@/lib/cloudflare-pages";
import { db } from "@/lib/db";
import { editarPrevia } from "@/lib/previas";

export const dynamic = "force-dynamic";

const esquemaProducao = z.object({
  projeto: z.string().trim().min(2).max(58),
  dominio: z.string().trim().max(200).optional(),
  seoTitulo: z.string().trim().max(200).optional(),
  seoDescricao: z.string().trim().max(400).optional(),
  incluirSchema: z.boolean().optional(),
  descartarPrevia: z.boolean().optional(),
});

export const PATCH = rota<{ id: string }>(async (req, ctx, { id }) => {
  const dados = await corpo(
    req,
    z.object({
      status: z.enum(["RASCUNHO", "ENVIADA", "APROVADA", "DESCARTADA"]).optional(),
      publicar: z.boolean().optional(),
      valores: z.record(z.string(), z.string()).optional(),
      htmlCustom: z.string().nullable().optional(),
      producao: esquemaProducao.optional(),
    }),
  );
  if (!dados.status && dados.publicar === undefined && dados.valores === undefined && dados.htmlCustom === undefined && !dados.producao) {
    throw new ErroApi(400, "parametros_invalidos", "Mande status, publicar, valores, htmlCustom ou producao.");
  }
  const autor = { agente: ctx.tipo === "chave" ? "AGENTE" : "VOCE", agenteNome: ctx.nome, porAgente: ctx.tipo === "chave" };
  let p = await db.previa.findUnique({ where: { id } });
  if (!p) throw new ErroApi(404, "nao_encontrado", "Prévia não encontrada.");
  if (dados.valores !== undefined || dados.htmlCustom !== undefined) {
    await editarPrevia(id, { valores: dados.valores, htmlCustom: dados.htmlCustom }, autor);
  }
  if (dados.status) {
    await db.previa.update({ where: { id }, data: { status: dados.status } });
  }
  let resProducao: { link: string; projeto: string; dominio: string | null; avisoDominio?: string } | null = null;
  try {
    if (dados.publicar === true) await publicarPrevia(id);
    if (dados.publicar === false || dados.status === "DESCARTADA") await tirarPreviaDoAr(id);
    if (dados.producao) resProducao = await publicarProducao(id, dados.producao);
  } catch (e) {
    throw new ErroApi(e instanceof CloudflareErro ? 502 : 500, "cloudflare_erro", e instanceof Error ? e.message : String(e));
  }
  p = (await db.previa.findUnique({ where: { id } }))!;
  return ok({ previa: p, link: p.linkProducao || p.linkPublico, producao: resProducao });
});
