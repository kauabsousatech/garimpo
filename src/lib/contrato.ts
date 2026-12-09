import { blake3Hex } from "@/lib/blake3";
import { brl } from "@/lib/etapas";

export type ConfigContrato = {
  ativoPadrao: boolean;
  empresa: string;
  documento: string;
  whatsapp: string;
  email: string;
  cidade: string;
  prazoDias: number;
  /** Centavos. 0 = não propor mensalidade por padrão. */
  valorMensalPadrao: number;
  alteracoesMes: number;
  modelo: string;
};

export const MODELO_CONTRATO_PADRAO = `CONTRATO DE CRIAÇÃO DE LANDING PAGE E MANUTENÇÃO

CONTRATADA: {{empresa}}, CPF/CNPJ {{documento_empresa}}, WhatsApp {{whatsapp_empresa}}, e-mail {{email_empresa}}.
CONTRATANTE: {{cliente}}, CPF/CNPJ {{documento_cliente}}.

1. OBJETO E ENTREGA DA LANDING PAGE (LP)
1.1. A CONTRATADA desenvolverá e publicará 1 (uma) Landing Page para o negócio do CONTRATANTE ({{titulo}}), baseada na prévia visual apresentada, contendo apresentação do negócio, serviços/produtos, informações de contato e botão direto para WhatsApp.
1.2. Prazo de entrega: até {{prazo_dias}} dias úteis após a confirmação do pagamento e o envio dos materiais pelo CONTRATANTE (logotipo, fotos, textos ou informações essenciais). Caso o envio de materiais atrase, o prazo fica pausado até o recebimento.
1.3. Ajustes inclusos: estão inclusas até 2 (duas) rodadas de revisão (alteração de textos, fotos, cores e links) solicitadas em até 7 dias após a entrega. Novas páginas, sistemas, identidade visual do zero ou refações fora do escopo serão orçadas à parte.

2. VALORES E FORMA DE PAGAMENTO
2.1. Criação da Landing Page (pagamento único): {{valor_lp}}.
2.2. Plano Mensal de Hospedagem e Manutenção (opcional): {{bloco_mensalidade}}

3. DOMÍNIO, HOSPEDAGEM E PROPRIEDADE
3.1. Domínio (ex.: suaempresa.com.br): o registro e a titularidade pertencem integralmente ao CONTRATANTE (registrado em seu CPF/CNPJ), que é responsável pela taxa anual de renovação junto ao registrador (ex.: Registro.br). A CONTRATADA poderá atuar como contato técnico apenas para configurar o DNS.
3.2. Propriedade do site: após o pagamento integral do valor da LP (cláusula 2.1), os arquivos da página pertencem ao CONTRATANTE.
3.3. Hospedagem: com plano mensal ativo, a hospedagem, certificado SSL e disponibilidade ficam sob gestão da CONTRATADA. Sem plano mensal (ou após cancelamento), a CONTRATADA entregará os arquivos estáticos da LP em até 5 dias úteis para que o CONTRATANTE hospede onde preferir.

4. PLANO MENSAL DE MANUTENÇÃO (QUANDO CONTRATADO)
4.1. Inclui hospedagem ativa, certificado SSL, monitoramento técnico e até {{alteracoes_mes}} pequenas atualizações por mês (troca de telefone, endereço, preços, banners, fotos ou textos — não acumuláveis).
4.2. Sem fidelidade: o CONTRATANTE pode cancelar a qualquer momento, sem multa, avisando pelo WhatsApp ou e-mail com 15 dias de antecedência do próximo vencimento. O serviço permanece ativo até o fim do período já pago.
4.3. Atraso: inadimplência superior a 15 dias autoriza a suspensão temporária da hospedagem e do suporte até regularização. Os arquivos permanecem guardados por até 30 dias após a suspensão.

5. RESPONSABILIDADES E GARANTIAS
5.1. O CONTRATANTE é responsável pela veracidade das informações, preços e direitos de uso das imagens e marcas enviadas para publicação.
5.2. A CONTRATADA entrega a página funcional e otimizada para celular, mas não garante volume mínimo de contatos ou vendas, que dependem de tráfego, oferta e atendimento do CONTRATANTE.
5.3. Garantia técnica: eventuais falhas técnicas na página entregue serão corrigidas sem custo por 90 dias após a publicação, desde que o código não tenha sido alterado por terceiros.

6. CANCELAMENTO, ARREPENDIMENTO E COMPROVAÇÃO DE ENTREGA
6.1. Direito de arrependimento: conforme o Art. 49 do Código de Defesa do Consumidor, o CONTRATANTE pode desistir da contratação em até 7 (sete) dias corridos a partir do pagamento, com reembolso integral.
6.2. Prova de entrega: a publicação da página no endereço combinado, os registros de aprovação pelo WhatsApp e este termo aceito eletronicamente constituem comprovação plena da prestação do serviço para todos os fins legais e bancários.

7. ACEITE ELETRÔNICO E FORO
7.1. As partes reconhecem a validade jurídica deste contrato mediante aceite eletrônico (clique de confirmação neste link), nos termos da Lei nº 14.063/2020.
7.2. Fica eleito o foro da comarca de {{cidade_empresa}} para dirimir eventuais dúvidas, ressalvado o foro do domicílio do consumidor quando aplicável por lei.`;

