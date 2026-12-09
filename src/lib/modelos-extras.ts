import type { ModeloPronto } from "@/lib/modelos-prontos";
import { MODELOS_COMPLETOS } from "@/lib/modelos-completos";
import { MODELOS_EDITORIAL } from "@/lib/modelos-editorial";
import {
  MIN_REDES_CSS,
  renderDepoimentos,
  renderFaq,
  renderFinalCta,
  renderNav,
  renderProva,
  renderRedesMin,
  RICH_BASE_CSS,
  RICH_FOOT_JS,
  RICH_HEAD_JS,
  WA_HREF,
  WA_ICON,
} from "@/lib/lp-blocos";

const MOTION_CSS = `
.js [data-r]{opacity:0;transform:translateY(20px);transition:opacity .7s cubic-bezier(.2,.7,.2,1) var(--d,0ms),transform .8s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.js [data-r=foto]{opacity:1;transform:none;clip-path:inset(6% 4% 6% 4% round 12px);transition:clip-path 1s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.js [data-r].in{opacity:1;transform:none}
.js [data-r=foto].in{clip-path:inset(0 0 0 0 round 0)}
@supports (animation-timeline:view()){
@keyframes mv-par{from{transform:scale(1.08) translateY(-4%)}to{transform:scale(1.08) translateY(4%)}}
.mv-par{animation:mv-par linear both;animation-timeline:view()}
}
@media(prefers-reduced-motion:reduce){
html{scroll-behavior:auto!important}
.js [data-r]{opacity:1!important;transform:none!important;clip-path:none!important;transition:none!important}
.mv-par{animation:none!important}
*{transition:none!important}
}`;

const MOTION_HEAD = `<script>document.documentElement.classList.add("js")</script>`;

const MOTION_JS = `<script>(()=>{const els=[...document.querySelectorAll("[data-r]")];if(!els.length)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;e.target.classList.add("in");io.unobserve(e.target)}},{rootMargin:"0px 0px -6% 0px",threshold:.08});els.forEach(e=>io.observe(e));setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.05)e.classList.add("in")}),120)})()</script>`;

