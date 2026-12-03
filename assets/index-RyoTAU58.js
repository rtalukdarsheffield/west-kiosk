(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=a(i);fetch(i.href,s)}})();let u=null;function f(){if(!u)throw new Error("Content not loaded yet");return u}const m=new Proxy({},{get(e,t,a){return Reflect.get(f(),t,a)}});async function x(){const e=new URL("content/kiosk.json",window.location.href);e.searchParams.set("v",Date.now().toString());const t=await fetch(e);if(!t.ok)throw new Error(`Failed to load content (${t.status})`);return u=await t.json(),u}function H(e){return f().pages.find(t=>t.id===e)}function P(e){return f().sections.find(t=>t.id===e)}const y=180*1e3,j=y-3e4;let c,d,w=null,S=null,T=null;function F(){c&&window.clearTimeout(c),d&&window.clearTimeout(d),c=void 0,d=void 0}function g(){F(),T?.(),d=window.setTimeout(()=>S?.(30),j),c=window.setTimeout(()=>w?.(),y)}function C(e){w=e.onIdle,S=e.onWarning??null,T=e.onActivity??null;const t=()=>g();["pointerdown","pointermove","keydown","touchstart","scroll"].forEach(a=>{window.addEventListener(a,t,{passive:!0})}),g()}function N(){const e=document.documentElement;document.fullscreenElement||e.requestFullscreen?.().catch(()=>{})}let I=null;function L(){return window.location.hash.replace(/^#\/?/,"")||"home"}function q(e){const t=e.replace(/^#\/?/,"");if(L()===t){I?.(t);return}window.location.hash=`#/${t}`}function M(e){I=e;const t=()=>e(L());window.addEventListener("hashchange",t),t()}function n(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function O(e){return e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]?.toUpperCase()??"").join("")}function R(e){switch(e.type){case"paragraph":return`<p class="prose">${n(e.text)}</p>`;case"heading":return`<h3 class="block-heading">${n(e.text)}</h3>`;case"list":return`<ul class="bullet-list">${e.items.map(t=>`<li>${n(t)}</li>`).join("")}</ul>`;case"address":return`<address class="address-block">${e.lines.map(t=>`<div>${n(t)}</div>`).join("")}</address>`;case"callout":return`<aside class="callout callout-${e.tone??"info"}">${e.title?`<strong>${n(e.title)}</strong>`:""}<p>${n(e.text)}</p></aside>`;case"image":return`<figure class="media-figure media-figure-contain"><img src="${n(e.src)}" alt="${n(e.alt)}" loading="lazy" /></figure>`;case"gallery":return`<div class="gallery">${e.images.map(t=>{const a=t.fit==="contain"?" media-figure-contain":"",o=t.caption?`<figcaption class="media-caption">${n(t.caption)}</figcaption>`:"";return`<figure class="media-figure${a}"><img src="${n(t.src)}" alt="${n(t.alt)}" loading="lazy" />${o}</figure>`}).join("")}</div>`;case"profile":return b([e]);case"profiles":return b(e.people);case"tiles":return`<div class="tile-grid">${e.items.map(t=>`
        <button type="button" class="tile" data-nav="${n(t.id)}">
          <span class="tile-title">${n(t.title)}</span>
          ${t.subtitle?`<span class="tile-sub">${n(t.subtitle)}</span>`:""}
        </button>`).join("")}</div>`;case"prohibited":return`<div class="prohibited-grid">${e.items.map(t=>`
        <div class="prohibited-item">
          <span class="prohibited-badge" aria-hidden="true">${n(t.icon)}</span>
          <span class="prohibited-label">${n(t.label)}</span>
        </div>`).join("")}</div>`;case"medSearch":return`
        <div class="med-search" data-med-search>
          <label class="med-search-label" for="med-query">Search medications</label>
          <input id="med-query" class="med-search-input" type="search" inputmode="search" autocomplete="off" placeholder="Type a medication name…" />
          <div class="med-az" role="group" aria-label="Jump to letter">
            ${"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(t=>`<button type="button" class="az-btn" data-letter="${t}">${t}</button>`).join("")}
          </div>
          <ul class="med-list" data-med-list>
            ${e.drugs.map(t=>`<li data-name="${n(t.toLowerCase())}" data-letter="${n(t[0].toUpperCase())}"><button type="button" class="med-item" data-drug="${n(t)}">${n(t)}</button></li>`).join("")}
          </ul>
          <p class="med-hint" data-med-hint hidden></p>
        </div>`;case"embed":{const t=e.coverBottomPx??56;return`
        <div class="embed-frame" style="--embed-min-height: ${e.minHeightPx??640}px; --embed-cover: ${t}px">
          <iframe
            class="embed-frame-iframe"
            src="${n(e.src)}"
            title="${n(e.title)}"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allow="fullscreen"
          ></iframe>
          <div class="embed-frame-cover" aria-hidden="true"></div>
        </div>`}default:return""}}function b(e){return`<div class="profile-grid">${e.map(t=>{const a=t.photo?`<div class="portrait"><img src="${n(t.photo)}" alt="${n(t.name)}" loading="lazy" /></div>`:`<div class="avatar" aria-hidden="true">${n(O(t.name))}</div>`;return`
    <article class="profile-card ${t.photo?"has-photo":""}">
      ${a}
      <div class="profile-body">
        <h3>${n(t.name)}</h3>
        <p class="role">${n(t.role)}</p>
        <dl>
          ${t.details.map(o=>`<div><dt>${n(o.label)}</dt><dd>${n(o.value)}</dd></div>`).join("")}
        </dl>
      </div>
    </article>`}).join("")}</div>`}function v(e){const t=e.sectionId?P(e.sectionId):void 0;return`
  <div class="app-shell ${e.isHome?"is-home":""}">
    <header class="topbar">
      <button type="button" class="brand" data-nav="home" aria-label="Home">
        <img class="trust-logo" src="media/nhs-trust-logo.png" alt="Sheffield Health Partnership University NHS Foundation Trust" />
      </button>
      <div class="topbar-meta">
        <time class="live-clock" data-live-clock datetime=""> </time>
        <button type="button" class="btn-home" data-nav="home">Home</button>
      </div>
    </header>

    <div class="layout">
      ${e.isHome?"":`<nav class="sidenav" aria-label="Sections">
        <button type="button" class="side-link side-home" data-nav="home">Home Screen</button>
        ${m.sections.map(a=>`<button type="button" class="side-link ${a.id===e.sectionId?"is-active":""}" data-nav="${n(a.hubPageId)}">${n(a.navLabel)}</button>`).join("")}
      </nav>`}

      <main class="content" id="main-content">
        ${e.isHome?"":`<div class="content-header">
          ${t?`<p class="eyebrow">${n(t.title)}</p>`:""}
          <h1>${n(e.title)}</h1>
        </div>`}
        <div class="content-body">
          ${e.body}
        </div>
        ${e.prev||e.next?`<div class="pager">
            ${e.prev?`<button type="button" class="btn-pager" data-nav="${n(e.prev)}">Previous</button>`:"<span></span>"}
            ${e.next?`<button type="button" class="btn-pager primary" data-nav="${n(e.next)}">Next</button>`:"<span></span>"}
          </div>`:""}
      </main>
    </div>
    <div class="idle-banner" data-idle-banner hidden>Returning to home soon — touch the screen to stay here.</div>
  </div>`}function U(){return`
  <div class="welcome-screen">
    <header class="welcome-top">
      <button type="button" class="welcome-qr-card" data-nav="care/feedback" aria-label="Open Friends and Family Test feedback page">
        <img class="welcome-qr" src="media/qr-friends-family.png?v=fft" alt="Friends and Family Test QR code" />
        <div class="welcome-qr-copy">
          <p class="welcome-qr-title">Friends and Family Test</p>
          <p class="welcome-qr-text">Scan with your phone, or tap here to complete the Friends and Family Test on this screen.</p>
        </div>
      </button>
      <div class="welcome-logos">
        <img class="welcome-trust" src="media/nhs-trust-logo.png" alt="NHS Foundation Trust" />
        <img class="welcome-flourish" src="media/image4.png" alt="Improving lives" />
      </div>
    </header>

    <div class="welcome-centre">
      <div class="welcome-atmosphere" aria-hidden="true">
        <img class="welcome-tree" src="media/image1.png" alt="" />
      </div>
      <div class="welcome-copy">
        <p class="welcome-line">Welcome to the</p>
        <h1 class="welcome-title">DECISIONS UNIT</h1>
        <p class="welcome-sub">Ward Electronic Service-User Terminal</p>
        <button type="button" class="welcome-menu-btn" data-nav="menu">MAIN MENU</button>
      </div>
    </div>

    <footer class="welcome-bottom">
      <img class="welcome-lines" src="media/image2.jpeg" alt="" aria-hidden="true" />
      <p class="welcome-version">Version: ${n(m.version)}</p>
    </footer>
    <div class="idle-banner" data-idle-banner hidden>Returning to home soon — touch the screen to stay here.</div>
  </div>`}function W(){return v({title:"Main menu",isHome:!0,body:`
      <div class="menu-screen">
        <p class="menu-lead">${n(m.homeIntro)}</p>
        <div class="menu-grid">
          ${m.homeTiles.map(e=>`
            <button type="button" class="menu-tile accent-${n(e.accent)}" data-nav="${n(e.route)}">
              <span class="menu-tile-copy">
                <span class="menu-tile-title">${n(e.title)}</span>
                <span class="menu-tile-sub">${n(e.subtitle)}</span>
              </span>
              ${e.image?`<span class="menu-tile-visual${e.imagePosition==="top"?" pos-top":""}${e.image?.endsWith(".svg")?" is-graphic":""}"><img src="${n(e.image)}" alt="${n(e.imageAlt??"")}" /></span>`:""}
            </button>`).join("")}
        </div>
      </div>
    `})}function A(e){const t=e.blocks.map(R).join("");return v({title:e.title,sectionId:e.section,body:t,prev:e.prev,next:e.next})}function z(e){if(e==="home"||e==="")return U();if(e==="menu")return W();const t=H(e);return t?A(t):v({title:"Page not found",body:`<p class="prose">That screen could not be found.</p>
        <button type="button" class="tile" data-nav="home">Return home</button>`})}function B(e){e.addEventListener("click",t=>{const a=t.target.closest("[data-nav]");if(a?.dataset.nav){q(a.dataset.nav);return}const o=t.target.closest("[data-letter]");if(o?.dataset.letter&&o.classList.contains("az-btn")){e.querySelector("[data-med-list]")?.querySelector(`li[data-letter="${o.dataset.letter}"]`)?.scrollIntoView({behavior:"smooth",block:"start"});return}const i=t.target.closest("[data-drug]");if(i?.dataset.drug){const s=e.querySelector("[data-med-hint]");s&&(s.hidden=!1,s.textContent=`${i.dataset.drug}: please ask a member of staff for a printed information leaflet about this medication.`)}}),e.addEventListener("input",t=>{const a=t.target;if(!a.matches(".med-search-input"))return;const o=a.value.trim().toLowerCase();e.querySelectorAll("[data-med-list] li").forEach(s=>{const l=s.dataset.name??"";s.hidden=!!o&&!l.includes(o)})})}const E=document.querySelector("#app");if(!E)throw new Error("#app missing");const r=E;B(r);function p(e){const t=r.querySelector("[data-idle-banner]");t&&(t.hidden=!e)}function D(e){return{label:new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(e),iso:e.toISOString()}}function $(){const e=r.querySelector("[data-live-clock]");if(!e)return;const{label:t,iso:a}=D(new Date);e.dateTime=a,e.textContent=t}let h;function G(){$(),h&&window.clearInterval(h),h=window.setInterval($,1e3)}function V(){M(e=>{r.innerHTML=z(e),p(!1),G(),r.querySelector("#main-content")?.scrollTo({top:0}),window.scrollTo({top:0})}),C({onIdle:()=>q("home"),onWarning:()=>p(!0),onActivity:()=>p(!1)}),document.addEventListener("pointerdown",()=>{N()},{once:!0})}r.innerHTML='<div class="boot-screen"><p>Loading Decisions Unit information…</p></div>';x().then(()=>V()).catch(e=>{console.error(e),r.innerHTML=`<div class="boot-screen boot-error"><p>Could not load kiosk content.</p><p>${String(e)}</p></div>`});
