# Pilares de Design, Anti-AI Slop, Motion e Acessibilidade (Garimpo)

Referência sob demanda para a skill `criar-modelo`.

## 1. Padrão LP Completa (6 a 8 seções — referência `korely-bento` / `korely-clinica` / `korely-editorial`)
1. Navbar flutuante ou editorial com `{{nome}}`, âncoras e botão WhatsApp.
2. Hero acima da dobra (bento ou split assimétrico com foto forte, prova social `{{nota}}`/`{{avaliacoes}}` no Google e CTA claro).
3. Seção principal de serviços/protocolos em **bloco de contraste** (fundo escuro ou cor profunda da paleta) ou bento grid fotográfico.
4. Portfólio / mosaico fotográfico (3–5 fotos com revelação `clip-path` e hover sutil).
5. Seção "Sobre / Quem atende" ou "Como funciona" com etapas e números reais.
6. Depoimentos com 1 destaque maior + FAQ expansível (`<details>`) com cartão de suporte.
7. CTA final imersivo (fundo contrastante + cards de telefone, `{{maps_link}}` e horário) + rodapé + barra fixa de WhatsApp no mobile.
- *Versão minimalista:* criar apenas quando o usuário pedir explicitamente.

## 2. Regras Anti-AI Slop e Macroestrutura por Nicho
- **Zero "eyebrow spam":** no máximo 1 eyebrow/chip a cada 3 seções; nunca pill acima de todo `h2`.
- **Sem paleta clichê de IA:** proibido gradiente roxo/azul neon, dark mode genérico com glow ou `shadow-lg` pesado em todos os cards.
- **Sem zigue-zague repetitivo:** nunca 3 blocos seguidos alternando imagem esquerda/direita.
- **1 sistema visual por modelo:** 1 paleta coerente, 1 escala de `border-radius`, bordas sutis `1px solid`, `text-wrap: balance` em `h1`/`h2`, `letter-spacing: -0.03em` a `-0.045em` em títulos grandes. Testar nomes brasileiros longos na navbar e no `h1`.
- **Arquitetura própria por nicho:**
  - *Gastronomia:* cardápio editorial tipográfico com linhas pontilhadas + galeria de pratos/ambiente.
  - *Barbearia/Salão:* tabela de serviços com duração e valor + portfólio + avaliações.
  - *Serviços técnicos/Oficina:* checklist numerado + etapas transparentes + prova social + CTA direto.
  - *Estética/Saúde/Nutrição:* bento grid ou protocolos em `<details>` + portfólio + sobre + FAQ + CTA imersivo.

## 3. Scroll, 3D e Motion (HTML Autocontido vs. React/Next.js)
- **HTML autocontido:** CSS Scroll-Driven (`@supports (animation-timeline: scroll())` / `view()`), paralaxe sutil (`mv-paralaxe`), `position: sticky`, entradas escalonadas (`--d: 0ms, 80ms, 160ms`) via `IntersectionObserver`, transições `150ms–220ms` animando só `transform`, `opacity`, `clip-path` e `scroll-behavior: smooth`.
- **React/Next.js sob medida:** `gsap` (`ScrollTrigger`), `lenis`, `motion`, `react-three-fiber` + ativos `.glb` leves quando pedido, sempre com fallback estático para mobile fraco.
- **Acessibilidade:** `@media (prefers-reduced-motion: reduce)` desligando animações, paralaxe e rolagem suave.

## 4. Checklist Mobile-First e WCAG AA
- Contraste mínimo **WCAG AA** (4.5:1 texto normal, 3:1 texto grande/botões).
- Alvos de toque ≥ **`44px`** em links, botões e `<summary>`.
- Barra inferior fixa de WhatsApp no mobile com `padding-bottom: calc(10px + env(safe-area-inset-bottom))`.
- Zero overflow horizontal (`overflow-x: clip` apenas como proteção, nunca para esconder quebra).
