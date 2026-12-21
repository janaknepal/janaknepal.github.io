/* =========================================================
   Janak Nepal — Portfolio scripts
   Renders content from data.js and wires up interactions.
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const P = SITE.profile || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  /* ---------- Icons (24×24 line icons) ---------- */
  const ICONS = {
    code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7Z"/>',
    network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.6 17M12 11.5l5.4 5.5"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    school: '<path d="M2 9l10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    dish: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V8M10 8h4M2 20h20"/>',
    bed: '<path d="M3 19V6M3 14h18v5M7 14v-2a2 2 0 0 1 2-2h8a4 4 0 0 1 4 4"/><circle cx="6.5" cy="11" r="1.5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    home: '<path d="M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-5h4v5"/>',
    wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
    sigma: '<path d="M18 5H6l6 7-6 7h12"/>',
    layers: '<path d="M12 3 2 8l10 5 10-5Z"/><path d="M2 12.5l10 5 10-5M2 17l10 5 10-5"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5ZM4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6M16 4.5a3.5 3.5 0 0 1 0 7M22 20c0-2.6-1.8-4.8-4.5-5.6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M14 4h6v6M20 4 10 14M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    presentation: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/>',
    linkedin: '<path fill="currentColor" stroke="none" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.code}</svg>`;

  /* ---------- Social / contact links ---------- */
  function socialItems() {
    const items = [];
    if (P.email) items.push({ key: "Email", label: P.email, href: "mailto:" + P.email, icon: "mail" });
    if (P.github) items.push({ key: "GitHub", label: P.github.replace(/^https?:\/\//, ""), short: "GitHub", href: P.github, icon: "github", ext: true });
    if (P.linkedin) items.push({ key: "LinkedIn", label: P.linkedin.replace(/^https?:\/\/(www\.)?/, ""), short: "LinkedIn", href: P.linkedin, icon: "linkedin", ext: true });
    if (P.location) items.push({ key: "Location", label: P.location, icon: "pin" });
    return items;
  }

  function renderSocials() {
    const items = socialItems();
    const ext = (i) => (i.ext ? ' target="_blank" rel="noopener"' : "");

    $$('[data-socials="hero"]').forEach((ul) => {
      ul.innerHTML = items
        .map((i) =>
          i.href
            ? `<li><a href="${esc(i.href)}"${ext(i)}>${icon(i.icon)}${esc(i.short || i.label)}</a></li>`
            : `<li><span>${icon(i.icon)}${esc(i.label)}</span></li>`
        )
        .join("");
    });

    $$('[data-socials="contact"]').forEach((ul) => {
      ul.innerHTML = items
        .map((i) => {
          const inner = `<span class="c-ico">${icon(i.icon)}</span><span><span class="c-k">${esc(i.key)}</span><span class="c-v">${esc(i.label)}</span></span>`;
          return i.href ? `<li><a href="${esc(i.href)}"${ext(i)}>${inner}</a></li>` : `<li><span>${inner}</span></li>`;
        })
        .join("");
    });

    $$('[data-socials="footer"]').forEach((ul) => {
      ul.innerHTML = items
        .filter((i) => i.href)
        .map((i) => `<li><a href="${esc(i.href)}"${ext(i)} aria-label="${esc(i.key)}">${icon(i.icon)}<span class="lbl">${esc(i.key)}</span></a></li>`)
        .join("");
    });
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    const el = $("#experience-list");
    if (!el) return;
    el.innerHTML = (SITE.experience || [])
      .map(
        (x) => `
      <article class="exp-card">
        <div class="exp-meta">
          ${x.period ? `<span class="exp-badge">${esc(x.period)}</span>` : ""}
          <h3 class="exp-role">${esc(x.role)}</h3>
          <p class="exp-org">${esc(x.org)}</p>
          ${x.location ? `<p class="exp-loc">${icon("pin")}${esc(x.location)}</p>` : ""}
        </div>
        ${x.points && x.points.length ? `<ul class="exp-points">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      </article>`
      )
      .join("");
  }

  /* ---------- Education ---------- */
  function renderEducation() {
    const el = $("#education-list");
    if (!el) return;
    el.innerHTML = (SITE.education || [])
      .map((e) => {
        const where = [e.school, e.place].filter(Boolean).join(", ");
        return `
      <li class="tl-item">
        <div class="tl-card">
          <p class="tl-year">${esc(e.year)}</p>
          <h3 class="tl-degree">${esc(e.degree)}</h3>
          ${where ? `<p class="tl-school">${esc(where)}</p>` : ""}
        </div>
      </li>`;
      })
      .join("");
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const el = $("#skills-list");
    if (!el) return;
    el.innerHTML = (SITE.skills || [])
      .map(
        (s) => `
      <article class="skill-card">
        <div class="skill-head"><span class="ico-box">${icon(s.icon)}</span><h3>${esc(s.group)}</h3></div>
        <ul class="chips">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`
      )
      .join("");
  }

  /* ---------- Projects ---------- */
  const CATEGORY_LABEL = { web: "Web & Software", embedded: "Embedded & IoT", ai: "AI & Education" };
  const statusBadge = (s) => `<span class="status status-${slug(s || "concept")}">${esc(s || "Concept")}</span>`;

  // Deterministic circuit-style artwork so every project gets a distinct cover.
  function coverArt(seed) {
    let t = 0;
    for (const ch of seed) t = (t * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => ((t = (t * 1664525 + 1013904223) >>> 0) / 4294967296);
    const W = 320, H = 180, G = 20;
    let grid = "";
    for (let x = G; x < W; x += G) grid += `M${x} 0V${H}`;
    for (let y = G; y < H; y += G) grid += `M0 ${y}H${W}`;
    let traces = "", vias = "";
    for (let i = 0; i < 7; i++) {
      let x = Math.round((rnd() * W) / G) * G;
      let y = Math.round((rnd() * H) / G) * G;
      let d = `M${x} ${y}`;
      vias += `<circle class="art-via" cx="${x}" cy="${y}" r="2.6"/>`;
      let horiz = rnd() > 0.5;
      const steps = 2 + Math.floor(rnd() * 3);
      for (let s = 0; s < steps; s++) {
        const len = (1 + Math.floor(rnd() * 4)) * G * (rnd() > 0.5 ? 1 : -1);
        if (horiz) { x = Math.max(0, Math.min(W, x + len)); d += `H${x}`; }
        else { y = Math.max(0, Math.min(H, y + len)); d += `V${y}`; }
        horiz = !horiz;
      }
      traces += `<path class="art-trace" d="${d}"/>`;
      vias += `<circle class="art-via" cx="${x}" cy="${y}" r="2.6"/>`;
    }
    return `<svg class="p-art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="art-grid" d="${grid}"/>${traces}${vias}</svg>`;
  }

  function cover(p, extraClass = "") {
    if (p.image) {
      return `<div class="p-cover ${extraClass}"><img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy"></div>`;
    }
    return `<div class="p-cover ${extraClass}">${coverArt(p.id || p.title)}<span class="p-icon">${icon(p.icon)}</span><span class="p-cat">${esc(CATEGORY_LABEL[p.category] || "")}</span></div>`;
  }

  function renderProjects() {
    const grid = $("#project-grid");
    if (!grid) return;
    const projects = SITE.projects || [];
    grid.innerHTML = projects
      .map(
        (p, i) => `
      <article class="project-card" data-category="${esc(p.category)}">
        ${cover(p)}
        <div class="p-body">
          <div>${statusBadge(p.status)}</div>
          <h3 class="p-title">${esc(p.title)}</h3>
          <p class="p-sum">${esc(p.summary)}</p>
          ${p.tech && p.tech.length ? `<ul class="p-tech" aria-label="Technologies">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          <div class="p-foot">
            <button type="button" class="p-more" data-project="${i}" aria-haspopup="dialog">View details ${icon("arrow")}</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    const concepts = $("#concept-list");
    if (concepts) {
      concepts.innerHTML = (SITE.concepts || [])
        .map((c) => `<li><div><strong>${esc(c.title)}</strong><span class="c-sum">${esc(c.summary)}</span></div>${statusBadge(c.status)}</li>`)
        .join("");
      if (!concepts.children.length) concepts.parentElement.hidden = true;
    }
  }

  function setupProjectFilters() {
    const buttons = $$(".filter");
    buttons.forEach((btn) =>
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        $$(".project-card").forEach((card) => {
          card.hidden = !(f === "all" || card.dataset.category === f);
        });
      })
    );
  }

  function setupProjectDialog() {
    const dialog = $("#project-dialog");
    const content = $("#pd-content");
    if (!dialog || !content) return;

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project]");
      if (!btn) return;
      const p = (SITE.projects || [])[Number(btn.dataset.project)];
      if (!p) return;

      const links = [];
      if (p.repo) links.push(`<a class="btn btn-outline" href="${esc(p.repo)}" target="_blank" rel="noopener">${icon("github")} GitHub Repository</a>`);
      if (p.demo) links.push(`<a class="btn btn-gold" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ${icon("external")}</a>`);

      content.innerHTML = `
        ${cover(p, "pd-cover")}
        <div class="pd-body">
          <div class="pd-top">
            <div>${statusBadge(p.status)}</div>
            <h2 class="pd-title" id="pd-title">${esc(p.title)}</h2>
            <p>${esc(p.summary)}</p>
          </div>
          ${p.problem ? `<div><p class="pd-label">Problem it solves</p><p>${esc(p.problem)}</p></div>` : ""}
          ${p.features && p.features.length ? `<div><p class="pd-label">Main features</p><ul class="pd-features">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div>` : ""}
          ${p.tech && p.tech.length ? `<div><p class="pd-label">Technologies</p><ul class="chips">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
          <div>
            <p class="pd-label">Development status</p>
            <p>${esc(p.status || "Concept")}</p>
          </div>
          ${links.length ? `<div class="btn-row">${links.join("")}</div>` : `<p class="pd-note">Source code and a live demo are not publicly available yet.</p>`}
        </div>`;

      dialog.showModal();
      dialog.scrollTop = 0;
    });

    $(".pd-close", dialog).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- GitHub repositories ---------- */
  async function loadGithubRepos() {
    const box = $("#gh-repos");
    const list = $("#gh-list");
    if (!SITE.showGithubRepos || !P.githubUser || !box || !list) return;
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(P.githubUser)}/repos?sort=pushed&per_page=30`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const repos = (await res.json())
        .filter((r) => !r.fork && !r.private && r.name.toLowerCase() !== `${P.githubUser}.github.io`.toLowerCase())
        .slice(0, 6);
      if (!repos.length) return;
      const fmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });
      list.innerHTML = repos
        .map(
          (r) => `
        <li><a href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <span class="gh-name">${icon("github")}${esc(r.name)}</span>
          <span class="gh-desc">${esc(r.description || "No description yet.")}</span>
          <span class="gh-meta">${[r.language, r.stargazers_count ? `★ ${r.stargazers_count}` : "", `Updated ${fmt.format(new Date(r.pushed_at))}`].filter(Boolean).map(esc).join(" · ")}</span>
        </a></li>`
        )
        .join("");
      box.hidden = false;
    } catch (_) {
      /* offline or rate-limited: leave the section hidden */
    }
  }

  /* ---------- Teaching ---------- */
  const RESOURCE_TYPES = [
    { key: "workshops", title: "Workshops", icon: "users", text: "Hands-on sessions on programming, AI and practical technology." },
    { key: "lectures", title: "Lectures", icon: "book", text: "Lecture notes and topics from IT courses." },
    { key: "presentations", title: "Presentations", icon: "presentation", text: "Slides and talks on technology and education." },
    { key: "materials", title: "Educational Resources", icon: "folder", text: "Learning materials, guides and practice exercises." },
    { key: "studentProjects", title: "Student Projects", icon: "code", text: "Work built by students during project-based learning." }
  ];

  function renderTeaching() {
    const T = SITE.teaching || {};
    const subj = $("#subject-list");
    if (subj) subj.innerHTML = (T.subjects || []).map((s) => `<li>${esc(s)}</li>`).join("");

    const res = $("#resource-list");
    if (!res) return;
    const R = T.resources || {};
    res.innerHTML = RESOURCE_TYPES.map((type) => {
      const items = R[type.key] || [];
      const body = items.length
        ? `<ul class="res-items">${items
            .map((it) => {
              const inner = `${esc(it.title)}${it.date || it.description ? `<small>${esc([it.date, it.description].filter(Boolean).join(" · "))}</small>` : ""}`;
              return `<li>${it.link ? `<a href="${esc(it.link)}" target="_blank" rel="noopener">${inner}</a>` : `<span class="res-item">${inner}</span>`}</li>`;
            })
            .join("")}</ul>`
        : `<p class="res-empty">To be shared soon</p>`;
      return `<article class="res-card"><span class="ico-box">${icon(type.icon)}</span><h4>${esc(type.title)}</h4><p>${esc(type.text)}</p>${body}</article>`;
    }).join("");
  }

  /* ---------- Exploration ---------- */
  function renderExploration() {
    const el = $("#exploration-list");
    if (!el) return;
    el.innerHTML = (SITE.exploration || [])
      .map((x) => `<article class="explore-card"><span class="ico-box">${icon(x.icon)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`)
      .join("");
  }

  /* ---------- Static icon slots ---------- */
  function fillIconSlots() {
    $$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  }

  /* ---------- Header, nav & theme ---------- */
  function setupHeader() {
    const header = $(".site-header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1180px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });

    // Active link on scroll
    const links = $$("a[href^='#']", nav);
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => {
            const on = a.getAttribute("href") === "#" + en.target.id;
            a.classList.toggle("active", on);
            if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
          });
        }),
        { rootMargin: "-40% 0px -55% 0px" }
      );
      links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
    }
  }

  function setupTheme() {
    const btn = $(".theme-toggle");
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const apply = (t) => {
      root.setAttribute("data-theme", t);
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
      if (meta) meta.setAttribute("content", t === "dark" ? "#3E362E" : "#F5EEE6");
    };
    apply(root.getAttribute("data-theme") || "light");
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("theme", next); } catch (_) {}
    });
  }

  /* ---------- Contact form ---------- */
  function setupContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const status = $("#form-status");
    const btn = $("button[type=submit]", form);
    const label = $(".btn-label", btn);
    const endpoint = (SITE.contactForm || {}).endpoint;

    const showError = (field, msg) => {
      const wrap = field.closest(".field");
      wrap.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      let err = $(".err", wrap);
      if (!err) {
        err = document.createElement("span");
        err.className = "err";
        err.id = field.id + "-err";
        wrap.appendChild(err);
        field.setAttribute("aria-describedby", err.id);
      }
      err.textContent = msg;
    };
    const clearError = (field) => {
      const wrap = field.closest(".field");
      wrap.classList.remove("invalid");
      field.removeAttribute("aria-invalid");
      const err = $(".err", wrap);
      if (err) err.textContent = "";
    };
    $$("input, textarea", form).forEach((f) => f.addEventListener("input", () => clearError(f)));

    const validate = () => {
      let firstBad = null;
      const checks = [
        ["#cf-name", (v) => v.length >= 2, "Please enter your name."],
        ["#cf-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Please enter a valid email address."],
        ["#cf-subject", (v) => v.length >= 2, "Please add a subject."],
        ["#cf-message", (v) => v.length >= 10, "Please write a message of at least 10 characters."]
      ];
      checks.forEach(([sel, ok, msg]) => {
        const f = $(sel, form);
        if (!ok(f.value.trim())) { showError(f, msg); firstBad = firstBad || f; } else clearError(f);
      });
      if (firstBad) firstBad.focus();
      return !firstBad;
    };

    const setStatus = (msg, kind) => {
      status.className = "form-status" + (kind ? " " + kind : "");
      status.innerHTML = msg;
    };
    const mailFallback = () =>
      `You can also email me directly at <a href="mailto:${esc(P.email)}">${esc(P.email)}</a>.`;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      setStatus("");
      if (!validate()) return;
      if (!endpoint) { setStatus("The contact form is not configured yet. " + mailFallback(), "fail"); return; }

      const data = {
        name: $("#cf-name", form).value.trim(),
        email: $("#cf-email", form).value.trim(),
        _subject: "Portfolio: " + $("#cf-subject", form).value.trim(),
        subject: $("#cf-subject", form).value.trim(),
        message: $("#cf-message", form).value.trim(),
        _honey: $("#cf-honey", form).value,
        _template: "table",
        _captcha: "false"
      };

      btn.disabled = true;
      label.textContent = "Sending…";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
        const json = await res.json().catch(() => ({}));
        const ok = res.ok && (json.success === true || json.success === "true");
        if (ok) {
          form.reset();
          setStatus("Thank you! Your message has been sent. I'll get back to you soon.", "ok");
        } else {
          setStatus(`Sorry, the message could not be sent${json.message ? ` (${esc(json.message)})` : ""}. ` + mailFallback(), "fail");
        }
      } catch (_) {
        setStatus("Sorry, there was a network problem sending your message. " + mailFallback(), "fail");
      } finally {
        btn.disabled = false;
        label.textContent = "Send Message";
      }
    });
  }

  /* ---------- Hero circuit background ---------- */
  function setupHeroCanvas() {
    const canvas = $(".hero-canvas");
    const hero = $(".hero");
    if (!canvas || !hero || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const G = 36;
    let W = 0, H = 0, traces = [], pulses = [], running = false, raf = 0;

    const gold = () => getComputedStyle(document.documentElement).getPropertyValue("--gold").trim() || "#AC8968";

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(46, Math.round((W * H) / 26000));
      traces = [];
      for (let i = 0; i < count; i++) {
        let x = Math.round((Math.random() * W) / G) * G;
        let y = Math.round((Math.random() * H) / G) * G;
        const pts = [[x, y]];
        let horiz = Math.random() > 0.5;
        const steps = 2 + Math.floor(Math.random() * 3);
        for (let s = 0; s < steps; s++) {
          const len = (1 + Math.floor(Math.random() * 4)) * G * (Math.random() > 0.5 ? 1 : -1);
          if (horiz) x += len; else y += len;
          pts.push([x, y]);
          horiz = !horiz;
        }
        let length = 0;
        for (let k = 1; k < pts.length; k++) length += Math.abs(pts[k][0] - pts[k - 1][0]) + Math.abs(pts[k][1] - pts[k - 1][1]);
        traces.push({ pts, length });
      }
      pulses = traces
        .filter((_, i) => i % 4 === 0)
        .map((t) => ({ t, pos: Math.random() * t.length, speed: 0.35 + Math.random() * 0.5 }));
    }

    function pointAt(trace, dist) {
      const p = trace.pts;
      for (let k = 1; k < p.length; k++) {
        const seg = Math.abs(p[k][0] - p[k - 1][0]) + Math.abs(p[k][1] - p[k - 1][1]);
        if (dist <= seg) {
          const r = seg ? dist / seg : 0;
          return [p[k - 1][0] + (p[k][0] - p[k - 1][0]) * r, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * r];
        }
        dist -= seg;
      }
      return p[p.length - 1];
    }

    function draw() {
      const c = gold();
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = c;
      ctx.fillStyle = c;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.11;
      traces.forEach(({ pts }) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
        ctx.stroke();
      });
      ctx.globalAlpha = 0.22;
      traces.forEach(({ pts }) => {
        [pts[0], pts[pts.length - 1]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill(); });
      });
      ctx.globalAlpha = 0.55;
      pulses.forEach((p) => {
        const [x, y] = pointAt(p.t, p.pos);
        ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    function tick() {
      pulses.forEach((p) => { p.pos = (p.pos + p.speed) % p.t.length; });
      draw();
      raf = requestAnimationFrame(tick);
    }
    const start = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(tick); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    build(); draw();
    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); draw(); }, 200); });
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    if (reduceMotion) return;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(hero);
    } else start();
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  /* ---------- Engineering diagram: respect reduced motion ---------- */
  function setupDiagram() {
    const svg = $(".eng-diagram svg");
    if (svg && reduceMotion && svg.pauseAnimations) svg.pauseAnimations();
  }

  /* ---------- Reveal on scroll ---------- */
  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const targets = $$(".section-head, .about-photo, .about-copy, .exp-card, .tl-item, .skill-card, .project-card, .eng-diagram, .eng-list, .subject-list, .res-card, .explore-card, .contact-info, .contact-form");
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ---------- Init ---------- */
  renderSocials();
  renderExperience();
  renderEducation();
  renderSkills();
  renderProjects();
  renderTeaching();
  renderExploration();
  fillIconSlots();
  setupHeader();
  setupTheme();
  setupProjectFilters();
  setupProjectDialog();
  setupContactForm();
  setupHeroCanvas();
  setupDiagram();
  setupReveal();
  loadGithubRepos();

  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
})();
