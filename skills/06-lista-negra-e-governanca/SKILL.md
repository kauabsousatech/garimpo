---
name: 06-lista-negra-e-governanca
description: Controle obrigatório de segurança e qualidade da operação comercial: Modo Revisão Obrigatório, Rascunho Aprovado = Texto Enviado, Lista Negra de Jargões, Lista Negra definitiva de contatos (cross-channel), respeito a erros 409, filtro de bots e autópsia pós-perda. Use antes de qualquer rascunho/envio.
---

# 06. Lista Negra, Anti-Jargão e Governança

Trava inegociável da operação. **Nenhuma abordagem, resposta ou follow-up pode violar estas ordens.**

## Referência sob demanda
- Ler `references/lista-jargoes-e-parametros.md` para a lista completa de 35+ expressões banidas, tabela de substituição e YAML de parâmetros da operação.

## ORDEM 1 — Lista Negra de Jargões e Vícios de IA
Antes de exibir ou enviar qualquer rascunho, varra o texto contra `references/lista-jargoes-e-parametros.md`:
- Proibidos clichês de marketing (`alavancar`, `transformação digital`, `sinergia`, `solução inovadora`, `escalar resultados`, etc.), aberturas de telemarketing (`espero que esteja tudo ótimo`, `posso te fazer uma pergunta rápida`, `me chamo X da Y`), escassez falsa (`só hoje`, `últimas vagas`), travessão longo (`—`) no WhatsApp, negrito/emoji excessivo e textão > 3 linhas na abertura.
- Achou qualquer termo banido → **corte e reescreva** em português de conversa real.

## ORDEM 1.1 — Modo Revisão Obrigatório & Rascunho Aprovado é o Texto Enviado
- **Nenhum envio automático** sem aprovação explícita do operador.
- **Edição do usuário vence:** envie exatamente a versão editada pelo operador, sem variação silenciosa de palavra, preço, prazo ou promessa.
- **Varredura pós-edição:** rode a Lista Negra no texto final; se a edição criar jargão banido, promessa impossível, link ou preço na 1ª mensagem, **não envie** — aponte a linha e peça decisão do operador.

## ORDEM 2 — Lista Negra de Contatos (`LISTA_NEGRA` — Cross-Channel)
Bloqueie **imediatamente e para sempre** em todos os canais (nunca contorne por outro número/conta) quando o contato:
1. Pediu para sair (*"me tira da lista"*, *"para de mandar mensagem"*, *"descadastrar"*).
2. Disse **"não" definitivo** (*"não tenho interesse"*, *"já temos quem faça"*).
3. Demonstrou irritação, ameaçou denúncia ou bloqueou o canal.
4. É concorrente direto, cliente ativo ou bloqueado manualmente.
- **Sempre valide** telefone, e-mail, domínio e perfil contra a Lista Negra antes de disparar ou fazer follow-up.

## ORDEM 3 — Higiene de Fila, Bots e Erros `409`
- **Respeite `409`:** conflito de envio/estado retornado pela API **bloqueia o disparo** — nunca force retry cego.
- **Inválidos/bounces:** saem da fila imediatamente (zero loop).
- **Filtro de bots/URA:** menu numérico, saudação automática e *Out of Office* não são resposta humana.
- **Anti-rajada:** respeite janela (`08h–19h59`) e limites diários configurados.

## ORDEM 4 — Autópsia Pós-Perda (4 Perguntas)
Após perda relevante, registre: (1) canal/etapa onde travou, (2) frase exata de atrito, (3) falha de qualificação/Anti-ICP, (4) ajuste no playbook.
