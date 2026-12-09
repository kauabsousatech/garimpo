import Link from "next/link";
import { notFound } from "next/navigation";

import { BotaoImprimir } from "@/components/botao-imprimir";
import { configContrato, configGeral } from "@/lib/config";
import { renderizarContrato } from "@/lib/contrato";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contrato", robots: { index: false } };

function dataBr(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "America/Sao_Paulo",
  }).format(d);
}

export default async function ViaContrato({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const c = await db.cobranca.findUnique({ where: { token } });
  if (!c || !c.contratoAtivo) notFound();

  const [{ nomeSistema }, cfgContrato] = await Promise.all([configGeral(), configContrato()]);
  const texto =
    c.contratoTexto ||
    renderizarContrato({
      config: cfgContrato,
      titulo: c.titulo,
      valorCentavos: c.valor,
      mensalidadeCentavos: c.contratoMensalidade,
      incluiMensalidade: c.contratoIncluiMensal,
      prazoDias: c.contratoPrazoDias,
      clienteNome: c.contratoAceitoNome ?? c.nomeCliente,
      clienteDoc: c.contratoAceitoDoc,
    });

  return (
    <div className="min-h-[100svh] px-4 py-8 print:bg-white print:p-0">
      <main className="mx-auto max-w-[740px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link href={`/pagar/${c.token}`} className="btn btn-linha btn-sm">
            Voltar ao pagamento
          </Link>
          <BotaoImprimir />
        </div>

        <article className="caixa p-6 sm:p-8 print:border-0 print:p-0 print:shadow-none">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-linha pb-4">
            <div>
              <p className="text-[12px] uppercase tracking-[0.08em] text-tinta-3">{nomeSistema}</p>
              <h1 className="mt-0.5 text-[18px] font-semibold">{c.titulo}</h1>
            </div>
            <span className={`selo ${c.contratoAceitoEm ? "selo-ok" : "selo-alerta"}`}>
              {c.contratoAceitoEm ? "Aceito eletronicamente" : "Aguardando aceite"}
            </span>
          </div>

          <div className="whitespace-pre-line text-[13px] leading-relaxed text-tinta-2">{texto}</div>

          <section className="mt-8 rounded-lg border border-linha bg-rebaixo/60 p-4 text-[12px] leading-relaxed print:bg-transparent">
            <p className="font-semibold uppercase tracking-[0.06em] text-tinta">Registro de aceite eletrônico (Lei nº 14.063/2020)</p>
            {c.contratoAceitoEm ? (
              <dl className="mt-2 grid gap-1.5 sm:grid-cols-2">
                <div>
                  <dt className="text-tinta-3">Contratante</dt>
                  <dd className="font-medium text-tinta">{c.contratoAceitoNome}</dd>
                </div>
                <div>
                  <dt className="text-tinta-3">CPF/CNPJ</dt>
                  <dd className="num font-medium text-tinta">{c.contratoAceitoDoc}</dd>
                </div>
                <div>
                  <dt className="text-tinta-3">Data e hora (Brasília)</dt>
                  <dd className="num font-medium text-tinta">{dataBr(c.contratoAceitoEm)}</dd>
                </div>
                <div>
                  <dt className="text-tinta-3">Endereço IP</dt>
                  <dd className="num font-medium text-tinta">{c.contratoAceitoIp ?? "—"}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-tinta-3">Código de integridade (BLAKE3)</dt>
                  <dd className="num break-all font-mono text-[11px] text-tinta">{c.contratoHash}</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-1.5 text-tinta-3">Este contrato ainda não foi aceito pelo cliente.</p>
            )}
          </section>
        </article>
      </main>
    </div>
  );
}
