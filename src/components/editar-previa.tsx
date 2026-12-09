"use client";

import { useState } from "react";

import { Enviar } from "@/components/cliente";

export type CampoEdicaoPrevia = {
  chave: string;
  rotulo: string;
  valorAtual: string;
  placeholder: string;
};

/**
 * Formulário para editar os campos (variáveis) e/ou o HTML completo de uma prévia.
 * Mantém ambas as abas montadas no DOM para que o FormData sempre envie todos os campos.
 */
export function EditarPrevia({
  campos,
  htmlCustomInicial,
  htmlRenderizadoAtual,
  temLinkPublico,
  temProducao = false,
  vencida,
}: {
  campos: CampoEdicaoPrevia[];
  htmlCustomInicial: string | null;
  htmlRenderizadoAtual: string;
  temLinkPublico: boolean;
  temProducao?: boolean;
  vencida: boolean;
}) {
  const [aba, setAba] = useState<"campos" | "html">(htmlCustomInicial ? "html" : "campos");
  const [usarHtml, setUsarHtml] = useState(Boolean(htmlCustomInicial));
  const [html, setHtml] = useState(htmlCustomInicial ?? "");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-1.5 rounded-xl border border-linha bg-rebaixo/60 p-1">
        <button
          type="button"
          onClick={() => setAba("campos")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors ${aba === "campos" ? "bg-superficie text-tinta shadow-sm" : "text-tinta-3 hover:text-tinta"}`}
        >
          Campos e textos
        </button>
        <button
          type="button"
          onClick={() => setAba("html")}
          className={`flex-1 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors ${aba === "html" ? "bg-superficie text-tinta shadow-sm" : "text-tinta-3 hover:text-tinta"}`}
        >
          HTML completo {usarHtml ? "· ativo" : ""}
        </button>
      </div>

      <input type="hidden" name="usarHtmlCustom" value={usarHtml ? "1" : "0"} />

      <div className={aba === "campos" ? "flex flex-col gap-3" : "hidden"}>
        {usarHtml && (
          <p className="rounded-xl border border-alerta/40 bg-alerta/10 px-3.5 py-2.5 text-[12.5px] text-tinta-2">
            Esta prévia está usando <b>HTML personalizado</b>. Alterações nos campos abaixo só aparecem se o HTML ainda contiver as marcações <code className="kbd">{`{{variavel}}`}</code>.
          </p>
        )}
        {campos.length ? (
          campos.map((c) => (
            <label key={c.chave} className="block">
              <span className="mb-1 flex items-center justify-between gap-2 text-[13px] font-medium text-tinta-2">
                <span>{c.rotulo}</span>
                <code className="kbd text-[11px]">{`{{${c.chave}}}`}</code>
              </span>
              <input name={`v_${c.chave}`} defaultValue={c.valorAtual} placeholder={c.placeholder} className="campo" />
            </label>
          ))
        ) : (
          <p className="text-[13px] text-tinta-3">Este modelo não tem variáveis detectadas. Use a aba HTML completo para editar diretamente.</p>
        )}
      </div>

      <div className={aba === "html" ? "flex flex-col gap-3" : "hidden"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-tinta">
            <input
              type="checkbox"
              checked={usarHtml}
              onChange={(e) => {
                const ligar = e.target.checked;
                setUsarHtml(ligar);
                if (ligar && !html.trim()) setHtml(htmlRenderizadoAtual);
              }}
              className="accent-[var(--acao)]"
            />
            Usar HTML personalizado só nesta LP
          </label>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setUsarHtml(true);
                setHtml(htmlRenderizadoAtual);
              }}
              className="btn btn-linha btn-sm"
            >
              Carregar HTML atual
            </button>
            {usarHtml && (
              <button
                type="button"
                onClick={() => {
                  setUsarHtml(false);
                  setHtml("");
                }}
                className="btn btn-fantasma btn-sm text-tinta-3"
              >
                Voltar ao modelo
              </button>
            )}
          </div>
        </div>
        <p className="text-[12px] text-tinta-3">
          Permite ajustar textos fixos, seções, imagens, CSS ou scripts só deste cliente sem alterar o modelo compartilhado.
        </p>
        <textarea
          name="htmlCustom"
          value={html}
          onChange={(e) => {
            setHtml(e.target.value);
            if (!usarHtml && e.target.value.trim()) setUsarHtml(true);
          }}
          rows={16}
          spellCheck={false}
          placeholder="Clique em “Carregar HTML atual” para editar o código da página…"
          className="campo font-mono text-[12px] leading-relaxed"
        />
      </div>

      <div className="flex flex-col gap-2 border-t border-linha pt-3">
        {vencida && (
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-tinta-2">
            <input type="checkbox" name="estenderDias" value="30" defaultChecked className="accent-[var(--acao)]" />
            Renovar validade da prévia por mais 30 dias
          </label>
        )}
        {temLinkPublico && (
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-tinta-2">
            <input type="checkbox" name="republicar" value="1" defaultChecked className="accent-[var(--acao)]" />
            Atualizar também o link de prévia no Cloudflare
          </label>
        )}
        {temProducao && (
          <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-ok">
            <input type="checkbox" name="republicarProducao" value="1" defaultChecked className="accent-[var(--acao)]" />
            Atualizar também o site em produção no Cloudflare
          </label>
        )}
        <div className="mt-1">
          <Enviar className="btn btn-acao btn-lg w-full" pendente="Salvando…">
            Salvar alterações
          </Enviar>
        </div>
      </div>
    </div>
  );
}
