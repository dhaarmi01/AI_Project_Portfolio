/**
 * AI Project Portfolio — Experiment 1
 * Intelligent Web Designing (01AL0501)
 * Vanilla JavaScript (ES6+): theme, navigation, typed role,
 * scroll reveal, and scroll-spy.
 * Light is the designed default. Theme choice is stored separately
 * from the earlier dark-first version of this site.
 */

const THEME_KEY = "portfolio-theme-v2";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Theme ---------- */
const themeToggle = document.querySelector("#theme-toggle");

const getPreferredTheme = () => {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch (error) {
    /* localStorage may be unavailable */
  }
  return "light";
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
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
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "light" ? "dark" : "light");
  });
}

/* ---------- Mobile navigation ---------- */
const navToggle = document.querySelector("#nav-toggle");
const siteNav = document.querySelector("#site-nav");

const setMenuOpen = (isOpen) => {
  if (!siteNav || !navToggle) {
    return;
  }
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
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

/* ---------- Typed role line ---------- */
const ROLES = [
  "AI & Data Science Undergraduate",
  "IEEE WIE Student Chair at Marwadi University",
];

const typedEl = document.querySelector("#typed-role");

const startTypedRole = () => {
  if (!typedEl || reduceMotion) {
    if (typedEl) {
      typedEl.textContent = ROLES.join(" · ");
    }
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = ROLES[roleIndex];
    if (!deleting) {
      charIndex += 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        window.setTimeout(tick, 1800);
        return;
      }
      window.setTimeout(tick, 55);
      return;
    }

    charIndex -= 1;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      window.setTimeout(tick, 280);
      return;
    }
    window.setTimeout(tick, 32);
  };

  tick();
};

startTypedRole();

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
  const marker = window.scrollY + 120;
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
