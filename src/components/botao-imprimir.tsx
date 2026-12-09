"use client";

export function BotaoImprimir() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-acao btn-sm print:hidden">
      Imprimir / Salvar PDF
    </button>
  );
}
