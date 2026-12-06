/* ==========================================================================
   EDIT THE SITE CONTENT HERE.
   ========================================================================== */

const profile = {
  name: "Bobby",
  fullName: "Robion Barnabas Panggalaha",
  roles: ["Student", "Entrepreneur", "Leadership"],
  location: "Kediri, East Java, Indonesian",
  intro: "I turn ideas into events, systems, and teams that actually work.",
  about:
    "Hello, I'm Robion Barnabas Panggalaha, also known as Bobby. I have a strong interest in learning, exploration, and personal development. I continuously seek to broaden my knowledge, gain experience, and explore different fields to discover and develop my potential.\n\n" +
    "I believe every experience and project is an opportunity to learn, grow, refine my skills, and create something meaningful and valuable.",
  portraitCaption: "That's how knowledge works. It builds up, like compound interest.",
  photo: "Bobby.webp",
  sketchPhoto: "Bobby2.jpeg",
  interests: ["Agriculture", "Technology", "Finance"],
  skills: ["AI Prompting", "Financial Investing", "Public Speaking","Writing","Integrated Agriculture","Teamwork"],
  projects: [],
  experience: [
    { period: "2026 — present", title: "Field Work Practice", org: "Network Engineer PT Mentari Comsindo", detail: "Troubleshot and resolved network connectivity issues, including Wi-Fi signal loss and internet disruptions." },
    { period: "2025 — present", title: "Multimedia Team Member", org: "Kemah Daud Christian Church", detail: "Managed audiovisual operations, display presentations, and technical media support for regular services and church events." },
    { period: "2026", title: "Chief Organizing Officer", org: "Tasiba High School & Vocational Student Retreat", detail: "Directed end-to-end event management and led the organizing committee for a Christian student retreat involving SMA/SMK participants across Kediri City." },
    { period: "2025", title: "Disciplinary Committee", org: "New Member Recruitment Student Organization, SMKN 1 Kediri", detail: "Supervised participant conduct, enforced organizational rules, and maintained order during the new member selection and orientation process." },
  ],
  education: [
    { period: "2024 — present", title: "Vocational High School", school: "SMK Negeri 1 Kediri", detail: "Student majoring in Computer and Network Engineering." },
    { period: "2021 — 2024", title: "Junior High School", school: "SMP Negeri 1 Kediri", detail: "" }
  ],
  spotifyPlaylistUrl: "https://open.spotify.com/playlist/1dnRDPosd9RXSq5tr25lpX?si=Jt5dPWboRPmQiGqrR2vS0A&utm_source=copy-link&pi=v8-_psLwQnibw&sci=spotify%3Acard-config%3A5U8oz4DlIYWcAf1iG67rNw",
  spotifyDescription: "Songs I've had on repeat lately. Play them right here.",
  whatsapp: "085790419903",
  instagram: "@rbnnbsp28_",
  tiktok: "@𝐹𝓁𝒾𝓃𝓀𝓀𝐻𝒾𝑔𝒽⚡",
  github: "robionbarnabas_18",
  telegram: "",
  x: "",
  youtube: "",
  linkedin: "",
  email: "robionbaranabas18@gmail.com"
};

/* ==========================================================================
   Page engine
   ========================================================================== */

const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const text = (el, value) => { el.textContent = value ?? ""; return el; };
const make = (tag, className, value) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value !== undefined) el.textContent = value;
  return el;
};
const clean = (list) => (Array.isArray(list) ? list : []).filter(Boolean);
const hideSection = (id) => {
  $(id).hidden = true;
  document.querySelector(`[data-nav="${id}"]`)?.parentElement.setAttribute("hidden", "");
};

function renderProfile() {
  const name = profile.name || "Nama";
  document.title = "Portfolio | Bobby";
  text($("wordmark"), name);
  text($("heroName"), name);
  text($("heroIntro"), profile.intro);
  text($("portraitCaption"), profile.portraitCaption);
  text($("initials"), name.trim().charAt(0).toUpperCase());
  text($("footerText"), `© ${new Date().getFullYear()} ${profile.fullName || name}`);
  $("heroIntro").hidden = !profile.intro;
  renderPortrait(name);
  renderAbout();
  renderProjects();
  renderJourney();
  renderSpotify();
  renderContact();
  syncCta();
}

function syncCta() {
  if ($("work").hidden) $("ctaWork").hidden = true;
}

