/**
 * Blocos de acabamento de alto impacto para os templates completos (nível Korely Bento/Clínica).
 * Cada nicho define suas próprias variáveis CSS (--bg, --surface, --ink, --muted, --accent,
 * --dark, --dark-ink, --radius, fontes) e sua própria macroestrutura de serviços/conteúdo.
 */

export const WA_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.9 5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z"/></svg>`;

export const PIN_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`;

export const PHONE_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>`;

export const CLOCK_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;

export const PLUS_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;

export const IG_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;

export const FB_ICON = `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z"/></svg>`;

export const WA_HREF = `{{whatsapp_link}}?text=Ol%C3%A1%2C%20vi%20seu%20site%20e%20gostaria%20de%20falar%20com%20voc%C3%AA.`;

export const RICH_BASE_CSS = `
.js [data-r]{opacity:0;transform:translateY(22px);transition:opacity .75s cubic-bezier(.2,.7,.2,1) var(--d,0ms),transform .85s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.js [data-r=foto]{opacity:1;transform:none;clip-path:inset(6% 4% 6% 4% round 16px);transition:clip-path 1s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.js [data-r].in{opacity:1;transform:none}
.js [data-r=foto].in{clip-path:inset(0 0 0 0 round 0)}
@supports (animation-timeline:view()){
@keyframes mv-par{from{transform:scale(1.09) translateY(-5%)}to{transform:scale(1.09) translateY(5%)}}
.mv-par{animation:mv-par linear both;animation-timeline:view()}
}
.g-nav-wrap{position:sticky;top:12px;z-index:40;padding:12px 14px 0}
.g-nav{display:flex;align-items:center;justify-content:space-between;gap:14px;max-width:1120px;margin:0 auto;padding:8px 8px 8px 20px;border-radius:999px;background:var(--nav-bg,rgba(255,255,255,.88));backdrop-filter:blur(14px);border:1px solid var(--line);box-shadow:0 10px 30px -16px rgba(0,0,0,.22);transition:box-shadow .25s ease}
.rolou .g-nav{box-shadow:0 16px 40px -14px rgba(0,0,0,.34)}
.g-brand{min-width:0;font-weight:700;font-size:17px;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.g-links{display:none;gap:4px}
.g-links a{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:999px;font-size:15px;font-weight:500;color:var(--muted);text-decoration:none;transition:background .18s ease,color .18s ease}
.g-links a:hover{background:var(--surface);color:var(--ink)}
.g-nav .g-nav-btn{flex:none;min-height:44px;padding:0 18px;border-radius:999px;font-size:14px;white-space:nowrap}
@media(max-width:760px){.g-nav .g-nav-btn span{display:none}.g-nav .g-nav-btn{width:44px;padding:0}}
.g-prova{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.g-rostos{display:flex}
.g-rostos span{display:grid;place-items:center;width:38px;height:38px;margin-left:-10px;border-radius:50%;border:2px solid var(--bg);background:var(--accent);color:var(--accent-ink,#fff);font-size:14px;font-weight:700}
.g-rostos span:first-child{margin-left:0}
.g-rostos span:nth-child(2){background:var(--dark,#18181b);color:#fff}
.g-rostos span:nth-child(3){background:var(--surface);color:var(--ink)}
.g-prova p{font-size:14px;line-height:1.35;color:var(--muted)}
.g-prova strong{font-size:18px;color:var(--ink)}
.g-stars{color:#f59e0b;letter-spacing:.08em}
.g-band{margin:16px 10px 0;padding:72px 20px;border-radius:var(--r-lg,32px);background:var(--dark);color:var(--dark-ink,#fff);overflow:hidden;position:relative}
.g-band-in{max-width:1100px;margin:0 auto;position:relative;z-index:1}
.g-band .g-sub{color:var(--dark-muted,rgba(255,255,255,.72));max-width:46ch;margin-top:12px;font-size:18px}
.g-depo-grid{display:grid;gap:16px;margin-top:32px}
.g-depo-card{display:flex;flex-direction:column;justify-content:space-between;gap:20px;margin:0;padding:28px;border-radius:var(--r-md,22px);border:1px solid var(--line);background:var(--card-bg,var(--surface));transition:transform .28s ease}
.g-depo-card:hover{transform:translateY(-3px)}
.g-depo-card.destaque{background:var(--accent);color:var(--accent-ink,#fff);border-color:transparent}
.g-depo-card.destaque .g-stars{color:#fde68a}
.g-depo-card blockquote{margin:12px 0 0;font-size:18px;line-height:1.5}
.g-depo-card.destaque blockquote{font-size:clamp(20px,2vw,24px);line-height:1.38;font-weight:500}
.g-depo-card figcaption{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600}
.g-depo-card figcaption i{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--bg);color:var(--ink);font-style:normal;font-weight:700}
.g-depo-card.destaque figcaption i{background:rgba(255,255,255,.18);color:var(--accent-ink,#fff)}
.g-faq-grid{display:grid;gap:36px;align-items:start}
.g-faq-box{padding:28px;border-radius:var(--r-md,22px);background:var(--surface);border:1px solid var(--line)}
.g-faq-box p{margin:10px 0 20px;color:var(--muted);font-size:16px}
.g-faq-list{display:grid;gap:10px}
.g-faq-list details{border-radius:var(--r-sm,16px);border:1px solid var(--line);background:var(--card-bg,var(--bg));transition:background .2s ease}
.g-faq-list details[open]{background:var(--surface)}
.g-faq-list summary{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:60px;padding:16px 20px;font-size:18px;font-weight:600;cursor:pointer;list-style:none}
.g-faq-list summary::-webkit-details-marker{display:none}
.g-faq-list summary svg{flex:none;width:32px;height:32px;padding:7px;border-radius:50%;background:var(--surface);color:var(--accent);transition:transform .25s ease,background .2s ease}
.g-faq-list details[open] summary svg{transform:rotate(45deg);background:var(--accent);color:var(--accent-ink,#fff)}
.g-faq-list details p{padding:0 20px 18px;font-size:16px;color:var(--muted)}
.g-final{position:relative;margin:24px 10px 10px;padding:76px 22px 44px;border-radius:var(--r-lg,32px);overflow:hidden;background:var(--dark);color:var(--dark-ink,#fff);text-align:center}
.g-final-bg{position:absolute;inset:0;overflow:hidden}
.g-final-bg img{width:100%;height:100%;object-fit:cover;opacity:.22}
.g-final::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.12),var(--dark) 88%)}
.g-final-in{position:relative;z-index:1;max-width:1060px;margin:0 auto}
.g-final h2{max-width:14ch;margin:0 auto;font-size:clamp(36px,5.6vw,68px);line-height:1;color:var(--dark-ink,#fff)}
.g-final .g-sub{margin:16px auto 0;color:var(--dark-muted,rgba(255,255,255,.78));max-width:44ch;font-size:18px}
.g-final-cta{margin-top:28px}
.g-final-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 30px;border-radius:999px;background:#fff;color:#111;font-size:17px;font-weight:700;text-decoration:none;transition:transform .2s ease,filter .2s ease}
.g-final-btn:hover{transform:translateY(-2px);filter:brightness(.95)}
.g-dados{display:grid;gap:12px;margin:48px auto 0;text-align:left}
.g-dado{display:flex;gap:14px;align-items:flex-start;padding:18px 20px;border-radius:var(--r-sm,18px);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(8px)}
.g-dado svg{flex:none;margin-top:2px;color:var(--accent-soft,var(--accent))}
.g-dado b{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
.g-dado span{display:block;margin-top:4px;font-size:16px;line-height:1.45}
.g-dado a{color:#fff;font-weight:600;text-underline-offset:3px}
.g-redes{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:28px}
.g-redes:not(:has(.g-soc:not([href=""]))){display:none}
.g-soc{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:14px;font-weight:600;text-decoration:none;transition:background .18s ease,transform .18s ease}
.g-soc:hover{background:rgba(255,255,255,.18);transform:translateY(-1px)}
.g-soc[href=""]{display:none}
.g-foot{padding:24px 20px 36px;text-align:center;font-size:14px;color:var(--muted)}
.g-foot strong{color:var(--ink)}
.g-mob{position:fixed;left:0;right:0;bottom:0;z-index:30;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--nav-bg,rgba(255,255,255,.94));backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.g-mob a{width:100%}
@media(min-width:860px){
  body{padding-bottom:0!important}
  .g-mob{display:none}
  .g-links{display:flex}
  .g-nav{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}
  .g-brand{justify-self:start;max-width:100%}
  .g-links{justify-self:center}
  .g-nav .g-nav-btn{justify-self:end}
  .g-band{margin:24px 16px 0;padding:96px 40px;border-radius:var(--r-lg,44px)}
  .g-depo-grid{grid-template-columns:1.25fr 1fr 1fr;gap:18px}
  .g-faq-grid{grid-template-columns:.85fr 1.15fr;gap:56px}
  .g-faq-box{position:sticky;top:96px}
  .g-final{margin:28px 16px 16px;padding:104px 48px 52px;border-radius:var(--r-lg,44px)}
  .g-dados{grid-template-columns:repeat(3,1fr);gap:14px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto!important}
  .js [data-r]{opacity:1!important;transform:none!important;clip-path:none!important;transition:none!important}
  .mv-par{animation:none!important}
  *{transition:none!important}
}`;

