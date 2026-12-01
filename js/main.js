/**
 * AI Project Portfolio — Experiment 1
 * Intelligent Web Designing (01AL0501)
 * Vanilla JavaScript (ES6+): theme, navigation, compute-mesh canvas,
 * scroll reveal, scroll-spy, and a counter for the certificates shown.
 * Dark is the designed default. Theme choice is stored separately
 * from earlier versions of this site.
 * Page copy is loaded from content.json before the interface is wired.
 */

import { loadAndRender } from "./render.js";

const isHome = Boolean(document.querySelector("#home"));
await loadAndRender(document, { isHome });
if (document.body.dataset.projectId) {
  const { renderProjectPage } = await import("./project-page.js");
  await renderProjectPage(document.body.dataset.projectId);
}


const THEME_KEY = "portfolio-theme-v3";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Theme ---------- */
const themeToggle = document.querySelector("#theme-toggle");
const themeColorMeta = document.querySelector("#meta-theme-color");

const getPreferredTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch (error) {
    /* localStorage may be unavailable */
  }
  return "dark";
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", theme === "light" ? "#f6f3ea" : "#0a0c0a");
  }
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    /* ignore quota / privacy errors */
  }
  if (themeToggle) {
    const nextMode = theme === "light" ? "dark" : "light";
    themeToggle.setAttribute("aria-label", `Switch to ${nextMode} mode`);
  }
};

applyTheme(getPreferredTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "light" ? "dark" : "light");
  });
}

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector("#nav-toggle");
const siteNav = document.querySelector("#site-nav");
const siteHeader = document.querySelector(".site-header");

const setMenuOpen = (isOpen) => {
  if (!siteNav || !navToggle) {
    return;
  }
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  document.body.style.overflow = isOpen ? "hidden" : "";
};

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    setMenuOpen(!siteNav.classList.contains("is-open"));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

/* ---------- Sticky header state ---------- */
const updateHeader = () => {
  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
  }
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- Compute-mesh canvas ---------- */
const meshCanvas = document.querySelector("#mesh-canvas");

const startMesh = () => {
  if (!meshCanvas || reduceMotion || typeof meshCanvas.getContext !== "function") {
    if (meshCanvas) {
      meshCanvas.style.display = "none";
    }
    return;
  }

  const ctx = meshCanvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return;
  }

  const nodes = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frameId = 0;
  let lastTime = 0;

  const nodeCountForSize = () => {
    const area = width * height;
    return Math.max(28, Math.min(64, Math.round(area / 28000)));
  };

  const seedNodes = () => {
    nodes.length = 0;
    const count = nodeCountForSize();
    for (let i = 0; i < count; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      });
    }
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const host = meshCanvas.parentElement || document.body;
    width = host.clientWidth || window.innerWidth;
    height = host.clientHeight || window.innerHeight;
    meshCanvas.width = Math.floor(width * dpr);
    meshCanvas.height = Math.floor(height * dpr);
    meshCanvas.style.width = `${width}px`;
    meshCanvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (nodes.length === 0 || Math.abs(nodes.length - nodeCountForSize()) > 10) {
      seedNodes();
    }
  };

  const accent = () => {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    return theme === "light"
      ? { line: "80, 130, 0", node: "47, 86, 0", grid: "22, 24, 21", gridAlpha: 0.08 }
      : { line: "118, 185, 0", node: "181, 224, 74", grid: "243, 241, 234", gridAlpha: 0.07 };
  };

  const drawGrid = (palette) => {
    const step = 48;
    ctx.strokeStyle = `rgba(${palette.grid}, ${palette.gridAlpha})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();
  };

  const tick = (time) => {
    frameId = window.requestAnimationFrame(tick);
    if (document.hidden) {
      return;
    }
    if (time - lastTime < 14) {
      return;
    }
    lastTime = time;

    const palette = accent();
    ctx.clearRect(0, 0, width, height);
    drawGrid(palette);

    const linkDistance = Math.min(160, width * 0.16);

    for (const node of nodes) {
      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) {
        node.vx *= -1;
      }
      if (node.y < 0 || node.y > height) {
        node.vy *= -1;
      }
      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));
    }

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDistance) {
          const alpha = (1 - dist / linkDistance) * 0.32;
          ctx.strokeStyle = `rgba(${palette.line}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    for (const node of nodes) {
      ctx.fillStyle = `rgba(${palette.node}, 0.7)`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 1.65, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  frameId = window.requestAnimationFrame(tick);

  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(frameId);
  });
};

startMesh();

/* ---------- Subtle page-background sparkles ---------- */
const sparkleCanvas = document.querySelector("#sparkle-canvas");

