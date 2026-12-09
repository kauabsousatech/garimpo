---
name: criar-modelo
description: Cria ou refina landing pages e modelos de prévia HTML autocontidos para o Garimpo (src/lib/modelos-prontos.ts e src/lib/modelos-extras.ts) sem estética genérica de IA, integrando direção de arte, motion, acessibilidade e verificação visual real em 390px e 1440px.
---

# Criar Modelo de Prévia e Landing Pages (Garimpo)

Skill exclusiva para **agentes de código** (Sableye / Espeon) criarem e refinarem prévias HTML em `src/lib/modelos-prontos.ts` e `src/lib/modelos-extras.ts`.

## Referências sob demanda
- `.agents/referencias-design/INDEX.md` — escolha **1 único `<slug>`** adequado ao nicho e leia apenas `<slug>.md`.
- `references/pilares-design-e-motion.md` — padrão LP completa (6–8 seções), regras Anti-AI Slop por nicho, scroll/3D, motion, ativos `.webp` e checklist mobile/WCAG AA.

## 1. Contrato técnico obrigatório
- **HTML autocontido:** `<!DOCTYPE html>`, `<style>` inline, `<script>` mínimo opcional, zero CDN obrigatória.
- **Variáveis (`src/lib/modelos.ts`):** `{{nome}}`, `{{cidade}}`, `{{categoria}}`, `{{endereco}}`, `{{telefone}}`, `{{whatsapp_link}}`, `{{tel_link}}`, `{{nota}}`, `{{nota_numero}}`, `{{avaliacoes}}`, `{{maps_link}}`, `{{instagram}}`, `{{instagram_link}}`, `{{facebook}}`, `{{facebook_link}}`, `{{iniciais}}`, `{{ano}}`. Ocultar redes sociais com `href=""` via CSS; nunca deixar nome fictício fixo no HTML.
- **Fontes locais (`public/modelos/`):** `/modelos/editorial/instrument-serif.woff2` (+ `-italico`), `/modelos/editorial/inter-tight.woff2`, `/modelos/clinica/jakarta.woff2`, `/modelos/bento/bricolage.woff2`.
- **Conversão local:** CTA principal para `{{whatsapp_link}}` (acima da dobra + barra fixa no mobile) + links `{{maps_link}}` e `{{tel_link}}`.

## 2. Fluxo obrigatório (4 passos)
1. **Briefing de direção de arte (4 linhas):** escolher **1 `<slug>`** em `.agents/referencias-design/INDEX.md` e ler somente `<slug>.md`; definir nicho, paleta (contraste WCAG AA), par tipográfico local e macroestrutura própria do nicho. Se houver Figma, ler antes.
2. **Ativos:** imagens/texturas coerentes em `.webp` dentro de `public/modelos/<slug>/` (`fetchpriority="high"` no hero, `loading="lazy"` abaixo da dobra).
3. **Implementação:** HTML autocontido com `{{variaveis}}` válidas, objeto `exemplo` realista em pt-BR, registrado em `src/lib/modelos-extras.ts` (exportado em `modelos-prontos.ts`; `semente.ts` registra novos slugs). Para LP React/Next.js dedicada, usar stack motion/3D com `prefers-reduced-motion`.
4. **Gate técnico e visual (antes de fechar):**
   - Rodar `npx tsc --noEmit`.
   - Verificar que nenhuma `{{variavel}}` crua vazou e nenhuma CDN externa foi usada.
   - Capturar screenshots reais em **mobile (`390px`)** e **desktop (`1440px`)** (ex.: `/ver-modelo/[id]`), checando dobra inicial, nomes longos, contraste AA, barra fixa de WhatsApp e zero overflow horizontal.
   - Submeter os screenshots + `<slug>` de referência para revisão visual do **Delphox**.
