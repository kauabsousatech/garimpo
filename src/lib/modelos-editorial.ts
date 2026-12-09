import type { ModeloPronto } from "@/lib/modelos-prontos";
import { FB_ICON, IG_ICON, WA_HREF, WA_ICON } from "@/lib/lp-blocos";

/**
 * 5 templates autorais inspirados em referências de Landing.gallery
 * (Zettajoule, Digital Original, Inglot, Questrade, Symmetry AI).
 * Cada modelo tem arquitetura, paleta, ritmo e nível de sobriedade próprios,
 * variando do arquitetônico/clean-dinâmico (advocacia, estética) ao solto/editorial (beleza, nutrição, gastronomia).
 */

const SHARED_REVEAL_JS = `<script>(()=>{const d=document,h=d.documentElement;h.classList.add("js");const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;const els=[...d.querySelectorAll("[data-r],[data-count]")];if(calmo||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"))}else{const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target;el.classList.add("in");io.unobserve(el);if(el.hasAttribute("data-count")){const raw=el.getAttribute("data-count")||"",alvo=parseFloat(raw);if(!isNaN(alvo)){const casas=(raw.split(".")[1]||"").length,t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/1100),v=alvo*(1-Math.pow(1-p,3));el.textContent=v.toLocaleString("pt-BR",{minimumFractionDigits:casas,maximumFractionDigits:casas});if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}}},{rootMargin:"0px 0px -6% 0px",threshold:.08});els.forEach(e=>io.observe(e));setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.05)e.classList.add("in")}),120)}d.querySelectorAll("[data-tabs]").forEach(box=>{const btns=[...box.querySelectorAll("[data-tab]")],panels=[...box.querySelectorAll("[data-panel]")];const go=i=>{btns.forEach((b,k)=>b.setAttribute("aria-selected",String(k===i)));panels.forEach((p,k)=>p.hidden=k!==i)};btns.forEach((b,i)=>b.addEventListener("click",()=>go(i)));go(0)});d.querySelectorAll("[data-expand]").forEach(g=>{const items=[...g.querySelectorAll("[data-ex-item]")];const set=i=>items.forEach((it,k)=>it.setAttribute("data-open",String(k===i)));items.forEach((it,i)=>{it.addEventListener("click",()=>set(i));it.addEventListener("mouseenter",()=>{if(innerWidth>=860)set(i)})});set(0)});if(!calmo){d.querySelectorAll("[data-spot]").forEach(el=>{el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.setProperty("--mx",(e.clientX-r.left)+"px");el.style.setProperty("--my",(e.clientY-r.top)+"px")})})}const bar=d.querySelector("[data-prog]");if(bar&&!calmo){const u=()=>{const max=Math.max(1,d.documentElement.scrollHeight-innerHeight);bar.style.transform="scaleX("+Math.min(1,Math.max(0,scrollY/max))+")"};addEventListener("scroll",u,{passive:true});u()}})()</script>`;