const startSparkles = () => {
  if (!sparkleCanvas || typeof sparkleCanvas.getContext !== "function") {
    return;
  }

  const ctx = sparkleCanvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return;
  }

  const COUNT = 52;
  const particles = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frameId = 0;
  let lastTime = 0;

  const palette = () => {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    if (theme === "light") {
      return [
        { rgb: "80, 120, 20", max: 0.16 },
        { rgb: "90, 78, 48", max: 0.14 },
        { rgb: "60, 70, 50", max: 0.11 },
      ];
    }
    return [
      { rgb: "243, 241, 234", max: 0.28 },
      { rgb: "200, 184, 154", max: 0.2 },
      { rgb: "181, 224, 74", max: 0.18 },
      { rgb: "118, 185, 0", max: 0.14 },
    ];
  };

  const seed = () => {
    particles.length = 0;
    const colors = palette();
    for (let i = 0; i < COUNT; i += 1) {
      const tint = colors[i % colors.length];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: i % 9 === 0 ? 1.5 + Math.random() * 0.7 : 0.55 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.004 + Math.random() * 0.008,
        vx: (Math.random() - 0.5) * 0.045,
        vy: (Math.random() - 0.5) * 0.03,
        cross: i % 9 === 0,
        rgb: tint.rgb,
        max: tint.max,
      });
    }
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    sparkleCanvas.width = Math.floor(width * dpr);
    sparkleCanvas.height = Math.floor(height * dpr);
    sparkleCanvas.style.width = `${width}px`;
    sparkleCanvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (particles.length === 0) {
      seed();
    }
  };

  const drawParticle = (p, alpha) => {
    ctx.fillStyle = `rgba(${p.rgb}, ${alpha})`;
    if (p.cross) {
      const arm = p.r * 2.1;
      const thick = 0.7;
      ctx.fillRect(p.x - arm, p.y - thick / 2, arm * 2, thick);
      ctx.fillRect(p.x - thick / 2, p.y - arm, thick, arm * 2);
      return;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  };

  const paint = (animate, dt) => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      if (animate) {
        p.phase += p.twinkle * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
        if (p.y < -4) p.y = height + 4;
        if (p.y > height + 4) p.y = -4;
      }
      const wave = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase));
      drawParticle(p, p.max * (animate ? wave : 0.55));
    }
  };

  resize();

  if (reduceMotion) {
    paint(false, 0);
    window.addEventListener("resize", () => {
      resize();
      paint(false, 0);
    }, { passive: true });
    return;
  }

  const tick = (time) => {
    frameId = window.requestAnimationFrame(tick);
    if (document.hidden) {
      return;
    }
    const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    paint(true, dt / 16);
  };

  frameId = window.requestAnimationFrame(tick);
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      lastTime = 0;
    }
  });
  window.addEventListener("pagehide", () => {
    window.cancelAnimationFrame(frameId);
  });
};

startSparkles();


/* ---------- Keep the hero name inside its column ---------- */
const fitHeroName = () => {
  const title = document.querySelector(".hero-title");
  if (!title) {
    return;
  }
  const lines = title.querySelectorAll(".hero-given, .hero-family");
  lines.forEach((el) => {
    el.style.fontSize = "";
  });
  const available = title.clientWidth;
  if (!available || lines.length === 0) {
    return;
  }
  const current = Number.parseFloat(window.getComputedStyle(lines[0]).fontSize);
  if (!current) {
    return;
  }
  let widest = 0;
  lines.forEach((el) => {
    widest = Math.max(widest, el.scrollWidth);
  });
  if (widest > available) {
    const fitted = `${(current * available) / widest * 0.98}px`;
    lines.forEach((el) => {
      el.style.fontSize = fitted;
    });
  }
};

fitHeroName();
window.addEventListener("resize", fitHeroName);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(fitHeroName).catch(() => {});
}


/* ---------- Scroll reveal ---------- */
const revealItems = document.querySelectorAll("[data-reveal]");

if (reduceMotion) {
  revealItems.forEach((el) => el.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Certificate counter (real count of certificates shown) ---------- */
const certCount = document.querySelector("#cert-count");

const animateCount = (el, target) => {
  if (reduceMotion) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const duration = 900;
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    el.textContent = String(Math.round(target * eased));
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
};

if (certCount) {
  const target = Number.parseInt(certCount.getAttribute("data-count") || "0", 10);
  if (reduceMotion) {
    certCount.textContent = String(target);
  } else if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(certCount, target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    countObserver.observe(certCount);
  } else {
    certCount.textContent = String(target);
  }
}

/* ---------- Scroll-spy ---------- */
const sectionIds = ["about", "education", "leadership", "skills", "certifications", "projects", "contact"];
const navLinks = siteNav ? [...siteNav.querySelectorAll("a")] : [];

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
  });
};

const updateSpy = () => {
  if (window.scrollY < 120) {
    navLinks.forEach((link) => link.classList.remove("is-active"));
    return;
  }
  const marker = window.scrollY + 140;
  let current = sectionIds[0];
  sectionIds.forEach((id) => {
    const section = document.getElementById(id);
    if (section && section.offsetTop <= marker) {
      current = id;
    }
  });
  setActiveLink(current);
};

updateSpy();
window.addEventListener("scroll", updateSpy, { passive: true });
