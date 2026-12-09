---
name: 09-link-pagamento-e-contrato
description: Novo fluxo de fechamento com link único (/pagar/{token}), aceite eletrônico de contrato (LP + proposta opcional de manutenção mensal) e pagamento via Pix ou gateway.
---

# 09. Link de Pagamento e Contrato Digital

Quando um lead fechar a compra de uma Landing Page (LP), o fechamento agora acontece em **um único link** (`/pagar/{token}`) que junta **contrato eletrônico + pagamento** na mesma página.

## Como funciona para o cliente
1. O agente cria a cobrança via `POST /api/v1/cobrancas` e envia o `link` devolvido no WhatsApp.
2. Ao abrir o link no celular:
   - **Etapa 1 — Contrato enxuto:** o cliente lê o contrato já preenchido com os dados da contratada, valor da LP, prazo de entrega e opção (opcional, sem fidelidade) de incluir a **manutenção e hospedagem mensal**.
   - Ele informa **Nome completo / Razão social** e **CPF ou CNPJ**, marca que leu e concorda e clica em **"Aceitar contrato e ver pagamento"**.
   - O sistema grava automaticamente: texto congelado, nome, CPF/CNPJ, data/hora, IP, user-agent e **hash BLAKE3** (assinatura eletrônica simples — Lei 14.063/2020), e registra um evento na ficha do negócio.
   - **Etapa 2 — Pagamento liberado na hora:** na mesma tela aparece o **QR Code Pix + Copia e Cola** (ou cartão/gateway, conforme o provedor ativo).
   - **Via em PDF:** após o aceite, o cliente (e o dono) pode abrir `/pagar/{token}/contrato` e salvar/imprimir a via com o selo de aceite.

## Como gerar pela API (`POST /api/v1/cobrancas`)
Todos os valores monetários são em **centavos** (`Int`).

```json
{
  "titulo": "Landing Page Profissional",
  "valor": 49700,
  "negocioId": "<id_do_negocio>",
  "nomeCliente": "Clínica Exemplo",
  "descricao": "Criação e publicação de 1 Landing Page baseada na prévia aprovada.",
  "validadeDias": 7,
  "contratoAtivo": true,
  "contratoMensalidade": 9700,
  "contratoPrazoDias": 3
}
```

- `contratoAtivo`, `contratoMensalidade` e `contratoPrazoDias` são **opcionais**: se omitidos, o sistema usa o padrão configurado pelo dono em `/conta` → **Contrato dos clientes**.
- Para **não** propor mensalidade numa cobrança específica, envie `"contratoMensalidade": 0`.
- A resposta devolve `link` (`/pagar/{token}`) e `linkContrato` (`/pagar/{token}/contrato`).

## O que explicar ao cliente no WhatsApp (sem juridiquês)
- **Um link só:** *"Te mandei o link abaixo. Nele você confirma rapidinho o contrato (nome e CPF/CNPJ) e na mesma hora já libera o Pix."*
- **Domínio:** sempre fica registrado no CPF/CNPJ do próprio cliente (ele é o dono definitivo).
- **Manutenção mensal:** é **100% opcional e sem fidelidade** — na própria tela do contrato o cliente pode marcar se quer incluir hospedagem + atualizações mensais ou ficar só com a LP.
- **Pix direto (sem taxa):** depois de pagar o Pix, peça para mandar o comprovante aqui no WhatsApp (o dono confirma no painel e o negócio muda para `FECHADO`).
- **Se o cliente pedir parcelado:** avise o dono (ou gere pelo provedor de cartão configurado, como Mercado Pago/Asaas).

## Acompanhar aceite e pagamento
- `GET /api/v1/cobrancas?negocioId=<id>` retorna:
  - `contratoAtivo`, `contratoAceitoEm`, `contratoAceitoNome`, `contratoAceitoDoc`, `contratoIncluiMensal`, `contratoHash`
  - `status`: `ABERTA`, `PENDENTE`, `PAGA`, `CANCELADA`, `EXPIRADA`
  - `link` e `linkContrato`
- Se `contratoAceitoEm` já estiver preenchido mas `status` ainda for `ABERTA`, o cliente já assinou o contrato e falta apenas concluir/enviar o comprovante do Pix — faça um follow-up leve e objetivo.