function renderPortrait(name) {
  if (!profile.photo) return;
  const portrait = $("portrait");
  const original = make("img", "portrait-img portrait-original");
  original.alt = "";
  original.decoding = "async";
  original.draggable = false;
  original.addEventListener("load", () => {
    const sketch = make("img", "portrait-img portrait-sketch" + (profile.sketchPhoto ? " has-sketch-file" : ""));
    sketch.alt = "";
    sketch.decoding = "async";
    sketch.draggable = false;
    sketch.src = profile.sketchPhoto || profile.photo;
    portrait.append(sketch, make("span", "portrait-line"));
    $("initials").hidden = true;
    portrait.classList.add("has-photo");
    $("portraitHint").hidden = false;
    setupPortraitGesture(portrait);
  }, { once: true });
  original.addEventListener("error", () => original.remove(), { once: true });
  original.src = profile.photo;
  portrait.prepend(original);
}

function renderAbout() {
  const paragraphs = String(profile.about || "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  paragraphs.forEach((p) => $("aboutText").append(make("p", "", p)));
  const interests = clean(profile.interests);
  if (interests.length) {
    const list = new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(interests);
    const sentence = $("interests");
    sentence.append("Lately I've been interested in ", make("strong", "", list), ".");
    sentence.hidden = false;
  }
  const skills = clean(profile.skills);
  if (skills.length) {
    skills.forEach((skill) => $("skillList").append(make("li", "", skill)));
    $("skillsBlock").hidden = false;
  }
  if (!paragraphs.length && !interests.length && !skills.length) hideSection("about");
}

function renderProjects() {
  const projects = clean(profile.projects);
  if (!projects.length) return hideSection("work");
  projects.forEach((project, index) => {
    const card = make("article", "project");
    const wrapper = project.url ? make("a", "project-link") : make("div", "project-link");
    if (project.url) { wrapper.href = project.url; wrapper.target = "_blank"; wrapper.rel = "noopener noreferrer"; }
    const cover = make("div", "cover");
    if (project.image) {
      const img = make("img");
      img.src = project.image;
      img.alt = "";
      img.loading = index === 0 ? "eager" : "lazy";
      img.addEventListener("error", () => { img.remove(); cover.append(make("span", "cover-initial", String(project.title || "").charAt(0))); });
      cover.append(img);
    } else {
      cover.append(make("span", "cover-initial", String(project.title || "").trim().charAt(0).toUpperCase()));
    }
    const info = make("div", "project-info");
    const title = make("h3");
    title.append(make("span", "", project.title + (project.url ? " ↗" : "")));
    const meta = [project.category, project.year].filter(Boolean).join(", ");
    info.append(title);
    if (meta) info.append(make("p", "project-meta", meta));
    if (project.description) info.append(make("p", "project-desc", project.description));
    wrapper.append(cover, info);
    card.append(wrapper);
    $("projectList").append(card);
  });
}

function renderJourney() {
  const build = (items, listId, blockId, orgKey) => {
    const rows = clean(items);
    if (!rows.length) return false;
    rows.forEach((item) => {
      const li = make("li");
      const body = make("div");
      body.append(make("h4", "", item.title));
      if (item[orgKey]) body.append(make("p", "timeline-org", item[orgKey]));
      if (item.detail) body.append(make("p", "timeline-detail", item.detail));
      li.append(make("p", "timeline-period", item.period), body);
      $(listId).append(li);
    });
    $(blockId).hidden = false;
    return true;
  };
  const a = build(profile.experience, "experienceList", "experienceBlock", "org");
  const b = build(profile.education, "educationList", "educationBlock", "school");
  if (!a && !b) hideSection("journey");
}

function renderSpotify() {
  const raw = String(profile.spotifyPlaylistUrl || "").trim();
  if (!raw) return hideSection("music");
  let id = null;
  try {
    if (raw.startsWith("spotify:playlist:")) id = raw.split(":").pop();
    else {
      const url = new URL(raw);
      const match = url.hostname === "open.spotify.com" && url.pathname.match(/\/playlist\/([a-zA-Z0-9]+)/);
      id = match && match[1];
    }
  } catch { }
  if (!id) {
    console.warn("spotifyPlaylistUrl is invalid.");
    return hideSection("music");
  }
  text($("spotifyDescription"), profile.spotifyDescription);
  $("spotifyDescription").hidden = !profile.spotifyDescription;
  const player = make("iframe");
  player.title = "Spotify playlist player";
  player.src = `https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0`;
  player.loading = "lazy";
  player.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  $("spotifyFrame").append(player);
  $("spotifyOpen").href = `https://open.spotify.com/playlist/${id}`;
}

const ICON = (() => {
  const f = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">${d}</svg>`;
  const o = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  return {
    WhatsApp: o('<path d="M3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 8 19.2z"/><path d="M9 8.5c0 3.3 2.7 6 6 6l1.2-1.4-2.2-1-.9.8c-.9-.4-1.8-1.3-2.2-2.2l.8-.9-1-2.2z" fill="currentColor" stroke="none"/>'),
    Instagram: o('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    TikTok: f('<path d="M16.6 3c.3 2.4 1.7 4 4.1 4.2v3.2c-1.5 0-2.9-.4-4.1-1.2v6.2c0 3.4-2.7 5.6-5.7 5.6-3.2 0-5.7-2.5-5.7-5.6 0-3.4 3-6 6.5-5.4v3.3c-1.6-.5-3.2.5-3.2 2.1 0 1.2 1 2.2 2.3 2.2 1.4 0 2.3-1 2.3-2.4V3z"/>'),
    GitHub: f('<path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>'),
    LinkedIn: f('<rect x="3" y="9" width="3.6" height="12"/><circle cx="4.8" cy="4.8" r="2"/><path d="M10 9h3.4v1.8c.6-1.2 2-2.1 3.8-2.1 3.3 0 3.8 2.2 3.8 5V21h-3.6v-6.3c0-1.5 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H10z"/>'),
    Telegram: f('<path d="M21.5 3.2 2.7 10.5c-.8.3-.8 1.4 0 1.7l4.6 1.5 1.8 5.6c.2.6.9.8 1.4.4l2.6-2.2 4.7 3.5c.6.4 1.4.1 1.6-.6L22.9 4.6c.2-.9-.6-1.7-1.4-1.4zM8.6 13.2l9.2-5.7-7.1 6.9-.3 3.1z"/>'),
    X: f('<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'),
    YouTube: f('<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>'),
    Email: o('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/>')
  };
})();

function renderContact() {
  const at = (v) => String(v || "").trim().replace(/^@/, "");
  const url = (v, fn) => { v = String(v || "").trim(); return !v ? "" : /^https?:\/\//i.test(v) ? v : fn(at(v)); };
  let wa = String(profile.whatsapp || "").replace(/\D/g, "");
  if (wa.startsWith("0")) wa = "62" + wa.slice(1);
  const links = [
    ["WhatsApp", wa ? `https://wa.me/${wa}` : ""],
    ["Instagram", url(profile.instagram, (v) => `https://instagram.com/${v}`)],
    ["TikTok", url(profile.tiktok, (v) => `https://tiktok.com/@${v}`)],
    ["GitHub", url(profile.github, (v) => `https://github.com/${v}`)],
    ["LinkedIn", url(profile.linkedin, (v) => v)],
    ["Telegram", url(profile.telegram, (v) => `https://t.me/${v}`)],
    ["X", url(profile.x, (v) => `https://x.com/${v}`)],
    ["YouTube", url(profile.youtube, (v) => `https://youtube.com/@${v}`)],
    ["Email", profile.email ? `mailto:${String(profile.email).trim()}` : ""]
  ].filter((l) => l[1]);
  links.forEach(([label, href]) => {
    const a = make("a");
    const ico = make("span", "ico");
    ico.innerHTML = ICON[label];
    ico.setAttribute("aria-hidden", "true");
    a.append(ico, label);
    a.href = href;
    if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    const li = make("li");
    li.append(a);
    $("socialLinks").append(li);
  });
  text($("contactIntro"), links.length ? "Pick whichever channel suits you best. I'd love to hear from you." : "Contact details are coming soon.");
}

/* ---------- Theme ---------- */
function setupTheme() {
  const toggle = $("themeToggle"), label = $("themeLabel");
  const meta = document.querySelector('meta[name="theme-color"]');
  const paint = () => {
    const dark = root.dataset.theme !== "light";
    text(label, dark ? "Light mode" : "Dark mode");
    if (meta) meta.content = dark ? "#07070d" : "#fcf7ff";
    dispatchEvent(new Event("themechange"));
  };
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch { }
    paint();
  });
  paint();
}

/* ---------- Background ---------- */
function setupBackground() {
  const cv = $("stars"), glow = $("glow"), ctx = cv.getContext("2d");
  let w = 0, h = 0, stars = [], rgb = "255,255,255", maxA = .85;
  const read = () => {
    const cs = getComputedStyle(root);
    rgb = cs.getPropertyValue("--star-rgb").trim() || rgb;
    maxA = parseFloat(cs.getPropertyValue("--star-a")) || maxA;
  };
  const build = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round(w * h / 9000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.0 + .3,
      p: Math.random() * 6.28, s: .4 + Math.random() * 1.2, d: .1 + Math.random() * .5
    }));
  };
  const draw = (t) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const y = (((s.y - scrollY * s.d * .12) % h) + h) % h;
      const a = reduceMotion ? .4 : .2 + .6 * (.5 + .5 * Math.sin(t / 1000 * s.s + s.p));
      ctx.fillStyle = `rgba(${rgb},${(a * maxA).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  };
  read(); build();
  reduceMotion ? draw(0) : requestAnimationFrame(draw);
  addEventListener("resize", () => { build(); if (reduceMotion) draw(0); }, { passive: true });
  addEventListener("themechange", () => { read(); if (reduceMotion) draw(0); });

  if (reduceMotion || !matchMedia("(hover: hover)").matches) return;
  let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
  addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add("on"); }, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => glow.classList.remove("on"));
  const follow = () => {
    gx += (tx - gx) * .05; gy += (ty - gy) * .05;
    glow.style.transform = `translate(${gx}px,${gy}px)`;
    requestAnimationFrame(follow);
  };
  follow();
}

/* ---------- Navigation ---------- */
function setupNavigation() {
  const island = $("island"), toggle = $("islandToggle"), label = $("islandLabel");
  const canHover = matchMedia("(hover: hover)");
  const set = (open) => { island.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); };
  toggle.addEventListener("click", () => set(!island.classList.contains("is-open")));
  island.addEventListener("mouseenter", () => { if (canHover.matches) set(true); });
  island.addEventListener("mouseleave", () => { if (canHover.matches) set(false); });
  island.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); toggle.focus(); } });
  document.addEventListener("click", (e) => { if (!island.contains(e.target)) set(false); });
  addEventListener("scroll", () => { if (!canHover.matches) set(false); }, { passive: true });

  const links = new Map();
  island.querySelectorAll("[data-nav]").forEach((a) => links.set(a.dataset.nav, a));
  document.querySelectorAll("[data-nav]").forEach((a) => { if (a.closest("li") && $(a.dataset.nav)?.hidden) a.closest("li").hidden = true; });
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a, id) => {
        const active = id === entry.target.id;
        a.classList.toggle("is-active", active);
        active ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        if (active) text(label, a.textContent);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  links.forEach((_, id) => { const el = $(id); if (el && !el.hidden) observer.observe(el); });
}

/* ---------- Typed roles ---------- */
function setupRoles() {
  const roles = clean(profile.roles);
  const target = $("roleText");
  text($("roleSr"), roles.join(", "));
  if (!roles.length) { $("roleText").parentElement.hidden = true; return; }
  if (reduceMotion) { text(target, roles.join(", ")); return; }
  let r = 0, i = 0, deleting = false;
  const tick = () => {
    const word = roles[r];
    i += deleting ? -1 : 1;
    text(target, word.slice(0, i));
    let delay = deleting ? 40 : 80;
    if (!deleting && i === word.length) {
      if (roles.length === 1) return;
      deleting = true; delay = 2000;
    } else if (deleting && i === 0) {
      deleting = false; r = (r + 1) % roles.length; delay = 400;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 1400);
}

/* ---------- Name fit ---------- */
function fitName() {
  const el = $("heroName");
  el.style.fontSize = "";
  const available = el.parentElement.clientWidth;
  if (!available || el.scrollWidth <= available) return;
  const size = parseFloat(getComputedStyle(el).fontSize);
  el.style.fontSize = `${Math.floor(size * (available / el.scrollWidth) * 0.98)}px`;
}

/* ---------- Portrait ---------- */
function setupPortraitGesture(portrait) {
  const hint = $("portraitHint");
  let amount = 0, startX = 0, startAmount = 0, pointer = null, dragged = false, suppressClick = false, timer;
  const update = (value) => {
    amount = Math.max(0, Math.min(1, value));
    portrait.style.setProperty("--p", amount.toFixed(3));
    portrait.classList.toggle("is-mid", amount > 0.02 && amount < 0.98);
    portrait.setAttribute("aria-pressed", String(amount >= 0.5));
    if (amount >= 0.5) text(hint, "Drag left to return to the photo.");
    else text(hint, "Drag the photo to the right to see its sketch.");
  };
  const rest = () => { clearTimeout(timer); timer = setTimeout(() => update(0), 6000); };
  portrait.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    pointer = e.pointerId; startX = e.clientX; startAmount = amount; dragged = false;
    clearTimeout(timer);
    portrait.setPointerCapture(e.pointerId);
  });
  portrait.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointer) return;
    const delta = e.clientX - startX;
    if (!dragged && Math.abs(delta) > 6) { dragged = true; portrait.classList.add("is-dragging"); }
    if (dragged) update(startAmount + delta / portrait.clientWidth);
  });
  const end = (e) => {
    if (e.pointerId !== pointer) return;
    pointer = null;
    portrait.classList.remove("is-dragging");
    if (dragged) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 300);
      update(amount > 0.5 ? 1 : 0);
      if (amount === 1) rest();
    }
  };
  portrait.addEventListener("pointerup", end);
  portrait.addEventListener("pointercancel", end);
  portrait.addEventListener("click", () => {
    if (suppressClick) return;
    update(amount < 0.5 ? 1 : 0);
    if (amount === 1) rest();
  });
  portrait.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); update(1); rest(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); update(0); }
  });
  update(0);
}

/* ---------- Boot: selalu muncul 2 detik + persen ---------- */
function setupBoot() {
  const screen = $("boot");
  const bar = $("bootBar");
  const percentEl = $("bootPercent");
  const started = performance.now();
  const DURATION = 2000;
  let finished = false;

  const tick = () => {
    const elapsed = performance.now() - started;
    const progress = Math.min(1, elapsed / DURATION);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const value = Math.round(eased * 100);
    if (bar) bar.style.width = value + "%";
    if (percentEl) percentEl.textContent = value + "%";
    if (progress < 1 && !finished) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const loaded = new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else addEventListener("load", resolve, { once: true });
  });

  const finish = () => {
    if (finished) return;
    finished = true;
    if (bar) bar.style.width = "100%";
    if (percentEl) percentEl.textContent = "100%";
    screen.classList.add("is-leaving");
    root.classList.add("entered");
    setTimeout(() => { startReveal(); }, 100);
    setTimeout(() => {
      root.classList.remove("booting");
      screen.remove();
    }, 500);
  };

  Promise.race([
    Promise.all([loaded, document.fonts ? document.fonts.ready : Promise.resolve()]),
    new Promise((r) => setTimeout(r, DURATION))
  ]).then(() => {
    const wait = Math.max(0, DURATION - (performance.now() - started));
    setTimeout(finish, wait);
  });

  setTimeout(finish, 3500);
}

/* ---------- Reveal: efek smooth saat scroll ---------- */
function startReveal() {
  const groups = [
    [".section-title", 0], [".about-text p", 1], [".interests", 3], [".skills", 4], [".project", 1], [".timeline", 1],
    [".music-intro", 1], [".spotify-frame", 2], ["#spotifyOpen", 3],
    [".contact h2", 0], [".contact-intro", 1], [".contact-links", 2], [".footer", 0]
  ];
  const items = [];
  groups.forEach(([selector, base]) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (el.closest("[hidden]")) return;
      const step = selector === ".project" ? (i === 0 ? 0 : (i - 1) % 2) : i;
      el.style.setProperty("--d", `${(base + step) * 90}ms`);
      el.classList.add("reveal");
      items.push(el);
    });
  });
  if (reduceMotion || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.remove("reveal")); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-in", entry.isIntersecting));
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  items.forEach((el) => observer.observe(el));
}

/* ---------- Theme init before paint ---------- */
(function initTheme() {
  let t = "dark";
  try { t = localStorage.getItem("theme"); } catch { }
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  root.dataset.theme = t;
  root.classList.add("booting", "js");
})();

/* ---------- Run ---------- */
renderProfile();
setupTheme();
setupBackground();
setupNavigation();
setupRoles();
setupBoot();
fitName();
addEventListener("resize", fitName, { passive: true });
if (document.fonts) document.fonts.ready.then(fitName);
