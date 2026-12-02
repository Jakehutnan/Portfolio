(function () {
  "use strict";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const paths = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    education: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    link: '<path d="m10 13 4-2M9 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 10a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-2 2"/>',
    external: '<path d="M15 3h6v6m0-6-11 11M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>'
  };
  const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.plus}</svg>`;
  const video = url => /\.(mp4|webm|mov)$/i.test(url);
  const paragraphs = text => String(text || "").split("\n").filter(p => p.trim()).map(p => `<p>${esc(p)}</p>`).join("");
  const cover = (e, hero = false) => `<div class="cover cover-${esc(e.id)}${hero ? " cover-hero" : ""}">${e.cover ? `<img src="${esc(e.cover)}" alt="${esc(e.organization)} cover">` : `<span class="empty-cover">${esc(e.category)}</span>`}</div>`;
  const tabs = [{id:"all",label:"All experience"},{id:"rsx",label:"Robotics"},{id:"malting",label:"Manufacturing"},{id:"aps100",label:"Teaching"}];

  function cards(data, filter = "all") {
    return data.experiences.filter(e => filter === "all" || e.id === filter).map(e => `<article class="experience-card card-${esc(e.id)}">
      <button class="card-button" type="button" data-experience="${esc(e.id)}" aria-label="Explore ${esc(e.organization)}">
        <div class="card-image">${cover(e)}<span class="card-plus">${icon("plus",21)}</span></div>
        <div class="card-content"><p class="card-category">${esc(e.category)}</p><h3>${esc(e.organization)}</h3><p class="card-role">${esc(e.role)}</p><p class="card-summary">${esc(e.summary)}</p>
          <div class="card-footer"><span>${esc(e.date)}</span><span class="explore-label">Explore experience ${icon("plus",14)}</span></div>
        </div>
      </button></article>`).join("");
  }

  function renderHome(data) {
    const name = esc(data.name);
    const initials = esc(data.name.split(/\s+/).filter(Boolean).map(n => n[0]).slice(0,2).join(""));
    const featured = data.experiences.find(e => e.id === "rsx") || data.experiences[0];
    const headline = data.headline === "Engineering through experience." ? 'Engineering<br>through <span>experience.</span>' : esc(data.headline);
    return `<a href="#main" class="skip-link">Skip to content</a>
      <header class="site-header"><a href="#" class="brand" aria-label="${name}, home"><span class="monogram">${initials}<span></span></span><span class="brand-name">${name}<small>MECHANICAL ENGINEERING</small></span></a>
        <nav class="nav" aria-label="Main navigation"><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <div class="header-actions"><button class="icon-button menu-toggle" type="button" data-menu aria-label="Open navigation" aria-expanded="false">${icon("menu",24)}</button></div>
      </header>
      <main id="main"><section class="hero section-wrap"><div class="hero-copy">
        <div class="eyebrow"><span class="tiny-square"></span>A MECHANICAL ENGINEERING PORTFOLIO</div><h1>${headline}</h1><p class="hero-intro">${esc(data.intro)}</p>
        <div class="hero-actions"><a class="button button-primary" href="#experience">Explore my experience</a><a class="text-link" href="#contact">Let’s connect</a></div>
        <div class="hero-location">${icon("pin",15)}${esc(data.location)}<span class="meta-divider"></span>${icon("education",17)}University of Toronto</div>
      </div><div class="hero-visual">${cover(featured,true)}</div></section>
      <div class="disciplines section-wrap"><span>DESIGN WITH INTENT</span><span class="discipline-separator">+</span><span>LEARN BY DOING</span><span class="discipline-separator">+</span><span>BUILD TOGETHER</span></div>
      <section id="experience" class="experience-section section-wrap"><div class="section-top"><div><p class="eyebrow">SELECTED EXPERIENCE</p><h2>Different settings.<br><span>The same curiosity.</span></h2></div><p class="section-intro">From rover mechanisms to production lines and the classroom—three ways I put engineering into practice.</p></div>
        <div class="work-toolbar"><div class="filters" role="group" aria-label="Filter experiences">${tabs.map(t => `<button class="filter${t.id === "all" ? " active" : ""}" type="button" data-filter="${t.id}" aria-pressed="${t.id === "all"}">${t.label}</button>`).join("")}</div><span class="result-count" data-count>${data.experiences.length} experiences</span></div>
        <div class="experience-grid" data-cards>${cards(data)}</div>
      </section>
      <section id="about" class="about-section"><div class="section-wrap about-grid"><div class="about-side"><p class="eyebrow">A LITTLE ABOUT ME</p><h2>Technical thinking.<br><span>People first.</span></h2><div class="education-note">${icon("education",24)}<span>${esc(data.education)}</span></div></div><div class="about-copy">${paragraphs(data.about)}<div class="practice-tags"><span><span class="tag-marker blue"></span>Mechanical design</span><span><span class="tag-marker amber"></span>Manufacturing</span><span><span class="tag-marker green"></span>Mentorship</span></div></div></div></section>
      <section id="contact" class="contact-section section-wrap"><div><p class="eyebrow">LET’S CONNECT</p><h2>Good work starts<br>with a <span>conversation.</span></h2></div><div class="contact-links">
        ${data.email ? `<a href="mailto:${esc(data.email)}"><span class="contact-icon">${icon("mail",22)}</span><span><small>EMAIL</small>${esc(data.email)}</span></a>` : ""}
        ${data.linkedin ? `<a href="${esc(data.linkedin)}" target="_blank" rel="noopener noreferrer"><span class="contact-icon">${icon("link",22)}</span><span><small>FIND ME ON</small>LinkedIn</span>${icon("external",15)}</a>` : ""}
      </div></section></main>
      <footer class="site-footer section-wrap"><a class="footer-name" href="#">${name}<span>Mechanical Engineering</span></a><span>Robotics. Manufacturing. Mentorship.</span><span>© ${new Date().getFullYear()} ${name}</span></footer>`;
  }

  function clip(asset) {
    const label = esc(asset.caption || asset.name);
    return `<div class="video-clip"><video src="${esc(asset.url)}" controls playsinline preload="metadata" aria-label="${label}">Your browser does not support video playback. <a href="${esc(asset.url)}">Download the video</a>.</video><p class="video-fallback" hidden>This video cannot play in this browser. <a href="${esc(asset.url)}" download="${esc(asset.name)}">Download the video</a>.</p></div>`;
  }

  function renderDetail(e) {
    return `<div class="detail-topbar"><span>EXPERIENCE / ${esc(e.organization.toUpperCase())}</span><button class="icon-button" type="button" data-close aria-label="Close experience">${icon("close",22)}</button></div>
      <div class="detail-scroller"><div class="detail-visual">${cover(e)}</div><div class="detail-body"><p class="eyebrow">${esc(e.category)}</p><h2 id="experience-title">${esc(e.organization)}</h2><p class="detail-role">${esc(e.role)}<span>${esc(e.date)}</span></p><p class="detail-summary">${esc(e.summary)}</p>
        <div class="detail-columns"><section><h3>The experience</h3>${paragraphs(e.overview)}</section><aside><h3>Tools &amp; skills</h3><div class="skill-tags">${e.skills.map(s=>`<span>${esc(s)}</span>`).join("")}</div></aside></div>
        ${e.highlights.length ? `<section class="detail-section"><h3>Contributions &amp; highlights</h3><ul class="highlight-list">${e.highlights.map(h=>`<li><span></span><p>${esc(h)}</p></li>`).join("")}</ul></section>` : ""}
        ${e.gallery.length ? `<section class="detail-section"><h3>From the work</h3><div class="gallery">${e.gallery.map(a=>`<figure>${video(a.url) ? clip(a) : `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(a.url)}" alt="${esc(a.caption || a.name)}" loading="lazy"></a>`}${a.caption ? `<figcaption>${esc(a.caption)}</figcaption>` : ""}</figure>`).join("")}</div></section>` : ""}
        ${e.documents.length ? `<section class="detail-section"><h3>Documents &amp; supporting work</h3><div class="document-links">${e.documents.map(a=>`<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${icon("file",22)}<span>${esc(a.name)}<small>PDF document</small></span>${icon("external",16)}</a>`).join("")}</div></section>` : ""}
        ${e.linkUrl ? `<a class="button button-primary related-link" href="${esc(e.linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(e.linkLabel || "View related work")}${icon("external",15)}</a>` : ""}
      </div></div>`;
  }

  // This also lets build.js generate a complete initial HTML page without a server.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {renderHome,renderDetail};
    return;
  }
  let data = JSON.parse(document.getElementById("portfolio-data").textContent);
  const app = document.getElementById("app");
  const dialog = document.getElementById("experience-dialog");
  function render() { app.innerHTML = renderHome(data); }
  function closeMenu() {
    const nav = app.querySelector(".nav");
    const button = app.querySelector("[data-menu]");
    nav.classList.remove("is-open");
    button.setAttribute("aria-expanded","false");
    button.setAttribute("aria-label","Open navigation");
    button.innerHTML = icon("menu",24);
  }
  app.addEventListener("click", event => {
    const target = event.target.closest("[data-experience],[data-filter],[data-menu],.nav a");
    if (!target) return;
    if (target.matches(".nav a")) { closeMenu(); return; }
    if (target.hasAttribute("data-menu")) {
      const open = app.querySelector(".nav").classList.toggle("is-open");
      target.setAttribute("aria-expanded",String(open));
      target.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
      target.innerHTML = icon(open ? "close" : "menu",24);
      return;
    }
    if (target.hasAttribute("data-filter")) {
      const selected = target.dataset.filter;
      app.querySelector("[data-cards]").innerHTML = cards(data,selected);
      app.querySelectorAll("[data-filter]").forEach(button => { const active = button.dataset.filter === selected; button.classList.toggle("active",active); button.setAttribute("aria-pressed",String(active)); });
      const n = data.experiences.filter(e=>selected === "all" || selected === e.id).length;
      app.querySelector("[data-count]").textContent = `${n} ${n === 1 ? "experience" : "experiences"}`;
      return;
    }
    const experience = data.experiences.find(e=>e.id === target.dataset.experience);
    if (!experience) return;
    dialog.innerHTML = renderDetail(experience);
    dialog.showModal();
    document.body.style.overflow = "hidden";
  });
  dialog.addEventListener("click",event=>{if(event.target===dialog || event.target.closest("[data-close]"))dialog.close();});
  dialog.addEventListener("close",()=>{dialog.querySelectorAll("video").forEach(v=>v.pause());document.body.style.overflow="";});
  dialog.addEventListener("error",event=>{if(event.target.tagName==="VIDEO"){const fallback=event.target.parentElement.querySelector(".video-fallback");if(fallback)fallback.hidden=false;}},true);
  render();
  // No backend is needed. Editing portfolio.json updates the published content.
  fetch("portfolio.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Content unavailable");return r.json();}).then(next=>{if(next && Array.isArray(next.experiences) && next.experiences.length){data=next;render();}}).catch(()=>{});
})();
