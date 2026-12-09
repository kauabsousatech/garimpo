"use client";

import { useActionState, useState } from "react";

import { aceitarContrato } from "@/acoes/pagar";
import { Enviar } from "@/components/cliente";
import { brl } from "@/lib/etapas";

export function AceiteContrato({
  token,
  texto,
  nomeInicial,
  mensalidadeCentavos,
}: {
  token: string;
  texto: string;
  nomeInicial: string | null;
  mensalidadeCentavos: number | null;
}) {
  const [r, enviar] = useActionState(aceitarContrato.bind(null, token), null);
  const [aberto, setAberto] = useState(true);

  return (
    <form action={enviar} className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-tinta-3">1. Aceite do contrato</p>
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          className="text-[12px] font-medium text-acao underline-offset-2 hover:underline"
        >
          {aberto ? "Recolher texto" : "Ler contrato"}
        </button>
      </div>

      {aberto && (
        <div className="max-h-[240px] overflow-y-auto whitespace-pre-line rounded-lg border border-linha bg-rebaixo p-3.5 text-[12px] leading-relaxed text-tinta-2">
          {texto}
        </div>
      )}

      {mensalidadeCentavos && mensalidadeCentavos > 0 ? (
        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-linha bg-rebaixo/50 p-3 text-[13px]">
          <input type="checkbox" name="incluiMensal" className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--acao)]" />
          <span>
            <strong className="font-semibold text-tinta">Incluir manutenção e hospedagem mensal ({brl(mensalidadeCentavos)}/mês)</strong>
            <span className="mt-0.5 block text-[12px] text-tinta-3">Opcional e sem fidelidade. Cancele quando quiser.</span>
          </span>
        </label>
      ) : null}

      <div className="flex flex-col gap-2.5">
        <input
          name="nome"
          defaultValue={nomeInicial ?? ""}
          required
          placeholder="Seu nome completo ou razão social"
          className="campo"
          autoComplete="name"
        />
        <input
          name="documento"
          required
          placeholder="Seu CPF ou CNPJ"
          className="campo num"
          inputMode="numeric"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug text-tinta-2">
        <input type="checkbox" name="concordo" required className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--acao)]" />
        <span>Li e concordo com os termos do contrato acima (assinatura eletrônica simples — Lei 14.063/2020).</span>
      </label>

      {r && !r.ok && <p className="text-[13px] text-erro">{r.mensagem}</p>}

      <Enviar className="btn btn-acao btn-lg w-full" pendente="Registrando aceite…">
        Aceitar contrato e ver pagamento
      </Enviar>
    </form>
  );
}
