/* =====================================================================
   POPPERS EXCHANGE — SITE ENGINE
   You don't need to edit this file. All content is in content/site.yml
   ===================================================================== */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  let DATA = {};

  /* ---------------- helpers ---------------- */
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (v) => (Array.isArray(v) ? v.filter((x) => x != null && x !== "") : []);
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), DATA);
  const paras = (t) => String(t || "").trim().split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`).join("");
  const path = (p) => String(p || "").trim().replace(/^\/+/, "");
  const initials = (s) => String(s || "").replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase() || "PE";

  function media(src, label, cls = "") {
    const ph = `<div class="ph ${cls}"><span>${esc(label)}</span></div>`;
    if (!path(src)) return ph;
    return `<img src="${esc(path(src))}" alt="${esc(label)}" loading="lazy" onerror="this.outerHTML=this.nextElementSibling.innerHTML"><template>${ph}</template>`;
  }

  function toDate(v, time) {
    if (!v) return null;
    let y, m, d;
    if (v instanceof Date) { y = v.getUTCFullYear(); m = v.getUTCMonth(); d = v.getUTCDate(); }
    else {
      const mt = String(v).match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (!mt) { const x = new Date(v); return isNaN(x) ? null : x; }
      y = +mt[1]; m = +mt[2] - 1; d = +mt[3];
    }
    let h = 0, min = 0;
    const tm = String(time || "").match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
    if (tm) { h = +tm[1]; min = +(tm[2] || 0); const ap = (tm[3] || "").toLowerCase(); if (ap === "pm" && h < 12) h += 12; if (ap === "am" && h === 12) h = 0; }
    return new Date(y, m, d, h, min);
  }
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtRange(a, b) {
    if (!a) return "Date TBA";
    if (!b || +b === +a || (b.toDateString() === a.toDateString())) return `${a.getDate()} ${MONTHS[a.getMonth()]} ${a.getFullYear()}`;
    if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return `${a.getDate()}–${b.getDate()} ${MONTHS[a.getMonth()]} ${a.getFullYear()}`;
    return `${a.getDate()} ${MONTHS[a.getMonth()]} – ${b.getDate()} ${MONTHS[b.getMonth()]} ${b.getFullYear()}`;
  }

  function youtubeId(url) {
    const m = String(url || "").match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  function videoEmbed(url, autoplay) {
    const id = youtubeId(url);
    if (id) return `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? "&autoplay=1" : ""}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return `<div class="embed"><video src="${esc(path(url))}" controls ${autoplay ? "autoplay" : ""} playsinline></video></div>`;
    if (url) return `<a class="btn btn--ghost" href="${esc(url)}" target="_blank" rel="noopener">Watch video <i class="arrow"></i></a>`;
    return "";
  }

  const ICONS = {
    battle: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    workshop: '<path d="M2 7l10-4 10 4-10 4L2 7z"/><path d="M6 9v5c0 1.7 2.7 3 6 3s6-1.3 6-3V9"/><path d="M22 7v6"/>',
    cypher: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    youtube: '<path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="m9.8 15.5 5.7-3.5-5.7-3.5v7z" fill="currentColor"/>',
    tiktok: '<path d="M16 3c.4 2.3 1.9 3.8 4.5 4v3.2c-1.7 0-3.2-.5-4.5-1.4V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.8 2.8V3H16z"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`;

  /* ---------------- load content ---------------- */
  async function load() {
    try {
      const res = await fetch("content/site.yml", { cache: "no-cache" });
      if (!res.ok) throw new Error("Could not load content/site.yml (" + res.status + ")");
      DATA = jsyaml.load(await res.text()) || {};
    } catch (err) {
      console.error(err);
      const box = document.createElement("div");
      box.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:999;padding:16px 20px;border-radius:12px;background:#e81c2c;color:#fff;font:14px/1.5 Inter,sans-serif;white-space:pre-wrap";
      box.textContent = "⚠ There's a typo in content/site.yml, so the website can't read it.\n" + (err.mark ? `Look near line ${err.mark.line + 1}. ` : "") + (err.reason || err.message) + "\nTip: check the spaces at the start of the line, and wrap text containing a colon in \"quotes\".";
      document.body.appendChild(box);
    }
    render();
    initInteractions();
  }

  /* ---------------- render ---------------- */
  let EVENTS = [], UPCOMING = [], PAST = [], GUESTS = [];

  function render() {
    const site = DATA.site || {};
    $$("[data-bind]").forEach((el) => { const v = get(el.dataset.bind); if (v != null) el.textContent = v; });
    if (site.name) document.title = `${site.name} — ${site.tagline || "Popping events in Singapore"}`;
    $("#year").textContent = new Date().getFullYear();

    GUESTS = list(DATA.guests);
    const now = new Date();
    EVENTS = list(DATA.events).map((e, i) => {
      const start = toDate(e.date, e.time);
      const end = toDate(e.end_date || e.date);
      const endOfDay = end ? new Date(end.getFullYear(), end.getMonth(), end.getDate(), 23, 59, 59) : null;
      return { ...e, _i: i, _start: start, _end: toDate(e.end_date), _upcoming: !endOfDay || endOfDay >= now };
    });
    UPCOMING = EVENTS.filter((e) => e._upcoming).sort((a, b) => (a._start || Infinity) - (b._start || Infinity));
    PAST = EVENTS.filter((e) => !e._upcoming).sort((a, b) => b._start - a._start);

    renderHero(); renderMarquee(); renderAbout(); renderUpcoming(); renderPast(); renderGuests(); renderGallery(); renderVideos(); renderContact();
  }

  function renderHero() {
    const h = DATA.hero || {};
    const title = String(h.title || "Poppers Exchange");
    const hasStars = /\*[^*]+\*/.test(title);
    const words = title.split(/\s+/);
    let accentOn = false;
    $("#heroTitle").innerHTML = words.map((w, i) => {
      let accent = false;
      if (hasStars) { if (w.startsWith("*")) accentOn = true; accent = accentOn; if (w.replace(/[.,!?]$/, "").endsWith("*")) accentOn = false; w = w.replace(/\*/g, ""); }
      else accent = i === words.length - 1;
      return `<span class="word${accent ? " accent" : ""}"><span style="animation-delay:${0.15 + i * 0.08}s">${esc(w)}</span></span>`;
    }).join(" ");
    const delay = 0.2 + words.length * 0.08;
    [$("[data-bind='hero.eyebrow']"), $(".hero__subtitle"), $(".hero__actions"), $("#nextChip")].forEach((el, i) => { el.classList.add("fade-up"); el.style.animationDelay = (i === 0 ? 0.05 : delay + i * 0.1) + "s"; });
    const setBtn = (el, b, fallback) => { if (b && b.text) { el.querySelector("span").textContent = b.text; el.href = b.link || "#"; } else if (!b && fallback) { el.querySelector("span").textContent = fallback; } else el.remove(); };
    setBtn($("#heroPrimary"), h.primary_button, "Upcoming events");
    setBtn($("#heroSecondary"), h.secondary_button, "Meet our guests");
    if (path(h.background_video)) { const v = $("#heroVideo"); v.src = path(h.background_video); v.hidden = false; }

    const next = UPCOMING.find((e) => e._start);
    if (next) {
      const chip = $("#nextChip");
      chip.hidden = false;
      chip.querySelector(".next-chip__title").textContent = next.title;
      chip.querySelector(".next-chip__count").dataset.countdown = +next._start;
      chip.querySelector(".next-chip__count").dataset.short = "1";
      chip.addEventListener("click", (ev) => { ev.preventDefault(); openEvent(next._i); });
    }
  }

  function renderMarquee() {
    const items = [];
    GUESTS.forEach((g) => items.push(`${g.name}${g.country ? " · " + g.country : ""}`));
    ["Battles", "Workshops", "Cyphers", "Jams", "Singapore"].forEach((t) => items.push(t));
    const html = items.map((t) => `<span class="marquee__item">${esc(t)} <i></i></span>`).join("");
    $("#marquee").innerHTML = html + html;
  }

  function renderAbout() {
    const a = DATA.about || {};
    $("#aboutText").innerHTML = paras(a.text);
    $("#stats").innerHTML = list(a.stats).map((s) => `<div class="stat reveal"><div class="stat__num"><span data-count="${Number(s.number) || 0}">0</span><em>${esc(s.suffix || "")}</em></div><div class="stat__label">${esc(s.label)}</div></div>`).join("");
    if (!list(a.stats).length) $("#stats").remove();
    $("#pillars").innerHTML = list(a.pillars).map((p) => `<div class="pillar spotlight tilt reveal" data-tilt-max="6"><div class="pillar__icon">${icon(p.icon)}</div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("");
  }

  function metaHtml(e) {
    return `<div class="meta">
      <span>${icon("calendar")}${esc(fmtRange(e._start, e._end))}</span>
      ${e.time ? `<span>${icon("clock")}${esc(e.time)}</span>` : ""}
      ${e.venue ? `<span>${icon("pin")}${esc(e.venue)}</span>` : ""}
      ${list(e.guests).length ? `<span>${icon("users")}${esc(list(e.guests).join(", "))}</span>` : ""}
    </div>`;
  }

  function countdownHtml(ts) {
    return `<div class="countdown" data-countdown="${ts}">
      <div><b data-u="d">0</b><small>Days</small></div><div><b data-u="h">0</b><small>Hrs</small></div>
      <div><b data-u="m">0</b><small>Min</small></div><div><b data-u="s">0</b><small>Sec</small></div></div>`;
  }

  function renderUpcoming() {
    const wrap = $("#upcomingList");
    if (!UPCOMING.length) { wrap.innerHTML = `<div class="empty reveal">New events are being cooked up. Follow us on Instagram to be the first to know.</div>`; return; }
    const [first, ...rest] = UPCOMING;
    let html = `<article class="feature spotlight reveal" data-event="${first._i}" tabindex="0">
      <div class="media">${media(first.cover, first.title)}</div>
      <div class="feature__body">
        <span class="tag">${esc(first.type || "Event")}</span>
        <h3 class="feature__title">${esc(first.title)}</h3>
        ${metaHtml(first)}
        ${first.summary ? `<p style="margin:0;color:rgba(255,255,255,.8)">${esc(first.summary)}</p>` : ""}
        ${first._start && first._start > new Date() ? countdownHtml(+first._start) : ""}
        <div class="feature__actions">
          ${first.ticket_link ? `<a class="btn btn--red magnetic" href="${esc(first.ticket_link)}" target="_blank" rel="noopener" data-stop>${esc(first.ticket_text || "Register now")} <i class="arrow"></i></a>` : ""}
          <button class="btn btn--ghost">Event details <i class="arrow"></i></button>
        </div>
      </div></article>`;
    if (rest.length) {
      html += `<div class="upcoming__more">` + rest.map((e) => `<article class="mini spotlight reveal" data-event="${e._i}" tabindex="0">
        <div class="datebox">${e._start ? `<b>${e._start.getDate()}</b><small>${MONTHS[e._start.getMonth()]}</small>` : "<small>TBA</small>"}</div>
        <div><span class="tag tag--ghost">${esc(e.type || "Event")}</span><h3 style="margin-top:8px">${esc(e.title)}</h3><p>${esc([e.time, e.venue].filter(Boolean).join(" · "))}</p></div>
      </article>`).join("") + `</div>`;
    }
    wrap.innerHTML = html;
  }

  function renderPast() {
    const grid = $("#pastList");
    if (!PAST.length) { grid.innerHTML = `<div class="empty">Past events will appear here automatically.</div>`; $("#filters").remove(); return; }
    grid.innerHTML = PAST.map((e) => `<article class="ecard spotlight tilt reveal" data-tilt-max="5" data-event="${e._i}" data-type="${esc(e.type || "Event")}" tabindex="0">
      <div class="media">${media(e.cover || list(e.photos)[0], e.title)}<div class="ecard__over"><span>View event <i class="arrow"></i></span></div></div>
      <div class="ecard__body">
        <span class="tag">${esc(e.type || "Event")}</span>
        <h3>${esc(e.title)}</h3>
        <div class="meta"><span>${icon("calendar")}${esc(fmtRange(e._start, e._end))}</span>${e.venue ? `<span>${icon("pin")}${esc(e.venue)}</span>` : ""}</div>
        ${e.summary ? `<p>${esc(e.summary)}</p>` : ""}
      </div></article>`).join("");
    const types = [...new Set(PAST.map((e) => e.type || "Event"))];
    if (types.length < 2) { $("#filters").remove(); return; }
    $("#filters").innerHTML = ["All", ...types].map((t, i) => `<button class="${i ? "" : "active"}" data-filter="${esc(t)}">${esc(t)}</button>`).join("");
  }

  function renderGuests() {
    const grid = $("#guestList");
    if (!GUESTS.length) { grid.innerHTML = `<div class="empty">Guest profiles coming soon.</div>`; return; }
    grid.innerHTML = GUESTS.map((g, i) => `<article class="gcard tilt reveal" data-tilt-max="8" data-guest="${i}" tabindex="0">
      <div class="media">${media(g.photo, initials(g.name))}</div>
      <div class="gcard__info">
        <span class="gcard__country">${icon("globe").replace("<svg", '<svg width="13" height="13"')}${esc(g.country || "")}</span>
        <h3>${esc(g.name)}</h3>
        ${g.crew ? `<div class="gcard__crew">${esc(g.crew)}</div>` : ""}
        <div class="gcard__more">${esc(String(g.bio || "").slice(0, 120))}${String(g.bio || "").length > 120 ? "…" : ""}<br><b style="display:inline-flex;align-items:center;margin-top:8px;color:#fff">Full profile <i class="arrow"></i></b></div>
      </div></article>`).join("");
  }

  let GALLERY = [];
  function renderGallery() {
    GALLERY = list(DATA.gallery).map((g) => (typeof g === "string" ? { image: g } : g));
    const ratios = ["4/5", "4/3", "1/1", "3/4", "16/10", "4/3"];
    $("#galleryList").innerHTML = GALLERY.map((g, i) => `<figure class="gitem reveal" data-gallery="${i}">
      <div class="media" style="--ar:${ratios[i % ratios.length]}">${media(g.image, g.caption || "Poppers Exchange")}</div>
      ${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("");
    if (!GALLERY.length) $("#gallery").remove();
  }

  let VIDEOS = [];
  function renderVideos() {
    VIDEOS = list(DATA.videos).map((v) => (typeof v === "string" ? { url: v } : v));
    $("#videoList").innerHTML = VIDEOS.map((v, i) => {
      const id = youtubeId(v.url);
      const thumb = id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">` : `<div class="ph ph--small"><span>${esc(v.title || "Video")}</span></div>`;
      return `<article class="vcard reveal" data-video="${i}" tabindex="0"><div class="media">${thumb}${v.url ? `<span class="play"></span>` : `<span class="soon">Coming soon</span>`}</div><h3>${esc(v.title || "")}</h3></article>`;
    }).join("");
    if (!VIDEOS.length) $("#videos").remove();
  }

  function renderContact() {
    const s = DATA.site || {}, c = DATA.contact || {};
    const btn = $("#contactEmail");
    if (s.email) { btn.href = "mailto:" + s.email; btn.querySelector("span").textContent = c.button_text || "Email us"; } else btn.remove();
    const socials = [["instagram", s.instagram], ["youtube", s.youtube], ["tiktok", s.tiktok], ["facebook", s.facebook], ["mail", s.email && "mailto:" + s.email]];
    $("#socials").innerHTML = socials.filter((x) => x[1]).map(([n, u]) => `<a href="${esc(u)}" ${n === "mail" ? "" : 'target="_blank" rel="noopener"'} aria-label="${n}">${icon(n)}</a>`).join("");
  }

  /* ---------------- modal ---------------- */
  const modal = $("#modal");
  let lastFocus = null;
  function openModal(html) {
    lastFocus = document.activeElement;
    $("#modalBody").innerHTML = html;
    $("#modalBody").scrollTop = 0;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    setTimeout(() => $(".modal__close", modal).focus(), 50);
    bindSpotlight($("#modalBody"));
  }
  function closeModal() {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    setTimeout(() => { if (!modal.classList.contains("open")) $("#modalBody").innerHTML = ""; }, 400);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function openEvent(i) {
    const e = EVENTS.find((x) => x._i === +i); if (!e) return;
    const photos = list(e.photos);
    const guests = list(e.guests);
    openModal(`
      <div class="media modal__hero">${media(e.cover || photos[0], e.title)}</div>
      <div class="modal__content">
        <span class="tag">${esc(e.type || "Event")}</span>${e._upcoming ? ` <span class="tag tag--ghost">Upcoming</span>` : ""}
        <h2>${esc(e.title)}</h2>
        ${metaHtml(e)}
        ${e._upcoming && e._start && e._start > new Date() ? countdownHtml(+e._start) : ""}
        <div class="desc" style="margin-top:22px">${paras(e.description || e.summary)}</div>
        ${e.ticket_link ? `<a class="btn btn--red" style="margin-top:10px" href="${esc(e.ticket_link)}" target="_blank" rel="noopener">${esc(e.ticket_text || "Register now")} <i class="arrow"></i></a>` : ""}
        ${guests.length ? `<h4>Guests</h4><div class="chips">${guests.map((n) => { const gi = GUESTS.findIndex((g) => g.name === n); return gi > -1 ? `<button class="chip" data-guest="${gi}">${esc(n)} →</button>` : `<span class="chip">${esc(n)}</span>`; }).join("")}</div>` : ""}
        ${e.video ? `<h4>Video</h4>${videoEmbed(e.video)}` : ""}
        ${photos.length ? `<h4>Photos</h4><div class="thumbs">${photos.map((p, k) => `<div class="media" data-photo="${k}">${media(p, e.title)}</div>`).join("")}</div>` : ""}
      </div>`);
    $$("[data-photo]", modal).forEach((el) => el.addEventListener("click", () => openLightbox(photos.map((p) => ({ src: p, caption: e.title })), +el.dataset.photo)));
    tickCountdowns();
  }

  function openGuest(i) {
    const g = GUESTS[+i]; if (!g) return;
    const evs = EVENTS.filter((e) => list(e.guests).includes(g.name));
    openModal(`
      <div class="profile">
        <div class="media">${media(g.photo, initials(g.name))}</div>
        <div class="modal__content">
          <span class="gcard__country">${esc(g.country || "")}</span>
          <h2>${esc(g.name)}</h2>
          ${g.crew ? `<p style="color:var(--muted);margin:-6px 0 18px">${esc(g.crew)}</p>` : ""}
          <div class="desc">${paras(g.bio)}</div>
          ${list(g.achievements).length ? `<h4>Highlights</h4><ul>${list(g.achievements).map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
          ${evs.length ? `<h4>With Poppers Exchange</h4><div class="chips">${evs.map((e) => `<button class="chip" data-event="${e._i}">${esc(e.title)} →</button>`).join("")}</div>` : ""}
          ${g.instagram ? `<div style="margin-top:26px"><a class="btn btn--ghost" href="${esc(g.instagram)}" target="_blank" rel="noopener">${icon("instagram").replace("<svg", '<svg width="18" height="18" style="margin-right:6px"')}Instagram <i class="arrow"></i></a></div>` : ""}
        </div>
      </div>
      ${g.video ? `<div class="modal__content" style="padding-top:0"><h4 style="margin-top:0">Video</h4>${videoEmbed(g.video)}</div>` : ""}`);
  }

  /* ---------------- lightbox ---------------- */
  const lb = $("#lightbox");
  let lbItems = [], lbIndex = 0;
  function openLightbox(items, index) { lbItems = items; lbIndex = index; showLb(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("locked"); }
  function showLb() {
    const it = lbItems[lbIndex]; if (!it) return;
    $("#lightboxMedia").innerHTML = it.video ? videoEmbed(it.video, true) : path(it.src) ? `<img src="${esc(path(it.src))}" alt="${esc(it.caption || "")}">` : `<div class="ph"><span>${esc(it.caption || "Photo")}</span></div>`;
    $("#lightboxCaption").textContent = it.caption || "";
    $$(".lightbox__nav", lb).forEach((b) => (b.style.display = lbItems.length > 1 ? "" : "none"));
  }
  function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); $("#lightboxMedia").innerHTML = ""; if (!modal.classList.contains("open")) document.body.classList.remove("locked"); }
  const lbStep = (d) => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); };

  /* ---------------- interactions ---------------- */
  function initInteractions() {
    // clicks (delegated)
    document.addEventListener("click", (ev) => {
      const t = ev.target;
      if (t.closest("[data-stop]")) return;
      if (t.closest("[data-close]")) return closeModal();
      if (t.closest("[data-lb-close]") || t === lb) return closeLightbox();
      if (t.closest("[data-lb-prev]")) return lbStep(-1);
      if (t.closest("[data-lb-next]")) return lbStep(1);
      const ev1 = t.closest("[data-event]"); if (ev1) { ev.preventDefault(); return openEvent(ev1.dataset.event); }
      const g = t.closest("[data-guest]"); if (g) return openGuest(g.dataset.guest);
      const gal = t.closest("[data-gallery]"); if (gal) return openLightbox(GALLERY.map((x) => ({ src: x.image, caption: x.caption })), +gal.dataset.gallery);
      const vid = t.closest("[data-video]");
      if (vid) { const v = VIDEOS[+vid.dataset.video]; if (v && v.url) openLightbox([{ video: v.url, caption: v.title }], 0); return; }
      const f = t.closest("[data-filter]"); if (f) return filter(f);
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") { if (lb.classList.contains("open")) closeLightbox(); else if (modal.classList.contains("open")) closeModal(); }
      if (lb.classList.contains("open") && ev.key === "ArrowLeft") lbStep(-1);
      if (lb.classList.contains("open") && ev.key === "ArrowRight") lbStep(1);
      if (ev.key === "Enter" && ev.target.matches("[tabindex='0'][data-event],[tabindex='0'][data-guest],[tabindex='0'][data-video]")) ev.target.click();
    });

    // mobile menu
    const nav = $("#nav"), burger = $("#burger");
    burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
    // hide nav links for removed sections
    $$("#navLinks a").forEach((a) => { if (!document.querySelector(a.getAttribute("href"))) a.remove(); });

    initNavPill();
    initScroll();
    initReveal();
    bindSpotlight(document);
    if (finePointer && !reduceMotion) { initTilt(); initMagnetic(); }
    initHeroCanvas();
    tickCountdowns(); setInterval(tickCountdowns, 1000);
  }

  function filter(btn) {
    $$("#filters button").forEach((b) => b.classList.toggle("active", b === btn));
    const type = btn.dataset.filter;
    $$("#pastList .ecard").forEach((c, i) => {
      const show = type === "All" || c.dataset.type === type;
      if (show) { c.classList.remove("hide"); c.animate([{ opacity: 0, transform: "translateY(16px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: i * 40, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }); }
      else c.classList.add("hide");
    });
  }

  function initNavPill() {
    const wrap = $("#navLinks"), pill = $(".nav__pill");
    $$("#navLinks a").forEach((a) => a.addEventListener("mouseenter", () => {
      pill.style.width = a.offsetWidth + "px"; pill.style.transform = `translateX(${a.offsetLeft}px)`; pill.style.opacity = 1;
    }));
    wrap.addEventListener("mouseleave", () => (pill.style.opacity = 0));
  }

  function initScroll() {
    const nav = $("#nav"), bar = $(".progress span");
    const sections = $$("#navLinks a").map((a) => [a, document.querySelector(a.getAttribute("href"))]).filter((x) => x[1]);
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
      nav.classList.toggle("scrolled", y > 30);
      bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      let current = null;
      sections.forEach(([a, s]) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = a; });
      sections.forEach(([a]) => a.classList.toggle("active", a === current));
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  function initReveal() {
    // stagger children inside grids
    ["#stats", "#pillars", "#pastList", "#guestList", "#galleryList", "#videoList", ".upcoming__more"].forEach((s) => {
      const box = $(s); if (box) $$(".reveal", box).forEach((el, i) => (el.style.transitionDelay = (i % 4) * 0.08 + "s"));
    });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
      $$("[data-count]", en.target).forEach(countUp);
      // remove the stagger delay afterwards so hover effects feel instant
      setTimeout(() => (en.target.style.transitionDelay = ""), 1200);
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function countUp(el) {
    const target = +el.dataset.count, dur = reduceMotion ? 0 : 1600, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / (dur || 1)); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4))).toLocaleString(); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  function bindSpotlight(root) {
    $$(".spotlight", root).forEach((el) => el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    }));
  }

  function initTilt() {
    $$(".tilt").forEach((el) => {
      const max = +el.dataset.tiltMax || 8;
      let raf = 0;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { el.style.transition = "transform .12s linear"; el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`; });
      });
      el.addEventListener("pointerleave", () => { cancelAnimationFrame(raf); el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; });
    });
    // hero logo also follows the mouse across the whole hero
    const hero = $("#hero"), logo = $(".hero__logo");
    hero.addEventListener("pointermove", (e) => {
      if (logo.matches(":hover")) return;
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      logo.style.transition = "transform .5s cubic-bezier(.22,1,.36,1)";
      logo.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 14}deg)`;
    });
  }

  function initMagnetic() {
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  function tickCountdowns() {
    const now = Date.now();
    $$("[data-countdown]").forEach((el) => {
      let s = Math.max(0, Math.floor((+el.dataset.countdown - now) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60); s -= m * 60;
      if (el.dataset.short) { el.textContent = d > 0 ? `in ${d} day${d === 1 ? "" : "s"}` : `in ${h}h ${m}m`; return; }
      const set = (u, v) => { const b = el.querySelector(`[data-u="${u}"]`); if (b) b.textContent = String(v).padStart(2, "0"); };
      set("d", d); set("h", h); set("m", m); set("s", s);
    });
  }

  /* ---------------- animated hero background (Stripe-style gradient) ---------------- */
  function initHeroCanvas() {
    const canvas = $("#heroCanvas"), ctx = canvas.getContext("2d");
    const hero = $("#hero");
    const SCALE = 0.5; // render at half resolution: smooth + fast
    let w = 0, h = 0, visible = true, mx = 0.7, my = 0.4, tmx = 0.7, tmy = 0.4;
    const blobs = [
      { c: "232,28,44", r: 0.55, x: 0.75, y: 0.35, sx: 0.12, sy: 0.10, sp: 0.00021, a: 0.75 },
      { c: "150,10,25", r: 0.65, x: 0.25, y: 0.75, sx: 0.15, sy: 0.12, sp: 0.00017, a: 0.7 },
      { c: "255,70,80", r: 0.35, x: 0.55, y: 0.15, sx: 0.20, sy: 0.08, sp: 0.00027, a: 0.45 },
      { c: "90,0,12", r: 0.7, x: 0.1, y: 0.2, sx: 0.08, sy: 0.15, sp: 0.00013, a: 0.8 },
      { c: "255,255,255", r: 0.22, x: 0.8, y: 0.6, sx: 0.1, sy: 0.1, sp: 0.00031, a: 0.07 },
    ];
    const resize = () => { w = canvas.width = Math.ceil(hero.offsetWidth * SCALE); h = canvas.height = Math.ceil(hero.offsetHeight * SCALE); };
    resize(); addEventListener("resize", resize);
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width; tmy = (e.clientY - r.top) / r.height; });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) requestAnimationFrame(draw); }).observe(hero);

    function draw(t) {
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#0a0a0a"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const m = Math.max(w, h);
      blobs.forEach((b, i) => {
        let x = (b.x + Math.sin(t * b.sp + i) * b.sx) * w;
        let y = (b.y + Math.cos(t * b.sp * 1.3 + i * 2) * b.sy) * h;
        if (i === 0) { x = x * 0.6 + mx * w * 0.4; y = y * 0.6 + my * h * 0.4; }
        const r = b.r * m;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${b.c},${b.a})`); g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
      // dark vignette on the left so text stays readable
      ctx.globalCompositeOperation = "source-over";
      const v = ctx.createLinearGradient(0, 0, w, 0);
      v.addColorStop(0, "rgba(10,10,10,.85)"); v.addColorStop(0.55, "rgba(10,10,10,.35)"); v.addColorStop(1, "rgba(10,10,10,0)");
      ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
      if (visible && !reduceMotion) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  load();
})();
