import { z } from "zod";

import { corpo, ErroApi, ok, rota } from "@/lib/api";
import { db } from "@/lib/db";
import { verificarPresencaWeb } from "@/lib/verificar-site";

export const dynamic = "force-dynamic";

const schema = z
  .object({
    salvar: z.boolean().optional(),
  })
  .optional();

export const POST = rota<{ id: string }>(async (req, _, { id }) => {
  const body = await corpo(req, schema).catch(() => ({ salvar: true }));
  const salvar = body?.salvar !== false;

  const negocio = await db.negocio.findUnique({ where: { id } });
  if (!negocio) throw new ErroApi(404, "nao_encontrado", "Negócio não encontrado.");

  const resultado = await verificarPresencaWeb({
    nome: negocio.nome,
    telefone: negocio.telefone,
    whatsapp: negocio.whatsapp,
    cidade: negocio.cidade,
    endereco: negocio.endereco,
    site: negocio.site,
    instagram: negocio.instagram,
  });

  let atualizado = negocio;

  if (salvar) {
    const dados: Record<string, string> = {};
    if (!resultado.jaTinhaSiteProprio && resultado.siteEncontrado) {
      dados.site = resultado.siteEncontrado;
    }
    if (!negocio.instagram && resultado.instagramEncontrado) {
      dados.instagram = resultado.instagramEncontrado;
    }

    if (Object.keys(dados).length > 0) {
      atualizado = await db.negocio.update({
        where: { id },
        data: dados,
      });

      const resumo = [
        dados.site ? `Site próprio encontrado (${resultado.confianca}): ${dados.site}` : null,
        dados.instagram ? `Instagram encontrado: ${dados.instagram}` : null,
        resultado.motivos.length ? `Motivos: ${resultado.motivos.join("; ")}` : null,
      ]
        .filter(Boolean)
        .join(" · ");

      await db.evento.create({
        data: {
          negocioId: id,
          agente: "RASTRO",
          tipo: "NOTA",
          texto: `[Verificação Web/DuckDuckGo] ${resumo}`,
        },
      });
    }
  }

  return ok({ resultado, negocio: atualizado });
});