export const RICH_HEAD_JS = `<script>document.documentElement.classList.add("js")</script>`;

export const RICH_FOOT_JS = `<script>(()=>{const d=document,h=d.documentElement,calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;const els=[...d.querySelectorAll("[data-r]")];if(calmo||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"))}else{const io=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;e.target.classList.add("in");io.unobserve(e.target)}},{rootMargin:"0px 0px -6% 0px",threshold:.08});els.forEach(e=>io.observe(e));setTimeout(()=>els.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.05)e.classList.add("in")}),120)}const sc=()=>h.classList.toggle("rolou",scrollY>36);addEventListener("scroll",sc,{passive:true});sc()})()</script>`;

export function renderNav(links: [string, string][], ctaLabel: string, btnClass = "btn") {
  return `<div class="g-nav-wrap"><nav class="g-nav" aria-label="Seções"><a class="g-brand" href="#topo">{{nome}}</a><div class="g-links">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</div><a class="${btnClass} g-nav-btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>${ctaLabel}</span></a></nav></div>`;
}

export function renderProva(iniciais: [string, string, string], textoExtra = "avaliações no Google") {
  return `<div class="g-prova"><div class="g-rostos" aria-hidden="true"><span>${iniciais[0]}</span><span>${iniciais[1]}</span><span>${iniciais[2]}</span></div><p><span class="g-stars" role="img" aria-label="Nota {{nota}} de 5">★★★★★</span><br><strong>{{nota}}</strong> · {{avaliacoes}} ${textoExtra}</p></div>`;
}

