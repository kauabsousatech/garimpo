import type { ModeloPronto } from "@/lib/modelos-prontos";
import {
  renderDepoimentos,
  renderFaq,
  renderFinalCta,
  renderNav,
  renderProva,
  RICH_BASE_CSS,
  RICH_FOOT_JS,
  RICH_HEAD_JS,
  WA_HREF,
  WA_ICON,
} from "@/lib/lp-blocos";

export const MODELOS_COMPLETOS: ModeloPronto[] = [
  {
    slug: "garimpo-academia",
    nome: "Academia, Pilates & Personal · aulas e grade (completo)",
    resumo: "Editorial atlético completo em giz quente e verde-floresta: modalidades em bloco escuro, grade de horários, avaliações, FAQ e aula experimental.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f2f1ec;--surface:#e5e3da;--ink:#111312;--muted:#4d5350;--accent:#1a5c3a;--accent-ink:#fff;--accent-soft:#86efac;--dark:#111a15;--dark-ink:#f2f1ec;--dark-muted:rgba(242,241,236,.74);--line:rgba(17,19,18,.13);--nav-bg:rgba(242,241,236,.92);--card-bg:#fff;--r-lg:36px;--r-md:20px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.55 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.04em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:999px;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-out{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn-out:hover{background:var(--surface)}
.hero{padding:48px 0 56px}
.hero-top{display:grid;gap:28px;align-items:end}
.hero-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.hero h1{font-size:clamp(44px,7.2vw,86px);line-height:.94;max-width:13ch}
.hero-side{display:flex;flex-direction:column;gap:18px;max-width:440px}
.hero-side p{font-size:19px;color:var(--muted)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{margin-top:34px;border-radius:26px;overflow:hidden;aspect-ratio:16/9;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(32px,4.6vw,50px);line-height:1;margin-bottom:28px}
.mods{display:grid;gap:16px;margin-top:32px}
.mod{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:28px;transition:background .2s ease}
.mod:hover{background:rgba(255,255,255,.1)}
.mod b{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:14px;color:var(--accent-soft);letter-spacing:.1em;margin-bottom:10px}
.mod h3{font-size:26px;color:#fff;margin-bottom:8px}
.mod p{color:var(--dark-muted);font-size:16px}
.grade{display:grid;gap:16px}
.turno{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px}
.turno span{display:block;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.turno strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:28px;font-variant-numeric:tabular-nums;margin-bottom:8px}
.turno p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-top{grid-template-columns:1.2fr .8fr;gap:48px}
  .mods{grid-template-columns:repeat(3,1fr)}
  .grade{grid-template-columns:repeat(3,1fr)}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#modalidades", "Modalidades"], ["#horarios", "Horários"], ["#avaliacoes", "Avaliações"], ["#duvidas", "Dúvidas"]], "Aula experimental")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-top">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
      </div>
      <div class="hero-side">
        <p>Treino acompanhado de perto, turmas reduzidas e evolução constante em força, mobilidade e disposição.</p>
        ${renderProva(["F", "B", "T"])}
        <div class="hero-actions">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar aula experimental</span></a>
          <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
        </div>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/academia/hero.jpg" alt="Espaço de treino de {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="modalidades">
    <div class="g-band-in">
      <h2 data-r="">Como você treina aqui</h2>
      <p class="g-sub" data-r="">Programas desenhados para constância real — do iniciante ao avançado, sempre com supervisão técnica.</p>
      <div class="mods">
        <article class="mod" data-r="" style="--d:0ms"><b>01</b><h3>Treino personalizado</h3><p>Avaliação inicial completa e periodização ajustada aos seus objetivos, rotina e histórico articular.</p></article>
        <article class="mod" data-r="" style="--d:80ms"><b>02</b><h3>Pilates & mobilidade</h3><p>Sessões em grupos pequenos com foco em postura, controle respiratório e prevenção de dores.</p></article>
        <article class="mod" data-r="" style="--d:160ms"><b>03</b><h3>Força & condicionamento</h3><p>Treinos dinâmicos de 50 minutos com acompanhamento técnico em cada série.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="horarios">
    <div class="wrap">
      <h2 data-r="">Horários por período</h2>
      <div class="grade">
        <div class="turno" data-r="" style="--d:0ms"><span>Manhã</span><strong>06h — 11h</strong><p>Treino funcional, pilates e personal para começar o dia com energia.</p></div>
        <div class="turno" data-r="" style="--d:80ms"><span>Tarde</span><strong>13h — 17h</strong><p>Horários tranquilos para atendimento individual e reabilitação.</p></div>
        <div class="turno" data-r="" style="--d:160ms"><span>Noite</span><strong>17h30 — 21h</strong><p>Turmas de força, condicionamento e pilates após o expediente.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Quem treina aqui, recomenda", [
    { texto: "Ambiente super limpo, professores atentos a cada movimento e turmas pequenas de verdade. Melhor decisão do meu ano.", autor: "Fernanda C.", inicial: "F" },
    { texto: "Comecei no pilates com dor na lombar e em dois meses já voltei a correr sem desconforto.", autor: "Bruno M.", inicial: "B" },
    { texto: "Treino objetivo, pontual e motivador. Fácil reagendar pelo WhatsApp quando preciso.", autor: "Tatiana R.", inicial: "T" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Quer conhecer o espaço e fazer uma aula experimental? Chame no WhatsApp.", "Agendar experimental", [
    ["Posso fazer uma aula experimental antes de fechar plano?", "Sim! Agende sua aula experimental pelo WhatsApp para conhecer os professores e o espaço."],
    ["Preciso ter experiência prévia?", "Não. Adaptamos cargas, aparelhos e intensidade para quem está começando do zero ou voltando a treinar."],
    ["Quantos alunos por turma?", "Trabalhamos com grupos reduzidos para garantir acompanhamento próximo em todos os exercícios."],
  ])}

  ${renderFinalCta({
    titulo: "Comece no seu ritmo hoje",
    sub: "Agende sua aula experimental pelo WhatsApp e conheça o espaço em {{cidade}}.",
    cta: "Agendar aula experimental",
    horario: "Segunda a sexta, 6h às 21h · Sábado, 8h às 13h",
    fundoImg: "/modelos/academia/hero.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Studio Movimento & Forma",
      categoria: "Studio de pilates e personal",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Quirino, 1450, Cambuí, Campinas - SP",
      telefone: "(19) 99740-1180",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "238",
    },
  },
  {
    slug: "garimpo-arquitetura",
    nome: "Arquitetura & Interiores · portfólio editorial (completo)",
    resumo: "Galeria arquitetônica em pedra e terracota: frentes em bloco escuro, etapas de obra, avaliações, FAQ e briefing no WhatsApp.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#f5f3ef;--surface:#eae5dc;--ink:#171614;--muted:#635e56;--accent:#8f4a2e;--accent-ink:#fff;--accent-soft:#e2a88c;--dark:#181614;--dark-ink:#f5f3ef;--dark-muted:rgba(245,243,239,.72);--line:rgba(23,22,20,.12);--nav-bg:rgba(245,243,239,.92);--card-bg:#fff;--r-lg:32px;--r-md:20px;--r-sm:12px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--ink);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:999px;transition:background .18s ease,transform .18s ease}
.btn:hover{background:var(--accent);transform:translateY(-1px)}
.btn-ghost{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn-ghost:hover{background:var(--surface);color:var(--ink)}
.hero{padding:48px 0 56px}
.hero-kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(46px,7.6vw,96px);line-height:.94;max-width:14ch}
.hero-row{margin-top:24px;display:grid;gap:24px;align-items:end}
.hero-row p{max-width:500px;font-size:19px;color:var(--muted)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{margin-top:38px;border-radius:26px;overflow:hidden;aspect-ratio:16/10;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(34px,4.8vw,54px);line-height:1;margin-bottom:32px}
.projetos{display:grid;gap:18px;margin-top:32px}
.proj{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;gap:18px}
.proj-meta{display:flex;justify-content:space-between;gap:12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-soft)}
.proj h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:32px;line-height:1.08;color:#fff}
.proj p{font-size:15px;color:var(--dark-muted)}
.etapas{display:grid;gap:18px}
.etapa{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px}
.etapa span{display:block;font-size:12px;letter-spacing:.14em;color:var(--accent);font-weight:700;margin-bottom:10px}
.etapa h3{font-size:20px;font-weight:600;margin-bottom:6px}
.etapa p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-row{grid-template-columns:1.1fr .9fr;gap:48px}
  .projetos{grid-template-columns:repeat(3,1fr)}
  .etapas{grid-template-columns:repeat(4,1fr)}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#projetos", "Projetos"], ["#processo", "Processo"], ["#avaliacoes", "Clientes"], ["#duvidas", "Dúvidas"]], "Agendar briefing")}
<header class="hero" id="topo">
  <div class="wrap">
    <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
    <h1>{{nome}}</h1>
    <div class="hero-row">
      <div>
        <p>Arquitetura residencial, interiores e acompanhamento de obra com luz natural, materiais atemporais e execução fiel ao projeto.</p>
        <div style="margin-top:18px">${renderProva(["H", "M", "P"])}</div>
      </div>
      <div class="hero-actions" style="justify-content:flex-start">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Conversar no WhatsApp</span></a>
        <a class="btn btn-ghost" href="{{maps_link}}" target="_blank" rel="noopener">Ver escritório</a>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/arquitetura/hero.jpg" alt="Projeto assinado por {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="projetos">
    <div class="g-band-in">
      <h2 data-r="">Frentes de projeto</h2>
      <p class="g-sub" data-r="">Do primeiro croqui ao último acabamento: projetos sob medida pensados para viver bem.</p>
      <div class="projetos">
        <article class="proj" data-r="" style="--d:0ms">
          <div class="proj-meta"><span>Residencial</span><span>120 – 450 m²</span></div>
          <div><h3>Casas e apartamentos</h3><p style="margin-top:10px">Projeto arquitetônico completo, integração de ambientes, marcenaria sob medida e luminotécnico.</p></div>
        </article>
        <article class="proj" data-r="" style="--d:90ms">
          <div class="proj-meta"><span>Comercial</span><span>Clínicas & lojas</span></div>
          <div><h3>Espaços de marca</h3><p style="margin-top:10px">Ambientes pensados para acolher clientes, traduzir posicionamento e otimizar fluxo operacional.</p></div>
        </article>
        <article class="proj" data-r="" style="--d:180ms">
          <div class="proj-meta"><span>Obra</span><span>Chave na mão</span></div>
          <div><h3>Gestão e acompanhamento</h3><p style="margin-top:10px">Compatibilização técnica, visitas programadas e curadoria de fornecedores até a entrega final.</p></div>
        </article>
      </div>
    </div>
  </section>

  <section class="sec" id="processo">
    <div class="wrap">
      <h2 data-r="">Do traço à entrega</h2>
      <div class="etapas">
        <div class="etapa" data-r="" style="--d:0ms"><span>01</span><h3>Briefing</h3><p>Escuta profunda sobre estilo de vida, orçamento e prazo desejado.</p></div>
        <div class="etapa" data-r="" style="--d:70ms"><span>02</span><h3>Estudo 3D</h3><p>Planta otimizada e imagens realistas para aprovar cada escolha.</p></div>
        <div class="etapa" data-r="" style="--d:140ms"><span>03</span><h3>Executivo</h3><p>Detalhamento técnico completo para obra precisa e sem retrabalho.</p></div>
        <div class="etapa" data-r="" style="--d:210ms"><span>04</span><h3>Entrega</h3><p>Acompanhamento próximo até os últimos acabamentos e produção.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("O que nossos clientes contam", [
    { texto: "Transformaram nosso apartamento em um lugar leve, funcional e fiel ao nosso orçamento. Acompanhamento impecável durante toda a obra.", autor: "Helena & Ricardo", inicial: "H" },
    { texto: "O projeto da nossa clínica elevou completamente a percepção dos pacientes. Prazo e detalhamento exemplares.", autor: "Dra. Marina L.", inicial: "M" },
    { texto: "Sensibilidade rara para luz natural e materiais. Cada centímetro foi aproveitado.", autor: "Pedro A.", inicial: "P" },
  ])}

  ${renderFaq("Perguntas frequentes", "Conte brevemente sobre o imóvel ou terreno pelo WhatsApp para agendarmos o briefing inicial.", "Agendar briefing", [
    ["Vocês atendem reformas e construções do zero?", "Sim, atuamos em projetos arquitetônicos completos, reformas residenciais e interiores comerciais."],
    ["Fazem acompanhamento de obra?", "Sim, oferecemos visitas técnicas programadas e gestão completa de fornecedores."],
    ["Atendem fora de {{cidade}}?", "Atendemos {{cidade}}, região e projetos à distância com reuniões online e executivo detalhado."],
  ])}

  ${renderFinalCta({
    titulo: "Vamos tirar seu projeto do papel",
    sub: "Mande uma mensagem no WhatsApp para conversar sobre seu espaço, prazo e próximos passos.",
    cta: "Agendar reunião no WhatsApp",
    horario: "Segunda a sexta, 9h às 18h (com hora marcada)",
    fundoImg: "/modelos/arquitetura/hero.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Atelier Nogueira Arquitetura",
      categoria: "Arquitetura e interiores",
      cidade: "São Paulo, SP",
      endereco: "Rua Mateus Grou, 412, Pinheiros, São Paulo - SP",
      telefone: "(11) 99284-6610",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "94",
    },
  },
  {
    slug: "garimpo-petshop",
    nome: "Veterinária & Pet Shop · clínica e cuidados (completo)",
    resumo: "Clínica acolhedora em creme e azul-petróleo: cuidados em bloco escuro, diferenciais, depoimentos, FAQ e agenda no WhatsApp.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#fcfaf6;--surface:#f1ebe1;--ink:#132a2e;--muted:#4d6468;--accent:#a8521f;--accent-ink:#fff;--accent-soft:#f6b68a;--dark:#12262a;--dark-ink:#fcfaf6;--dark-muted:rgba(252,250,246,.76);--line:rgba(19,42,46,.12);--nav-bg:rgba(252,250,246,.92);--card-bg:#fff;--r-lg:36px;--r-md:22px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.035em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:999px;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.07);transform:translateY(-1px)}
.btn-soft{background:#fff;color:var(--ink);border:1px solid var(--line)}
.hero{padding:48px 0 56px}
.hero-grid{display:grid;gap:36px;align-items:center}
.hero-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.hero h1{font-size:clamp(42px,6.4vw,76px);line-height:.96}
.hero .lead{margin-top:16px;font-size:19px;color:var(--muted);max-width:460px}
.hero-stack{display:flex;flex-direction:column;gap:20px;margin-top:24px}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{border-radius:26px;overflow:hidden;aspect-ratio:4/3;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(30px,4.5vw,48px);margin-bottom:28px}
.care-grid{display:grid;gap:16px;margin-top:32px}
.care{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px}
.care span{display:block;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-soft);margin-bottom:8px}
.care h3{font-size:23px;color:#fff;margin-bottom:8px}
.care p{font-size:15px;color:var(--dark-muted)}
.pilares{display:grid;gap:16px}
.pilar{background:#fff;border:1px solid var(--line);border-radius:18px;padding:24px}
.pilar strong{display:block;font-size:20px;margin-bottom:6px}
.pilar p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-grid{grid-template-columns:1.05fr .95fr;gap:52px}
  .care-grid{grid-template-columns:repeat(2,1fr)}
  .pilares{grid-template-columns:repeat(3,1fr)}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#servicos", "Cuidados"], ["#diferenciais", "Estrutura"], ["#avaliacoes", "Tutores"], ["#duvidas", "Dúvidas"]], "Agendar horário")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Cuidado veterinário tranquilo, vacinação em dia e banho e tosa com carinho real para cães e gatos.</p>
        <div class="hero-stack">
          ${renderProva(["C", "E", "M"], "avaliações de tutores")}
          <div class="hero-actions">
            <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
            <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
          </div>
        </div>
      </div>
      <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/petshop/hero.jpg" alt="Atendimento veterinário em {{nome}}" fetchpriority="high"></div>
    </div>
  </div>
</header>

<main>
  <section class="g-band" id="servicos">
    <div class="g-band-in">
      <h2 data-r="">Cuidados completos em um só lugar</h2>
      <p class="g-sub" data-r="">Atendimento sem pressa, manejo gentil e comunicação transparente com cada tutor.</p>
      <div class="care-grid">
        <article class="care" data-r="" style="--d:0ms"><span>Clínica</span><h3>Consultas e check-up</h3><p>Avaliação detalhada para filhotes, adultos e idosos com explicação clara de cada conduta.</p></article>
        <article class="care" data-r="" style="--d:70ms"><span>Prevenção</span><h3>Vacinação e exames</h3><p>Protocolo vacinal atualizado, vermifugação e exames laboratoriais com acompanhamento próximo.</p></article>
        <article class="care" data-r="" style="--d:140ms"><span>Estética pet</span><h3>Banho e tosa higiênica</h3><p>Produtos suaves, secagem silenciosa e horário marcado para reduzir o estresse na espera.</p></article>
        <article class="care" data-r="" style="--d:210ms"><span>Apoio</span><h3>Orientação nutricional</h3><p>Escolha de alimentação e cuidados específicos para sensibilidades ou pets idosos.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="diferenciais">
    <div class="wrap">
      <h2 data-r="">Por que os tutores confiam</h2>
      <div class="pilares">
        <div class="pilar" data-r="" style="--d:0ms"><strong>Manejo sem estresse</strong><p>Consultórios tranquilos e equipe treinada para acolher pets tímidos ou agitados.</p></div>
        <div class="pilar" data-r="" style="--d:80ms"><strong>Horário marcado</strong><p>Sem espera longa na recepção — mais conforto para cães, gatos e tutores.</p></div>
        <div class="pilar" data-r="" style="--d:160ms"><strong>Retorno pelo WhatsApp</strong><p>Acompanhamento de receitas, vacinas e dúvidas direto no celular.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("O que os tutores dizem", [
    { texto: "Meu cachorro entra abanando o rabo. Equipe super carinhosa, pontual e explica tudo com muita paciência.", autor: "Camila R.", inicial: "C" },
    { texto: "Confio de olhos fechados para consultas e banho. Fácil de marcar pelo WhatsApp e sempre respondem rápido.", autor: "Eduardo S.", inicial: "E" },
    { texto: "Cuidaram da minha gatinha com um carinho incrível. Clínica super limpa e organizada.", autor: "Mariana B.", inicial: "M" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Chame no WhatsApp para ver horários de consulta, vacinação ou banho e tosa.", "Agendar no WhatsApp", [
    ["Vocês atendem cães e gatos?", "Sim! Temos atendimento preparado para cães e gatos com manejo calmo e individual."],
    ["Precisa agendar o banho e tosa?", "Sim, trabalhamos com horário marcado pelo WhatsApp para seu pet não ficar horas esperando."],
    ["Qual o horário de atendimento?", "Segunda a sexta das 8h às 19h e sábado das 8h às 14h."],
  ])}

  ${renderFinalCta({
    titulo: "Cuide de quem te faz feliz",
    sub: "Agende consulta, vacina ou banho pelo WhatsApp com praticidade em {{cidade}}.",
    cta: "Agendar pelo WhatsApp",
    horario: "Segunda a sexta, 8h às 19h · Sábado, 8h às 14h",
    fundoImg: "/modelos/petshop/hero.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Clínica Vet & Pet Aurora",
      categoria: "Clínica veterinária e pet shop",
      cidade: "Campinas, SP",
      endereco: "Av. Norte-Sul, 1680, Cambuí, Campinas - SP",
      telefone: "(19) 99155-4320",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "356",
    },
  },
  {
    slug: "garimpo-estetica-harmonizacao",
    nome: "Estética Avançada · harmonização e dermatologia (completo)",
    resumo: "Editorial boutique escuro em ônix e champanhe: protocolos de luxo, portfólio clínico 3:4, filosofia, avaliações, FAQ e concierge VIP.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#141210;--surface:#1f1c18;--ink:#f3ede4;--muted:#b2a89c;--accent:#c9a679;--accent-ink:#141210;--accent-soft:#e6caa3;--dark:#1c1916;--dark-ink:#f3ede4;--dark-muted:#b2a89c;--line:rgba(243,237,228,.13);--nav-bg:rgba(20,18,16,.9);--card-bg:#1f1c18;--r-lg:32px;--r-md:20px;--r-sm:12px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#141210;text-decoration:none;border-radius:999px;font-size:15px;font-weight:700;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-out{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn-out:hover{background:var(--surface)}
.hero{padding:52px 0 56px;text-align:center}
.kicker{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(46px,7.8vw,96px);line-height:.94;max-width:14ch;margin:0 auto}
.hero .lead{max-width:540px;margin:18px auto 0;font-size:19px;color:var(--muted)}
.hero-prova{display:flex;justify-content:center;margin-top:22px}
.hero-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:26px}
.hero-photo{margin-top:40px;border-radius:26px;overflow:hidden;aspect-ratio:16/9;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(34px,4.8vw,54px);line-height:1;margin-bottom:28px}
.g-band{border:1px solid var(--line)}
.g-final{border:1px solid var(--line)}
.proto-list{border-top:1px solid var(--line);margin-top:28px}
.proto{display:grid;gap:8px;padding:24px 0;border-bottom:1px solid var(--line);transition:border-color .18s ease}
.proto:hover{border-color:rgba(201,166,121,.5)}
.proto h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.1}
.proto p{font-size:15px;color:var(--muted)}
.proto .tag{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:700}
.port-grid{display:grid;gap:20px}
.port-card{margin:0}
.port-frame{border-radius:16px;overflow:hidden;aspect-ratio:3/4;background:var(--surface);border:1px solid var(--line)}
.port-frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.port-card:hover .port-frame img{transform:scale(1.04)}
.port-card figcaption{margin-top:12px;display:flex;flex-direction:column;gap:4px}
.port-card figcaption span{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:600}
.port-card figcaption strong{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:24px;line-height:1.15;color:var(--ink)}
.filosofia{display:grid;gap:32px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:26px;padding:36px 28px}
.filosofia-quote{font-size:clamp(28px,3.6vw,44px);line-height:1.15;font-style:italic}
.filosofia-texto p{color:var(--muted);font-size:17px}
.filosofia-texto p+p{margin-top:14px}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .proto{grid-template-columns:280px 1fr 160px;align-items:baseline;gap:28px}
  .proto .tag{text-align:right}
  .port-grid{grid-template-columns:repeat(3,1fr);gap:24px}
  .filosofia{grid-template-columns:1.05fr .95fr;gap:56px;padding:52px}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#protocolos", "Protocolos"], ["#portfolio", "Portfólio"], ["#avaliacoes", "Pacientes"], ["#duvidas", "Dúvidas"]], "Agendar avaliação")}
<header class="hero" id="topo">
  <div class="wrap">
    <p class="kicker">{{categoria}} · {{cidade}}</p>
    <h1>{{nome}}</h1>
    <p class="lead">Estética avançada orientada por precisão anatômica, bioestímulo inteligente e elegância discreta em cada detalhe.</p>
    <div class="hero-prova">${renderProva(["V", "C", "L"])}</div>
    <div class="hero-actions">
      <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação no WhatsApp</span></a>
      <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Ver localização</a>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/estetica/harmonizacao.jpg" alt="Suíte clínica de {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="protocolos">
    <div class="g-band-in">
      <h2 data-r="">Protocolos assinados</h2>
      <p class="g-sub" data-r="">Indicações individualizadas com insumos certificados e foco absoluto em naturalidade.</p>
      <div class="proto-list">
        <article class="proto" data-r="" style="--d:0ms"><h3>Bioestimuladores de colágeno</h3><p>Firmeza progressiva e qualidade de pele com estímulo natural em face, pescoço e colo.</p><span class="tag">Retorno imediato</span></article>
        <article class="proto" data-r="" style="--d:70ms"><h3>Harmonização facial sutil</h3><p>Planejamento individual respeitando proporções, expressões e identidade de cada paciente.</p><span class="tag">Sob avaliação</span></article>
        <article class="proto" data-r="" style="--d:140ms"><h3>Toxina botulínica preventiva</h3><p>Suavização de linhas dinâmicas preservando a naturalidade do olhar e do sorriso.</p><span class="tag">Sem downtime</span></article>
        <article class="proto" data-r="" style="--d:210ms"><h3>Tecnologias & laser</h3><p>Uniformização de textura, poros e luminosidade com protocolos combinados sob medida.</p><span class="tag">Personalizado</span></article>
      </div>
    </div>
  </section>

  <section class="sec" id="portfolio">
    <div class="wrap">
      <h2 data-r="">Portfólio clínico</h2>
      <div class="port-grid">
        <figure class="port-card" data-r="foto" style="--d:0ms">
          <div class="port-frame"><img src="/modelos/estetica/port-harm-1.jpg" alt="Contorno facial natural em {{nome}}" loading="lazy"></div>
          <figcaption><span>01 · Harmonização</span><strong>Contorno e equilíbrio sutil</strong></figcaption>
        </figure>
        <figure class="port-card" data-r="foto" style="--d:90ms">
          <div class="port-frame"><img src="/modelos/estetica/port-harm-2.jpg" alt="Insumos certificados em {{nome}}" loading="lazy"></div>
          <figcaption><span>02 · Bioestímulo</span><strong>Ativos e precisão clínica</strong></figcaption>
        </figure>
        <figure class="port-card" data-r="foto" style="--d:180ms">
          <div class="port-frame"><img src="/modelos/estetica/port-harm-3.jpg" alt="Qualidade de pele e luminosidade em {{nome}}" loading="lazy"></div>
          <figcaption><span>03 · Qualidade de pele</span><strong>Viço e expressão natural</strong></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="wrap" style="padding-bottom:24px">
    <div class="filosofia">
      <blockquote class="filosofia-quote" data-r="">“O melhor resultado em estética avançada é aquele que devolve descanso e viço sem revelar o procedimento.”</blockquote>
      <div class="filosofia-texto" data-r="" style="--d:90ms">
        <p>Em {{nome}}, cada paciente passa por um mapeamento detalhado antes de qualquer indicação. Trabalhamos com insumos certificados, tempo dedicado e acompanhamento pós-procedimento.</p>
        <p>Atendimento exclusivo com horário marcado em {{cidade}}.</p>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Experiência de quem confia", [
    { texto: "Resultado extremamente natural. Todo mundo disse que eu parecia descansada e iluminada, sem ninguém perceber o procedimento.", autor: "Vanessa M.", inicial: "V" },
    { texto: "Clínica impecável, explicação técnica clara e zero exagero. Me senti segura desde a primeira avaliação.", autor: "Carolina F.", inicial: "C" },
    { texto: "Acompanhamento pós-procedimento atencioso e ambiente super reservado.", autor: "Larissa R.", inicial: "L" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Converse com nossa equipe de concierge pelo WhatsApp para agendar sua avaliação individual.", "Falar com o concierge", [
    ["Como funciona a primeira avaliação?", "Fazemos uma análise facial completa, ouvimos suas prioridades e montamos um plano por etapas sem pressa."],
    ["Posso voltar ao trabalho no mesmo dia?", "Na maioria dos protocolos de bioestímulo e toxina, o retorno às atividades é imediato."],
    ["O atendimento é reservado?", "Sim, trabalhamos exclusivamente com hora marcada para garantir privacidade e conforto."],
  ])}

  ${renderFinalCta({
    titulo: "Agende sua avaliação individual",
    sub: "Atendimento exclusivo em {{cidade}} com planejamento sob medida para sua pele e seus traços.",
    cta: "Agendar pelo WhatsApp",
    horario: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
    fundoImg: "/modelos/estetica/harmonizacao.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Clínica Maison Éclat",
      categoria: "Estética avançada e harmonização",
      cidade: "São Paulo, SP",
      endereco: "Alameda Lorena, 1304, Jardins, São Paulo - SP",
      telefone: "(11) 99412-8830",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "214",
    },
  },
  {
    slug: "garimpo-estetica-spa",
    nome: "Spa Urbano & Bem-Estar · massoterapia e rituais (completo)",
    resumo: "Botânico completo em linho-sálvia e musgo profundo: rituais por duração em bloco escuro, experiência incluída, avaliações, FAQ e reserva.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#f4f5f0;--surface:#e6eadf;--ink:#1c261f;--muted:#525f56;--accent:#3f5a45;--accent-ink:#fff;--accent-soft:#b7d3bc;--dark:#18241c;--dark-ink:#f4f5f0;--dark-muted:rgba(244,245,240,.75);--line:rgba(28,38,31,.12);--nav-bg:rgba(244,245,240,.92);--card-bg:#fff;--r-lg:36px;--r-md:22px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:600;transition:background .18s ease,transform .18s ease}
.btn:hover{background:#2f4634;transform:translateY(-1px)}
.btn-ghost{background:#fff;color:var(--ink);border:1px solid var(--line)}
.hero{padding:48px 0 56px}
.hero-top{display:grid;gap:26px;align-items:end}
.hero-kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:12px}
.hero h1{font-size:clamp(46px,7.4vw,90px);line-height:.95;max-width:12ch}
.hero-side{max-width:440px;display:flex;flex-direction:column;gap:18px}
.hero-side p{font-size:19px;color:var(--muted)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{margin-top:36px;border-radius:26px;overflow:hidden;aspect-ratio:16/9;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(34px,4.5vw,52px);line-height:1;margin-bottom:32px}
.rituais{display:grid;gap:18px;margin-top:32px}
.ritual{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;gap:18px}
.ritual-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-soft);font-weight:600;font-variant-numeric:tabular-nums}
.ritual h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:32px;line-height:1.08;color:#fff}
.ritual p{font-size:15px;color:var(--dark-muted)}
.inclui{display:grid;gap:18px}
.inclui-item{background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px}
.inclui-item strong{display:block;font-size:19px;font-weight:600;margin-bottom:6px}
.inclui-item p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-top{grid-template-columns:1.2fr .8fr;gap:48px}
  .rituais{grid-template-columns:repeat(3,1fr)}
  .inclui{grid-template-columns:repeat(3,1fr)}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#rituais", "Rituais"], ["#experiencia", "Experiência"], ["#avaliacoes", "Avaliações"], ["#duvidas", "Dúvidas"]], "Reservar sessão")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-top">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
      </div>
      <div class="hero-side">
        <p>Uma pausa silenciosa com massoterapia, head spa, aromaterapia e rituais completos de cuidado integral.</p>
        ${renderProva(["J", "P", "S"])}
        <div class="hero-actions">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar no WhatsApp</span></a>
          <a class="btn btn-ghost" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
        </div>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/estetica/spa.jpg" alt="Sala de terapia em {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="rituais">
    <div class="g-band-in">
      <h2 data-r="">Rituais por tempo</h2>
      <p class="g-sub" data-r="">Escolha o tempo da sua pausa — todas as sessões acontecem em salas privativas com aromaterapia.</p>
      <div class="rituais">
        <article class="ritual" data-r="" style="--d:0ms">
          <div class="ritual-top"><span>Pausa breve</span><span>60 min</span></div>
          <div><h3>Massagem relaxante ou drenagem</h3><p style="margin-top:8px">Manobras lentas com óleos vegetais aquecidos para aliviar tensões e restaurar a circulação.</p></div>
        </article>
        <article class="ritual" data-r="" style="--d:90ms">
          <div class="ritual-top"><span>Mais procurado</span><span>90 min</span></div>
          <div><h3>Ritual corpo & head spa</h3><p style="margin-top:8px">Terapia capilar aromática, massagem craniofacial e relaxamento profundo com pedras aquecidas.</p></div>
        </article>
        <article class="ritual" data-r="" style="--d:180ms">
          <div class="ritual-top"><span>Imersão</span><span>Day Spa 3h</span></div>
          <div><h3>Jornada de renovação</h3><p style="margin-top:8px">Escalda-pés botânico, esfoliação suave, massagem completa e cuidado facial revitalizante.</p></div>
        </article>
      </div>
    </div>
  </section>

  <section class="sec" id="experiencia">
    <div class="wrap">
      <h2 data-r="">Incluído em cada visita</h2>
      <div class="inclui">
        <div class="inclui-item" data-r="" style="--d:0ms"><strong>Infusão & escalda-pés</strong><p>Chá artesanal de ervas frescas e água morna aromática para desacelerar antes da terapia.</p></div>
        <div class="inclui-item" data-r="" style="--d:80ms"><strong>Salas privativas</strong><p>Iluminação acolhedora, maca aquecida, trilha serena e silêncio real.</p></div>
        <div class="inclui-item" data-r="" style="--d:160ms"><strong>Vale-presente digital</strong><p>Presenteie alguém especial com um ritual personalizado entregue na hora pelo WhatsApp.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("O que dizem sobre a pausa", [
    { texto: "Parece que você sai da cidade por duas horas. Cheiro maravilhoso, equipe extremamente gentil e o melhor head spa que já fiz.", autor: "Juliana O.", inicial: "J" },
    { texto: "Comprei um Day Spa de presente e depois voltei para mim. Experiência impecável do chá ao último minuto.", autor: "Patrícia N.", inicial: "P" },
    { texto: "Ambiente silencioso e relaxante de verdade. Saí completamente renovada.", autor: "Sofia G.", inicial: "S" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Consulte horários livres ou monte um vale-presente pelo WhatsApp.", "Reservar no WhatsApp", [
    ["Vocês oferecem vale-presente?", "Sim! Montamos o vale-presente digital ou físico com o ritual escolhido e validade flexível."],
    ["Preciso levar alguma roupa específica?", "Não precisa levar nada — fornecemos roupão, toalhas aquecidas e todo o enxoval higienizado."],
    ["Atendem casais?", "Sim, temos opções de rituais para dois sob agendamento prévio pelo WhatsApp."],
  ])}

  ${renderFinalCta({
    titulo: "Reserve seu momento de pausa",
    sub: "Escolha seu ritual pelo WhatsApp e desconecte-se da rotina em {{cidade}}.",
    cta: "Reservar pelo WhatsApp",
    horario: "Terça a sábado, 9h às 20h · Domingo, 10h às 16h",
    fundoImg: "/modelos/estetica/spa.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Kanso Spa Urbano",
      categoria: "Spa e massoterapia",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Silva Teles, 520, Cambuí, Campinas - SP",
      telefone: "(19) 99580-3190",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "284",
    },
  },
  {
    slug: "garimpo-estetica-sobrancelhas",
    nome: "Studio de Beleza · sobrancelhas, cílios e unhas (completo)",
    resumo: "Editorial parisiense em creme-marfim e ameixa-vinho: menu em bloco contrastante, portfólio 3:4, depoimentos, FAQ e agenda.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#fdfbf7;--surface:#f3ece3;--ink:#1f1714;--muted:#65554e;--accent:#6e2c3b;--accent-ink:#fff;--accent-soft:#ebb3be;--dark:#241317;--dark-ink:#fdfbf7;--dark-muted:rgba(253,251,247,.75);--line:rgba(31,23,20,.12);--nav-bg:rgba(253,251,247,.92);--card-bg:#fff;--r-lg:36px;--r-md:22px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.035em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:600;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-soft{background:#fff;color:var(--ink);border:1px solid var(--line)}
.hero{padding:48px 0 56px}
.hero-grid{display:grid;gap:36px;align-items:center}
.hero-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.hero h1{font-size:clamp(42px,6.4vw,78px);line-height:.96}
.hero .lead{margin-top:16px;font-size:19px;color:var(--muted);max-width:450px}
.hero-stack{display:flex;flex-direction:column;gap:20px;margin-top:24px}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{border-radius:26px;overflow:hidden;aspect-ratio:4/3;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(30px,4.5vw,48px);margin-bottom:32px}
.cols{display:grid;gap:40px;margin-top:32px}
.col h3{font-size:22px;color:var(--accent-soft);padding-bottom:12px;border-bottom:1px solid rgba(253,251,247,.2);margin-bottom:16px}
.item{padding:14px 0;border-bottom:1px solid rgba(253,251,247,.12);transition:padding-left .18s ease}
.item:hover{padding-left:6px}
.item-top{display:flex;justify-content:space-between;align-items:baseline;gap:14px;font-weight:600;font-size:17px}
.item-top .val{font-family:"Bricolage",system-ui,sans-serif;color:var(--accent-soft);font-variant-numeric:tabular-nums}
.item p{margin-top:4px;font-size:14px;color:var(--dark-muted)}
.port-grid{display:grid;gap:20px}
.port-item{margin:0}
.port-frame{border-radius:18px;overflow:hidden;aspect-ratio:3/4;background:var(--surface);border:1px solid var(--line)}
.port-frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.port-item:hover .port-frame img{transform:scale(1.04)}
.port-item figcaption{margin-top:12px;font-size:14px;color:var(--muted)}
.port-item figcaption strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:19px;color:var(--ink);margin-bottom:2px}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-grid{grid-template-columns:1.05fr .95fr;gap:52px}
  .cols{grid-template-columns:1fr 1fr;gap:56px}
  .port-grid{grid-template-columns:repeat(3,1fr);gap:24px}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#servicos", "Serviços"], ["#portfolio", "Portfólio"], ["#avaliacoes", "Clientes"], ["#duvidas", "Dúvidas"]], "Agendar horário")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Design de sobrancelhas, cílios e unhas com acabamento impecável, materiais esterilizados e horário pontual.</p>
        <div class="hero-stack">
          ${renderProva(["F", "B", "G"])}
          <div class="hero-actions">
            <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
            <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
          </div>
        </div>
      </div>
      <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/estetica/studio.jpg" alt="Interior do studio {{nome}}" fetchpriority="high"></div>
    </div>
  </div>
</header>

<main>
  <section class="g-band" id="servicos">
    <div class="g-band-in">
      <h2 data-r="">Menu de serviços</h2>
      <p class="g-sub" data-r="">Combine procedimentos no mesmo horário para otimizar sua rotina.</p>
      <div class="cols">
        <div class="col" data-r="" style="--d:0ms">
          <h3>Olhar & sobrancelhas</h3>
          <div class="item"><div class="item-top"><span>Design personalizado</span><span class="val">R$ 65</span></div><p>35 min · mapeamento facial e acabamento na pinça e linha.</p></div>
          <div class="item"><div class="item-top"><span>Brow lamination</span><span class="val">R$ 150</span></div><p>50 min · alinhamento natural, nutrição e efeito cheio.</p></div>
          <div class="item"><div class="item-top"><span>Lash lifting</span><span class="val">R$ 175</span></div><p>60 min · curvatura e coloração nos seus cílios naturais.</p></div>
        </div>
        <div class="col" data-r="" style="--d:90ms">
          <h3>Unhas & beleza</h3>
          <div class="item"><div class="item-top"><span>Esmaltação em gel</span><span class="val">R$ 95</span></div><p>50 min · cutilagem cuidadosa e brilho duradouro.</p></div>
          <div class="item"><div class="item-top"><span>Banho de gel / blindagem</span><span class="val">R$ 130</span></div><p>60 min · reforço natural para unhas mais resistentes.</p></div>
          <div class="item"><div class="item-top"><span>Spa dos pés + pedicure</span><span class="val">R$ 85</span></div><p>45 min · esfoliação, hidratação profunda e acabamento.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec" id="portfolio">
    <div class="wrap">
      <h2 data-r="">Portfólio do studio</h2>
      <div class="port-grid">
        <figure class="port-item" data-r="foto" style="--d:0ms">
          <div class="port-frame"><img src="/modelos/estetica/port-studio-1.jpg" alt="Design e brow lamination em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Sobrancelhas & brow</strong>Alinhamento leve e desenho sob medida.</figcaption>
        </figure>
        <figure class="port-item" data-r="foto" style="--d:90ms">
          <div class="port-frame"><img src="/modelos/estetica/port-studio-2.jpg" alt="Lash lifting natural em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Lash lifting</strong>Curvatura definida nos seus cílios naturais.</figcaption>
        </figure>
        <figure class="port-item" data-r="foto" style="--d:180ms">
          <div class="port-frame"><img src="/modelos/estetica/port-studio-3.jpg" alt="Esmaltação em gel em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Esmaltação em gel</strong>Brilho duradouro e acabamento limpo.</figcaption>
        </figure>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Quem faz, indica", [
    { texto: "Melhor design de sobrancelhas que já fiz. Super delicadas, ambiente lindo e sempre no horário combinado.", autor: "Fernanda L.", inicial: "F" },
    { texto: "Meu lash lifting durou quase dois meses e a esmaltação em gel fica impecável. Atendimento maravilhoso.", autor: "Beatriz M.", inicial: "B" },
    { texto: "Studio super aconchegante, café delicioso e acabamento perfeito nas unhas.", autor: "Gabriela T.", inicial: "G" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Consulte a agenda da semana direto no WhatsApp.", "Ver horários livres", [
    ["Quanto tempo dura o lash lifting?", "Em média de 6 a 8 semanas, acompanhando o ciclo natural dos fios sem precisar de manutenção quinzenal."],
    ["Posso fazer sobrancelha e unhas no mesmo dia?", "Sim! Avise no WhatsApp para reservarmos o combo em sequência."],
    ["Como funciona o reagendamento?", "Basta avisar pelo WhatsApp com 24h de antecedência para ajustarmos sem custo."],
  ])}

  ${renderFinalCta({
    titulo: "Realce sua beleza sem pressa",
    sub: "Garanta seu horário no studio pelo WhatsApp em {{cidade}}.",
    cta: "Agendar pelo WhatsApp",
    horario: "Terça a sexta, 9h às 19h · Sábado, 9h às 17h",
    fundoImg: "/modelos/estetica/studio.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Studio Belle & Co.",
      categoria: "Studio de sobrancelhas e beleza",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Quirino, 920, Cambuí, Campinas - SP",
      telefone: "(19) 99340-7712",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "318",
    },
  },
  {
    slug: "garimpo-nutricao-esportiva",
    nome: "Nutrição Esportiva & Performance · atletas e composição (completo)",
    resumo: "Editorial atlético completo em ardósia e verde-esmeralda: objetivos em bloco escuro, entregas da consulta, avaliações, FAQ e agenda.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f3f4f2;--surface:#e5e9e4;--ink:#121614;--muted:#4d5752;--accent:#166534;--accent-ink:#fff;--accent-soft:#86efac;--dark:#0f1d15;--dark-ink:#f3f4f2;--dark-muted:rgba(243,244,242,.74);--line:rgba(18,22,20,.13);--nav-bg:rgba(243,244,242,.92);--card-bg:#fff;--r-lg:36px;--r-md:20px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.55 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.04em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:999px;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-out{background:#fff;color:var(--ink);border:1px solid var(--line)}
.hero{padding:48px 0 56px}
.hero-top{display:grid;gap:28px;align-items:end}
.hero-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.hero h1{font-size:clamp(42px,7.2vw,84px);line-height:.94;max-width:13ch}
.hero-side{max-width:440px;display:flex;flex-direction:column;gap:18px}
.hero-side p{font-size:19px;color:var(--muted)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{margin-top:34px;border-radius:26px;overflow:hidden;aspect-ratio:16/9;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.metricas{display:grid;gap:16px;padding:0 0 48px}
.met{background:#fff;border:1px solid var(--line);border-radius:20px;padding:24px}
.met strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:24px;color:var(--accent);margin-bottom:4px}
.met p{font-size:15px;color:var(--muted)}
.sec{padding:72px 0}
.sec h2{font-size:clamp(30px,4.5vw,48px);margin-bottom:28px}
.objs{display:grid;gap:16px;margin-top:32px}
.obj{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:26px}
.obj b{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:13px;color:var(--accent-soft);letter-spacing:.1em;margin-bottom:8px}
.obj h3{font-size:23px;color:#fff;margin-bottom:6px}
.obj p{font-size:15px;color:var(--dark-muted)}
.entregas{display:grid;gap:18px}
.entrega{background:#fff;border:1px solid var(--line);border-radius:20px;padding:26px}
.entrega strong{display:block;font-size:20px;margin-bottom:6px}
.entrega p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-top{grid-template-columns:1.2fr .8fr;gap:48px}
  .metricas{grid-template-columns:repeat(3,1fr)}
  .objs{grid-template-columns:repeat(2,1fr)}
  .entregas{grid-template-columns:repeat(3,1fr)}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#objetivos", "Objetivos"], ["#consulta", "A consulta"], ["#avaliacoes", "Resultados"], ["#duvidas", "Dúvidas"]], "Agendar consulta")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-top">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
      </div>
      <div class="hero-side">
        <p>Estratégia alimentar baseada em ciência para performance, hipertrofia, corrida e composição corporal real.</p>
        ${renderProva(["D", "M", "R"])}
        <div class="hero-actions">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
          <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
        </div>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/nutricao/esportiva.jpg" alt="Alimentação de performance por {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<section class="wrap">
  <div class="metricas">
    <div class="met" data-r="" style="--d:0ms"><strong>Bioimpedância</strong><p>Avaliação precisa de massa magra, gordura e evolução real a cada retorno.</p></div>
    <div class="met" data-r="" style="--d:80ms"><strong>Plano no aplicativo</strong><p>Cardápio com substituições práticas, lista de compras e receitas rápidas.</p></div>
    <div class="met" data-r="" style="--d:160ms"><strong>Suporte contínuo</strong><p>Ajustes de pré/pós-treino e dúvidas respondidas durante o acompanhamento.</p></div>
  </div>
</section>

<main>
  <section class="g-band" id="objetivos">
    <div class="g-band-in">
      <h2 data-r="">Para quem é o acompanhamento</h2>
      <p class="g-sub" data-r="">Planos sob medida para quem treina de verdade e busca evolução mensurável sem dietas impossíveis.</p>
      <div class="objs">
        <article class="obj" data-r="" style="--d:0ms"><b>01</b><h3>Hipertrofia e definição</h3><p>Distribuição inteligente de proteínas, carboidratos e suplementação apenas quando necessária.</p></article>
        <article class="obj" data-r="" style="--d:70ms"><b>02</b><h3>Corrida e endurance</h3><p>Periodização nutricional para treinos longos, provas, recuperação e hidratação.</p></article>
        <article class="obj" data-r="" style="--d:140ms"><b>03</b><h3>Emagrecimento sem perda muscular</h3><p>Déficit calórico confortável para preservar força, energia e aderência na semana.</p></article>
        <article class="obj" data-r="" style="--d:210ms"><b>04</b><h3>Exames e saúde metabólica</h3><p>Leitura completa de marcadores laboratoriais integrados ao seu plano alimentar.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="consulta">
    <div class="wrap">
      <h2 data-r="">Como funciona a consulta</h2>
      <div class="entregas">
        <div class="entrega" data-r="" style="--d:0ms"><strong>1. Diagnóstico completo</strong><p>Anamnese de rotina, treinos, sono, exames recentes e composição corporal.</p></div>
        <div class="entrega" data-r="" style="--d:80ms"><strong>2. Plano feito com você</strong><p>Montamos as refeições conforme o que você gosta e consegue preparar no dia a dia.</p></div>
        <div class="entrega" data-r="" style="--d:160ms"><strong>3. Evolução mensurável</strong><p>Metas claras para cada ciclo de 30 a 45 dias, presencial em {{cidade}} ou online.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Resultados de quem acompanha", [
    { texto: "Baixei 6% de gordura mantendo massa muscular e melhorei meu tempo nos 10km. Plano super prático de seguir.", autor: "Daniel S.", inicial: "D" },
    { texto: "Finalmente um nutricionista que adapta a dieta à minha rotina de trabalho e treinos sem passar suplemento à toa.", autor: "Matheus L.", inicial: "M" },
    { texto: "Acompanhamento sério, bioimpedância detalhada e suporte muito rápido no app.", autor: "Renata V.", inicial: "R" },
  ])}

  ${renderFaq("Perguntas frequentes", "Quer saber valores e horários da próxima consulta? Chame no WhatsApp.", "Consultar horários", [
    ["Atende presencial e online?", "Sim! Atendemos no consultório em {{cidade}} (com bioimpedância) e por teleconsulta para todo o Brasil."],
    ["O plano alimentar sai no mesmo dia?", "Construímos a base juntos na consulta e você recebe o plano completo no aplicativo em até 24h."],
    ["Precisa levar exames na primeira consulta?", "Se tiver exames recentes, leve ou envie antes; caso não tenha, solicitamos o que for necessário."],
  ])}

  ${renderFinalCta({
    titulo: "Evolua seus resultados com método",
    sub: "Agende sua consulta presencial em {{cidade}} ou online pelo WhatsApp.",
    cta: "Agendar pelo WhatsApp",
    horario: "Segunda a sexta, 8h às 19h · Sábado, 8h às 12h",
    fundoImg: "/modelos/nutricao/esportiva.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Lucas Ribeiro Nutrição Esportiva",
      categoria: "Nutricionista esportivo",
      cidade: "Campinas, SP",
      endereco: "Av. Norte-Sul, 940, Cambuí, Campinas - SP",
      telefone: "(19) 99402-6618",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "212",
    },
  },
  {
    slug: "garimpo-nutricao-comportamental",
    nome: "Nutrição Comportamental & Mulher · editorial acolhedor (completo)",
    resumo: "Editorial acolhedor completo em creme-aveia e terracota: especialidades em bloco escuro, abordagem gentil, avaliações, FAQ e agenda.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#faf6f0;--surface:#efe7db;--ink:#241c17;--muted:#63554b;--accent:#8c4a32;--accent-ink:#fff;--accent-soft:#eab7a2;--dark:#261a15;--dark-ink:#faf6f0;--dark-muted:rgba(250,246,240,.75);--line:rgba(36,28,23,.12);--nav-bg:rgba(250,246,240,.92);--card-bg:#fff;--r-lg:36px;--r-md:22px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:600;transition:background .18s ease,transform .18s ease}
.btn:hover{background:#733b27;transform:translateY(-1px)}
.btn-soft{background:#fff;color:var(--ink);border:1px solid var(--line)}
.hero{padding:48px 0 56px;text-align:center}
.kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(46px,7.6vw,92px);line-height:.96;max-width:14ch;margin:0 auto}
.hero .lead{max-width:540px;margin:18px auto 0;font-size:19px;color:var(--muted)}
.hero-prova{display:flex;justify-content:center;margin-top:22px}
.hero-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:26px}
.hero-photo{margin-top:40px;border-radius:28px;overflow:hidden;aspect-ratio:16/9;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(34px,4.5vw,52px);line-height:1;margin-bottom:28px}
.areas-grid{display:grid;gap:16px;margin-top:32px}
.area{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:26px}
.area span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-soft);font-weight:600;margin-bottom:8px}
.area h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.1;color:#fff;margin-bottom:8px}
.area p{font-size:15px;color:var(--dark-muted)}
.contraste{display:grid;gap:20px}
.box{background:#fff;border:1px solid var(--line);border-radius:22px;padding:30px}
.box span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.box ul{margin:0;padding-left:18px;display:grid;gap:10px;color:var(--muted);font-size:16px}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .areas-grid{grid-template-columns:repeat(2,1fr)}
  .contraste{grid-template-columns:1fr 1fr;gap:24px}
}
${RICH_BASE_CSS}
</style>
</head>
<body>
${renderNav([["#areas", "Especialidades"], ["#abordagem", "Abordagem"], ["#avaliacoes", "Histórias"], ["#duvidas", "Dúvidas"]], "Agendar consulta")}
<header class="hero" id="topo">
  <div class="wrap">
    <p class="kicker">{{categoria}} · {{cidade}}</p>
    <h1>{{nome}}</h1>
    <p class="lead">Cuidado nutricional leve, gentil e possível na vida real — para fazer as pazes com a comida e cuidar da sua saúde sem culpa.</p>
    <div class="hero-prova">${renderProva(["A", "M", "L"])}</div>
    <div class="hero-actions">
      <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Conversar no WhatsApp</span></a>
      <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Ver consultório</a>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/nutricao/comportamental.jpg" alt="Alimentação acolhedora por {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="areas">
    <div class="g-band-in">
      <h2 data-r="">Áreas de acompanhamento</h2>
      <p class="g-sub" data-r="">Escuta acolhedora e ciência aplicada para cada fase da sua vida, sem terrorismo nutricional.</p>
      <div class="areas-grid">
        <article class="area" data-r="" style="--d:0ms"><span>01 · Equilíbrio</span><h3>Emagrecimento consciente</h3><p>Construção gradual de hábitos alimentares sem restrição severa, respeitando fome, saciedade e prazer à mesa.</p></article>
        <article class="area" data-r="" style="--d:70ms"><span>02 · Ciclo</span><h3>Saúde da mulher & hormônios</h3><p>Suporte nutricional para SOP, endometriose, TPM, energia no dia a dia e exames metabólicos.</p></article>
        <article class="area" data-r="" style="--d:140ms"><span>03 · Bem-estar</span><h3>Intestino & disposição</h3><p>Investigação de desconfortos digestivos, modulação intestinal e estratégias práticas para mais leveza.</p></article>
        <article class="area" data-r="" style="--d:210ms"><span>04 · Fases</span><h3>Gestação & pós-parto</h3><p>Acompanhamento cuidadoso em cada trimestre, amamentação e recuperação nutricional da mãe.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="abordagem">
    <div class="wrap">
      <h2 data-r="">Uma nutrição que cabe na sua rotina</h2>
      <div class="contraste">
        <div class="box" data-r="" style="--d:0ms">
          <span>O que fica de fora</span>
          <ul>
            <li>Cardápios engessados que ignoram sua vida social</li>
            <li>Proibições extremas e terrorismo nutricional</li>
            <li>Promessas rápidas que geram efeito sanfona</li>
          </ul>
        </div>
        <div class="box" data-r="" style="--d:90ms">
          <span>Como trabalhamos juntas</span>
          <ul>
            <li>Escuta sem julgamentos sobre sua rotina e relação com a comida</li>
            <li>Plano flexível com comida de verdade e opções simples</li>
            <li>Autonomia para manter resultados com leveza</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Histórias reais", [
    { texto: "Pela primeira vez consegui seguir um plano alimentar sem sofrimento. Me sinto mais disposta e em paz com a minha rotina.", autor: "Amanda C.", inicial: "A" },
    { texto: "Atendimento humano e sem pressa. Meus exames melhoraram muito e minha relação com a comida mudou completamente.", autor: "Mariana D.", inicial: "M" },
    { texto: "Super acolhedora! Montou opções práticas que realmente funcionam para quem trabalha o dia todo.", autor: "Luísa P.", inicial: "L" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Ficou com alguma dúvida sobre a consulta? Mande uma mensagem no WhatsApp.", "Falar no WhatsApp", [
    ["O atendimento pode ser online?", "Sim, atendemos presencialmente em {{cidade}} e também por vídeo com a mesma qualidade e acompanhamento."],
    ["Qual a duração da primeira consulta?", "Aproximadamente 60 minutos, com tempo calmo para ouvir toda a sua história e rotina."],
    ["Vou precisar comprar alimentos caros ou difíceis?", "De jeito nenhum — montamos o plano com comida de verdade acessível no mercado perto de você."],
  ])}

  ${renderFinalCta({
    titulo: "Cuide de você com leveza",
    sub: "Mande uma mensagem no WhatsApp e agende sua primeira conversa em {{cidade}} ou online.",
    cta: "Agendar pelo WhatsApp",
    horario: "Segunda a sexta, 8h30 às 18h30",
    fundoImg: "/modelos/nutricao/comportamental.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Dra. Clara Mendes Nutrição",
      categoria: "Nutrição comportamental e saúde da mulher",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Silva Teles, 340, Cambuí, Campinas - SP",
      telefone: "(19) 99518-4420",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "178",
    },
  },
];
