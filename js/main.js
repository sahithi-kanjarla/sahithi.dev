(function () {
  const D = window.DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");

  /* ---------- icons ---------- */
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor"/><path d="m17 9 5 6M22 9l-5 6"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14" style="display:inline;vertical-align:-2px"><path d="M7 17 17 7M8 7h9v9"/></svg>'
  };

  /* ---------- helpers ---------- */
  const iconFile = n => D.icons[n];
  const chip = n => {
    const f = iconFile(n);
    return f ? `<span class="chip"><img src="media/icons/${f}.svg" alt="" onerror="this.remove()">${n}</span>` : `<span class="chip txt">${n}</span>`;
  };
  const chips = list => `<div class="chips">${list.map(chip).join("")}</div>`;
  const logo = (o, cls = "") =>
    `<span class="logo ${cls}"><span>${o.mono}</span>${o.logo ? `<img src="${o.logo}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`;
  function ph([a, b]) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='640' height='400' fill='url(#g)'/><circle cx='520' cy='90' r='48' fill='#fff' fill-opacity='.4'/><path d='M0 320 Q160 240 330 305 T640 280 V400 H0Z' fill='#fff' fill-opacity='.3'/><path d='M0 360 Q200 300 400 350 T640 335 V400 H0Z' fill='#3f5a37' fill-opacity='.18'/></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }
  const projImg = p => p.image || ph(p.hue || ["#7f9d6a", "#c9d6a3"]);
  // randomly mixes several lists together while keeping each list's own order (art 1 always before art 2)
  const interleave = lists => {
    const slots = shuffle(lists.flatMap((l, k) => l.map(() => k))), pos = lists.map(() => 0);
    return slots.map(k => lists[k][pos[k]++]);
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- overlay layers (lightbox, basketball) ---------- */
  const Layers = {
    stack: [],
    open(el) {
      if (!this.stack.includes(el)) this.stack.push(el);
      el.style.zIndex = 100 + this.stack.length * 10;
      el.classList.add("open");
      document.body.classList.add("locked");
    },
    close(el) {
      el.classList.remove("open");
      this.stack = this.stack.filter(x => x !== el);
      if (!this.stack.length) document.body.classList.remove("locked");
      el.dispatchEvent(new Event("closed"));
    },
    top() { return this.stack[this.stack.length - 1]; }
  };
  addEventListener("keydown", e => {
    const t = Layers.top();
    if (!t) return;
    if (e.key === "Escape") Layers.close(t);
    if (t.id === "lb-layer") { if (e.key === "ArrowRight") lbStep(1); if (e.key === "ArrowLeft") lbStep(-1); }
  });
  $$(".layer").forEach(L => L.addEventListener("click", e => {
    if (e.target.closest("[data-close]") || e.target === L) Layers.close(L);
  }));

  /* ---------- hero ---------- */
  $("#h-name").textContent = D.profile.name;
  $("#h-sub").textContent = D.profile.sub;
  /* ---------- GoatCounter visitor counter ---------- */
  (function visitorCounter() {
    const code = String(D.profile.goatcounter?.code || "").trim();
    const widget = $("#visitor-counter"), value = $("#visitor-count");
    if (!widget || !value || !/^[a-z0-9-]+$/i.test(code)) return;
    const endpoint = "https://" + code + ".goatcounter.com";
    const currentPath = location.pathname || "/";
    const paths = [...new Set([currentPath, currentPath.replace(/\/+$/, "") || "/", "/sahithi.dev", "/"])];
    const readCount = (attempt = 0) => fetch(endpoint + "/counter/" + paths[Math.min(attempt, paths.length - 1)] + ".json", { cache: "no-store" })
      .then(r => { if (!r.ok) throw new Error("Visitor count unavailable"); return r.json(); })
      .then(data => {
        const count = String(data?.count || "").trim();
        if (!/^\d[\d,]*$/.test(count)) throw new Error("Invalid visitor count");
        value.textContent = count;
        widget.hidden = false;
      })
      .catch(() => { if (attempt < paths.length - 1) setTimeout(() => readCount(attempt + 1), 3500); });
    setTimeout(() => readCount(), 1500);
  })();
  $("#foot").textContent = `© ${new Date().getFullYear()} ${D.profile.name}`;
  const GMAIL = to => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent("Hi Sahithi,\n\nI saw your portfolio and wanted to reach out about ")}`;
  (function socials() {
    const l = D.profile.links, out = [];
    const wrap = (kind, a) => `<span class="hc-wrap" data-hc="${kind}">${a}<div class="hc" role="tooltip"></div></span>`;
    if (l.email) out.push(`<span class="mail-wrap"><button class="btn primary" id="mail-btn" type="button" aria-haspopup="true" aria-expanded="false">${I.mail}Email me</button><div class="mail-menu" id="mail-menu" role="menu" hidden><a role="menuitem" href="${GMAIL(l.email)}" target="_blank" rel="noopener">Open in Gmail</a><a role="menuitem" href="mailto:${l.email}">Open in mail app</a><button role="menuitem" type="button" id="mail-copy">Copy address</button></div></span>`);
    if (l.github) out.push(wrap("gh", `<a class="btn" href="${l.github}" target="_blank" rel="noopener">${I.gh}GitHub</a>`));
    if (l.linkedin) out.push(wrap("in", `<a class="btn" href="${l.linkedin}" target="_blank" rel="noopener">${I.in}LinkedIn</a>`));
    if (l.resume) out.push(`<a class="btn" id="resume-btn" href="${l.resume}" target="_blank" rel="noopener">${I.ext}Resume</a>`);
    $("#socials").innerHTML = out.join("");
    const mb = $("#mail-btn"), mm = $("#mail-menu");
    if (mb) {
      const setMenu = open => { mm.hidden = !open; mb.setAttribute("aria-expanded", open); };
      mb.addEventListener("click", e => { e.stopPropagation(); setMenu(mm.hidden); });
      mm.addEventListener("click", e => {
        if (e.target.closest("#mail-copy")) {
          const done = () => { $("#mail-copy").textContent = "Copied ✓"; setTimeout(() => { $("#mail-copy").textContent = "Copy address"; setMenu(false); }, 1100); };
          (navigator.clipboard ? navigator.clipboard.writeText(l.email) : Promise.reject()).then(done, () => { prompt("Copy this address:", l.email); setMenu(false); });
        } else if (e.target.closest("a")) setMenu(false);
      });
      document.addEventListener("click", e => { if (!e.target.closest(".mail-wrap")) setMenu(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
      window.openMailMenu = () => { $("#socials").scrollIntoView({ block: "center" }); setMenu(true); };
    }

    const stat = (n, t) => `<div><b>${n}</b><span>${t}</span></div>`;
    const row = (items, cls) => items.length ? `<div class="hc-stats ${cls || ""}">${items.join("")}</div>` : "";
    const card = (w, html) => { w.querySelector(".hc").innerHTML = html; };
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    // LinkedIn: static, from data.js
    const lw = $('[data-hc="in"]');
    if (lw) {
      lw.classList.add("has-banner");
      const c = D.profile.linkedinCard || {}, st = [];
      if (c.connections) st.push(stat(esc(c.connections), "connections"));
      if (c.followers) st.push(stat(esc(c.followers), "followers"));
      card(lw, `<div class="hc-banner"><img src="media/img/banner.jpg" alt=""></div><div class="hc-head"><img src="${D.profile.avatar || "media/img/profile.png"}" alt=""><div><strong>${esc(D.profile.name)}</strong><span>${esc(c.headline || D.profile.sub)}</span></div></div>
        ${c.location ? `<p class="hc-meta">${esc(c.location)}</p>` : ""}${row(st)}${c.extra ? `<p class="hc-meta">${esc(c.extra)}</p>` : ""}
        <p class="hc-foot">linkedin.com/in/${esc(l.linkedin.split("/in/")[1] || "").replace(/\/$/, "")}</p>`);
    }

    // GitHub: live from the public API, cached for the session
    const gw = $('[data-hc="gh"]');
    if (gw) {
      const user = l.github.replace(/\/$/, "").split("/").pop();
      card(gw, `<p class="hc-meta">Loading…</p>`);
      let loaded = false;
      const load = async () => {
        if (loaded) return; loaded = true;
        try {
          const [u, r] = await Promise.all([
            fetch(`https://api.github.com/users/${user}`).then(x => x.ok ? x.json() : Promise.reject()),
            fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`).then(x => x.ok ? x.json() : [])
          ]);
          const stars = r.reduce((a, x) => a + x.stargazers_count, 0);
          const langs = [...new Set(r.map(x => x.language).filter(Boolean))].slice(0, 4);
          card(gw, `<div class="hc-head"><img src="${u.avatar_url}" alt=""><div><strong>${esc(u.name || u.login)}</strong><span>@${esc(u.login)}</span></div></div>
            ${u.bio ? `<p class="hc-meta">${esc(u.bio)}</p>` : ""}
            ${row([stat(u.public_repos, "repos"), stat(u.followers, "followers"), stat(u.following, "following"), stat(stars, "stars")])}
            ${langs.length ? `<p class="hc-meta"><b>Languages:</b> ${langs.map(esc).join(", ")}</p>` : ""}`);
        } catch (e) { loaded = false; card(gw, `<p class="hc-meta">GitHub profile · @${esc(user)}</p>`); }
      };
      gw.addEventListener("mouseenter", load); gw.addEventListener("focusin", load);
    }
  })();

  /* ---------- experience ---------- */
  $("#exp-list").innerHTML = D.experience.map((e, i) => `
    <article class="exp open" data-i="${i}">
      ${logo(e)}
      <div class="exp-main">
        <h3>${e.role}${e.mode ? ` <span class="badge">${e.mode}</span>` : ""}</h3>
        <p class="role">${e.company}</p>
        <p class="exp-time">${e.time}</p>
        <button class="exp-toggle" type="button" aria-expanded="false" aria-controls="exp-b${i}">Show details <span aria-hidden="true">↓</span></button>
        <div class="exp-body" id="exp-b${i}"><div>
          <ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>
          ${chips(e.tech)}
          ${e.cert ? `<a class="cert" href="${e.cert}" target="_blank" rel="noopener">${I.ext}View certificate</a>` : ""}
        </div></div>
      </div>
    </article>`).join("");
  $("#exp-list").addEventListener("click", e => {
    const toggle = e.target.closest(".exp-toggle");
    if (!toggle) return;
    const article = toggle.closest(".exp");
    const open = article.classList.toggle("mobile-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.firstElementChild.textContent = open ? "↑" : "↓";
    toggle.childNodes[0].textContent = open ? "Hide details " : "Show details ";
  });

  /* ---------- projects (cards link to their own page) ---------- */
  const FEATURED = 4;
  function pcard(p) {
    const media = p.loop
      ? `<video muted loop playsinline preload="auto" poster="${p.poster}" src="${p.loop}" data-loop></video>`
      : `<img src="${projImg(p)}" alt="${p.title} preview" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${ph(p.hue || ["#7f9d6a", "#c9d6a3"])}'">`;
    const icons = p.tech.slice(0, 6).filter(iconFile).map(t => `<img src="media/icons/${iconFile(t)}.svg" alt="${t}" title="${t}">`).join("");
    return `<a class="pcard" href="#/projects/${p.id}">
      <div class="pframe"><div class="pin"><span>${I.ext}</span></div><div class="ppanel">${media}</div></div>
      <div class="pmeta"><h3>${p.title}</h3><span class="spill"><i></i>${p.tag}</span></div>
      <p>${p.desc}</p>
      <div class="pfoot"><span class="ticons">${icons}</span><span class="vlink">View Project ${I.ext}</span></div>
    </a>`;
  }
  $("#pgrid").innerHTML = D.projects.slice(0, FEATURED).map(pcard).join("");

  // warm the browser cache with a project's full video + poster as soon as its card is hovered/touched
  const warmed = new Set();
  const warm = e => {
    const a = e.target.closest(".pcard"); if (!a || warmed.has(a)) return;
    const p = D.projects.find(x => a.getAttribute("href").endsWith(x.id)); if (!p || !p.video) return;
    warmed.add(a);
    const l = document.createElement("link"); l.rel = "preload"; l.as = "video"; l.href = p.video; document.head.appendChild(l);
  };
  $("#pgrid").addEventListener("pointerover", warm);
  $("#pgrid").addEventListener("touchstart", warm, { passive: true });

  // loop previews only while visible
  const vio = new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting) v.play().catch(() => {});
    else v.pause();
  }), { threshold: 0.25, rootMargin: "200px" });
  const watchVideos = root => $$("video[data-loop]", root).forEach(v => vio.observe(v));
  watchVideos(document);

  /* ---------- leadership marquee (cards link to their own page) ---------- */
  const lcard = (l, hidden) => `<a class="lcard" href="#/leadership/${l.id}" ${hidden ? 'tabindex="-1" aria-hidden="true"' : ""}>
      <div class="lmedia"><img src="${l.image}" alt="" loading="lazy"><span class="larrow" aria-hidden="true">${I.ext}</span></div>
      <div class="lrow">${logo(l, "sm")}<div><h3>${l.title}</h3><p class="lr">${l.role}</p></div></div>
      <p class="lblurb">${l.blurb}</p></a>`;
  const lset = hidden => [...D.leadership, ...D.leadership].map(l => lcard(l, hidden)).join("");
  $("#ltrack").innerHTML = lset(false) + lset(true);

  /* ---------- achievements, skills, education ---------- */
  $("#ach").innerHTML = D.achievements.map(a => `<div><div class="r">${a.r}</div><h4>${a.t}</h4><p>${a.d}</p></div>`).join("");
  $("#certs").innerHTML = D.certs.map(c => `<li>${c.t} <a class="verify" href="${c.url}" target="_blank" rel="noopener">Verify ↗</a></li>`).join("");
  $("#skills-list").innerHTML = D.skills.map(s => `<div class="g"><div class="gn">${s.g}</div>${chips(s.items)}</div>`).join("");
  $("#edu").innerHTML = D.education.map(e => `<div><div>${logo(e, "edu-logo")}<div><h4>${e.n}</h4><p>${e.s} · ${e.t}</p></div></div><div class="v">${e.v}${e.u ? `<small>${e.u}</small>` : ""}</div></div>`).join("");

  /* ---------- lightbox ---------- */
  const LB = $("#lb-layer");
  let lbList = [], lbI = 0;
  function openLB(list, i) {
    lbList = list; lbI = i;
    LB.innerHTML = `<button class="iconbtn x" data-close aria-label="Close">${I.x}</button>
      <button class="iconbtn pv-prev" data-step="-1" aria-label="Previous">${I.back}</button>
      <img alt=""><button class="iconbtn pv-next" data-step="1" aria-label="Next"><span style="display:grid;transform:scaleX(-1)">${I.back}</span></button>`;
    Layers.open(LB);
    lbShow();
  }
  function lbShow() {
    $("img", LB).src = lbList[lbI];
    [1, -1].forEach(d => { new Image().src = lbList[(lbI + d + lbList.length) % lbList.length]; });
  }
  function lbStep(d) { lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); }
  LB.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (b) lbStep(+b.dataset.step); });

  /* ---------- fun mode: games (React bundle) + 3D basketball ---------- */
  const BB = $("#bb-layer");
  function openBasketball() {
    BB.innerHTML = `<div class="sheet"><div class="lhead"><button class="iconbtn" data-close aria-label="Back">${I.back}</button><h2>3D basketball</h2><button class="iconbtn" data-close aria-label="Close">${I.x}</button></div>
      <div class="gamebox" id="gamebox">
        <div class="hud"><div><span class="k">Score</span><span class="v" id="g-score">0</span></div><div><span class="k">Streak</span><span class="v" id="g-streak">0</span></div><div><span class="k">Best</span><span class="v" id="g-best">0</span></div><div><span class="k">Shots</span><span class="v" id="g-shots">0</span></div></div>
        <div class="toast" id="g-toast"></div>
        <div class="ghint"><span id="g-hint">Drag up from the ball and release to shoot</span></div>
      </div></div>`;
    Layers.open(BB);
    if (window.BasketGame && window.THREE) BasketGame.start($("#gamebox", BB));
    else $("#gamebox", BB).insertAdjacentHTML("beforeend", '<p style="padding:90px 20px;text-align:center;color:#6d6b5b">The 3D game needs an internet connection to load three.js.</p>');
  }
  BB.addEventListener("closed", () => window.BasketGame && BasketGame.stop());

  const unmounts = new Set();
  function mountGames(el, extra = {}) {
    if (!window.FunGames) { el.innerHTML = '<p class="gal-note">Games failed to load.</p>'; return; }
    unmounts.add(window.FunGames.mount(el, { ...extra, onBasketball: openBasketball, onNavigate: id => { if (id === "contact") { location.hash = ""; setTimeout(() => window.openMailMenu && window.openMailMenu(), 120); } else if (id === "projects") location.hash = "#/projects"; else { location.hash = ""; setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50); } } }));
  }
  function unmountGames() { unmounts.forEach(u => { try { u(); } catch (e) {} }); unmounts.clear(); }

  const funList = k => Array.from({ length: D.fun[k] }, (_, i) => `media/fun/${k}/${i + 1}.jpg`);
  const ART = funList("art"), CRAFTS = funList("crafts");

  // home card, modelled on the reference's "Anime & Music" widget: a few examples, the rest under View All
  const poster = (src, label, list, i) => `<button class="poster" data-lb="${list}" data-i="${i}"><img src="${src}" alt="" loading="lazy"><span>${label}</span></button>`;
  const SAMPLE = [[ART[0], "Sketch"], [ART[3], "Sketch"], [CRAFTS[0], "Craft"], [ART[6], "Sketch"], [ART[2], "Sketch"], [ART[1], "Sketch"], [CRAFTS[2], "Craft"]];
  $("#fun-card").innerHTML = `
    <div class="fc-head"><div><b>Beyond the code</b> <span class="sub">drawings &amp; crafts</span></div><span class="meta">${ART.length + CRAFTS.length} in all</span></div>
    <div class="posters">${SAMPLE.map(([s, l], i) => poster(s, l, "sample", i)).join("")}<div class="poster-game-slot" id="home-hoops"></div></div>`;
  const LISTS = { art: ART, crafts: CRAFTS, sample: SAMPLE.map(x => x[0]) };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lb]");
    if (b) openLB(LISTS[b.dataset.lb], +b.dataset.i);
  });

  /* ---------- pages (router) ---------- */
  const home = $("#home"), page = $("#page");
  let homeY = 0, inRoute = false, routed = false;

  const phead = (title, crumb) => `<div class="phead rule"><button class="back" data-back aria-label="Back">${I.back}</button><div><h1>${title}</h1><p>${crumb}</p></div></div>`;

  /* video controls */
  const fmt = s => { s = Math.max(0, s | 0); return `${(s / 60) | 0}:${pad(s % 60)}`; };
  function wireVideo(box) {
    const v = $("video", box), play = $("[data-play]", box), big = $(".bigplay", box), seek = $("[data-seek]", box),
      time = $("[data-time]", box), mute = $("[data-mute]", box), fs = $("[data-fs]", box);
    const sync = () => {
      box.classList.toggle("paused", v.paused);
      play.innerHTML = v.paused ? I.play : I.pause;
      play.setAttribute("aria-label", v.paused ? "Play" : "Pause");
    };
    const toggle = () => (v.paused ? v.play().catch(() => {}) : v.pause());
    ["play", "pause", "ended"].forEach(ev => v.addEventListener(ev, sync));
    v.addEventListener("timeupdate", () => {
      seek.value = v.duration ? (v.currentTime / v.duration) * 1000 : 0;
      time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration || 0)}`;
    });
    v.addEventListener("loadedmetadata", () => (time.textContent = `0:00 / ${fmt(v.duration)}`));
    seek.addEventListener("input", () => { if (v.duration) v.currentTime = (seek.value / 1000) * v.duration; });
    play.addEventListener("click", toggle); big.addEventListener("click", toggle); v.addEventListener("click", toggle);
    mute.addEventListener("click", () => { v.muted = !v.muted; mute.innerHTML = v.muted ? I.mute : I.vol; });
    fs.addEventListener("click", () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen?.()));
    play.innerHTML = I.pause; mute.innerHTML = I.vol; fs.innerHTML = I.full; big.innerHTML = I.play;
    v.play().catch(() => { v.muted = true; mute.innerHTML = I.mute; v.play().catch(sync); });
  }

  function projectPage(p) {
    document.title = `${p.title} · ${D.profile.name}`;
    const media = p.video
      ? `<div class="pv" id="pv"><video playsinline preload="auto" poster="${p.poster}" src="${p.video}"></video>
           <button class="bigplay" aria-label="Play"></button>
           <div class="vbar"><button data-play></button><input data-seek type="range" min="0" max="1000" value="0" aria-label="Seek"><span class="time" data-time>0:00 / 0:00</span><button data-mute aria-label="Mute"></button><button data-fs aria-label="Fullscreen"></button></div>
         </div>`
      : `<div class="pv"><img class="cover" src="${projImg(p)}" alt="${p.title}" onerror="this.onerror=null;this.src='${ph(p.hue || ["#7f9d6a", "#c9d6a3"])}'"></div>`;
    const stats = p.stats.length ? `<div class="pstats">${p.stats.map(s => `<div><div class="n">${s.n}</div><div class="l">${s.l}</div></div>`).join("")}</div>` : "";
    const tech = [...p.tech, ...(p.extraTech || [])];
    const actions = p.links.length ? `<div class="actions rule">${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${/github|source/i.test(l.label) ? I.gh : I.ext}${l.label}</a>`).join("")}</div>` : "";
    page.innerHTML = `${phead(p.title, `Projects/${p.id}`)}
      <div class="pbody">${media}</div>
      ${actions}
      <div class="pbody rule2">
        <div class="ptop"><h2 class="ptitle">${p.title}</h2><span class="status">${p.tag}</span></div>
        <p class="pdesc">${p.desc}</p>
      </div>
      ${stats ? `<div class="pbody rule2">${stats}</div>` : ""}
      <div class="pbody rule2"><h3 class="sh2">What I built</h3><ul class="plist">${p.points.map(x => `<li>${x}</li>`).join("")}</ul></div>
      ${tech.length ? `<div class="pbody rule2"><h3 class="sh2">Stack used</h3><div class="tstack">${tech.map(chip).join("")}</div></div>` : ""}`;
    const box = $("#pv", page);
    if (box) wireVideo(box);
  }

  function allProjectsPage() {
    document.title = `Projects · ${D.profile.name}`;
    page.innerHTML = `${phead("Projects", "Projects")}<div class="mgrid">${D.projects.filter(p => !p.experimental).map(pcard).join("")}</div>
      <h3 class="sh2 exph">Experimental</h3><div class="mgrid expgrid">${D.projects.filter(p => p.experimental).map(pcard).join("")}</div>`;
    watchVideos(page);
  }

  function leadershipPage(l) {
    document.title = `${l.title} · ${D.profile.name}`;
    page.innerHTML = `${phead(l.title, `Leadership/${l.id}`)}
      <div class="pbody lviewer"><img src="${l.image}" alt="${l.title}">
        <div class="lt">${logo(l)}<div><h2 class="ptitle" style="margin:0">${l.title}</h2><p class="lr2">${l.role}${l.time ? " · " + l.time : ""}</p></div></div>
        ${l.text.map(t => `<p class="t">${t}</p>`).join("")}
      </div>`;
  }

  const FILTERS = [["all", "All"], ["art", "Art"], ["crafts", "Crafts"], ["games", "Games"]];
  let galResize = null;
  addEventListener("resize", () => galResize && galResize());
  function funPage(filter) {
    if (!FILTERS.some(f => f[0] === filter)) filter = "all";
    document.title = `Fun mode · ${D.profile.name}`;
    unmountGames();
    const cell = it => it.game ? `<div class="gal-game" data-game="${it.game}"></div>` : `<button data-lbi="${it.i}"><img src="${it.src}" alt="" loading="lazy"></button>`;
    const gal = items => `<div class="gal">${items.map(cell).join("")}</div>`;
    let body, list = [];
    const mk = (arr, k) => arr.map(src => ({ src, k }));
    if (filter === "games") body = `<div class="gstrip" id="gstrip"></div>`;
    else {
      let items = filter === "all" ? interleave([mk(ART, "art"), mk(CRAFTS, "crafts")]) : mk(LISTS[filter], filter);
      list = items.map(it => it.src);
      items = items.map((it, i) => ({ ...it, i }));
      if (filter === "all") {
        // one game per third of the grid, so they sit between pictures and never together
        const n = items.length;
        ["snake", "bugrun", "hoops"].forEach((g, k) =>
          items.splice(Math.round(n * (k * 2 + 1) / 6) + k + Math.floor(Math.random() * 5) - 2, 0, { game: g }));
      }
      body = `<div class="gal ordered">${items.map(cell).join("")}</div>`;
    }
    page.innerHTML = `${phead("Fun mode", "Fun" + (filter === "all" ? "" : "/" + filter))}
      <div class="filters" role="tablist">${FILTERS.map(([k, n]) => `<button class="tab ${k === filter ? "on" : ""}" role="tab" data-f="${k}">${n}</button>`).join("")}</div>
      ${body}`;
    // single-category galleries read left to right (1, 2, 3 across the top), so deal the pictures into columns round-robin
    galResize = null;
    const og = $(".gal.ordered", page);
    if (og) {
      const cells = [...og.children];
      galResize = () => {
        const n = innerWidth <= 600 ? 2 : Math.max(1, Math.min(3, Math.floor((og.clientWidth + 14) / 234)));
        if (+og.dataset.n === n) return;
        og.dataset.n = n;
        og.replaceChildren(...Array.from({ length: n }, (_, c) => {
          const col = document.createElement("div");
          col.className = "gcol";
          col.append(...cells.filter((_, i) => i % n === c));
          return col;
        }));
      };
      galResize();
    }
    const gs = $("#gstrip", page);
    if (gs) mountGames(gs);
    $$(".gal-game", page).forEach(el => mountGames(el, { only: el.dataset.game }));
    page.onclick = e => {
      const f = e.target.closest("[data-f]");
      if (f) { history.replaceState(null, "", "#/fun" + (f.dataset.f === "all" ? "" : "/" + f.dataset.f)); funPage(f.dataset.f); return; }
      const b = e.target.closest("[data-lbi]");
      if (b) openLB(list, +b.dataset.lbi);
    };
  }

  function showHome() {
    if (!inRoute) return;
    inRoute = false;
    unmountGames();
    page.hidden = true; page.innerHTML = ""; page.onclick = null;
    home.hidden = false;
    document.body.classList.remove("routed");
    document.title = `${D.profile.name} · Portfolio`;
    mountHomeGames();
    window.scrollTo(0, homeY);
    watchVideos(home);
  }
  function showPage(render) {
    if (!inRoute) { homeY = window.scrollY; inRoute = true; unmountGames(); }
    home.hidden = true; page.hidden = false; page.onclick = null;
    document.body.classList.add("routed");
    render();
    window.scrollTo(0, 0);
  }

  function route() {
    const h = location.hash;
    if (!h.startsWith("#/")) { showHome(); return; }
    const [a, b] = h.slice(2).split("/").map(decodeURIComponent);
    if (a === "projects" && b) { const p = D.projects.find(x => x.id === b); if (p) return showPage(() => projectPage(p)); }
    else if (a === "projects") return showPage(allProjectsPage);
    else if (a === "leadership" && b) { const l = D.leadership.find(x => x.id === b); if (l) return showPage(() => leadershipPage(l)); }
    else if (a === "fun") return showPage(() => funPage(b || "all"));
    location.hash = "";
  }
  addEventListener("hashchange", () => { routed = true; route(); });
  document.addEventListener("click", e => {
    if (e.target.closest("[data-back]")) { routed ? history.back() : (location.hash = ""); }
  });
  $("#more-btn").addEventListener("click", () => { location.hash = "#/projects"; });

  let homeGamesMounted = false;
  function mountHomeGames() {
    unmountGames();
    mountGames($("#home-hoops"), { only: "hoops", compact: true });
  }
  mountHomeGames();
  route();

  /* ---------- index highlight ---------- */
  const links = $$(".index a");
  const sio = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-25% 0px -65% 0px" });
  $$("main section").forEach(s => sio.observe(s));
})();

  /* ---------- mobile section menu ---------- */
  (function mobileNav() {
    const btn = document.getElementById("mnav-btn"), nav = document.getElementById("mnav"); if (!btn || !nav) return;
    const set = open => { nav.hidden = !open; btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close sections menu" : "Open sections menu"); };
    btn.addEventListener("click", e => { e.stopPropagation(); set(nav.hidden); });
    nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
    document.addEventListener("click", e => { if (!e.target.closest("#mnav, #mnav-btn")) set(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    const links = [...nav.querySelectorAll("a")], secs = links.map(a => document.querySelector(a.getAttribute("href")));
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach((a, k) => a.classList.toggle("on", secs[k] === en.target)); }), { rootMargin: "-40% 0px -55% 0px" });
    secs.forEach(s => s && io.observe(s));
  })();
