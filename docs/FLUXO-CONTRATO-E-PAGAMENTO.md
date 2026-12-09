# Fluxo de Link de Pagamento e Contrato Digital (Garimpo)

Documento de referência para agentes (OpenBot / operadores via `/api/v1`) e operação humana sobre o novo fluxo de fechamento.

## Resumo das atualizações
1. **Contrato eletrônico integrado ao checkout (`/pagar/{token}`):**
   - Antes de liberar o QR Code Pix (ou cartão no Mercado Pago/Asaas), o cliente revisa o contrato enxuto preenchido automaticamente, pode optar por incluir a **manutenção e hospedagem mensal** (opcional e sem fidelidade), preenche **Nome completo / Razão social** + **CPF/CNPJ** e confirma o aceite.
   - O aceite grava no banco: texto congelado, nome, CPF/CNPJ formatado, data/hora, IP (`cf-connecting-ip` / `x-forwarded-for`), user-agent e **hash BLAKE3** (validade de assinatura eletrônica simples pela Lei nº 14.063/2020), além de registrar um evento na linha do tempo do `Negocio`.
2. **Via imprimível / PDF (`/pagar/{token}/contrato`):**
   - Disponível tanto para o cliente quanto no painel `/cobrancas`, contendo o texto completo + selo de aceite eletrônico + botão **Imprimir / Salvar PDF**.
3. **Configuração central em `/conta` → Sistema → Contrato dos clientes:**
   - Dados da contratada, prazo padrão (dias úteis), mensalidade padrão proposta (R\$/mês), alterações inclusas/mês e texto editável do modelo com variáveis (`{{empresa}}`, `{{cliente}}`, `{{valor_lp}}`, `{{bloco_mensalidade}}`, etc.).
4. **Exposição pública local via Cloudflare Tunnel:**
   - Quando rodando localmente na porta `3000`, o túnel `cloudflared tunnel --url http://localhost:3000` gera uma URL HTTPS (`https://*.trycloudflare.com`) que deve estar salva em **`/conta` → Sistema → Nome e endereço → Endereço público** para que todos os `link` gerados pela API e pelo painel funcionem no celular do cliente.

## Contrato da API (`/api/v1/cobrancas`)
- **`POST /api/v1/cobrancas`** aceita (valores em centavos):
  - `titulo` *(obrigatório)*
  - `valor` *(obrigatório, centavos, mín. 100)*
  - `negocioId`, `nomeCliente`, `email`, `descricao`, `validadeDias` *(opcionais)*
  - `contratoAtivo` *(boolean, opcional — padrão vem de `/conta`)*
  - `contratoMensalidade` *(int centavos, opcional — `0` desativa proposta mensal)*
  - `contratoPrazoDias` *(int dias úteis, opcional)*
- **Retorno:** inclui `link` (`/pagar/{token}`), `linkContrato` (`/pagar/{token}/contrato`) e os campos `contratoAtivo`, `contratoMensalidade`, `contratoPrazoDias`.
- **`GET /api/v1/cobrancas`** retorna todas as cobranças com status de pagamento e campos de aceite (`contratoAceitoEm`, `contratoAceitoNome`, `contratoAceitoDoc`, `contratoIncluiMensal`, `contratoHash`, `link`, `linkContrato`).

## Regras para os agentes na conversa
- Envie apenas o `link` de `/pagar/{token}` (não precisa mandar contrato separado).
- Deixe claro que:
  - o domínio sempre fica no CPF/CNPJ do cliente;
  - a manutenção mensal é opcional e sem fidelidade;
  - após aceitar o contrato na tela, o Pix já aparece na hora.
- Se `contratoAceitoEm != null` e `status == "ABERTA"`, o cliente já aceitou o contrato mas ainda não finalizou o pagamento (bom ponto para um lembrete curto pedindo o comprovante do Pix).

> A mesma orientação também está disponível como skill em [skills/09-link-pagamento-e-contrato/SKILL.md](../skills/09-link-pagamento-e-contrato/SKILL.md) e sincronizável via `/api/v1/skills`.
