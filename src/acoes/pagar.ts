"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

import type { Resultado } from "@/components/cliente";
import { pixMercadoPago } from "@/lib/checkout";
import { configContrato } from "@/lib/config";
import { documentoValido, formatarDocumento, hashContrato, renderizarContrato } from "@/lib/contrato";
import { db } from "@/lib/db";
import { registrarEvento } from "@/lib/negocios";

/** Público: o cliente pede o Pix do Mercado Pago na página /pagar. */
export async function gerarPixMp(token: string, _: Resultado, f: FormData): Promise<Resultado> {
  const email = z.string().trim().toLowerCase().email().safeParse(f.get("email"));
  if (!email.success) return { ok: false, mensagem: "Digite um e-mail válido (o Mercado Pago pede)." };
  const c = await db.cobranca.findUnique({ where: { token } });
  if (!c || c.provedor !== "mercadopago" || c.status === "PAGA" || c.status === "CANCELADA" || c.expiraEm < new Date()) return { ok: false, mensagem: "Este link não aceita mais pagamento." };
  if (c.contratoAtivo && !c.contratoAceitoEm) return { ok: false, mensagem: "Aceite o contrato antes de gerar o Pix." };
  try {
    const r = await pixMercadoPago(c.id, email.data);
    return { ok: true, dados: { copiaCola: r.copiaCola, imagem: r.imagem } };
  } catch (e) {
    console.error("[pagar]", e);
    return { ok: false, mensagem: "Não consegui gerar o Pix agora. Tente o cartão ou de novo em instantes." };
  }
}

/** Público: o cliente aceita o contrato eletrônico na página /pagar/{token}. */
export async function aceitarContrato(token: string, _: Resultado, f: FormData): Promise<Resultado> {
  const nome = String(f.get("nome") ?? "").trim();
  const docBruto = String(f.get("documento") ?? "").trim();
  const concordo = f.get("concordo") === "on";
  const incluiMensal = f.get("incluiMensal") === "on";

  if (nome.length < 3 || nome.length > 140) return { ok: false, mensagem: "Informe seu nome completo ou razão social." };
  if (!documentoValido(docBruto)) return { ok: false, mensagem: "Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido." };
  if (!concordo) return { ok: false, mensagem: "Marque que leu e concorda com os termos do contrato." };

  const c = await db.cobranca.findUnique({ where: { token } });
  if (!c || c.status === "CANCELADA" || (c.expiraEm < new Date() && c.status !== "PAGA")) {
    return { ok: false, mensagem: "Este link não está mais ativo." };
  }
  if (!c.contratoAtivo) return { ok: true };
  if (c.contratoAceitoEm) return { ok: true };

  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    "desconhecido";
  const userAgent = (h.get("user-agent") ?? "").slice(0, 300);

  const docFormatado = formatarDocumento(docBruto);
  const agora = new Date();
  const cfg = await configContrato();
  const mensalidadeAtiva = Boolean(c.contratoMensalidade && c.contratoMensalidade > 0 && incluiMensal);

  const textoFinal = renderizarContrato({
    config: cfg,
    titulo: c.titulo,
    valorCentavos: c.valor,
    mensalidadeCentavos: c.contratoMensalidade,
    incluiMensalidade: mensalidadeAtiva,
    prazoDias: c.contratoPrazoDias,
    clienteNome: nome,
    clienteDoc: docFormatado,
  });

  const hash = hashContrato(textoFinal, nome, docFormatado, agora.toISOString());

  await db.cobranca.update({
    where: { id: c.id },
    data: {
      nomeCliente: c.nomeCliente || nome,
      contratoTexto: textoFinal,
      contratoIncluiMensal: mensalidadeAtiva,
      contratoAceitoEm: agora,
      contratoAceitoNome: nome,
      contratoAceitoDoc: docFormatado,
      contratoAceitoIp: ip,
      contratoAceitoAgente: userAgent,
      contratoHash: hash,
    },
  });

  if (c.negocioId) {
    await registrarEvento({
      negocioId: c.negocioId,
      agente: "CHECKOUT",
      tipo: "NOTA",
      texto: `Contrato aceito por ${nome} (${docFormatado})${mensalidadeAtiva ? " · incluiu manutenção mensal" : ""} · hash ${hash.slice(0, 12)}`,
    });
  }

  revalidatePath(`/pagar/${token}`);
  revalidatePath(`/pagar/${token}/contrato`);
  revalidatePath("/cobrancas");
  return { ok: true };
}