export const CONTRATO_PADRAO: ConfigContrato = {
  ativoPadrao: true,
  empresa: "",
  documento: "",
  whatsapp: "",
  email: "",
  cidade: "",
  prazoDias: 3,
  valorMensalPadrao: 9700,
  alteracoesMes: 3,
  modelo: MODELO_CONTRATO_PADRAO,
};

export function limparDocumento(doc: string): string {
  return doc.replace(/\D/g, "");
}

export function documentoValido(doc: string): boolean {
  const d = limparDocumento(doc);
  if (d.length !== 11 && d.length !== 14) return false;
  if (/^(\d)\1+$/.test(d)) return false;
  return true;
}

export function formatarDocumento(doc: string): string {
  const d = limparDocumento(doc);
  if (d.length === 11) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  if (d.length === 14) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  return doc.trim();
}

export type DadosRenderContrato = {
  config: ConfigContrato;
  titulo: string;
  valorCentavos: number;
  mensalidadeCentavos?: number | null;
  incluiMensalidade?: boolean;
  prazoDias?: number | null;
  clienteNome?: string | null;
  clienteDoc?: string | null;
};

export function renderizarContrato(d: DadosRenderContrato): string {
  const cfg = d.config;
  const mensal = d.mensalidadeCentavos ?? 0;
  const blocoMensalidade =
    mensal > 0
      ? d.incluiMensalidade
        ? `${brl(mensal)}/mês — CONTRATADO neste aceite (sem fidelidade).`
        : `${brl(mensal)}/mês — opcional (não incluído neste aceite; pode ser ativado posteriormente).`
      : "Não incluído nesta proposta.";

  const mapa: Record<string, string> = {
    empresa: cfg.empresa || "[Nome da Contratada]",
    documento_empresa: cfg.documento ? formatarDocumento(cfg.documento) : "[CPF/CNPJ da Contratada]",
    whatsapp_empresa: cfg.whatsapp || "[WhatsApp da Contratada]",
    email_empresa: cfg.email || "[E-mail da Contratada]",
    cidade_empresa: cfg.cidade || "[Cidade/UF]",
    cliente: d.clienteNome?.trim() || "[Nome do Contratante]",
    documento_cliente: d.clienteDoc?.trim() ? formatarDocumento(d.clienteDoc) : "[CPF/CNPJ do Contratante]",
    titulo: d.titulo,
    valor_lp: brl(d.valorCentavos),
    valor_mensal: mensal > 0 ? `${brl(mensal)}/mês` : "não contratado",
    bloco_mensalidade: blocoMensalidade,
    prazo_dias: String(d.prazoDias || cfg.prazoDias || 3),
    alteracoes_mes: String(cfg.alteracoesMes || 3),
  };

  const base = cfg.modelo?.trim() || MODELO_CONTRATO_PADRAO;
  return base.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, k: string) => mapa[k.toLowerCase()] ?? `{{${k}}}`);
}

export function hashContrato(texto: string, nome: string, doc: string, dataIso: string): string {
  const payload = `${texto}\n---\n${nome}\n${doc}\n${dataIso}`;
  return blake3Hex(new TextEncoder().encode(payload));
}
