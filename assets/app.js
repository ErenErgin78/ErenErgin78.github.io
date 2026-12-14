// Feature-detect native Popover API before loading polyfill
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

/* ==========================================================================
   1. Bilingual Content (EN / TR)
   ========================================================================== */

const TRANSLATIONS = {
  en: {
    skip: "Skip to content",
    "nav.menu": "Menu",
    "nav.apps": "Apps",
    "nav.founder": "Developer",
    "nav.contact": "Contact",
    "nav.privacy": "Privacy",
    "hero.title": "Mobile apps & Linux desktop tools.",
    "hero.lead":
      "Hemdem Apps is where Eren Ergin builds interactive simulations, Linux hardware and audio utilities, and practical everyday software in Rust and Flutter.",
    "hero.ctaPrimary": "Browse Apps",
    "sim.pause": "Pause background motion",
    "sim.play": "Play background motion",
    "apps.title": "Apps & Tools",
    "apps.subtitle":
      "Released applications, open-source Linux tools, and upcoming projects.",
    "filter.all": "All",
    "filter.mobile": "Mobile",
    "filter.tools": "Desktop & Linux",
    "status.released": "Released",
    "status.oss": "Open Source",
    "cat.mobile": "Mobile",
    "cat.linux": "Linux · CLI",
    "cat.tools": "Linux Desktop",
    "adhd.privacy": "Privacy Policy",
    "adhd.feedback": "Feedback",
    "adhd.summary":
      "2D physics and fluid sandbox with rigid shapes, freehand drawings, rotating hollow walls, breakable blocks, force fields, joints, and GPU metaball liquids — paired with pentatonic marimba audio and rainbow trails.",
    "adhd.chip1": "Rust + Rapier2D FFI",
    "adhd.chip2": "PBF Fluid + GLSL Metaball",
    "adhd.chip3": "Freehand Drawing",
    "adhd.chip4": "Pentatonic Marimba Audio",
    "adhd.chip5": "5 Built-in Templates",
    "adhd.chip6": "Wall / Void / Teleport",
    "adhd.more": "Technical details",
    "adhd.detail1":
      "Built with Flutter, Flame, and a compiled Rust physics engine (libadhd_liquid) running fixed 1/60s steps with 6 sub-steps, continuous collision detection (CCD), analytical anti-tunneling, and a 2048-cell spatial hash fluid solver.",
    "adhd.detail2":
      "Includes 5 editable templates (Escape Rings, Chaos Pendulum, Multiplying Bounce, Orbital Dance, Brick Breaker), bilingual EN/TR UI, local scene storage, and an automatic FPS watchdog.",
    "tuxeren.summary":
      "Hardware Control Center and CLI written in Rust for Uniwill / Tongfang chassis laptops running Linux.",
    "audiover.summary":
      "Low-latency real-time voice changer and soundboard for Linux built with Rust and Tauri. Routes live audio effects through a virtual microphone into Discord and OBS with global hotkeys.",
    "card.viewGithub": "View on GitHub →",
    "founder.eyebrow": "Developer",
    "founder.role": "Full-Stack Developer & AI Software Engineer",
    "founder.bio":
      "Management Information Systems student at Marmara University (Erasmus at Université Catholique de Lille). Working on full-stack web apps, native Linux/mobile software, and applied LLM/RAG systems.",
    "founder.stackTitle": "Stack",
    "founder.otherTitle": "Other Projects",
    "founder.businessrag":
      "On-premise enterprise RAG platform with Qdrant, BM42 sparse retrieval & rerankers.",
    "founder.aiml":
      "Award-winning ML crop advisor and LoRA fine-tuned RAG + function-calling LLM assistant.",
    "contact.title": "Contact",
    "contact.desc":
      "For app support, bug reports, or questions, send an email directly.",
    "contact.privacy": "Privacy Policy (ADHD Sandbox)",
    "footer.email": "Email",
    "footer.privacy": "Privacy Policy",
  },
  tr: {
    skip: "İçeriğe atla",
    "nav.menu": "Menü",
    "nav.apps": "Uygulamalar",
    "nav.founder": "Geliştirici",
    "nav.contact": "İletişim",
    "nav.privacy": "Gizlilik",
    "hero.title": "Mobil uygulamalar ve Linux masaüstü araçları.",
    "hero.lead":
      "Hemdem Apps; Eren Ergin tarafından Rust ve Flutter ile geliştirilen etkileşimli simülasyonların, Linux donanım/ses araçlarının ve günlük yazılımların yer aldığı uygulama çatısıdır.",
    "hero.ctaPrimary": "Uygulamaları İncele",
    "sim.pause": "Arka plan hareketini duraklat",
    "sim.play": "Arka plan hareketini başlat",
    "apps.title": "Uygulamalar ve Araçlar",
    "apps.subtitle":
      "Yayımlanan uygulamalar, açık kaynak Linux araçları ve yeni projeler.",
    "filter.all": "Tümü",
    "filter.mobile": "Mobil",
    "filter.tools": "Masaüstü & Linux",
    "status.released": "Yayında",
    "status.oss": "Açık Kaynak",
    "cat.mobile": "Mobil",
    "cat.linux": "Linux · CLI",
    "cat.tools": "Linux Masaüstü",
    "adhd.privacy": "Gizlilik Politikası",
    "adhd.feedback": "Geri Bildirim",
    "adhd.summary":
      "Rijit şekiller, serbest el çizimleri, dönen içi boş duvarlar, kırılabilir bloklar, kuvvet alanları, eklemler ve GPU metaball sıvılarını bir araya getiren 2D fizik deney alanı — pentatonik marimba sesleri ve gökkuşağı izleriyle.",
    "adhd.chip1": "Rust + Rapier2D FFI",
    "adhd.chip2": "PBF Sıvı + GLSL Metaball",
    "adhd.chip3": "Serbest Çizim",
    "adhd.chip4": "Pentatonik Marimba Sesleri",
    "adhd.chip5": "5 Hazır Şablon",
    "adhd.chip6": "Duvar / Boşluk / Işınlanma",
    "adhd.more": "Teknik detaylar",
    "adhd.detail1":
      "Flutter, Flame ve 6 alt adımlı sabit 1/60 sn döngüyle çalışan derlenmiş Rust fizik motoru (libadhd_liquid) ile geliştirildi; sürekli çarpışma algılama (CCD), analitik tünelleme koruması ve 2048 hücreli uzamsal hash sıvı çözücüsü içerir.",
    "adhd.detail2":
      "5 düzenlenebilir şablon (Kaçış Halkaları, Kaos Sarkacı, Çoğalan Sekiş, Yörünge Dansı, Tuğla Kırıcı), TR/EN dil desteği, yerel sahne kaydı ve otomatik FPS koruyucu (watchdog) sunar.",
    "tuxeren.summary":
      "Uniwill / Tongfang kasa dizüstü bilgisayarlar için Linux üzerinde Rust ile geliştirilmiş donanım kontrol merkezi ve CLI aracı.",
    "audiover.summary":
      "Linux için Rust ve Tauri ile geliştirilmiş düşük gecikmeli, gerçek zamanlı ses değiştirici ve soundboard. Sanal mikrofon altyapısıyla Discord ve OBS'e doğrudan bağlanır.",
    "card.viewGithub": "GitHub'da İncele →",
    "founder.eyebrow": "Geliştirici",
    "founder.role": "Full-Stack Geliştirici ve Yapay Zeka Yazılımcısı",
    "founder.bio":
      "Marmara Üniversitesi Yönetim Bilişim Sistemleri öğrencisi (Université Catholique de Lille Erasmus). Full-stack web uygulamaları, yerel Linux/mobil yazılımlar ve uygulamalı LLM/RAG sistemleri üzerine çalışıyorum.",
    "founder.stackTitle": "Teknolojiler",
    "founder.otherTitle": "Diğer Projeler",
    "founder.businessrag":
      "Qdrant, BM42 sparse retrieval ve reranker tabanlı %100 on-premise kurumsal RAG platformu.",
    "founder.aiml":
      "Ödüllü makine öğrenmesi tarım asistanı (UMAY) ve LoRA fine-tuning + RAG + function-calling LLM projesi (AnimaLLM).",
    "contact.title": "İletişim",
    "contact.desc":
      "Uygulama desteği, hata bildirimi veya sorularınız için doğrudan e-posta gönderebilirsiniz.",
    "contact.privacy": "Gizlilik Politikası (ADHD Sandbox)",
    "footer.email": "E-posta",
    "footer.privacy": "Gizlilik Politikası",
  },
};