export const MODELOS_EXTRAS: ModeloPronto[] = [
  {
    slug: "garimpo-gastronomia",
    nome: "Gastronomia · restaurante, café e bistrô (completo)",
    resumo: "Editorial gastronômico completo em papel quente e vinho-terracota: menu em bloco escuro, diferenciais, avaliações, FAQ e reserva.",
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
:root{--bg:#f6f1e7;--surface:#ece4d5;--ink:#1b1815;--muted:#5c5349;--accent:#8b3a2b;--accent-ink:#fff;--accent-soft:#e8a798;--dark:#1c1613;--dark-ink:#f6f1e7;--dark-muted:rgba(246,241,231,.72);--line:rgba(27,24,21,.13);--nav-bg:rgba(246,241,231,.9);--card-bg:#fff;--r-lg:36px;--r-md:22px;--r-sm:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:999px;transition:background .18s ease,transform .18s ease}
.btn:hover{background:#732e21;transform:translateY(-1px)}
.btn-ghost{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn-ghost:hover{background:var(--surface)}
.hero{padding:44px 0 56px}
.hero-grid{display:grid;gap:34px;align-items:center}
.hero-kicker{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(46px,7.2vw,88px);line-height:.95;letter-spacing:-.02em}
.hero .sub{max-width:480px;margin-top:18px;font-size:19px;color:var(--muted)}
.hero-stack{display:flex;flex-direction:column;gap:20px;margin-top:24px}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{border-radius:28px;overflow:hidden;aspect-ratio:4/3;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.exp-grid{display:grid;gap:16px;padding:24px 0 48px}
.exp{background:#fff;border:1px solid var(--line);border-radius:20px;padding:24px}
.exp b{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:8px}
.exp h3{font-size:28px;line-height:1.1;margin-bottom:6px}
.exp p{font-size:15px;color:var(--muted)}
.sec{padding:72px 0}
.sec h2{font-size:clamp(36px,4.8vw,56px);line-height:1}
.menu-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:40px}
.menu-grid{display:grid;gap:40px}
.menu-col h3{font-size:30px;font-style:italic;color:var(--accent-soft);padding-bottom:12px;border-bottom:1px solid rgba(246,241,231,.16);margin-bottom:20px}
.dish{padding:14px 0;border-bottom:1px solid rgba(246,241,231,.12)}
.dish-top{display:flex;align-items:baseline;gap:12px;font-weight:600;font-size:17px}
.dish-top .dots{flex:1;border-bottom:1px dotted rgba(246,241,231,.28);transform:translateY(-4px)}
.dish-top .val{font-variant-numeric:tabular-nums;color:var(--accent-soft)}
.dish p{margin-top:4px;font-size:15px;color:var(--dark-muted)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-grid{grid-template-columns:1.05fr .95fr;gap:52px}
  .exp-grid{grid-template-columns:repeat(3,1fr);gap:20px}
  .menu-grid{grid-template-columns:1fr 1fr;gap:56px}
}
${RICH_BASE_CSS}
${MIN_REDES_CSS}
</style>
</head>
<body>
${renderNav([["#experiencia", "A casa"], ["#cardapio", "Cardápio"], ["#avaliacoes", "Avaliações"], ["#duvidas", "Dúvidas"]], "Reservar mesa")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="sub">Cozinha autoral feita na hora, ingredientes sazonais selecionados e ambiente acolhedor para almoço, jantar ou café sem pressa.</p>
        <div class="hero-stack">
          ${renderProva(["A", "M", "R"])}
          <div class="hero-actions">
            <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar no WhatsApp</span></a>
            <a class="btn btn-ghost" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
          </div>
        </div>
      </div>
      <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/gastronomia/hero.jpg" alt="Mesa de {{nome}}" fetchpriority="high"></div>
    </div>
  </div>
</header>

<section class="wrap" id="experiencia">
  <div class="exp-grid">
    <article class="exp" data-r="" style="--d:0ms"><b>01 · Ingredientes</b><h3>Cozinha fresca todo dia</h3><p>Fornecedores locais, massas e molhos feitos na casa e menu que respeita a estação.</p></article>
    <article class="exp" data-r="" style="--d:80ms"><b>02 · Ambiente</b><h3>Mesas para conversar</h3><p>Iluminação acolhedora, boa música em volume agradável e serviço atencioso sem pressa.</p></article>
    <article class="exp" data-r="" style="--d:160ms"><b>03 · Eventos</b><h3>Jantares & celebrações</h3><p>Reservas para casais, famílias e pequenos grupos com menu especial sob consulta.</p></article>
  </div>
</section>

<main>
  <section class="g-band" id="cardapio">
    <div class="g-band-in">
      <div class="menu-head" data-r="">
        <div>
          <h2>Seleção da casa</h2>
          <p class="g-sub">Pratos preparados diariamente. Consulte sugestões sazonais, vinhos e opções vegetarianas pelo WhatsApp.</p>
        </div>
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Pedir cardápio completo</span></a>
      </div>
      <div class="menu-grid">
        <div class="menu-col" data-r="" style="--d:60ms">
          <h3>Para começar</h3>
          <div class="dish"><div class="dish-top"><span>Pão de fermentação natural</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 26</span></div><p>Servido quente com manteiga de ervas e azeite extravirgem.</p></div>
          <div class="dish"><div class="dish-top"><span>Burrata com tomates assados</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 54</span></div><p>Tomates confitados, pesto da casa e folha de manjericão.</p></div>
          <div class="dish"><div class="dish-top"><span>Croquete artesanal da casa</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 38</span></div><p>Quatro unidades com aioli de limão-siciliano.</p></div>
        </div>
        <div class="menu-col" data-r="" style="--d:140ms">
          <h3>Principais</h3>
          <div class="dish"><div class="dish-top"><span>Risoto de cogumelos frescos</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 72</span></div><p>Arroz arbóreo, mix de cogumelos salteados e parmesão curado.</p></div>
          <div class="dish"><div class="dish-top"><span>Peixe do dia na brasa</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 84</span></div><p>Purê rústico de mandioquinha, legumes tostados e molho cítrico.</p></div>
          <div class="dish"><div class="dish-top"><span>Filé mignon ao molho de vinho</span><span class="dots" aria-hidden="true"></span><span class="val">R$ 92</span></div><p>Acompanha batatas douradas ao alecrim e farofa crocante.</p></div>
        </div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Quem vem, recomenda", [
    { texto: "Comida impecável, atendimento gentil e ambiente que dá vontade de ficar horas. Um dos melhores lugares de {{cidade}}.", autor: "Ana Carolina P.", inicial: "A" },
    { texto: "Reserva rápida pelo WhatsApp, pratos muito bem executados e carta de vinhos excelente.", autor: "Marcelo T.", inicial: "M" },
    { texto: "Fomos comemorar aniversário e tudo foi perfeito do couvert à sobremesa.", autor: "Renata S.", inicial: "R" },
  ])}

  ${renderFaq("Dúvidas frequentes", "Quer reservar para hoje ou consultar opções para grupos? Chame direto no WhatsApp.", "Falar no WhatsApp", [
    ["Precisa fazer reserva?", "Recomendamos reservar pelo WhatsApp, principalmente de sexta a domingo, para garantir sua mesa sem espera."],
    ["Vocês têm opções vegetarianas ou sem glúten?", "Sim! Nossa cozinha adapta diversos pratos e oferece sugestões vegetarianas diariamente."],
    ["Onde fica o restaurante?", "{{endereco}}. Temos fácil acesso e estacionamento próximo."],
  ])}

  ${renderFinalCta({
    titulo: "Sua mesa espera por você",
    sub: "Chame no WhatsApp para reservar mesa, consultar o menu do dia ou organizar uma comemoração.",
    cta: "Reservar pelo WhatsApp",
    horario: "Terça a sábado, 12h às 23h · Domingo, 12h às 17h",
    fundoImg: "/modelos/gastronomia/hero.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Bistrô Casa Amarela",
      categoria: "Restaurante contemporâneo",
      cidade: "Campinas, SP",
      endereco: "Rua Sampainho, 310, Cambuí, Campinas - SP",
      telefone: "(19) 99410-2281",
      nota: "4,8",
      nota_numero: "4.8",
      avaliacoes: "428",
    },
  },
  {
    slug: "garimpo-barbearia",
    nome: "Barbearia & Salão · serviços, portfólio e agenda (completo)",
    resumo: "Estúdio escuro em grafite e latão com navbar flutuante, tabela de serviços, portfólio 3:4, avaliações, FAQ e agenda direta.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${RICH_HEAD_JS}
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:400 800;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#111110;--surface:#1a1917;--ink:#f0ebe1;--muted:#a8a093;--accent:#c89b5a;--accent-ink:#111110;--accent-soft:#e4c089;--dark:#191816;--dark-ink:#f0ebe1;--dark-muted:#a8a093;--line:rgba(240,235,225,.13);--nav-bg:rgba(20,19,17,.9);--card-bg:#1a1917;--r-lg:32px;--r-md:18px;--r-sm:12px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.55 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.035em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;background:var(--accent);color:#111110;text-decoration:none;font-size:15px;font-weight:700;border-radius:999px;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-out{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn-out:hover{background:var(--surface)}
.hero{padding:48px 0 56px}
.hero-grid{display:grid;gap:32px;align-items:end}
.hero-kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:14px}
.hero h1{font-size:clamp(44px,7.4vw,86px);line-height:.94}
.hero .lead{font-size:19px;color:var(--muted);max-width:480px;margin-top:16px}
.hero-stack{display:flex;flex-direction:column;gap:20px;margin-top:24px}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px}
.rating-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:28px}
.rating-card .score{font-family:"Bricolage",system-ui,sans-serif;font-size:56px;line-height:1;color:var(--accent)}
.rating-card p{margin-top:10px;color:var(--muted);font-size:15px}
.studio-photo{margin-top:34px;border-radius:24px;border:1px solid var(--line);overflow:hidden;aspect-ratio:16/9;background:var(--surface)}
.studio-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0}
.sec h2{font-size:clamp(32px,4.5vw,50px);margin-bottom:28px}
.svc-list{border-top:1px solid var(--line);margin-top:28px}
.svc{display:grid;grid-template-columns:1fr auto;gap:6px 20px;padding:22px 0;border-bottom:1px solid var(--line);align-items:baseline;transition:padding-left .18s ease}
.svc:hover{padding-left:8px}
.svc strong{font-size:21px;font-weight:600}
.svc .price{font-family:"Bricolage",system-ui,sans-serif;font-size:24px;color:var(--accent);font-variant-numeric:tabular-nums}
.svc span{grid-column:1/-1;font-size:15px;color:var(--muted)}
.port-grid{display:grid;gap:20px}
.port-card{margin:0}
.port-frame{border-radius:16px;border:1px solid var(--line);overflow:hidden;aspect-ratio:3/4;background:var(--surface)}
.port-frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.port-card:hover .port-frame img{transform:scale(1.04)}
.port-card figcaption{margin-top:12px;display:flex;flex-direction:column;gap:4px}
.port-card figcaption span{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700}
.port-card figcaption strong{font-family:"Bricolage",system-ui,sans-serif;font-size:20px;line-height:1.15;color:var(--ink)}
.g-band{background:#191714;border:1px solid var(--line)}
.g-final{border:1px solid var(--line)}
@media(min-width:860px){
  .hero{padding:64px 0 56px}
  .hero-grid{grid-template-columns:1.35fr .65fr;gap:44px}
  .port-grid{grid-template-columns:repeat(3,1fr);gap:24px}
}
${RICH_BASE_CSS}
${MIN_REDES_CSS}
</style>
</head>
<body>
${renderNav([["#servicos", "Serviços"], ["#portfolio", "Portfólio"], ["#avaliacoes", "Avaliações"], ["#duvidas", "Dúvidas"]], "Agendar horário")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Corte de precisão, barba na toalha quente e horário marcado sem espera — com café gelado, boa música e acabamento impecável.</p>
        <div class="hero-stack">
          ${renderProva(["R", "L", "G"])}
          <div class="hero-actions">
            <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Marcar no WhatsApp</span></a>
            <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
          </div>
        </div>
      </div>
      <div class="rating-card" data-r="">
        <div class="score">{{nota}}</div>
        <p>★★★★★ no Google<br>{{avaliacoes}} avaliações verificadas em {{cidade}}</p>
      </div>
    </div>
    <div class="studio-photo" data-r="foto"><img class="mv-par" src="/modelos/barbearia/hero.jpg" alt="Ambiente de {{nome}}" fetchpriority="high"></div>
  </div>
</header>

<main>
  <section class="g-band" id="servicos">
    <div class="g-band-in">
      <h2 data-r="">Serviços e valores</h2>
      <p class="g-sub" data-r="">Atendimento individual com horário reservado. Escolha o serviço e marque em segundos pelo WhatsApp.</p>
      <div class="svc-list">
        <div class="svc" data-r="" style="--d:0ms"><strong>Corte masculino</strong><span class="price">R$ 65</span><span>45 min · tesoura, máquina, lavagem e finalização</span></div>
        <div class="svc" data-r="" style="--d:70ms"><strong>Barba completa</strong><span class="price">R$ 50</span><span>35 min · toalha quente, navalha e óleo hidratante</span></div>
        <div class="svc" data-r="" style="--d:140ms"><strong>Combo corte + barba</strong><span class="price">R$ 105</span><span>75 min · atendimento completo com acabamento</span></div>
        <div class="svc" data-r="" style="--d:210ms"><strong>Acabamento e sobrancelha</strong><span class="price">R$ 30</span><span>20 min · alinhamento na navalha</span></div>
      </div>
    </div>
  </section>

  <section class="sec" id="portfolio">
    <div class="wrap">
      <h2 data-r="">Portfólio de cortes & barba</h2>
      <div class="port-grid">
        <figure class="port-card" data-r="foto" style="--d:0ms">
          <div class="port-frame"><img src="/modelos/barbearia/port-1.jpg" style="object-position:20% 50%" alt="Corte masculino de precisão em {{nome}}" loading="lazy"></div>
          <figcaption><span>01 · Corte</span><strong>Degradê & tesoura</strong></figcaption>
        </figure>
        <figure class="port-card" data-r="foto" style="--d:90ms">
          <div class="port-frame"><img src="/modelos/barbearia/port-2.jpg" style="object-position:50% 45%" alt="Barba na toalha quente em {{nome}}" loading="lazy"></div>
          <figcaption><span>02 · Barba</span><strong>Toalha quente & navalha</strong></figcaption>
        </figure>
        <figure class="port-card" data-r="foto" style="--d:180ms">
          <div class="port-frame"><img src="/modelos/barbearia/port-3.jpg" style="object-position:80% 50%" alt="Acabamento e estilo em {{nome}}" loading="lazy"></div>
          <figcaption><span>03 · Acabamento</span><strong>Alinhamento & finalização</strong></figcaption>
        </figure>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Quem frequenta recomenda", [
    { texto: "Pontuais no horário marcado, ambiente bem cuidado e corte sempre alinhado. Virei cliente fixo da casa.", autor: "Rafael M.", inicial: "R" },
    { texto: "Melhor atendimento da região. Barba na toalha quente impecável e super fácil de agendar pelo WhatsApp.", autor: "Lucas T.", inicial: "L" },
    { texto: "Profissionais atentos ao detalhe. Sempre saio com o corte exatamente como pedi.", autor: "Gustavo H.", inicial: "G" },
  ])}

  ${renderFaq("Dúvidas rápidas", "Quer ver os horários livres para hoje? É só mandar uma mensagem.", "Ver horários no WhatsApp", [
    ["Atendem por ordem de chegada ou hora marcada?", "Trabalhamos com horário marcado pelo WhatsApp para você nunca perder tempo na espera."],
    ["Qual o tempo médio de um combo corte + barba?", "Cerca de 75 minutos, com lavagem, toalha quente e finalização completa."],
    ["Aceitam Pix e cartão?", "Sim, aceitamos Pix, débito e crédito."],
  ])}

  ${renderFinalCta({
    titulo: "Reserve seu próximo horário",
    sub: "Mande uma mensagem no WhatsApp e garanta atendimento pontual em {{cidade}}.",
    cta: "Agendar pelo WhatsApp",
    horario: "Terça a sexta, 9h às 20h · Sábado, 9h às 18h",
    fundoImg: "/modelos/barbearia/hero.jpg",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Barbearia Dom Ferraz",
      categoria: "Barbearia",
      cidade: "Curitiba, PR",
      endereco: "Av. Vicente Machado, 840, Batel, Curitiba - PR",
      telefone: "(41) 99821-3340",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "312",
    },
  },
  {
    slug: "garimpo-oficina",
    nome: "Serviços Técnicos · oficina, elétrica e climatização (completo)",
    resumo: "Industrial limpo e chamativo com barra flutuante, checklist em bloco escuro, processo em 3 etapas, avaliações, FAQ e orçamento rápido.",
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
:root{--bg:#f4f4f1;--surface:#e8e8e2;--ink:#141414;--muted:#52524e;--accent:#d94e1f;--accent-ink:#fff;--accent-soft:#ff9874;--dark:#16171a;--dark-ink:#f5f5f2;--dark-muted:rgba(245,245,242,.72);--line:#d8d8d2;--nav-bg:rgba(244,244,241,.92);--card-bg:#fff;--r-lg:32px;--r-md:20px;--r-sm:12px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.55 "Inter Tight",system-ui,sans-serif;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.035em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 24px;background:var(--accent);color:#fff;text-decoration:none;font-weight:700;font-size:15px;border-radius:999px;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.btn-dark{background:var(--ink);color:#fff}
.hero{padding:52px 0 48px}
.hero-box{background:#fff;border:1px solid var(--line);border-radius:28px;padding:36px 26px;display:grid;gap:28px;align-items:end}
.hero-kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.hero h1{font-size:clamp(38px,6.2vw,74px);line-height:.96;max-width:14ch}
.hero .lead{margin-top:16px;font-size:19px;color:var(--muted);max-width:520px}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.hero-badges{display:grid;gap:12px}
.hb{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:18px 20px}
.hb strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:24px;color:var(--accent)}
.hb span{font-size:14px;color:var(--muted)}
.sec{padding:72px 0}
.sec h2{font-size:clamp(30px,4.2vw,46px);margin-bottom:28px}
.grid{display:grid;gap:14px;margin-top:32px}
.cell{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:24px;transition:background .2s ease}
.cell:hover{background:rgba(255,255,255,.1)}
.cell b{display:block;font-size:13px;color:var(--accent-soft);letter-spacing:.1em;margin-bottom:10px}
.cell h3{font-size:22px;margin-bottom:6px;color:#fff}
.cell p{font-size:15px;color:var(--dark-muted)}
.steps{display:grid;gap:18px}
.step{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px}
.step b{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--accent);color:#fff;font-size:14px;margin-bottom:14px}
.step strong{display:block;font-size:20px;margin-bottom:6px}
.step p{font-size:15px;color:var(--muted)}
@media(min-width:860px){
  .hero-box{grid-template-columns:1.3fr .7fr;padding:52px}
  .grid{grid-template-columns:repeat(3,1fr)}
  .steps{grid-template-columns:repeat(3,1fr)}
}
${RICH_BASE_CSS}
${MIN_REDES_CSS}
</style>
</head>
<body>
${renderNav([["#servicos", "Serviços"], ["#como", "Como funciona"], ["#avaliacoes", "Avaliações"], ["#duvidas", "Dúvidas"]], "Pedir orçamento")}
<header class="hero" id="topo">
  <div class="wrap">
    <div class="hero-box">
      <div>
        <p class="hero-kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Diagnóstico claro, orçamento transparente antes de executar e garantia documentada em cada serviço realizado.</p>
        <div style="margin-top:20px">${renderProva(["C", "P", "R"])}</div>
        <div class="hero-actions">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Pedir orçamento no WhatsApp</span></a>
          <a class="btn btn-dark" href="{{maps_link}}" target="_blank" rel="noopener">Ver endereço</a>
        </div>
      </div>
      <div class="hero-badges">
        <div class="hb"><strong>Orçamento prévio</strong><span>Nenhum reparo é feito sem sua aprovação clara.</span></div>
        <div class="hb"><strong>Garantia real</strong><span>Peças de procedência e teste completo na entrega.</span></div>
        <div class="hb"><strong>Atendimento ágil</strong><span>Resposta rápida pelo WhatsApp em {{cidade}}.</span></div>
      </div>
    </div>
  </div>
</header>

<main>
  <section class="g-band" id="servicos">
    <div class="g-band-in">
      <h2 data-r="">Serviços realizados</h2>
      <p class="g-sub" data-r="">Equipe técnica preparada para manutenção preventiva, diagnóstico preciso e reparo rápido.</p>
      <div class="grid">
        <article class="cell" data-r="" style="--d:0ms"><b>01</b><h3>Diagnóstico técnico</h3><p>Avaliação precisa do problema com relatório claro antes de aprovar qualquer troca.</p></article>
        <article class="cell" data-r="" style="--d:60ms"><b>02</b><h3>Manutenção preventiva</h3><p>Revisão periódica para evitar paradas inesperadas e reduzir custos futuros.</p></article>
        <article class="cell" data-r="" style="--d:120ms"><b>03</b><h3>Reparo corretivo</h3><p>Execução rápida com peças de procedência e teste completo na entrega.</p></article>
        <article class="cell" data-r="" style="--d:180ms"><b>04</b><h3>Instalação completa</h3><p>Montagem dentro das normas técnicas, com acabamento limpo e seguro.</p></article>
        <article class="cell" data-r="" style="--d:240ms"><b>05</b><h3>Atendimento emergencial</h3><p>Agilidade para resolver urgências do dia a dia em {{cidade}}.</p></article>
        <article class="cell" data-r="" style="--d:300ms"><b>06</b><h3>Garantia documentada</h3><p>Transparência no prazo, no valor combinado e no pós-atendimento.</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="como">
    <div class="wrap">
      <h2 data-r="">Como funciona o atendimento</h2>
      <div class="steps">
        <div class="step" data-r="" style="--d:0ms"><b>1</b><strong>Você descreve no WhatsApp</strong><p>Mande uma mensagem ou foto do problema para receber uma primeira orientação rápida.</p></div>
        <div class="step" data-r="" style="--d:80ms"><b>2</b><strong>Orçamento transparente</strong><p>Passamos o valor e o prazo antes de iniciar, sem surpresas na hora da entrega.</p></div>
        <div class="step" data-r="" style="--d:160ms"><b>3</b><strong>Entrega testada com garantia</strong><p>Tudo conferido junto com você para garantir tranquilidade no uso diário.</p></div>
      </div>
    </div>
  </section>

  ${renderDepoimentos("Avaliações no Google", [
    { texto: "Explicaram exatamente o defeito, passaram o valor antes e entregaram no prazo combinado. Honestidade rara hoje em dia.", autor: "Carlos E.", inicial: "C" },
    { texto: "Resolveram o problema no mesmo dia e com preço justo. Recomendo de olhos fechados.", autor: "Paulo V.", inicial: "P" },
    { texto: "Atendimento rápido pelo WhatsApp e serviço muito caprichoso.", autor: "Rodrigo F.", inicial: "R" },
  ])}

  ${renderFaq("Perguntas frequentes", "Descreva o que você precisa no WhatsApp para agilizar o orçamento.", "Pedir orçamento", [
    ["O orçamento tem custo?", "Passamos uma estimativa inicial pelo WhatsApp e confirmamos o valor exato após a avaliação técnica."],
    ["Os serviços têm garantia?", "Sim, todos os serviços e peças fornecidas contam com garantia documentada."],
    ["Qual o horário de funcionamento?", "Segunda a sexta das 8h às 18h e sábado das 8h às 12h."],
  ])}

  ${renderFinalCta({
    titulo: "Precisa de atendimento em {{cidade}}?",
    sub: "Fale direto com a equipe técnica pelo WhatsApp e resolva sem dor de cabeça.",
    cta: "Chamar no WhatsApp",
    horario: "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h",
  })}
</main>
${RICH_FOOT_JS}
</body>
</html>`,
    exemplo: {
      nome: "Auto Mecânica Precision",
      categoria: "Oficina mecânica",
      cidade: "Sorocaba, SP",
      endereco: "Av. General Carneiro, 1420, Cerrado, Sorocaba - SP",
      telefone: "(15) 99144-8020",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "274",
    },
  },
  {
    slug: "garimpo-estetica",
    nome: "Estética & Beleza · porcelana e argila (clássico)",
    resumo: "Minimalista orgânico em porcelana e argila rosé, protocolos expansíveis com duração, pilares de atendimento e muito respiro.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${MOTION_HEAD}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#faf7f4;--surface:#f2ebe5;--ink:#25201d;--muted:#655a53;--accent:#8f5d4f;--line:rgba(37,32,29,.11)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,blockquote{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1040px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:25px;text-decoration:none}
.links{display:none;gap:26px;font-size:15px;color:var(--muted)}
.links a{text-decoration:none;transition:color .18s ease}
.links a:hover{color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 26px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:600;transition:background .18s ease,transform .18s ease}
.btn:hover{background:#784b3e;transform:translateY(-1px)}
.btn-soft{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn-soft:hover{background:var(--surface);color:var(--ink)}
.hero{padding:52px 0 64px;display:grid;gap:36px;align-items:center;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.hero-photo{border-radius:16px;overflow:hidden;aspect-ratio:4/3;background:var(--surface);border:1px solid var(--line)}
.hero-photo img,.about-photo img{width:100%;height:100%;object-fit:cover;display:block}
.about-photo{border-radius:14px;overflow:hidden;aspect-ratio:4/3;background:var(--bg)}
.hero h1{font-size:clamp(44px,7.2vw,86px);line-height:.96;max-width:13ch}
.hero .lead{margin-top:18px;font-size:19px;color:var(--muted);max-width:460px}
.hero-meta{margin-top:20px;font-size:15px;color:var(--muted)}
.hero-meta strong{color:var(--ink)}
.hero-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:28px}
.pilares{display:grid;gap:20px;padding:44px 0;border-bottom:1px solid var(--line)}
.pilar span{display:block;font-size:12px;letter-spacing:.14em;color:var(--accent);font-weight:600;margin-bottom:6px}
.pilar strong{display:block;font-size:18px;font-weight:600;margin-bottom:4px}
.pilar p{font-size:15px;color:var(--muted)}
.sec{padding:68px 0;border-bottom:1px solid var(--line)}
.sec-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:32px}
.sec-head h2{font-size:clamp(34px,4.5vw,52px);line-height:1}
.sec-head p{color:var(--muted);max-width:360px}
details{border-top:1px solid var(--line);padding:20px 0}
details:last-of-type{border-bottom:1px solid var(--line)}
summary{display:flex;align-items:center;gap:16px;cursor:pointer;list-style:none;font-size:20px;font-weight:500;transition:color .18s ease}
summary:hover{color:var(--accent)}
summary::-webkit-details-marker{display:none}
summary .dur{margin-left:auto;font-size:14px;color:var(--muted);font-weight:400;font-variant-numeric:tabular-nums}
summary::after{content:"+";font-size:24px;color:var(--accent);font-weight:300;width:24px;text-align:center}
details[open] summary::after{content:"−"}
details p{margin-top:12px;max-width:620px;color:var(--muted);font-size:16px}
.about{display:grid;gap:32px;background:var(--surface);padding:36px 28px;border-radius:18px;border:1px solid var(--line)}
.about h2{font-size:clamp(32px,4vw,44px);line-height:1.05}
.about p{color:var(--muted);font-size:17px}
.port-grid{display:grid;gap:20px}
.port-item{margin:0}
.port-frame{border-radius:14px;overflow:hidden;aspect-ratio:3/4;background:var(--surface);border:1px solid var(--line)}
.port-frame img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.port-item:hover .port-frame img{transform:scale(1.04)}
.port-item figcaption{margin-top:12px;font-size:15px;color:var(--muted)}
.port-item figcaption strong{display:block;font-size:16px;font-weight:600;color:var(--ink)}
.quote{padding:60px 0;text-align:center;border-bottom:1px solid var(--line)}
.quote blockquote{max-width:720px;margin:0 auto;font-size:clamp(26px,3.4vw,40px);line-height:1.2;font-style:italic}
.quote figcaption{margin-top:16px;font-size:15px;color:var(--muted)}
.contact{padding:60px 0;display:grid;gap:24px}
.contact span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:6px}
.contact strong{font-size:17px;font-weight:500;display:block}
footer{padding:24px 0 36px;border-top:1px solid var(--line);font-size:14px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.mob-bar{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(250,247,244,.96);backdrop-filter:blur(8px);border-top:1px solid var(--line)}
.mob-bar .btn{width:100%}
@media(min-width:780px){
  body{padding-bottom:0}
  .mob-bar{display:none}
  .links{display:flex}
  .hero{grid-template-columns:1.1fr .9fr;gap:52px}
  .pilares{grid-template-columns:repeat(3,1fr);gap:32px}
  .port-grid{grid-template-columns:repeat(3,1fr);gap:24px}
  .about{grid-template-columns:1fr 1.1fr;align-items:center;padding:48px}
  .contact{grid-template-columns:repeat(3,1fr)}
}
${MOTION_CSS}
${MIN_REDES_CSS}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav" aria-label="Principal">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#protocolos">Protocolos</a>
      <a href="#portfolio">Portfólio</a>
      <a href="#espaco">O espaço</a>
      <a href="#contato">Contato</a>
    </div>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação</span></a>
  </nav>

  <header class="hero" id="topo">
    <div>
      <h1>{{nome}}</h1>
      <p class="lead">{{categoria}} em {{cidade}}. Protocolos personalizados com naturalidade, técnica e cuidado em cada sessão.</p>
      <p class="hero-meta">★ <strong>{{nota}}</strong> no Google · {{avaliacoes}} avaliações de clientes</p>
      <div class="hero-foot">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
        <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/estetica/hero.jpg" alt="Ambiente de {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="pilares" aria-label="Diferenciais">
      <div class="pilar" data-r="" style="--d:0ms"><span>01</span><strong>Avaliação individual</strong><p>Cada plano é desenhado para o seu tipo de pele e rotina real.</p></div>
      <div class="pilar" data-r="" style="--d:80ms"><span>02</span><strong>Resultados naturais</strong><p>Técnicas gentis para realçar viço e leveza sem exageros.</p></div>
      <div class="pilar" data-r="" style="--d:160ms"><span>03</span><strong>Hora marcada</strong><p>Ambiente calmo, atendimento pontual e acompanhamento próximo.</p></div>
    </section>

    <section class="sec" id="protocolos" data-r="">
      <div class="sec-head">
        <h2>Protocolos mais procurados</h2>
        <p>Toque em cada protocolo para ver como funciona ou chame no WhatsApp para orientação.</p>
      </div>
      <details open>
        <summary><span>Limpeza de pele profunda e revitalização</span><span class="dur">60 min</span></summary>
        <p>Higienização completa, extração delicada e hidratação calmante adaptada à sensibilidade da sua pele.</p>
      </details>
      <details>
        <summary><span>Tratamentos faciais e estímulo de colágeno</span><span class="dur">50 min</span></summary>
        <p>Protocolos individuais voltados para viço, firmeza e uniformidade, sempre respeitando seus traços naturais.</p>
      </details>
      <details>
        <summary><span>Estética corporal e drenagem linfática</span><span class="dur">60 min</span></summary>
        <p>Sessões personalizadas para bem-estar, leveza e acompanhamento contínuo de resultados.</p>
      </details>
      <details>
        <summary><span>Design de sobrancelhas e olhar</span><span class="dur">40 min</span></summary>
        <p>Mapeamento facial individual para realçar a expressão com simetria e suavidade.</p>
      </details>
    </section>

    <section class="sec" id="portfolio">
      <div class="sec-head" data-r="">
        <h2>Portfólio & resultados</h2>
        <p>Pele cuidada, naturalidade e detalhes reais dos protocolos realizados no dia a dia.</p>
      </div>
      <div class="port-grid">
        <figure class="port-item" data-r="foto" style="--d:0ms">
          <div class="port-frame"><img src="/modelos/estetica/port-estetica-1.jpg" alt="Revitalização facial em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Revitalização facial</strong>Viço, textura uniforme e hidratação profunda.</figcaption>
        </figure>
        <figure class="port-item" data-r="foto" style="--d:90ms">
          <div class="port-frame"><img src="/modelos/estetica/detalhe.jpg" alt="Ritual de cuidados em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Protocolos autorais</strong>Ativos selecionados para cada tipo de pele.</figcaption>
        </figure>
        <figure class="port-item" data-r="foto" style="--d:180ms">
          <div class="port-frame"><img src="/modelos/estetica/port-studio-1.jpg" alt="Acabamento natural de olhar em {{nome}}" loading="lazy"></div>
          <figcaption><strong>Harmonia do olhar</strong>Design delicado respeitando seus traços.</figcaption>
        </figure>
      </div>
    </section>

    <section class="sec" id="espaco">
      <div class="about">
        <div class="about-photo" data-r="foto"><img src="/modelos/estetica/detalhe.jpg" alt="Detalhes de {{nome}}" loading="lazy"></div>
        <div data-r="" style="--d:90ms">
          <h2>Cuidado com tempo e atenção</h2>
          <p style="margin-top:16px">Em {{nome}}, cada atendimento começa com uma escuta atenta para entender o que você deseja realçar — sem exageros e sem pressa.</p>
          <p style="margin-top:14px">Atendimento com hora marcada em {{cidade}}.</p>
        </div>
      </div>
    </section>

    <figure class="quote" data-r="">
      <blockquote>“Ambiente acolhedor, atendimento pontual e cuidado impecável em cada detalhe. Saí me sentindo renovada.”</blockquote>
      <figcaption>★★★★★ · Nota {{nota}} com {{avaliacoes}} avaliações no Google</figcaption>
    </figure>

    <section class="contact" id="contato">
      <div><span>Endereço</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener">Ver no mapa</a></div>
      <div><span>Horário</span><strong>Segunda a sexta, 9h às 19h<br>Sábado, 9h às 14h</strong></div>
      <div><span>Agendamento</span><strong><a href="{{tel_link}}">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div>
    </section>
  </main>

  <footer><span>{{nome}} · {{cidade}} · © {{ano}}</span>${renderRedesMin()}</footer>
</div>
<div class="mob-bar"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${MOTION_JS}
</body>
</html>`,
    exemplo: {
      nome: "Atelier Lumière Estética",
      categoria: "Clínica de estética",
      cidade: "Campinas, SP",
      endereco: "Rua Maria Monteiro, 780, Cambuí, Campinas - SP",
      telefone: "(19) 99612-7741",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "196",
    },
  },
  {
    slug: "garimpo-clinica-minimal",
    nome: "Clínica Minimalista · saúde (alternativa sóbria)",
    resumo: "Estilo suíço claro em verde clínico, sem badges flutuantes: foco em clareza, confiança e WhatsApp.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${MOTION_HEAD}
<style>
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
:root{--bg:#ffffff;--surface:#f4f7f6;--ink:#0f171a;--muted:#526066;--accent:#0d7c66;--line:#e2e8e6}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Jakarta",system-ui,sans-serif;padding-bottom:84px}
h1,h2,h3{margin:0;text-wrap:balance}
h1,h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400}
p{margin:0}
a{color:inherit}
img{display:block;max-width:100%;height:auto}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0;border-bottom:1px solid var(--line)}
.brand{font-weight:700;font-size:18px;text-decoration:none;letter-spacing:-.02em}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 24px;background:var(--accent);color:#fff;text-decoration:none;border-radius:8px;font-size:15px;font-weight:600;transition:filter .18s ease}
.btn:hover{filter:brightness(1.06)}
.btn-soft{background:var(--surface);color:var(--ink)}
.hero{padding:52px 0 64px;display:grid;gap:36px;align-items:center;border-bottom:1px solid var(--line)}
.hero h1{font-size:clamp(42px,6vw,74px);line-height:1}
.hero .lead{margin-top:16px;font-size:19px;color:var(--muted);max-width:460px}
.hero-meta{margin-top:20px;font-size:15px;color:var(--muted)}
.hero-meta strong{color:var(--ink)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.hero-img{border-radius:12px;overflow:hidden;aspect-ratio:4/5;background:var(--surface)}
.hero-img img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.sec{padding:64px 0;border-bottom:1px solid var(--line)}
.sec h2{font-size:clamp(32px,4.5vw,48px);margin-bottom:28px}
.list{border-top:1px solid var(--line)}
.row{display:grid;gap:8px;padding:22px 0;border-bottom:1px solid var(--line)}
.row h3{font-size:20px;font-weight:600}
.row p{color:var(--muted);font-size:16px}
.info{display:grid;gap:24px;padding:56px 0}
.info span{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.info strong{display:block;font-size:17px;font-weight:500}
footer{padding:24px 0 36px;border-top:1px solid var(--line);font-size:14px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.mob-bar{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.95);border-top:1px solid var(--line)}
.mob-bar .btn{width:100%}
@media(min-width:820px){
  body{padding-bottom:0}
  .mob-bar{display:none}
  .hero{grid-template-columns:1.1fr .9fr;gap:56px}
  .row{grid-template-columns:280px 1fr;align-items:baseline;gap:32px}
  .info{grid-template-columns:repeat(3,1fr)}
}
${MIN_REDES_CSS}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <a class="brand" href="#topo">{{nome}}</a>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar consulta</span></a>
  </nav>

  <header class="hero" id="topo">
    <div>
      <h1>{{nome}}</h1>
      <p class="lead">{{categoria}} em {{cidade}}. Atendimento pontual, explicações claras e acompanhamento próximo em cada etapa.</p>
      <p class="hero-meta">★ <strong>{{nota}}</strong> no Google · {{avaliacoes}} avaliações de pacientes</p>
      <div class="hero-actions">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
        <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
      </div>
    </div>
    <div class="hero-img"><img src="/modelos/clinica/medico-1.webp" alt="Foto de {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="sec">
      <h2>Áreas de atendimento</h2>
      <div class="list">
        <div class="row"><h3>Consulta inicial</h3><p>Avaliação completa com tempo para ouvir seu histórico, tirar dúvidas e definir o melhor plano.</p></div>
        <div class="row"><h3>Acompanhamento contínuo</h3><p>Retornos organizados para acompanhar a evolução e ajustar condutas com segurança.</p></div>
        <div class="row"><h3>Prevenção e check-up</h3><p>Exames orientados à sua rotina para cuidar da saúde antes de surgir um problema.</p></div>
      </div>
    </section>

    <section class="info">
      <div><span>Consultório</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener">Ver no Google Maps</a></div>
      <div><span>Horários</span><strong>Segunda a sexta, 8h às 18h</strong></div>
      <div><span>Contato</span><strong><a href="{{tel_link}}">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener">Agendar pelo WhatsApp</a></div>
    </section>
  </main>

  <footer><span>{{nome}} · {{cidade}} · © {{ano}}</span>${renderRedesMin()}</footer>
</div>
<div class="mob-bar"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${MOTION_JS}
</body>
</html>`,
    exemplo: {
      nome: "Dr. Marcelo Andrade",
      categoria: "Clínica médica",
      cidade: "Campinas, SP",
      endereco: "Av. Júlio de Mesquita, 960, Cambuí, Campinas - SP",
      telefone: "(19) 99201-5530",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "164",
    },
  },
  {
    slug: "garimpo-advocacia-moderna",
    nome: "Escritório Moderno · advocacia e contabilidade (claro)",
    resumo: "Alternativa clara em marfim e azul-marinho com numeração romana, ideal para escritórios e consultorias.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${MOTION_HEAD}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#f8f7f4;--surface:#ffffff;--ink:#102136;--muted:#526071;--accent:#9c7a3c;--line:rgba(16,33,54,.12)}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Inter Tight",system-ui,sans-serif;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
img{display:block;max-width:100%;height:auto}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid var(--line)}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:24px;text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 24px;background:var(--ink);color:#fff;text-decoration:none;font-size:15px;font-weight:600;border-radius:3px;transition:background .18s ease}
.btn:hover{background:#1a3454}
.hero{padding:60px 0;display:grid;gap:36px;align-items:center;border-bottom:1px solid var(--line)}
.hero h1{font-size:clamp(42px,6.2vw,76px);line-height:1}
.hero .lead{margin-top:18px;font-size:19px;color:var(--muted);max-width:480px}
.hero-meta{margin-top:18px;font-size:15px;color:var(--accent);font-weight:600}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.hero-photo{aspect-ratio:4/5;overflow:hidden;border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.sec{padding:64px 0;border-bottom:1px solid var(--line)}
.sec h2{font-size:clamp(32px,4.5vw,48px);margin-bottom:32px}
.areas{display:grid;gap:24px}
.area{background:var(--surface);border:1px solid var(--line);padding:28px}
.area span{font-family:"Instrument Serif",Georgia,serif;font-size:24px;color:var(--accent);display:block;margin-bottom:10px}
.area h3{font-size:20px;font-weight:600;margin-bottom:8px}
.area p{font-size:15px;color:var(--muted)}
.info{display:grid;gap:24px;padding:56px 0}
.info span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:6px;font-weight:600}
.info strong{display:block;font-size:17px;font-weight:500}
footer{padding:24px 0 36px;border-top:1px solid var(--line);font-size:14px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.mob-bar{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(248,247,244,.95);border-top:1px solid var(--line)}
.mob-bar .btn{width:100%}
@media(min-width:820px){
  body{padding-bottom:0}
  .mob-bar{display:none}
  .hero{grid-template-columns:1.15fr .85fr;gap:56px}
  .areas{grid-template-columns:1fr 1fr}
  .info{grid-template-columns:repeat(3,1fr)}
}
${MIN_REDES_CSS}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <a class="brand" href="#topo">{{nome}}</a>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar conversa</span></a>
  </nav>

  <header class="hero" id="topo">
    <div>
      <h1>{{nome}}</h1>
      <p class="lead">{{categoria}} em {{cidade}}. Orientação técnica, sigilo e condução clara de cada caso — do primeiro atendimento à solução.</p>
      <p class="hero-meta">★ {{nota}} no Google · {{avaliacoes}} avaliações</p>
      <div class="hero-actions">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
      </div>
    </div>
    <div class="hero-photo"><img src="/modelos/editorial/advocacia-1.webp" alt="Foto de {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="sec">
      <h2>Frentes de atuação</h2>
      <div class="areas">
        <article class="area"><span>I</span><h3>Consultoria preventiva</h3><p>Análise de contratos, riscos e decisões estratégicas antes que virem litígio.</p></article>
        <article class="area"><span>II</span><h3>Atuação empresarial</h3><p>Suporte contínuo para empresas, sócios e operações do dia a dia.</p></article>
        <article class="area"><span>III</span><h3>Planejamento patrimonial</h3><p>Organização sucessória e proteção de bens com segurança jurídica.</p></article>
        <article class="area"><span>IV</span><h3>Atendimento presencial e online</h3><p>Reuniões agendadas no escritório em {{cidade}} ou por videoconferência.</p></article>
      </div>
    </section>

    <section class="info">
      <div><span>Escritório</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener">Ver no mapa</a></div>
      <div><span>Horário</span><strong>Segunda a sexta, 8h30 às 18h</strong></div>
      <div><span>Contato</span><strong><a href="{{tel_link}}">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div>
    </section>
  </main>

  <footer><span>{{nome}} · {{cidade}} · © {{ano}}</span>${renderRedesMin()}</footer>
</div>
<div class="mob-bar"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar pelo WhatsApp</span></a></div>
</body>
</html>`,
    exemplo: {
      nome: "Vasconcelos & Mello Advocacia",
      categoria: "Escritório de advocacia",
      cidade: "Campinas, SP",
      endereco: "Av. José de Souza Campos, 1100, Cambuí, Campinas - SP",
      telefone: "(19) 99512-0940",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "142",
    },
  },
  ...MODELOS_COMPLETOS,
  ...MODELOS_EDITORIAL,
  {
    slug: "garimpo-nutricao-clinica",
    nome: "Nutrição Clínica & Longevidade · consultório minimalista",
    resumo: "Estilo suíço clínico em branco-gelo e verde-oliva, 4 pilares de exames e biomarcadores, jornada em 3 etapas e WhatsApp.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
${MOTION_HEAD}
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#fbfcfb;--surface:#eef2f0;--ink:#0f2220;--muted:#4a5f5c;--accent:#2b5948;--line:rgba(15,34,32,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;border-bottom:1px solid var(--line)}
.brand{font-weight:700;font-size:18px;letter-spacing:-.02em;text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 24px;background:var(--accent);color:#fff;text-decoration:none;border-radius:6px;font-size:15px;font-weight:600;transition:filter .18s ease,transform .18s ease}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-soft{background:var(--surface);color:var(--ink)}
.hero{padding:52px 0 64px;display:grid;gap:36px;align-items:center;border-bottom:1px solid var(--line)}
.hero h1{font-size:clamp(42px,6.4vw,78px);line-height:.98}
.hero .lead{margin-top:16px;font-size:19px;color:var(--muted);max-width:470px}
.hero-meta{margin-top:18px;font-size:15px;color:var(--muted)}
.hero-meta strong{color:var(--ink)}
.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.hero-photo{border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:var(--surface);border:1px solid var(--line)}
.hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:64px 0;border-bottom:1px solid var(--line)}
.sec h2{font-size:clamp(32px,4.5vw,48px);margin-bottom:32px}
.pilares{display:grid;gap:18px}
.pilar{background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:26px}
.pilar span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:8px}
.pilar h3{font-size:21px;font-weight:600;margin-bottom:6px}
.pilar p{font-size:15px;color:var(--muted)}
.steps{display:grid;gap:24px}
.step{padding-top:16px;border-top:1px solid var(--ink)}
.step b{display:block;font-size:13px;letter-spacing:.12em;color:var(--accent);margin-bottom:6px}
.step strong{display:block;font-size:19px;margin-bottom:4px}
.step p{font-size:15px;color:var(--muted)}
.info{display:grid;gap:24px;padding:56px 0}
.info span{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.info strong{display:block;font-size:17px;font-weight:500}
footer{padding:24px 0 36px;border-top:1px solid var(--line);font-size:14px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
.mob-bar{position:fixed;left:0;right:0;bottom:0;z-index:20;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(251,252,251,.96);backdrop-filter:blur(8px);border-top:1px solid var(--line)}
.mob-bar .btn{width:100%}
@media(min-width:820px){
  body{padding-bottom:0}
  .mob-bar{display:none}
  .hero{grid-template-columns:1.08fr .92fr;gap:52px}
  .pilares{grid-template-columns:repeat(2,1fr)}
  .steps{grid-template-columns:repeat(3,1fr)}
  .info{grid-template-columns:repeat(3,1fr)}
}
${MOTION_CSS}
${MIN_REDES_CSS}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav" aria-label="Principal">
    <a class="brand" href="#topo">{{nome}}</a>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar consulta</span></a>
  </nav>

  <header class="hero" id="topo">
    <div>
      <h1>{{nome}}</h1>
      <p class="lead">{{categoria}} em {{cidade}}. Nutrição clínica de precisão para longevidade, prevenção metabólica e qualidade de vida.</p>
      <p class="hero-meta">★ <strong>{{nota}}</strong> no Google · {{avaliacoes}} avaliações de pacientes</p>
      <div class="hero-actions">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
        <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Ver endereço</a>
      </div>
    </div>
    <div class="hero-photo" data-r="foto"><img class="mv-par" src="/modelos/nutricao/clinica.jpg" alt="Consultório de {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="sec">
      <h2 data-r="">Pilares do acompanhamento clínico</h2>
      <div class="pilares">
        <article class="pilar" data-r="" style="--d:0ms"><span>Biomarcadores</span><h3>Análise laboratorial detalhada</h3><p>Leitura minuciosa de glicemia, perfil lipídico, vitaminas e marcadores inflamatórios para condutas precisas.</p></article>
        <article class="pilar" data-r="" style="--d:70ms"><span>Individualidade</span><h3>Plano alimentar realista</h3><p>Prescrição personalizada que respeita preferências, exames, horários de trabalho e saúde digestiva.</p></article>
        <article class="pilar" data-r="" style="--d:140ms"><span>Prevenção</span><h3>Longevidade e metabolismo</h3><p>Controle de resistência à insulina, colesterol, pressão e composição corporal saudável ao longo dos anos.</p></article>
        <article class="pilar" data-r="" style="--d:210ms"><span>Continuidade</span><h3>Presencial e teleconsulta</h3><p>Acompanhamento estruturado no consultório em {{cidade}} ou por vídeo com a mesma profundidade clínica.</p></article>
      </div>
    </section>

    <section class="sec">
      <h2 data-r="">Como funciona a jornada</h2>
      <div class="steps">
        <div class="step" data-r="" style="--d:0ms"><b>01</b><strong>Consulta de 60 minutos</strong><p>Escuta detalhada da história clínica, exames, sono, rotina e objetivos.</p></div>
        <div class="step" data-r="" style="--d:80ms"><b>02</b><strong>Plano e orientações claras</strong><p>Entrega do plano alimentar, lista de substituições e suplementação sob medida.</p></div>
        <div class="step" data-r="" style="--d:160ms"><b>03</b><strong>Retorno e ajustes</strong><p>Reavaliação de sintomas, medidas e exames para consolidar os ganhos.</p></div>
      </div>
    </section>

    <section class="info">
      <div><span>Consultório</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener">Ver no Google Maps</a></div>
      <div><span>Horário</span><strong>Segunda a sexta, 8h às 18h</strong></div>
      <div><span>Contato</span><strong><a href="{{tel_link}}">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener">Agendar pelo WhatsApp</a></div>
    </section>
  </main>

  <footer><span>{{nome}} · {{cidade}} · © {{ano}}</span>${renderRedesMin()}</footer>
</div>
<div class="mob-bar"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${MOTION_JS}
</body>
</html>`,
    exemplo: {
      nome: "Dra. Beatriz Vasconcelos Nutrição Clínica",
      categoria: "Nutrição clínica e longevidade",
      cidade: "Campinas, SP",
      endereco: "Av. José de Souza Campos, 820, Cambuí, Campinas - SP",
      telefone: "(19) 99604-2190",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "154",
    },
  },
];