export function renderDepoimentos(titulo: string, itens: { texto: string; autor: string; inicial: string }[]) {
  return `<section class="sec" id="avaliacoes"><div class="wrap"><h2 data-r="">${titulo}</h2><div class="g-depo-grid">${itens
    .map(
      (it, idx) =>
        `<figure class="g-depo-card${idx === 0 ? " destaque" : ""}" data-r="" style="--d:${idx * 90}ms"><div><span class="g-stars" aria-hidden="true">★★★★★</span><blockquote>“${it.texto}”</blockquote></div><figcaption><i aria-hidden="true">${it.inicial}</i>${it.autor}</figcaption></figure>`,
    )
    .join("")}</div></div></section>`;
}

export function renderFaq(titulo: string, apoio: string, ctaTexto: string, perguntas: [string, string][], btnClass = "btn") {
  return `<section class="sec" id="duvidas"><div class="wrap"><div class="g-faq-grid"><div class="g-faq-box" data-r=""><h2>${titulo}</h2><p>${apoio}</p><a class="${btnClass}" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>${ctaTexto}</span></a></div><div class="g-faq-list">${perguntas
    .map(
      ([q, a], i) =>
        `<details${i === 0 ? " open" : ""} data-r="" style="--d:${i * 60}ms"><summary><span>${q}</span>${PLUS_ICON}</summary><p>${a}</p></details>`,
    )
    .join("")}</div></div></div></section>`;
}

export function renderRedesMin() {
  return `<div class="min-redes"><a class="min-soc" href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram</span></a><a class="min-soc" href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook</span></a></div>`;
}

export const MIN_REDES_CSS = `.min-redes{display:inline-flex;flex-wrap:wrap;align-items:center;gap:10px}.min-redes:not(:has(.min-soc:not([href=""]))){display:none}.min-soc{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--line);font-size:14px;font-weight:500;text-decoration:none;transition:background .18s ease}.min-soc:hover{background:var(--surface)}.min-soc[href=""]{display:none}`;

export function renderFinalCta(opts: { titulo: string; sub: string; cta: string; horario: string; fundoImg?: string; mobCta?: string; btnClass?: string }) {
  return `<section class="g-final" id="contato">${opts.fundoImg ? `<div class="g-final-bg" aria-hidden="true"><img class="mv-par" src="${opts.fundoImg}" alt="" loading="lazy"></div>` : ""}<div class="g-final-in"><h2 data-r="">${opts.titulo}</h2><p class="g-sub" data-r="">${opts.sub}</p><div class="g-final-cta" data-r=""><a class="g-final-btn" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>${opts.cta}</span></a></div><div class="g-dados"><div class="g-dado" data-r="">${PHONE_ICON}<div><b>Telefone</b><span><a href="{{tel_link}}">{{telefone}}</a></span></div></div><div class="g-dado" data-r="" style="--d:80ms">${PIN_ICON}<div><b>Endereço</b><span>{{endereco}} · <a href="{{maps_link}}" target="_blank" rel="noopener">Como chegar</a></span></div></div><div class="g-dado" data-r="" style="--d:160ms">${CLOCK_ICON}<div><b>Horário</b><span>${opts.horario}</span></div></div></div><div class="g-redes" aria-label="Redes sociais"><a class="g-soc" href="{{instagram_link}}" target="_blank" rel="noopener">${IG_ICON}<span>Instagram · {{instagram}}</span></a><a class="g-soc" href="{{facebook_link}}" target="_blank" rel="noopener">${FB_ICON}<span>Facebook · {{facebook}}</span></a></div></div></section><footer class="g-foot"><p><strong>{{nome}}</strong> · {{cidade}} · © {{ano}}</p></footer><div class="g-mob"><a class="${opts.btnClass ?? "btn"}" href="${WA_HREF}" target="_blank" rel="noopener">${WA_ICON}<span>${opts.mobCta ?? opts.cta}</span></a></div>`;
}