let currentLang = "en";
let simRunning = false;

function getSavedLang() {
  try {
    const saved = localStorage.getItem("hemdem-lang");
    if (saved === "tr" || saved === "en") return saved;
  } catch {
    // Ignore storage restrictions
  }
  return "en";
}

function applyLanguage(lang) {
  currentLang = lang === "tr" ? "tr" : "en";
  document.documentElement.lang = currentLang;

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  const langLabel = document.getElementById("lang-label");
  if (langLabel) {
    langLabel.textContent = currentLang === "en" ? "TR" : "EN";
  }

  updateSimToggleLabel();

  try {
    localStorage.setItem("hemdem-lang", currentLang);
  } catch {
    // Ignore storage restrictions
  }
}

function updateSimToggleLabel() {
  const toggleBtn = document.getElementById("sim-toggle");
  if (!toggleBtn) return;
  const key = simRunning ? "sim.pause" : "sim.play";
  toggleBtn.setAttribute("aria-label", TRANSLATIONS[currentLang][key]);
  toggleBtn.classList.toggle("is-paused", !simRunning);
}

/* ==========================================================================
   2. Responsive Single-Tree Popover Navbar
   ========================================================================== */

function initNavbar() {
  const header = document.getElementById("site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastCollapsedWidth = 0;

  const syncLayout = () => {
    const wasWide = header.classList.contains("is-wide");
    const currentWidth = header.clientWidth;

    if (!wasWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
      return;
    }

    const wasOpen = !wasWide && menu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fits = inner.scrollWidth <= inner.clientWidth + 1;

    if (fits) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // Popover may not be ready
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && !header.classList.contains("is-wide")) {
      if (typeof menu.hidePopover === "function" && menu.matches(":popover-open")) {
        menu.hidePopover();
      }
    }
  });

  const ro = new ResizeObserver(() => syncLayout());
  ro.observe(header);
  ro.observe(menu);
  syncLayout();
}