export const MODELOS_EDITORIAL: ModeloPronto[] = [
  {
    slug: "garimpo-advocacia-precision",
    nome: "Advocacia Arquitetônica · clean e dinâmico (Zettajoule)",
    resumo: "Grade suíça com linhas finas, abas interativas de atuação, barra de leitura e contraste azul-ardósia. Sério, sofisticado e dinâmico.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f7f7f4;--ink:#0e1116;--muted:#525a66;--dark:#0f1722;--accent:#a47143;--line:rgba(14,17,22,.13);--dline:rgba(247,247,244,.14)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:80px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.025em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.prog{position:fixed;top:0;left:0;right:0;height:2px;background:var(--accent);transform-origin:0 50%;transform:scaleX(0);z-index:60}
.frame{max-width:1180px;margin:0 auto;border-inline:1px solid var(--line)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 24px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:40;background:rgba(247,247,244,.92);backdrop-filter:blur(12px)}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:23px;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.links{display:none;gap:28px;font-size:14px;color:var(--muted)}
.links a{text-decoration:none;transition:color .18s}
.links a:hover{color:var(--ink)}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:0 20px;background:var(--dark);color:#fff;text-decoration:none;font-size:14px;font-weight:600;border-radius:2px;transition:background .18s}
.cta:hover{background:var(--accent)}
.cta-line{background:transparent;color:var(--ink);border:1px solid var(--line)}
.cta-line:hover{background:#ecece7;color:var(--ink)}
.hero{display:grid;border-bottom:1px solid var(--line)}
.hero-l{padding:52px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600}
.hero h1{font-size:clamp(44px,6.8vw,86px);line-height:.94;margin-top:14px}
.hero h1 em{font-style:italic;color:var(--accent)}
.hero .lead{margin-top:20px;font-size:18px;color:var(--muted);max-width:46ch}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.hero-stats{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);padding-top:20px;gap:16px}
.hero-stats strong{display:block;font-family:"Instrument Serif",Georgia,serif;font-size:32px;line-height:1}
.hero-stats span{font-size:13px;color:var(--muted)}
.hero-r{border-top:1px solid var(--line);overflow:hidden;background:#e9e8e2;aspect-ratio:4/3}
.hero-r img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block}
.dark-sec{background:var(--dark);color:#f7f7f4;border-bottom:1px solid var(--line)}
.dark-head{padding:56px 24px 32px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;border-bottom:1px solid var(--dline)}
.dark-head h2{font-size:clamp(34px,4.8vw,56px);line-height:.98}
.dark-head p{max-width:40ch;color:rgba(247,247,244,.7);font-size:16px}
.tabs-wrap{display:grid}
.tab-list{display:flex;flex-direction:column;border-bottom:1px solid var(--dline)}
.tab-btn{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:22px 24px;border-bottom:1px solid var(--dline);font-size:18px;color:rgba(247,247,244,.64);transition:background .18s,color .18s}
.tab-btn:last-child{border-bottom:0}
.tab-btn span{font-size:12px;letter-spacing:.14em;color:var(--accent);font-weight:700}
.tab-btn[aria-selected="true"]{background:rgba(255,255,255,.06);color:#fff}
.tab-btn:hover{color:#fff}
.tab-panels{padding:36px 24px}
.panel h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(28px,3.6vw,42px);line-height:1.05;margin-bottom:14px}
.panel p{color:rgba(247,247,244,.76);font-size:17px;max-width:52ch}
.panel ul{margin:24px 0 28px;padding:0;list-style:none;display:grid;gap:10px}
.panel li{padding-left:18px;position:relative;color:rgba(247,247,244,.88);font-size:15px}
.panel li::before{content:"";position:absolute;left:0;top:10px;width:7px;height:1px;background:var(--accent)}
.split{display:grid;border-bottom:1px solid var(--line)}
.split-img{aspect-ratio:4/3;overflow:hidden;border-bottom:1px solid var(--line)}
.split-img img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block}
.split-txt{padding:48px 24px;display:flex;flex-direction:column;justify-content:center;gap:18px}
.split-txt h2{font-size:clamp(32px,4.4vw,48px);line-height:1}
.split-txt p{color:var(--muted);font-size:17px;max-width:48ch}
.contact{display:grid;border-bottom:1px solid var(--line)}
.c-cell{padding:28px 24px;border-bottom:1px solid var(--line)}
.c-cell:last-child{border-bottom:0}
.c-cell span{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:8px}
.c-cell strong{display:block;font-size:17px;font-weight:500}
.foot{padding:22px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;font-size:13px;color:var(--muted)}
.redes{display:inline-flex;gap:10px;flex-wrap:wrap}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--line);text-decoration:none;font-size:13px;font-weight:600;transition:background .18s}
.redes a:hover{background:#ecece7}
.redes a[href=""]{display:none}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(247,247,244,.95);border-top:1px solid var(--line)}
.mob .cta{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .links{display:flex}
  .hero{grid-template-columns:1.15fr .85fr}
  .hero-l{padding:72px 44px}
  .hero-r{border-top:0;border-left:1px solid var(--line);aspect-ratio:auto;min-height:520px}
  .dark-head{padding:72px 44px 36px}
  .tabs-wrap{grid-template-columns:340px 1fr}
  .tab-list{border-bottom:0;border-right:1px solid var(--dline)}
  .tab-panels{padding:48px 52px}
  .split{grid-template-columns:.9fr 1.1fr}
  .split-img{border-bottom:0;border-right:1px solid var(--line);aspect-ratio:auto;min-height:420px}
  .split-txt{padding:64px 52px}
  .contact{grid-template-columns:repeat(3,1fr)}
  .c-cell{border-bottom:0;border-right:1px solid var(--line)}
  .c-cell:last-child{border-right:0}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}*{transition:none!important}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="prog" data-prog aria-hidden="true"></div>
<div class="frame">
  <nav class="nav" aria-label="Seções">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#atuacao">Atuação</a>
      <a href="#escritorio">O escritório</a>
      <a href="#contato">Contato</a>
    </div>
    <a class="cta" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar consulta</span></a>
  </nav>

  <header class="hero" id="topo">
    <div class="hero-l">
      <div>
        <p class="kicker">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Atuação jurídica estratégica, sigilosa e técnica para decisões patrimoniais, empresariais e contenciosas de alta complexidade.</p>
        <div class="hero-acts">
          <a class="cta" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
          <a class="cta cta-line" href="{{maps_link}}" target="_blank" rel="noopener">Ver localização</a>
        </div>
      </div>
      <div class="hero-stats">
        <div><strong>{{nota}} ★</strong><span>{{avaliacoes}} avaliações no Google</span></div>
        <div><strong>Presencial & Online</strong><span>Atendimento em {{cidade}} e todo o Brasil</span></div>
      </div>
    </div>
    <div class="hero-r" data-r=""><img src="/modelos/editorial/advocacia-1.webp" alt="Atendimento em {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="dark-sec" id="atuacao" data-tabs>
      <div class="dark-head" data-r="">
        <h2>Frentes de atuação</h2>
        <p>Selecione uma área para consultar escopo e entregáveis. Cada demanda é conduzida diretamente por sócios.</p>
      </div>
      <div class="tabs-wrap">
        <div class="tab-list" role="tablist" aria-label="Áreas jurídicas">
          <button class="tab-btn" type="button" role="tab" data-tab><span>01</span>Empresarial & Contratos</button>
          <button class="tab-btn" type="button" role="tab" data-tab><span>02</span>Patrimonial & Sucessório</button>
          <button class="tab-btn" type="button" role="tab" data-tab><span>03</span>Contencioso Estratégico</button>
          <button class="tab-btn" type="button" role="tab" data-tab><span>04</span>Consultoria Preventiva</button>
        </div>
        <div class="tab-panels">
          <div class="panel" data-panel>
            <h3>Segurança jurídica para empresas e sócios</h3>
            <p>Estruturação societária, revisão de contratos críticos e governança para operações que exigem previsibilidade.</p>
            <ul>
              <li>Acordos de sócios, contratos comerciais e parcerias</li>
              <li>Análise de risco contratual antes da assinatura</li>
              <li>Assessoria recorrente com comunicação direta</li>
            </ul>
            <a class="cta" style="background:var(--accent)" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Solicitar reunião</span></a>
          </div>
          <div class="panel" data-panel hidden>
            <h3>Proteção patrimonial e planejamento sucessório</h3>
            <p>Organização clara de bens familiares e empresariais com foco em continuidade e eficiência tributária.</p>
            <ul>
              <li>Inventários extrajudiciais e judiciais conduzidos com discrição</li>
              <li>Estruturação de holdings familiares e doações planejadas</li>
              <li>Revisão de regimes de bens e pactos patrimoniais</li>
            </ul>
            <a class="cta" style="background:var(--accent)" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação</span></a>
          </div>
          <div class="panel" data-panel hidden>
            <h3>Defesa técnica em disputas de alto impacto</h3>
            <p>Atuação firme em litígios cíveis e empresariais, combinando negociação qualificada e rigor processual.</p>
            <ul>
              <li>Diagnóstico probabilístico de cenários e prazos</li>
              <li>Relatórios objetivos sobre cada movimentação do caso</li>
              <li>Estratégias de acordo quando vantajoso ao cliente</li>
            </ul>
            <a class="cta" style="background:var(--accent)" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Consultar um advogado</span></a>
          </div>
          <div class="panel" data-panel hidden>
            <h3>Decisões orientadas antes do conflito</h3>
            <p>Pareceres objetivos e reuniões sob demanda para evitar passivos antes que se tornem processos.</p>
            <ul>
              <li>Segunda opinião jurídica em casos em andamento</li>
              <li>Conformidade documental e mitigação de riscos</li>
              <li>Atendimento presencial em {{cidade}} ou por vídeo</li>
            </ul>
            <a class="cta" style="background:var(--accent)" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Conversar no WhatsApp</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="split" id="escritorio">
      <div class="split-img" data-r=""><img src="/modelos/editorial/advocacia-2.webp" alt="Escritório {{nome}}" loading="lazy"></div>
      <div class="split-txt" data-r="">
        <p class="kicker">Método de trabalho</p>
        <h2>Clareza técnica, zero juridiquês</h2>
        <p>Em {{nome}}, cada cliente recebe diagnóstico franco sobre caminhos, prazos e custos desde a primeira conversa. Acompanhamento próximo sem intermediários.</p>
        <div><a class="cta" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Iniciar atendimento</span></a></div>
      </div>
    </section>

    <section class="contact" id="contato">
      <div class="c-cell"><span>Endereço</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Abrir no Google Maps</a></div>
      <div class="c-cell"><span>Horário</span><strong>Segunda a sexta, 8h30 às 18h</strong><span style="text-transform:none;letter-spacing:0;color:var(--muted);font-weight:400;margin-top:4px">Atendimento com hora marcada</span></div>
      <div class="c-cell"><span>Contato direto</span><strong><a href="{{tel_link}}" style="text-decoration:none">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Chamar no WhatsApp</a></div>
    </section>
  </main>

  <footer class="foot">
    <span>{{nome}} · {{cidade}} · © {{ano}}</span>
    <div class="redes" aria-label="Redes sociais">
      <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
      <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
    </div>
  </footer>
</div>
<div class="mob"><a class="cta" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Lacerda & Viana Advocacia",
      categoria: "Advocacia estratégica",
      cidade: "São Paulo, SP",
      endereco: "Av. Brigadeiro Faria Lima, 2100, Jardim Paulistano, São Paulo - SP",
      telefone: "(11) 99402-7100",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "136",
    },
  },
  {
    slug: "garimpo-estetica-atelier",
    nome: "Estética Atelier · galeria clean e dinâmica (Digital Original)",
    resumo: "Estética sofisticada com ritmo de galeria de arte, portfólio filtrável por protocolo, abas limpas e tipografia de alto padrão.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#f6f4f0;--surface:#ebe6de;--ink:#141312;--muted:#605952;--accent:#5c3d2e;--line:rgba(20,19,18,.11)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.025em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;border-bottom:1px solid var(--line)}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:25px;text-decoration:none}
.links{display:none;gap:28px;font-size:14px;color:var(--muted)}
.links a{text-decoration:none;transition:color .18s}
.links a:hover{color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 24px;background:var(--ink);color:#fff;text-decoration:none;border-radius:999px;font-size:14px;font-weight:600;transition:background .18s,transform .18s}
.btn:hover{background:var(--accent);transform:translateY(-1px)}
.btn-out{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn-out:hover{background:var(--surface);color:var(--ink)}
.hero{padding:52px 0 64px;display:grid;gap:36px;align-items:end;border-bottom:1px solid var(--line)}
.hero-k{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(48px,8vw,104px);line-height:.9}
.hero h1 em{font-style:italic;color:var(--accent)}
.hero-bot{display:flex;flex-direction:column;gap:20px;margin-top:26px;max-width:440px}
.hero-bot p{font-size:18px;color:var(--muted)}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px}
.hero-img{border-radius:4px;overflow:hidden;aspect-ratio:16/11;background:var(--surface)}
.hero-img img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:72px 0;border-bottom:1px solid var(--line)}
.sec-bar{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:36px}
.sec h2{font-size:clamp(34px,5vw,58px);line-height:.98}
.pills{display:flex;flex-wrap:wrap;gap:8px}
.pill{all:unset;cursor:pointer;padding:9px 18px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:500;color:var(--muted);transition:background .18s,color .18s,border-color .18s}
.pill[aria-selected="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
.gallery{display:grid;gap:22px}
.g-item{margin:0}
.g-pic{aspect-ratio:3/4;overflow:hidden;background:var(--surface);border-radius:3px}
.g-pic img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.g-item:hover .g-pic img{transform:scale(1.04)}
.g-item figcaption{margin-top:12px;display:flex;justify-content:space-between;gap:12px;font-size:14px;color:var(--muted)}
.g-item figcaption strong{color:var(--ink);font-weight:600}
.proto-rows{border-top:1px solid var(--line)}
.prow{display:grid;gap:8px;padding:24px 0;border-bottom:1px solid var(--line);transition:padding-left .2s}
.prow:hover{padding-left:8px}
.prow h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.05}
.prow p{font-size:15px;color:var(--muted)}
.prow span{font-size:13px;color:var(--accent);font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.info-band{padding:64px 0;display:grid;gap:24px}
.info-band div span{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.info-band div strong{display:block;font-size:17px;font-weight:500}
.foot{padding:24px 0 36px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;font-size:14px;color:var(--muted)}
.redes{display:inline-flex;gap:10px;flex-wrap:wrap}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid var(--line);text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(246,244,240,.95);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .links{display:flex}
  .hero{grid-template-columns:.95fr 1.05fr;gap:56px;padding:72px 0 80px}
  .gallery{grid-template-columns:1.15fr 1fr 1fr;gap:24px}
  .prow{grid-template-columns:280px 1fr 130px;align-items:baseline;gap:28px}
  .prow span{text-align:right}
  .info-band{grid-template-columns:repeat(3,1fr)}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}*{transition:none!important}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav" aria-label="Principal">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#galeria">Portfólio</a>
      <a href="#protocolos">Protocolos</a>
      <a href="#contato">Contato</a>
    </div>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar</span></a>
  </nav>

  <header class="hero" id="topo">
    <div>
      <p class="hero-k">{{categoria}} · {{cidade}}</p>
      <h1>{{nome}}</h1>
      <div class="hero-bot">
        <p>Curadoria clínica para pele, contorno e luminosidade natural — onde cada detalhe é pensado sem excessos.</p>
        <p style="font-size:14px">★ <strong style="color:var(--ink)">{{nota}}</strong> no Google · {{avaliacoes}} avaliações</p>
        <div class="hero-acts">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação</span></a>
          <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
        </div>
      </div>
    </div>
    <div class="hero-img" data-r=""><img src="/modelos/estetica/harmonizacao.jpg" alt="Ambiente clínico de {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="sec" id="galeria" data-tabs>
      <div class="sec-bar" data-r="">
        <h2>Curadoria & portfólio</h2>
        <div class="pills" role="tablist" aria-label="Categorias do portfólio">
          <button class="pill" type="button" role="tab" data-tab>Visão geral</button>
          <button class="pill" type="button" role="tab" data-tab>Pele & Bioestímulo</button>
          <button class="pill" type="button" role="tab" data-tab>Harmonização Sutil</button>
        </div>
      </div>
      <div data-panel>
        <div class="gallery">
          <figure class="g-item" data-r=""><div class="g-pic"><img src="/modelos/estetica/port-estetica-1.jpg" alt="Revitalização de pele em {{nome}}" loading="lazy"></div><figcaption><strong>Revitalização</strong><span>Pele & Viço</span></figcaption></figure>
          <figure class="g-item" data-r=""><div class="g-pic"><img src="/modelos/estetica/port-harm-1.jpg" alt="Equilíbrio facial em {{nome}}" loading="lazy"></div><figcaption><strong>Contorno natural</strong><span>Harmonização</span></figcaption></figure>
          <figure class="g-item" data-r=""><div class="g-pic"><img src="/modelos/estetica/detalhe.jpg" alt="Ativos e cuidados em {{nome}}" loading="lazy"></div><figcaption><strong>Ritual autoral</strong><span>Cuidado contínuo</span></figcaption></figure>
        </div>
      </div>
      <div data-panel hidden>
        <div class="gallery">
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/port-estetica-1.jpg" alt="Hidratação profunda em {{nome}}" loading="lazy"></div><figcaption><strong>Luminosidade</strong><span>60 min</span></figcaption></figure>
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/port-harm-2.jpg" alt="Bioestímulo em {{nome}}" loading="lazy"></div><figcaption><strong>Bioestimuladores</strong><span>Colágeno</span></figcaption></figure>
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/detalhe.jpg" alt="Ativos botânicos em {{nome}}" loading="lazy"></div><figcaption><strong>Pós-protocolo</strong><span>Calma & viço</span></figcaption></figure>
        </div>
      </div>
      <div data-panel hidden>
        <div class="gallery">
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/port-harm-1.jpg" alt="Proporção facial em {{nome}}" loading="lazy"></div><figcaption><strong>Proporção</strong><span>Avaliação 3D</span></figcaption></figure>
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/port-harm-3.jpg" alt="Expressão natural em {{nome}}" loading="lazy"></div><figcaption><strong>Naturalidade</strong><span>Sem excessos</span></figcaption></figure>
          <figure class="g-item"><div class="g-pic"><img src="/modelos/estetica/hero.jpg" alt="Suíte de atendimento em {{nome}}" loading="lazy"></div><figcaption><strong>Privacidade</strong><span>Hora marcada</span></figcaption></figure>
        </div>
      </div>
    </section>

    <section class="sec" id="protocolos">
      <div class="sec-bar" data-r="">
        <h2>Protocolos essenciais</h2>
        <a class="btn btn-out" href="${WA_HREF}" target="_blank" rel="noopener">Consultar indicação</a>
      </div>
      <div class="proto-rows">
        <article class="prow" data-r=""><h3>Bioestímulo de colágeno</h3><p>Firmeza gradual e melhora de textura respeitando a arquitetura natural do rosto.</p><span>Sob avaliação</span></article>
        <article class="prow" data-r=""><h3>Gerenciamento de pele</h3><p>Limpeza profunda, peelings suaves e ativos selecionados para viço sustentado.</p><span>60 min</span></article>
        <article class="prow" data-r=""><h3>Harmonização discreta</h3><p>Ajustes precisos para devolver descanso ao olhar e equilíbrio ao perfil.</p><span>Retorno imediato</span></article>
      </div>
    </section>

    <section class="info-band" id="contato">
      <div><span>Atelier</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Abrir no Google Maps</a></div>
      <div><span>Horário</span><strong>Segunda a sexta, 9h às 19h · Sáb 9h às 14h</strong></div>
      <div><span>Agendamento</span><strong><a href="{{tel_link}}" style="text-decoration:none">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Chamar no WhatsApp</a></div>
    </section>
  </main>

  <footer class="foot">
    <span>{{nome}} · {{cidade}} · © {{ano}}</span>
    <div class="redes" aria-label="Redes sociais">
      <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
      <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
    </div>
  </footer>
</div>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Atelier Verve Dermatologia & Estética",
      categoria: "Estética e dermatologia",
      cidade: "São Paulo, SP",
      endereco: "Rua Bela Cintra, 1780, Jardins, São Paulo - SP",
      telefone: "(11) 99610-3320",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "189",
    },
  },
  {
    slug: "garimpo-beleza-editorial",
    nome: "Beleza & Makeup · editorial high-fashion (Inglot)",
    resumo: "Contraste de revista em branco puro, preto absoluto e framboesa: lookbook 3:4, marquee editorial e menu interativo por abas.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#ffffff;--ink:#0b0b0c;--muted:#57575e;--accent:#b81d4c;--surface:#f4f3f5;--line:rgba(11,11,12,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.55 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px;overflow-x:clip}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:800;letter-spacing:-.045em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 24px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:40;background:rgba(255,255,255,.94);backdrop-filter:blur(10px)}
.brand{font-family:"Bricolage",system-ui,sans-serif;font-weight:800;font-size:19px;text-transform:uppercase;letter-spacing:-.02em;text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 22px;background:var(--ink);color:#fff;text-decoration:none;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;transition:background .18s}
.btn:hover{background:var(--accent)}
.btn-accent{background:var(--accent);color:#fff}
.btn-accent:hover{background:var(--ink)}
.hero{display:grid;border-bottom:1px solid var(--line)}
.hero-copy{padding:48px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:28px}
.tag{display:inline-block;align-self:flex-start;padding:5px 12px;background:var(--ink);color:#fff;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
.hero h1{font-size:clamp(46px,8vw,96px);line-height:.9;text-transform:uppercase}
.hero .lead{font-size:19px;color:var(--muted);max-width:40ch;margin-top:16px}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.hero-pic{aspect-ratio:4/3;overflow:hidden;background:var(--surface)}
.hero-pic img{width:100%;height:100%;object-fit:cover;display:block}
.ticker{overflow:hidden;background:var(--ink);color:#fff;padding:14px 0;font-family:"Bricolage",system-ui,sans-serif;font-size:16px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.track{display:flex;width:max-content;animation:tk 28s linear infinite}
.ticker:hover .track{animation-play-state:paused}
.track span{padding-right:36px;white-space:nowrap}
.track i{color:var(--accent);font-style:normal;margin-right:36px}
@keyframes tk{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}
.sec{padding:72px 0;border-bottom:1px solid var(--line)}
.sec-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:32px}
.sec h2{font-size:clamp(34px,5vw,58px);line-height:.94;text-transform:uppercase}
.lookbook{display:grid;gap:16px}
.look{position:relative;margin:0;overflow:hidden;aspect-ratio:3/4;background:var(--surface)}
.look img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.look:hover img{transform:scale(1.05)}
.look figcaption{position:absolute;left:14px;right:14px;bottom:14px;padding:12px 14px;background:rgba(11,11,12,.82);color:#fff;display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:600}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.tbtn{all:unset;cursor:pointer;padding:10px 18px;border:1px solid var(--line);font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;transition:background .18s,color .18s}
.tbtn[aria-selected="true"]{background:var(--accent);color:#fff;border-color:var(--accent)}
.menu-rows{border-top:2px solid var(--ink)}
.mrow{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:18px 0;border-bottom:1px solid var(--line)}
.mrow strong{font-size:19px}
.mrow small{display:block;font-size:14px;color:var(--muted);margin-top:2px}
.mrow b{font-family:"Bricolage",system-ui,sans-serif;font-size:22px;color:var(--accent);white-space:nowrap}
.dark-foot{background:var(--ink);color:#fff;padding:64px 24px 36px}
.df-in{max-width:1200px;margin:0 auto}
.df-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;padding-bottom:40px;border-bottom:1px solid rgba(255,255,255,.14)}
.df-top h2{font-size:clamp(36px,5.5vw,68px);line-height:.94;text-transform:uppercase;max-width:12ch}
.df-grid{display:grid;gap:20px;padding:32px 0;font-size:15px;color:rgba(255,255,255,.78)}
.df-grid b{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#ff86a8;margin-bottom:6px}
.redes{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;border:1px solid rgba(255,255,255,.24);color:#fff;text-decoration:none;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.redes a[href=""]{display:none}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .hero{grid-template-columns:1.05fr .95fr}
  .hero-copy{padding:64px 48px}
  .hero-pic{aspect-ratio:auto;min-height:580px}
  .lookbook{grid-template-columns:repeat(3,1fr)}
  .df-grid{grid-template-columns:repeat(3,1fr)}
}
@media(prefers-reduced-motion:reduce){.track{animation:none}.js [data-r]{opacity:1;transform:none;transition:none}}
[hidden]{display:none!important}
</style>
</head>
<body>
<nav class="nav" aria-label="Principal">
  <a class="brand" href="#topo">{{nome}}</a>
  <a class="btn btn-accent" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar</span></a>
</nav>

<header class="hero" id="topo">
  <div class="hero-copy">
    <span class="tag">{{categoria}} · {{cidade}}</span>
    <div>
      <h1>{{nome}}</h1>
      <p class="lead">Sobrancelhas, cílios, unhas em gel e produção de beleza com acabamento editorial e hora marcada.</p>
      <div class="hero-acts">
        <a class="btn btn-accent" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar no WhatsApp</span></a>
        <a class="btn" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
      </div>
    </div>
    <p style="font-size:14px;color:var(--muted)">★★★★★ <strong style="color:var(--ink)">{{nota}}</strong> no Google · {{avaliacoes}} avaliações verificadas</p>
  </div>
  <div class="hero-pic"><img src="/modelos/estetica/studio.jpg" alt="Studio {{nome}}" fetchpriority="high"></div>
</header>

<div class="ticker" aria-hidden="true">
  <div class="track">
    <span>Brow Lamination</span><i>✦</i><span>Lash Lifting</span><i>✦</i><span>Nail Design</span><i>✦</i><span>Makeup Editorial</span><i>✦</i><span>{{cidade}}</span><i>✦</i>
    <span>Brow Lamination</span><i>✦</i><span>Lash Lifting</span><i>✦</i><span>Nail Design</span><i>✦</i><span>Makeup Editorial</span><i>✦</i><span>{{cidade}}</span><i>✦</i>
  </div>
</div>

<main>
  <section class="sec" id="lookbook">
    <div class="wrap">
      <div class="sec-h" data-r="">
        <h2>Lookbook</h2>
        <span style="font-size:14px;color:var(--muted)">Acabamento real, sem filtros pesados</span>
      </div>
      <div class="lookbook">
        <figure class="look" data-r=""><img src="/modelos/estetica/port-studio-1.jpg" alt="Brow lamination em {{nome}}" loading="lazy"><figcaption><span>01 · Brow Lamination</span><span>50 min</span></figcaption></figure>
        <figure class="look" data-r=""><img src="/modelos/estetica/port-studio-2.jpg" alt="Lash lifting em {{nome}}" loading="lazy"><figcaption><span>02 · Lash Lifting</span><span>60 min</span></figcaption></figure>
        <figure class="look" data-r=""><img src="/modelos/estetica/port-studio-3.jpg" alt="Esmaltação em gel em {{nome}}" loading="lazy"><figcaption><span>03 · Gel & Blindagem</span><span>55 min</span></figcaption></figure>
      </div>
    </div>
  </section>

  <section class="sec" id="servicos" data-tabs>
    <div class="wrap">
      <div class="sec-h" data-r="">
        <h2>Menu do studio</h2>
        <div class="tabs" role="tablist" aria-label="Categorias de serviços">
          <button class="tbtn" type="button" role="tab" data-tab>Olhar & Sobrancelhas</button>
          <button class="tbtn" type="button" role="tab" data-tab>Unhas & Gel</button>
          <button class="tbtn" type="button" role="tab" data-tab>Makeup & Eventos</button>
        </div>
      </div>
      <div class="menu-rows" data-panel>
        <div class="mrow"><div><strong>Design estratégico de sobrancelhas</strong><small>35 min · mapeamento facial e acabamento na pinça</small></div><b>R$ 65</b></div>
        <div class="mrow"><div><strong>Brow Lamination + nutrição</strong><small>50 min · fios alinhados com efeito natural cheio</small></div><b>R$ 150</b></div>
        <div class="mrow"><div><strong>Lash Lifting com coloração</strong><small>60 min · curvatura duradoura nos cílios naturais</small></div><b>R$ 175</b></div>
      </div>
      <div class="menu-rows" data-panel hidden>
        <div class="mrow"><div><strong>Esmaltação em gel</strong><small>50 min · cutilagem limpa e brilho por até 20 dias</small></div><b>R$ 95</b></div>
        <div class="mrow"><div><strong>Blindagem / banho de gel</strong><small>60 min · reforço natural para unhas mais resistentes</small></div><b>R$ 130</b></div>
        <div class="mrow"><div><strong>Spa dos pés + pedicure</strong><small>45 min · esfoliação, hidratação e acabamento</small></div><b>R$ 85</b></div>
      </div>
      <div class="menu-rows" data-panel hidden>
        <div class="mrow"><div><strong>Makeup social editorial</strong><small>75 min · pele leve, longa duração e acabamento fotográfico</small></div><b>R$ 260</b></div>
        <div class="mrow"><div><strong>Combo produção completa</strong><small>Maquiagem + escova/ondas sob agendamento</small></div><b>R$ 390</b></div>
      </div>
    </div>
  </section>
</main>

<footer class="dark-foot" id="contato">
  <div class="df-in">
    <div class="df-top">
      <h2>Reserve seu horário</h2>
      <a class="btn btn-accent" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
    </div>
    <div class="df-grid">
      <div><b>Endereço</b>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener">Ver no mapa</a></div>
      <div><b>Horários</b>Terça a sexta, 9h às 19h · Sábado, 9h às 17h</div>
      <div><b>Contato</b><a href="{{tel_link}}">{{telefone}}</a><div class="redes" aria-label="Redes sociais"><a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a><a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a></div></div>
    </div>
    <p style="font-size:13px;opacity:.55">{{nome}} · {{cidade}} · © {{ano}}</p>
  </div>
</footer>
<div class="mob"><a class="btn btn-accent" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Studio Rouge & Brow",
      categoria: "Studio de beleza e makeup",
      cidade: "Campinas, SP",
      endereco: "Rua Maria Monteiro, 1140, Cambuí, Campinas - SP",
      telefone: "(19) 99214-8890",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "342",
    },
  },
  {
    slug: "garimpo-nutricao-kinetic",
    nome: "Nutrição Dinâmica · seletor interativo (Questrade / Symmetry)",
    resumo: "Moderno e confiante com seletor interativo de objetivo no hero, painel de resultados, fotos editoriais e agendamento rápido.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f7f8f5;--surface:#e6f0ea;--ink:#0d1f18;--muted:#465a52;--accent:#157347;--dark:#0c1c15;--line:rgba(13,31,24,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.04em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1160px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 0;border-bottom:1px solid var(--line)}
.brand{font-family:"Bricolage",system-ui,sans-serif;font-weight:800;font-size:19px;text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:0 24px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:15px;font-weight:600;transition:filter .18s,transform .18s}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-dark{background:var(--ink);color:#fff}
.hero{padding:52px 0 64px;display:grid;gap:36px;align-items:center}
.hero h1{font-size:clamp(42px,6.6vw,80px);line-height:.94}
.hero h1 em{font-style:normal;color:var(--accent)}
.hero .lead{margin-top:18px;font-size:18px;color:var(--muted);max-width:46ch}
.selector{margin-top:26px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:20px}
.sel-label{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:12px}
.sel-btns{display:flex;flex-wrap:wrap;gap:8px}
.sel-btn{all:unset;cursor:pointer;padding:9px 15px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:600;color:var(--muted);transition:background .18s,color .18s,border-color .18s}
.sel-btn[aria-selected="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
.sel-out{margin-top:16px;padding-top:14px;border-top:1px solid var(--line);font-size:15px;color:var(--muted)}
.sel-out strong{display:block;color:var(--ink);font-size:17px;margin-bottom:4px}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.hero-media{display:grid;gap:14px}
.hm-main{border-radius:22px;overflow:hidden;aspect-ratio:4/3;background:var(--surface)}
.hm-main img{width:100%;height:100%;object-fit:cover;display:block}
.hm-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.hm-stat{background:var(--dark);color:#fff;border-radius:18px;padding:20px}
.hm-stat strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:32px;line-height:1;color:#86efac}
.hm-stat span{display:block;margin-top:6px;font-size:13px;color:rgba(255,255,255,.75)}
.hm-stat.light{background:var(--surface);color:var(--ink)}
.hm-stat.light strong{color:var(--accent)}
.hm-stat.light span{color:var(--muted)}
.sec{padding:68px 0;border-top:1px solid var(--line)}
.sec h2{font-size:clamp(32px,4.6vw,50px);line-height:1;margin-bottom:28px}
.steps{display:grid;gap:16px}
.step{background:#fff;border:1px solid var(--line);border-radius:18px;padding:26px}
.step b{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--surface);color:var(--accent);font-size:12px;margin-bottom:12px}
.step h3{font-size:22px;margin-bottom:6px}
.step p{font-size:15px;color:var(--muted)}
.cta-card{background:var(--dark);color:#fff;border-radius:28px;padding:44px 26px;display:grid;gap:28px;align-items:center}
.cta-card h2{font-size:clamp(32px,4.8vw,54px);line-height:.98;color:#fff}
.cta-card p{color:rgba(255,255,255,.76);margin-top:12px;max-width:44ch}
.cta-info{display:grid;gap:12px;font-size:15px;color:rgba(255,255,255,.82)}
.cta-info b{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#86efac;margin-bottom:2px}
.redes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.22);color:#fff;text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.foot{padding:24px 0 36px;text-align:center;font-size:13px;color:var(--muted)}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(247,248,245,.96);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .hero{grid-template-columns:1.05fr .95fr;gap:52px;padding:64px 0 72px}
  .steps{grid-template-columns:repeat(3,1fr)}
  .cta-card{grid-template-columns:1.15fr .85fr;padding:56px}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}}
[hidden]{display:none!important}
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
      <h1>Nutrição feita para <em>funcionar</em> na sua rotina</h1>
      <p class="lead">{{nome}} · {{categoria}} em {{cidade}}. Plano alimentar realista, exames interpretados com profundidade e acompanhamento próximo.</p>
      <div class="selector" data-tabs>
        <p class="sel-label">Qual é o seu objetivo agora?</p>
        <div class="sel-btns" role="tablist">
          <button class="sel-btn" type="button" role="tab" data-tab>Emagrecimento</button>
          <button class="sel-btn" type="button" role="tab" data-tab>Hipertrofia</button>
          <button class="sel-btn" type="button" role="tab" data-tab>Performance</button>
          <button class="sel-btn" type="button" role="tab" data-tab>Saúde & Exames</button>
        </div>
        <div class="sel-out" data-panel><strong>Déficit inteligente sem passar fome</strong>Refeições gostosas, substituições no aplicativo e constância real nos fins de semana.</div>
        <div class="sel-out" data-panel hidden><strong>Ganho de massa magra com precisão</strong>Ajuste de proteínas, timing de treino e suplementação apenas onde gera resultado.</div>
        <div class="sel-out" data-panel hidden><strong>Energia para treinos longos e provas</strong>Periodização de carboidratos, hidratação e recuperação muscular monitorada.</div>
        <div class="sel-out" data-panel hidden><strong>Biomarcadores, intestino e disposição</strong>Conduta clínica baseada nos seus exames laboratoriais e rotina de sono.</div>
      </div>
      <div class="hero-acts">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
        <a class="btn btn-dark" href="{{maps_link}}" target="_blank" rel="noopener">Ver consultório</a>
      </div>
    </div>

    <div class="hero-media">
      <div class="hm-main" data-r=""><img src="/modelos/nutricao/esportiva.jpg" alt="Plano alimentar em {{nome}}" fetchpriority="high"></div>
      <div class="hm-row">
        <div class="hm-stat" data-r=""><strong>{{nota}} ★</strong><span>{{avaliacoes}} avaliações no Google</span></div>
        <div class="hm-stat light" data-r=""><strong>60 min</strong><span>Consulta individual presencial ou online</span></div>
      </div>
    </div>
  </header>

  <main>
    <section class="sec">
      <h2 data-r="">Do diagnóstico ao resultado</h2>
      <div class="steps">
        <article class="step" data-r=""><b>01 · Escuta</b><h3>Mapeamento completo</h3><p>Analisamos rotina, treinos, exames laboratoriais, preferências e composição corporal.</p></article>
        <article class="step" data-r=""><b>02 · Plano vivo</b><h3>Cardápio no seu celular</h3><p>Substituições práticas, lista de compras e receitas rápidas para manter o ritmo.</p></article>
        <article class="step" data-r=""><b>03 · Evolução</b><h3>Ajustes quinzenais</h3><p>Acompanhamento contínuo para corrigir rota e consolidar resultados duradouros.</p></article>
      </div>
    </section>

    <section class="sec" id="contato" style="border-top:0;padding-top:12px">
      <div class="cta-card" data-r="">
        <div>
          <h2>Comece seu acompanhamento com {{nome}}</h2>
          <p>Envie uma mensagem no WhatsApp para consultar horários presenciais em {{cidade}} ou por teleconsulta.</p>
          <div style="margin-top:24px"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a></div>
          <div class="redes" aria-label="Redes sociais">
            <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram · {{instagram}}</span></a>
            <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook · {{facebook}}</span></a>
          </div>
        </div>
        <div class="cta-info">
          <div><b>Endereço</b>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a></div>
          <div><b>Telefone</b><a href="{{tel_link}}">{{telefone}}</a></div>
          <div><b>Horário</b>Segunda a sexta, 8h às 19h · Sábado, 8h às 12h</div>
        </div>
      </div>
    </section>
  </main>

  <footer class="foot">{{nome}} · {{cidade}} · © {{ano}}</footer>
</div>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Dr. Rafael Costa Nutrição",
      categoria: "Nutrição clínica e esportiva",
      cidade: "Campinas, SP",
      endereco: "Av. José de Souza Campos, 1450, Cambuí, Campinas - SP",
      telefone: "(19) 99501-7720",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "248",
    },
  },
  {
    slug: "garimpo-gastronomia-maison",
    nome: "Gastronomia Magazine · cardápio interativo (Digital Original)",
    resumo: "Revista gastronômica em capítulos escuro e linho: hero fotográfico de impacto, abas de cardápio (Entradas, Principais, Vinhos) e reserva.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--dark:#151310;--paper:#f4efe6;--ink:#1b1814;--muted:#60574d;--accent:#c46233;--line:rgba(27,24,20,.14)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.hero-wrap{background:var(--dark);color:#f4efe6}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:22px 0;border-bottom:1px solid rgba(244,239,230,.14)}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:25px;text-decoration:none}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 24px;background:var(--accent);color:#fff;text-decoration:none;border-radius:999px;font-size:14px;font-weight:600;transition:filter .18s}
.btn:hover{filter:brightness(1.08)}
.btn-light{background:transparent;color:#f4efe6;border:1px solid rgba(244,239,230,.28)}
.hero{padding:56px 0 64px;display:grid;gap:36px;align-items:end}
.hero-k{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#e89b72;margin-bottom:14px}
.hero h1{font-size:clamp(50px,8.2vw,104px);line-height:.9}
.hero .lead{margin-top:20px;font-size:19px;color:rgba(244,239,230,.75);max-width:44ch}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.hero-img{border-radius:4px;overflow:hidden;aspect-ratio:16/10}
.hero-img img{width:100%;height:100%;object-fit:cover;display:block}
.sec{padding:76px 0;border-bottom:1px solid var(--line)}
.sec-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:36px}
.sec h2{font-size:clamp(36px,5.2vw,60px);line-height:.96}
.tabs{display:flex;flex-wrap:wrap;gap:8px}
.tab{all:unset;cursor:pointer;padding:9px 18px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:600;color:var(--muted)}
.tab[aria-selected="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
.dishes{display:grid;gap:0 48px}
.dish{padding:18px 0;border-bottom:1px solid var(--line)}
.dtop{display:flex;align-items:baseline;gap:12px;font-size:18px;font-weight:600}
.dtop i{flex:1;border-bottom:1px dotted rgba(27,24,20,.28);transform:translateY(-4px)}
.dtop b{color:var(--accent);font-variant-numeric:tabular-nums}
.dish p{margin-top:4px;font-size:15px;color:var(--muted)}
.info{display:grid;gap:24px;padding:60px 0}
.info span{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:6px}
.info strong{display:block;font-size:17px;font-weight:500}
.foot{padding:24px 0 36px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;font-size:14px;color:var(--muted)}
.redes{display:inline-flex;gap:10px;flex-wrap:wrap}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid var(--line);text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(21,19,16,.96);border-top:1px solid rgba(244,239,230,.15)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .hero{grid-template-columns:.95fr 1.05fr;gap:52px;padding:72px 0 84px}
  .dishes{grid-template-columns:1fr 1fr}
  .info{grid-template-columns:repeat(3,1fr)}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="hero-wrap">
  <div class="wrap">
    <nav class="nav" aria-label="Principal">
      <a class="brand" href="#topo">{{nome}}</a>
      <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar mesa</span></a>
    </nav>
    <header class="hero" id="topo">
      <div>
        <p class="hero-k">{{categoria}} · {{cidade}}</p>
        <h1>{{nome}}</h1>
        <p class="lead">Cozinha de estação, fogo vivo e vinhos escolhidos a dedo — para noites demoradas e almoços sem pressa.</p>
        <p style="margin-top:16px;font-size:14px;color:rgba(244,239,230,.7)">★ <strong style="color:#fff">{{nota}}</strong> no Google · {{avaliacoes}} avaliações</p>
        <div class="hero-acts">
          <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar no WhatsApp</span></a>
          <a class="btn btn-light" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
        </div>
      </div>
      <div class="hero-img" data-r=""><img src="/modelos/gastronomia/hero.jpg" alt="Mesa posta em {{nome}}" fetchpriority="high"></div>
    </header>
  </div>
</div>

<main class="wrap">
  <section class="sec" id="cardapio" data-tabs>
    <div class="sec-h" data-r="">
      <h2>Menu de estação</h2>
      <div class="tabs" role="tablist" aria-label="Seções do cardápio">
        <button class="tab" type="button" role="tab" data-tab>Entradas</button>
        <button class="tab" type="button" role="tab" data-tab>Principais</button>
        <button class="tab" type="button" role="tab" data-tab>Sobremesas & Vinhos</button>
      </div>
    </div>
    <div class="dishes" data-panel>
      <div class="dish"><div class="dtop"><span>Pão sourdough da casa</span><i></i><b>R$ 26</b></div><p>Manteiga fermentada com ervas frescas e flor de sal.</p></div>
      <div class="dish"><div class="dtop"><span>Burrata & tomates confit</span><i></i><b>R$ 56</b></div><p>Azeite extravirgem, pesto de manjericão e crocante de pão.</p></div>
      <div class="dish"><div class="dtop"><span>Crudo de peixe branco</span><i></i><b>R$ 62</b></div><p>Cítricos da estação, azeite de coentro e pimenta dedo-de-moça.</p></div>
      <div class="dish"><div class="dtop"><span>Croquete artesanal</span><i></i><b>R$ 38</b></div><p>Quatro unidades com aioli de limão-siciliano.</p></div>
    </div>
    <div class="dishes" data-panel hidden>
      <div class="dish"><div class="dtop"><span>Risoto de cogumelos tostados</span><i></i><b>R$ 74</b></div><p>Arroz arbóreo, caldo de legumes assados e parmesão 24 meses.</p></div>
      <div class="dish"><div class="dtop"><span>Peixe do dia na brasa</span><i></i><b>R$ 88</b></div><p>Mousseline de mandioquinha, legumes tostados e molho cítrico.</p></div>
      <div class="dish"><div class="dtop"><span>Filé mignon ao vinho tinto</span><i></i><b>R$ 96</b></div><p>Batatas douradas ao alecrim e farofa crocante de castanhas.</p></div>
      <div class="dish"><div class="dtop"><span>Massa fresca ao ragu</span><i></i><b>R$ 78</b></div><p>Cozimento lento de 8 horas com ervas aromáticas.</p></div>
    </div>
    <div class="dishes" data-panel hidden>
      <div class="dish"><div class="dtop"><span>Torta basca cremosa</span><i></i><b>R$ 34</b></div><p>Servida com calda morna de frutas vermelhas.</p></div>
      <div class="dish"><div class="dtop"><span>Tiramisù clássico</span><i></i><b>R$ 36</b></div><p>Mascarpone fresco, café especial e cacau 70%.</p></div>
      <div class="dish"><div class="dtop"><span>Taça de vinho da casa</span><i></i><b>R$ 42</b></div><p>Consulte a carta completa de tintos, brancos e espumantes.</p></div>
    </div>
  </section>

  <section class="info" id="contato">
    <div><span>Endereço</span><strong>{{endereco}}</strong><a href="{{maps_link}}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Abrir no Google Maps</a></div>
    <div><span>Horário</span><strong>Terça a sábado, 12h às 23h · Dom 12h às 17h</strong></div>
    <div><span>Reservas</span><strong><a href="{{tel_link}}" style="text-decoration:none">{{telefone}}</a></strong><a href="${WA_HREF}" target="_blank" rel="noopener" style="font-size:14px;color:var(--accent)">Reservar pelo WhatsApp</a></div>
  </section>

  <footer class="foot">
    <span>{{nome}} · {{cidade}} · © {{ano}}</span>
    <div class="redes" aria-label="Redes sociais">
      <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
      <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
    </div>
  </footer>
</main>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Reservar pelo WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Maison Brasa & Vinho",
      categoria: "Bistrô e cozinha autoral",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Quirino, 610, Cambuí, Campinas - SP",
      telefone: "(19) 99318-9940",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "412",
    },
  },
  {
    slug: "garimpo-clinica-motion",
    nome: "Clínica de Saúde · spotlight e jornada interativa (Motion Primitives)",
    resumo: "Clean, confiável e dinâmico: cartões com spotlight de cursor, abas interativas da jornada médica, contadores e agendamento.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:300 700;font-display:swap}
:root{--bg:#f9fafb;--surface:#eef2f6;--ink:#0c1b2a;--muted:#4d5e70;--accent:#1652a8;--dark:#0b1826;--line:rgba(12,27,42,.11)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.prog{position:fixed;top:0;left:0;right:0;height:2px;background:var(--accent);transform-origin:0 50%;transform:scaleX(0);z-index:60}
.wrap{max-width:1160px;margin:0 auto;padding:0 22px}
.nav-bar{position:sticky;top:12px;z-index:40;padding:12px 14px 0}
.nav{max-width:1120px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:8px 8px 8px 20px;border-radius:999px;background:rgba(255,255,255,.88);backdrop-filter:blur(14px);border:1px solid var(--line);box-shadow:0 10px 30px -18px rgba(12,27,42,.28)}
.brand{font-weight:700;font-size:17px;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.links{display:none;gap:4px}
.links a{padding:8px 14px;border-radius:999px;font-size:14px;font-weight:500;color:var(--muted);text-decoration:none;transition:background .18s,color .18s}
.links a:hover{background:var(--surface);color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 22px;border-radius:999px;background:var(--accent);color:#fff;font-size:14px;font-weight:600;text-decoration:none;transition:filter .18s,transform .18s}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
.btn-soft{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn-soft:hover{background:var(--surface)}
@media(max-width:720px){.nav .btn span{display:none}.nav .btn{width:44px;padding:0}}
.hero{padding:48px 0 64px;display:grid;gap:36px;align-items:center}
.kicker{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700;margin-bottom:14px}
.hero h1{font-size:clamp(44px,6.6vw,84px);line-height:.95}
.hero h1 em{font-style:italic;color:var(--accent)}
.hero .lead{margin-top:18px;font-size:18px;color:var(--muted);max-width:46ch}
.hero-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.hero-metrics{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px;max-width:420px}
.hm{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px}
.hm strong{display:block;font-size:28px;line-height:1;color:var(--ink);font-variant-numeric:tabular-nums}
.hm span{display:block;margin-top:4px;font-size:13px;color:var(--muted)}
.hero-img{border-radius:26px;overflow:hidden;aspect-ratio:4/5;background:var(--surface);border:1px solid var(--line)}
.hero-img img{width:100%;height:100%;object-fit:cover;object-position:50% 15%;display:block}
.sec{padding:72px 0;border-top:1px solid var(--line)}
.sec-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:36px}
.sec h2{font-size:clamp(34px,4.8vw,54px);line-height:.98}
.sec-h p{max-width:42ch;color:var(--muted);font-size:16px}
.spot-grid{display:grid;gap:16px}
.spot{position:relative;overflow:hidden;background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px;transition:border-color .2s}
.spot::before{content:"";position:absolute;inset:0;background:radial-gradient(280px circle at var(--mx,-200px) var(--my,-200px),rgba(22,82,168,.11),transparent 65%);pointer-events:none;transition:opacity .2s}
.spot:hover{border-color:rgba(22,82,168,.38)}
.spot b{display:block;font-size:12px;letter-spacing:.14em;color:var(--accent);margin-bottom:10px}
.spot h3{font-size:21px;font-weight:700;margin-bottom:8px}
.spot p{font-size:15px;color:var(--muted)}
.journey{background:var(--dark);color:#f9fafb;border-radius:32px;padding:48px 24px;margin:12px 0}
.j-tabs{display:flex;flex-wrap:wrap;max-width:100%;gap:6px;padding:6px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);margin-top:24px}
.j-tab{all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 auto;text-align:center;padding:10px 14px;border-radius:14px;font-size:14px;font-weight:600;color:rgba(249,250,251,.76);transition:background .2s,color .2s}
.j-tab[aria-selected="true"]{background:#fff;color:var(--dark)}
.j-panel{margin-top:32px;display:grid;gap:28px;align-items:center;animation:j-in .35s cubic-bezier(.22,1,.36,1)}
@keyframes j-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.j-panel h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(28px,3.6vw,42px);line-height:1.05;margin-bottom:12px}
.j-panel p{color:rgba(249,250,251,.78);font-size:17px;max-width:48ch}
.j-bullets{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:8px;font-size:15px;color:rgba(249,250,251,.9)}
.j-bullets li{padding-left:18px;position:relative}
.j-bullets li::before{content:"•";position:absolute;left:0;color:#93c5fd}
.j-pic{border-radius:20px;overflow:hidden;aspect-ratio:16/10;background:rgba(255,255,255,.06)}
.j-pic img{width:100%;height:100%;object-fit:cover;display:block}
.faq{display:grid;gap:10px;max-width:820px}
.faq details{background:#fff;border:1px solid var(--line);border-radius:16px}
.faq summary{padding:18px 22px;font-size:17px;font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--accent);font-size:22px}
.faq details[open] summary::after{content:"−"}
.faq details p{padding:0 22px 18px;color:var(--muted);font-size:15px}
.cta-foot{background:var(--surface);border:1px solid var(--line);border-radius:28px;padding:44px 24px;display:grid;gap:28px;align-items:center}
.cta-foot h2{font-size:clamp(32px,4.4vw,48px);line-height:1}
.cf-meta{display:grid;gap:12px;font-size:15px}
.cf-meta b{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:2px}
.redes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:999px;background:#fff;border:1px solid var(--line);text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.foot{padding:24px 0 36px;text-align:center;font-size:13px;color:var(--muted)}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(249,250,251,.96);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .links{display:flex}
  .hero{grid-template-columns:1.1fr .9fr;gap:56px;padding:64px 0 72px}
  .spot-grid{grid-template-columns:repeat(2,1fr);gap:18px}
  .journey{padding:64px 52px}
  .j-tabs{display:inline-flex;border-radius:999px}
  .j-tab{flex:0 0 auto;padding:10px 18px;border-radius:999px}
  .j-panel{grid-template-columns:1.05fr .95fr;gap:48px}
  .cta-foot{grid-template-columns:1.15fr .85fr;padding:52px}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="prog" data-prog aria-hidden="true"></div>
<div class="nav-bar">
  <nav class="nav" aria-label="Seções">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#especialidades">Especialidades</a>
      <a href="#jornada">Como funciona</a>
      <a href="#duvidas">Dúvidas</a>
    </div>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar consulta</span></a>
  </nav>
</div>

<div class="wrap">
  <header class="hero" id="topo">
    <div>
      <p class="kicker">{{categoria}} · {{cidade}}</p>
      <h1>Cuidado médico <em>claro</em> e sem pressa</h1>
      <p class="lead">{{nome}} oferece atendimento humanizado, diagnóstico preciso e acompanhamento próximo em todas as fases do seu tratamento.</p>
      <div class="hero-acts">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a>
        <a class="btn btn-soft" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
      </div>
      <div class="hero-metrics">
        <div class="hm"><strong data-count="{{nota_numero}}">{{nota}}</strong><span>nota no Google (★ 5,0)</span></div>
        <div class="hm"><strong data-count="{{avaliacoes}}">{{avaliacoes}}</strong><span>avaliações de pacientes</span></div>
      </div>
    </div>
    <div class="hero-img" data-r=""><img src="/modelos/clinica/medico-1.webp" alt="Atendimento em {{nome}}" fetchpriority="high"></div>
  </header>

  <main>
    <section class="sec" id="especialidades">
      <div class="sec-h" data-r="">
        <h2>Áreas de cuidado</h2>
        <p>Condutas baseadas em evidência clínica, tempo real de escuta e explicação acessível em cada consulta.</p>
      </div>
      <div class="spot-grid">
        <article class="spot" data-spot data-r=""><b>01 · CLÍNICA</b><h3>Consulta de rotina & check-up</h3><p>Avaliação preventiva completa com solicitação criteriosa de exames e plano de cuidado anual.</p></article>
        <article class="spot" data-spot data-r=""><b>02 · DIAGNÓSTICO</b><h3>Investigação de sintomas</h3><p>Escuta detalhada da história clínica para esclarecer causas e evitar tratamentos desnecessários.</p></article>
        <article class="spot" data-spot data-r=""><b>03 · CONTINUIDADE</b><h3>Acompanhamento crônico</h3><p>Ajustes seguros de medicação, metas claras e suporte próximo entre os retornos.</p></article>
        <article class="spot" data-spot data-r=""><b>04 · ORIENTAÇÃO</b><h3>Segunda opinião & prevenção</h3><p>Análise calma de exames e laudos para você decidir o próximo passo com tranquilidade.</p></article>
      </div>
    </section>

    <section class="journey" id="jornada" data-tabs>
      <div data-r="">
        <p class="kicker" style="color:#93c5fd">Jornada do paciente</p>
        <h2>Como funciona seu atendimento</h2>
        <div class="j-tabs" role="tablist">
          <button class="j-tab" type="button" role="tab" data-tab>01 · Agendamento</button>
          <button class="j-tab" type="button" role="tab" data-tab>02 · Consulta</button>
          <button class="j-tab" type="button" role="tab" data-tab>03 · Pós-consulta</button>
        </div>
      </div>
      <div class="j-panel" data-panel>
        <div><h3>Horário marcado sem fila de espera</h3><p>Você envia uma mensagem no WhatsApp, escolhe o melhor turno e recebe a confirmação com localização e orientações prévias.</p><ul class="j-bullets"><li>Confirmação rápida direto no celular</li><li>Lembrete automático antes da consulta</li><li>Localização fácil em {{cidade}}</li></ul></div>
        <div class="j-pic"><img src="/modelos/clinica/p5407237.webp" alt="Recepção e agendamento em {{nome}}" loading="lazy"></div>
      </div>
      <div class="j-panel" data-panel hidden>
        <div><h3>Tempo real para ouvir e explicar</h3><p>Consulta calma em {{cidade}}, revisão completa dos seus exames anteriores e plano explicado passo a passo sem termos confusos.</p><ul class="j-bullets"><li>Escuta detalhada sem pressa</li><li>Análise criteriosa de exames e sintomas</li><li>Conduta clara e personalizada</li></ul></div>
        <div class="j-pic"><img src="/modelos/clinica/medico-2.webp" alt="Consulta em {{nome}}" loading="lazy"></div>
      </div>
      <div class="j-panel" data-panel hidden>
        <div><h3>Retorno organizado e canal aberto</h3><p>Você sai com receitas, pedidos de exames e orientações claras — além de acompanhamento para revisar os resultados.</p><ul class="j-bullets"><li>Retorno combinado para checar exames</li><li>Orientações escritas fáceis de seguir</li><li>Suporte da equipe pelo WhatsApp</li></ul></div>
        <div class="j-pic"><img src="/modelos/clinica/p5407246.webp" alt="Acompanhamento em {{nome}}" loading="lazy"></div>
      </div>
    </section>

    <section class="sec" id="duvidas">
      <div class="sec-h" data-r=""><h2>Dúvidas frequentes</h2></div>
      <div class="faq">
        <details open><summary>Como agendo uma consulta?</summary><p>Direto pelo botão de WhatsApp desta página — nossa equipe responde rapidamente com os horários livres.</p></details>
        <details><summary>O retorno está incluído?</summary><p>Sim, combinamos o retorno para avaliação dos exames solicitados na consulta.</p></details>
        <details><summary>Qual é o endereço da clínica?</summary><p>{{endereco}}.</p></details>
      </div>
    </section>

    <section class="sec" id="contato" style="border-top:0;padding-top:12px">
      <div class="cta-foot" data-r="">
        <div>
          <h2>Agende sua consulta em {{nome}}</h2>
          <p style="margin-top:10px;color:var(--muted)">Atendimento pontual em {{cidade}}. Fale com a recepção pelo WhatsApp.</p>
          <div style="margin-top:22px"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a></div>
          <div class="redes" aria-label="Redes sociais">
            <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
            <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
          </div>
        </div>
        <div class="cf-meta">
          <div><b>Endereço</b>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener" style="color:var(--accent)">Ver mapa</a></div>
          <div><b>Telefone</b><a href="{{tel_link}}">{{telefone}}</a></div>
          <div><b>Horário</b>Segunda a sexta, 8h às 18h</div>
        </div>
      </div>
    </section>
  </main>

  <footer class="foot">{{nome}} · {{cidade}} · © {{ano}}</footer>
</div>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Clínica Médica Horizonte",
      categoria: "Clínica médica",
      cidade: "Campinas, SP",
      endereco: "Av. Barão de Itapura, 1450, Guanabara, Campinas - SP",
      telefone: "(19) 99210-4480",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "264",
    },
  },
  {
    slug: "garimpo-estetica-cult",
    nome: "Estética & Harmonização · galeria expansível (Cult UI + SmoothUI)",
    resumo: "Sofisticado e sensorial com galeria horizontal expansível ao passar o mouse/tocar, seletor de protocolos e rodapé editorial.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Instrument Serif";src:url("/modelos/editorial/instrument-serif.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Serif";font-style:italic;src:url("/modelos/editorial/instrument-serif-italico.woff2") format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Inter Tight";src:url("/modelos/editorial/inter-tight.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f6f3ee;--surface:#e9e2d7;--ink:#1b1714;--muted:#635950;--accent:#8b4c39;--dark:#191512;--line:rgba(27,23,20,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2{margin:0;font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.025em;text-wrap:balance}
h3,p{margin:0}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 22px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:22px 0;border-bottom:1px solid var(--line)}
.brand{font-family:"Instrument Serif",Georgia,serif;font-size:25px;text-decoration:none}
.links{display:none;gap:26px;font-size:14px;color:var(--muted)}
.links a{text-decoration:none}
.links a:hover{color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 24px;border-radius:999px;background:var(--ink);color:#fff;font-size:14px;font-weight:600;text-decoration:none;transition:background .18s,transform .18s}
.btn:hover{background:var(--accent);transform:translateY(-1px)}
.btn-out{background:transparent;color:var(--ink);border:1px solid var(--line)}
.btn-out:hover{background:var(--surface);color:var(--ink)}
.hero{padding:52px 0 48px;text-align:center}
.kicker{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.hero h1{font-size:clamp(46px,8vw,100px);line-height:.92;max-width:14ch;margin:0 auto}
.hero h1 em{font-style:italic;color:var(--accent)}
.hero .lead{max-width:520px;margin:18px auto 0;font-size:18px;color:var(--muted)}
.hero-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:26px}
.expand-wrap{padding:12px 0 64px}
.expand{display:grid;gap:12px}
.ex-card{position:relative;border-radius:20px;overflow:hidden;min-height:260px;min-width:0;cursor:pointer;background:var(--dark);color:#fff;transition:flex-grow .95s cubic-bezier(.32,.72,0,1),min-height .6s cubic-bezier(.32,.72,0,1),box-shadow .6s ease}
.ex-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.76;transform:scale(1.06);will-change:transform,opacity;backface-visibility:hidden;transition:transform 1.25s cubic-bezier(.32,.72,0,1),opacity .8s ease}
.ex-card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 35%,rgba(20,16,13,.88))}
.ex-card[data-open="true"] img{transform:scale(1);opacity:.96}
.ex-body{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding:24px}
.ex-body span{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#e8bfa8;font-weight:600}
.ex-body h3{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:30px;line-height:1.05;margin-top:6px}
.ex-body p{margin-top:0;max-height:0;opacity:0;overflow:hidden;transform:translateY(8px);font-size:14px;color:rgba(255,255,255,.84);max-width:34ch;transition:max-height .5s cubic-bezier(.22,1,.36,1),opacity .45s ease,transform .45s cubic-bezier(.22,1,.36,1),margin-top .4s ease}
.ex-card[data-open="true"] .ex-body p{margin-top:8px;max-height:120px;opacity:1;transform:translateY(0)}
.sec{padding:68px 0;border-top:1px solid var(--line)}
.sec-h{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:32px}
.sec h2{font-size:clamp(34px,4.8vw,54px);line-height:.98}
.pills{display:flex;flex-wrap:wrap;gap:8px}
.pill{all:unset;cursor:pointer;padding:9px 18px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:600;color:var(--muted)}
.pill[aria-selected="true"]{background:var(--accent);color:#fff;border-color:var(--accent)}
.plist{border-top:1px solid var(--line)}
.pitem{display:flex;justify-content:space-between;align-items:baseline;gap:18px;padding:20px 0;border-bottom:1px solid var(--line)}
.pitem strong{font-size:19px;font-weight:600}
.pitem small{display:block;font-size:14px;color:var(--muted);margin-top:3px;max-width:56ch}
.pitem b{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);white-space:nowrap}
.dark-cta{background:var(--dark);color:#f6f3ee;border-radius:30px;padding:52px 26px;margin:24px 0;display:grid;gap:28px;align-items:center}
.dark-cta h2{font-size:clamp(34px,4.8vw,56px);line-height:.98;color:#fff}
.dark-cta p{color:rgba(246,243,238,.74);margin-top:10px;max-width:44ch}
.dc-info{display:grid;gap:12px;font-size:15px;color:rgba(246,243,238,.82)}
.dc-info b{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#e8bfa8;margin-bottom:2px}
.redes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:999px;border:1px solid rgba(246,243,238,.22);color:#fff;text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.foot{padding:20px 0 36px;text-align:center;font-size:13px;color:var(--muted)}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(246,243,238,.96);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .links{display:flex}
  .expand{display:flex;height:460px;gap:14px}
  .ex-card{flex:1 1 0%;min-height:0;will-change:flex-grow}
  .ex-card[data-open="true"]{flex-grow:2.6}
  .dark-cta{grid-template-columns:1.15fr .85fr;padding:60px}
}
@media(prefers-reduced-motion:reduce){.ex-card,.ex-card img,.js [data-r]{transition:none;opacity:1;transform:none}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav" aria-label="Principal">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#galeria">Portfólio</a>
      <a href="#protocolos">Protocolos</a>
      <a href="#contato">Agendamento</a>
    </div>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar avaliação</span></a>
  </nav>

  <header class="hero" id="topo">
    <p class="kicker">{{categoria}} · {{cidade}}</p>
    <h1>Beleza <em>realçada</em> com leveza</h1>
    <p class="lead">Em {{nome}}, cada protocolo combina técnica clínica, ativos selecionados e respeito absoluto aos seus traços. Nota {{nota}} no Google ({{avaliacoes}} avaliações).</p>
    <div class="hero-acts">
      <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Falar no WhatsApp</span></a>
      <a class="btn btn-out" href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a>
    </div>
  </header>

  <section class="expand-wrap" id="galeria" aria-label="Galeria interativa de protocolos">
    <div class="expand" data-expand>
      <article class="ex-card" data-ex-item>
        <img src="/modelos/estetica/port-estetica-1.jpg" alt="Revitalização facial em {{nome}}" fetchpriority="high">
        <div class="ex-body"><span>01 · Pele & Viço</span><h3>Revitalização profunda</h3><p>Limpeza delicada, hidratação intensiva e luminosidade imediata sem agredir a barreira cutânea.</p></div>
      </article>
      <article class="ex-card" data-ex-item>
        <img src="/modelos/estetica/port-harm-1.jpg" alt="Harmonização sutil em {{nome}}" loading="lazy">
        <div class="ex-body"><span>02 · Contorno</span><h3>Harmonização discreta</h3><p>Planejamento individual para devolver descanso e equilíbrio mantendo sua expressão natural.</p></div>
      </article>
      <article class="ex-card" data-ex-item>
        <img src="/modelos/estetica/port-harm-2.jpg" alt="Bioestimuladores em {{nome}}" loading="lazy">
        <div class="ex-body"><span>03 · Colágeno</span><h3>Bioestímulo inteligente</h3><p>Firmeza progressiva e qualidade de pele com protocolos combinados sob medida.</p></div>
      </article>
      <article class="ex-card" data-ex-item>
        <img src="/modelos/estetica/hero.jpg" alt="Ambiente clínico de {{nome}}" loading="lazy">
        <div class="ex-body"><span>04 · Experiência</span><h3>Hora marcada & calma</h3><p>Salas privativas em {{cidade}} preparadas para um atendimento acolhedor do início ao fim.</p></div>
      </article>
    </div>
  </section>

  <main>
    <section class="sec" id="protocolos" data-tabs>
      <div class="sec-h" data-r="">
        <h2>Menu de protocolos</h2>
        <div class="pills" role="tablist">
          <button class="pill" type="button" role="tab" data-tab>Facial & Viço</button>
          <button class="pill" type="button" role="tab" data-tab>Colágeno & Harmonização</button>
          <button class="pill" type="button" role="tab" data-tab>Corporal & Drenagem</button>
        </div>
      </div>
      <div class="plist" data-panel>
        <div class="pitem"><div><strong>Limpeza de pele revitalizante</strong><small>Extração cuidadosa, máscara calmante e LED terapêutico.</small></div><b>60 min</b></div>
        <div class="pitem"><div><strong>Peeling & gerenciamento de manchas</strong><small>Protocolo progressivo para uniformidade e brilho natural.</small></div><b>45 min</b></div>
        <div class="pitem"><div><strong>Hidratação profunda & glow</strong><small>Ideal antes de eventos ou mudanças de estação.</small></div><b>50 min</b></div>
      </div>
      <div class="plist" data-panel hidden>
        <div class="pitem"><div><strong>Bioestimulador de colágeno</strong><small>Melhora gradual da firmeza em rosto, pescoço e colo.</small></div><b>Sob avaliação</b></div>
        <div class="pitem"><div><strong>Toxina botulínica suave</strong><small>Suavização de linhas preservando a leveza do olhar.</small></div><b>Sem downtime</b></div>
        <div class="pitem"><div><strong>Harmonização de contorno</strong><small>Mapeamento individual para proporção e naturalidade.</small></div><b>Personalizado</b></div>
      </div>
      <div class="plist" data-panel hidden>
        <div class="pitem"><div><strong>Drenagem linfática manual</strong><small>Alívio de retenção, leveza corporal e bem-estar imediato.</small></div><b>60 min</b></div>
        <div class="pitem"><div><strong>Protocolo corporal firmador</strong><small>Associação de tecnologias e ativos para textura de pele.</small></div><b>50 min</b></div>
      </div>
    </section>

    <section class="dark-cta" id="contato" data-r="">
      <div>
        <h2>Vamos desenhar seu protocolo?</h2>
        <p>Agende uma avaliação individual em {{cidade}} pelo WhatsApp e descubra o cuidado ideal para sua pele.</p>
        <div style="margin-top:24px"><a class="btn" style="background:var(--accent)" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a></div>
        <div class="redes" aria-label="Redes sociais">
          <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
          <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
        </div>
      </div>
      <div class="dc-info">
        <div><b>Clínica</b>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a></div>
        <div><b>Telefone</b><a href="{{tel_link}}">{{telefone}}</a></div>
        <div><b>Horário</b>Segunda a sexta, 9h às 19h · Sábado, 9h às 14h</div>
      </div>
    </section>
  </main>

  <footer class="foot">{{nome}} · {{cidade}} · © {{ano}}</footer>
</div>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Atelier Solange Prado Estética",
      categoria: "Clínica de estética e harmonização",
      cidade: "Campinas, SP",
      endereco: "Rua Coronel Quirino, 1280, Cambuí, Campinas - SP",
      telefone: "(19) 99442-8100",
      nota: "5,0",
      nota_numero: "5.0",
      avaliacoes: "226",
    },
  },
  {
    slug: "garimpo-nutricao-bento-pro",
    nome: "Nutrição Bento Pro · spotlight e simulador (Magic UI + React Bits)",
    resumo: "Bento grid dinâmico com seletor de objetivo, cards com spotlight, contadores animados, mosaico fotográfico e FAQ.",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{nome}} | {{cidade}}</title>
<meta name="description" content="{{categoria}} em {{cidade}}. Nota {{nota}} em {{avaliacoes}} avaliações no Google.">
<style>
@font-face{font-family:"Bricolage";src:url("/modelos/bento/bricolage.woff2") format("woff2");font-weight:500 800;font-display:swap}
@font-face{font-family:"Jakarta";src:url("/modelos/clinica/jakarta.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#f8f9f4;--surface:#e9f1e4;--ink:#0f2117;--muted:#4a5d52;--accent:#1b6e42;--lime:#d8f3c6;--dark:#0f2017;--line:rgba(15,33,23,.12)}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.6 "Jakarta",system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:84px}
h1,h2,h3{margin:0;font-family:"Bricolage",system-ui,sans-serif;font-weight:700;letter-spacing:-.04em;text-wrap:balance}
p{margin:0}
a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.nav-bar{position:sticky;top:12px;z-index:40;padding:12px 14px 0}
.nav{max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 8px 8px 20px;border-radius:999px;background:rgba(248,249,244,.9);backdrop-filter:blur(14px);border:1px solid var(--line)}
.brand{font-family:"Bricolage",system-ui,sans-serif;font-weight:800;font-size:18px;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.links{display:none;gap:4px}
.links a{padding:8px 14px;border-radius:999px;font-size:14px;font-weight:500;color:var(--muted);text-decoration:none}
.links a:hover{background:var(--surface);color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:0 22px;border-radius:999px;background:var(--accent);color:#fff;font-size:14px;font-weight:600;text-decoration:none;transition:filter .18s,transform .18s}
.btn:hover{filter:brightness(1.08);transform:translateY(-1px)}
@media(max-width:720px){.nav .btn span{display:none}.nav .btn{width:44px;padding:0}}
.bento-hero{padding:28px 0 40px;display:grid;gap:14px}
.b-card{border-radius:26px;border:1px solid var(--line);background:#fff;padding:28px;overflow:hidden;position:relative}
.b-main{background:var(--dark);color:#f8f9f4;border-color:transparent;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.b-main .k{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--lime);font-weight:700}
.b-main h1{font-size:clamp(38px,6vw,72px);line-height:.95;margin-top:12px;color:#fff}
.b-main p{color:rgba(248,249,244,.78);font-size:18px;max-width:40ch;margin-top:14px}
.b-acts{display:flex;flex-wrap:wrap;gap:10px}
.b-photo{padding:0;min-height:280px}
.b-photo img{width:100%;height:100%;object-fit:cover;display:block}
.b-score{background:var(--surface);display:flex;flex-direction:column;justify-content:space-between;gap:12px}
.b-score strong{font-family:"Bricolage",system-ui,sans-serif;font-size:52px;line-height:1;color:var(--accent)}
.b-sim{display:flex;flex-direction:column;justify-content:space-between;gap:14px}
.s-pills{display:flex;flex-wrap:wrap;gap:6px}
.s-pill{all:unset;cursor:pointer;padding:7px 13px;border-radius:999px;border:1px solid var(--line);font-size:13px;font-weight:600;color:var(--muted)}
.s-pill[aria-selected="true"]{background:var(--ink);color:#fff;border-color:var(--ink)}
.s-txt{font-size:15px;color:var(--muted)}
.s-txt strong{display:block;color:var(--ink);font-size:17px;margin-bottom:3px}
.sec{padding:64px 0;border-top:1px solid var(--line)}
.sec h2{font-size:clamp(32px,4.6vw,50px);line-height:1;margin-bottom:28px}
.spot-grid{display:grid;gap:14px}
.spot{position:relative;overflow:hidden;background:#fff;border:1px solid var(--line);border-radius:22px;padding:26px;transition:transform .25s,border-color .2s}
.spot::before{content:"";position:absolute;inset:0;background:radial-gradient(260px circle at var(--mx,-200px) var(--my,-200px),rgba(27,110,66,.12),transparent 65%);pointer-events:none}
.spot:hover{transform:translateY(-3px);border-color:rgba(27,110,66,.4)}
.spot b{display:block;font-size:12px;letter-spacing:.14em;color:var(--accent);margin-bottom:8px}
.spot h3{font-size:21px;margin-bottom:6px}
.spot p{font-size:15px;color:var(--muted)}
.duo{display:grid;gap:16px}
.duo figure{margin:0;border-radius:22px;overflow:hidden;border:1px solid var(--line);background:#fff;display:flex;flex-direction:column}
.duo .d-img{aspect-ratio:4/3;overflow:hidden;background:var(--surface)}
.duo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.22,1,.36,1)}
.duo figure:hover img{transform:scale(1.04)}
.duo figcaption{padding:16px 18px;font-size:14px;color:var(--muted)}
.duo figcaption strong{display:block;font-family:"Bricolage",system-ui,sans-serif;font-size:18px;color:var(--ink);margin-bottom:2px}
.faq{display:grid;gap:10px;max-width:820px}
.faq details{background:#fff;border:1px solid var(--line);border-radius:16px}
.faq summary{padding:18px 22px;font-size:17px;font-weight:600;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--accent);font-size:22px}
.faq details[open] summary::after{content:"−"}
.faq details p{padding:0 22px 18px;color:var(--muted);font-size:15px}
.dark-cta{background:var(--dark);color:#fff;border-radius:30px;padding:48px 24px;display:grid;gap:26px;align-items:center}
.dark-cta h2{font-size:clamp(32px,4.8vw,54px);line-height:.98;color:#fff}
.dark-cta p{color:rgba(255,255,255,.76);margin-top:10px;max-width:44ch}
.dc-meta{display:grid;gap:12px;font-size:15px;color:rgba(255,255,255,.82)}
.dc-meta b{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--lime);margin-bottom:2px}
.redes{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.redes:not(:has(a:not([href=""]))){display:none}
.redes a{display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:999px;border:1px solid rgba(255,255,255,.22);color:#fff;text-decoration:none;font-size:13px;font-weight:600}
.redes a[href=""]{display:none}
.foot{padding:24px 0 36px;text-align:center;font-size:13px;color:var(--muted)}
.mob{position:fixed;left:0;right:0;bottom:0;z-index:40;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:rgba(248,249,244,.96);border-top:1px solid var(--line)}
.mob .btn{width:100%}
.js [data-r]{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}
.js [data-r].in{opacity:1;transform:none}
@media(min-width:860px){
  body{padding-bottom:0}
  .mob{display:none}
  .links{display:flex}
  .bento-hero{grid-template-columns:1.25fr .75fr;grid-template-rows:auto auto}
  .b-main{grid-row:span 2;padding:44px}
  .b-sim{grid-column:1/-1}
  .spot-grid{grid-template-columns:repeat(4,1fr)}
  .duo{grid-template-columns:repeat(3,1fr)}
  .dark-cta{grid-template-columns:1.15fr .85fr;padding:56px}
}
@media(prefers-reduced-motion:reduce){.js [data-r]{opacity:1;transform:none;transition:none}}
[hidden]{display:none!important}
</style>
</head>
<body>
<div class="nav-bar">
  <nav class="nav" aria-label="Seções">
    <a class="brand" href="#topo">{{nome}}</a>
    <div class="links">
      <a href="#entregas">Na consulta</a>
      <a href="#espaco">Rotina real</a>
      <a href="#duvidas">Dúvidas</a>
    </div>
    <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar</span></a>
  </nav>
</div>

<div class="wrap">
  <header class="bento-hero" id="topo">
    <div class="b-card b-main">
      <div>
        <span class="k">{{categoria}} · {{cidade}}</span>
        <h1>{{nome}}</h1>
        <p>Nutrição moderna, sem cardápio engessado — feita sob medida para seu objetivo, seus exames e sua rotina real.</p>
      </div>
      <div class="b-acts">
        <a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar no WhatsApp</span></a>
        <a class="btn" style="background:rgba(255,255,255,.12)" href="{{maps_link}}" target="_blank" rel="noopener">Ver consultório</a>
      </div>
    </div>

    <div class="b-card b-photo" data-r=""><img src="/modelos/bento/nutricao-1.webp" style="object-position:50% 15%" alt="Profissional de nutrição em {{nome}}" fetchpriority="high"></div>

    <div class="b-card b-score" data-r="">
      <strong data-count="{{nota_numero}}">{{nota}}</strong>
      <p style="font-size:15px;color:var(--muted)">★★★★★ no Google · <strong style="font-size:15px;color:var(--ink)" data-count="{{avaliacoes}}">{{avaliacoes}}</strong> avaliações · presencial em {{cidade}} e online</p>
    </div>

    <div class="b-card b-sim" data-tabs>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <span style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:700">Escolha seu foco principal</span>
        <div class="s-pills" role="tablist">
          <button class="s-pill" type="button" role="tab" data-tab>Emagrecimento</button>
          <button class="s-pill" type="button" role="tab" data-tab>Hipertrofia</button>
          <button class="s-pill" type="button" role="tab" data-tab>Saúde da mulher</button>
          <button class="s-pill" type="button" role="tab" data-tab>Intestino & energia</button>
        </div>
      </div>
      <div class="s-txt" data-panel><strong>Emagrecimento sustentável sem efeito sanfona</strong>Plano flexível com comida de verdade, lista de substituições e estratégias para vida social.</div>
      <div class="s-txt" data-panel hidden><strong>Hipertrofia, força e definição</strong>Distribuição estratégica de proteínas, pré/pós-treino e bioimpedância evolutiva.</div>
      <div class="s-txt" data-panel hidden><strong>Equilíbrio hormonal e bem-estar feminino</strong>Cuidado nutricional focado em ciclo, SOP, disposição e exames metabólicos.</div>
      <div class="s-txt" data-panel hidden><strong>Digestão leve e disposição o dia todo</strong>Modulação intestinal prática, hidratação e leitura detalhada de marcadores clínicos.</div>
    </div>
  </header>

  <main>
    <section class="sec" id="entregas">
      <h2 data-r="">O que inclui na consulta</h2>
      <div class="spot-grid">
        <article class="spot" data-spot data-r=""><b>01</b><h3>Bioimpedância</h3><p>Análise real de massa magra, gordura e evolução a cada retorno.</p></article>
        <article class="spot" data-spot data-r=""><b>02</b><h3>App exclusivo</h3><p>Cardápio no celular com lista de compras, receitas e substituições.</p></article>
        <article class="spot" data-spot data-r=""><b>03</b><h3>Leitura de exames</h3><p>Interpretação minuciosa de vitaminas, glicemia e perfil metabólico.</p></article>
        <article class="spot" data-spot data-r=""><b>04</b><h3>Suporte próximo</h3><p>Canal aberto para ajustar a rotina e tirar dúvidas entre consultas.</p></article>
      </div>
    </section>

    <section class="sec" id="espaco">
      <h2 data-r="">Dieta, consulta e consultório</h2>
      <div class="duo">
        <figure data-r=""><div class="d-img"><img src="/modelos/nutricao/esportiva.jpg" alt="Plano alimentar e dieta em {{nome}}" loading="lazy"></div><figcaption><strong>Dieta possível na rotina</strong>Comida de verdade adaptada aos seus gostos e horários.</figcaption></figure>
        <figure data-r=""><div class="d-img"><img src="/modelos/bento/nutricao-2.webp" style="object-position:50% 15%" alt="Consulta nutricional em {{nome}}" loading="lazy"></div><figcaption><strong>Consulta individual</strong>Escuta atenta, avaliação completa e plano construído junto com você.</figcaption></figure>
        <figure data-r=""><div class="d-img"><img src="/modelos/nutricao/clinica.jpg" alt="Consultório de {{nome}}" loading="lazy"></div><figcaption><strong>Consultório acolhedor</strong>Atendimento presencial em {{cidade}} ou online por vídeo.</figcaption></figure>
      </div>
    </section>

    <section class="sec" id="duvidas">
      <h2 data-r="">Perguntas frequentes</h2>
      <div class="faq">
        <details open><summary>O atendimento pode ser online?</summary><p>Sim! Atendemos presencialmente em {{cidade}} e por teleconsulta para todo o Brasil.</p></details>
        <details><summary>Quanto tempo dura a primeira consulta?</summary><p>Cerca de 60 minutos para entender sua rotina, exames, preferências e construir o plano junto com você.</p></details>
        <details><summary>Preciso cortar tudo que eu gosto?</summary><p>Não. O segredo do resultado duradouro é um plano possível na sua rotina real.</p></details>
      </div>
    </section>

    <section class="sec" id="contato" style="border-top:0;padding-top:12px">
      <div class="dark-cta" data-r="">
        <div>
          <h2>Pronto para transformar sua rotina?</h2>
          <p>Chame no WhatsApp para consultar horários livres em {{cidade}} ou atendimento online.</p>
          <div style="margin-top:22px"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
          <div class="redes" aria-label="Redes sociais">
            <a href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a>
            <a href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a>
          </div>
        </div>
        <div class="dc-meta">
          <div><b>Consultório</b>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a></div>
          <div><b>Telefone</b><a href="{{tel_link}}">{{telefone}}</a></div>
          <div><b>Horário</b>Segunda a sexta, 8h às 19h · Sábado, 8h às 12h</div>
        </div>
      </div>
    </section>
  </main>

  <footer class="foot">{{nome}} · {{cidade}} · © {{ano}}</footer>
</div>
<div class="mob"><a class="btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>Agendar pelo WhatsApp</span></a></div>
${SHARED_REVEAL_JS}
</body>
</html>`,
    exemplo: {
      nome: "Dra. Sofia Alencar Nutrição",
      categoria: "Nutrição clínica e esportiva",
      cidade: "Campinas, SP",
      endereco: "Rua Sampainho, 420, Cambuí, Campinas - SP",
      telefone: "(19) 99680-5510",
      nota: "4,9",
      nota_numero: "4.9",
      avaliacoes: "294",
    },
  },
];