/* ==========================================================================
   3. Apps Catalog Category Filter
   ========================================================================== */

function initCatalogFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#catalog-grid .app-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "all";

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.hidden = selected !== "all" && category !== selected;
      });
    });
  });
}

/* ==========================================================================
   4. Scroll Reveal Fallback (when CSS Scroll-Driven Animations are unsupported)
   ========================================================================== */

function initScrollRevealFallback() {
  const supportsScrollDriven =
    typeof CSS !== "undefined" &&
    CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  const prefersMotion = matchMedia("(prefers-reduced-motion: no-preference)").matches;

  if (supportsScrollDriven || !prefersMotion) return;

  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    el.classList.add("reveal-pending");
    observer.observe(el);
  });
}

/* ==========================================================================
   5. Interactive Studio Neural-Physics Canvas
   ========================================================================== */

function initStudioCanvas() {
  const canvas = document.getElementById("studio-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const PALETTE = ["#38bdf8", "#818cf8", "#22d3ee", "#a78bfa", "#60a5fa"];
  const MAX_NODES = 48;
  const LINK_DIST = 145;
  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = [];
  let rafId = 0;
  let pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!simRunning) draw();
  }

  function createNode(x, y) {
    return {
      x: x ?? Math.random() * width,
      y: y ?? Math.random() * height,
      vx: (Math.random() - 0.5) * 0.75,
      vy: (Math.random() - 0.5) * 0.75,
      r: 2.2 + Math.random() * 2.4,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    };
  }

  function seedNodes() {
    nodes = [];
    const count = width < 640 ? 18 : 30;
    for (let i = 0; i < count; i++) {
      nodes.push(createNode());
    }
  }

  function addNode(x, y) {
    if (nodes.length >= MAX_NODES) {
      nodes.shift();
    }
    nodes.push(createNode(x, y));
    if (!simRunning) draw();
  }

  function step() {
    for (const n of nodes) {
      if (pointer.active) {
        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 4 && distSq < 22000) {
          const dist = Math.sqrt(distSq);
          const push = (1 - dist / 148) * 0.14;
          n.vx += (dx / dist) * push;
          n.vy += (dy / dist) * push;
        }
      }

      n.x += n.vx;
      n.y += n.vy;

      // Gentle damping back to calm drift
      const speed = Math.hypot(n.vx, n.vy);
      if (speed > 1.4) {
        n.vx *= 0.96;
        n.vy *= 0.96;
      }

      if (n.x < 0 || n.x > width) {
        n.vx *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
      }
      if (n.y < 0 || n.y > height) {
        n.vy *= -1;
        n.y = Math.max(0, Math.min(height, n.y));
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Subtle neural-graph links between nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.24;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Glowing nodes
    for (const n of nodes) {
      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.fill();

      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop() {
    if (!simRunning) return;
    step();
    draw();
    rafId = requestAnimationFrame(loop);
  }

  function setRunning(running) {
    simRunning = running;
    updateSimToggleLabel();
    cancelAnimationFrame(rafId);
    if (simRunning) {
      rafId = requestAnimationFrame(loop);
    } else {
      draw();
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    addNode(e.clientX - rect.left, e.clientY - rect.top);
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });

  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  document.getElementById("sim-toggle")?.addEventListener("click", () => {
    setRunning(!simRunning);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else if (simRunning) {
      rafId = requestAnimationFrame(loop);
    }
  });

  window.addEventListener("resize", resize);
  resize();
  seedNodes();
  setRunning(!prefersReduced);
}

/* ==========================================================================
   Boot
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initCatalogFilter();
  initScrollRevealFallback();
  initStudioCanvas();
  applyLanguage(getSavedLang());

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "tr" : "en");
  });
});
