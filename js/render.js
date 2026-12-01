/**
 * Load content.json and fill the portfolio pages.
 * The baked-in HTML is the fallback if the file cannot be fetched.
 */

import { contentUrl, escapeHtml, formatInline, resolveHref, setText } from "./util.js";

const fullName = (site) =>
  `${site?.givenName ?? ""} ${site?.familyName ?? ""}`.trim() || "Dhaarmi Kanjiya";

const fillNameLockup = (el, site) => {
  if (!el) {
    return;
  }
  const given = el.querySelector(".name-given, .hero-given");
  const family = el.querySelector(".name-family, .hero-family");
  if (given) {
    given.textContent = site.givenName || "";
  }
  if (family) {
    family.textContent = site.familyName || "";
  }
};

const applyMeta = (root, data) => {
  const site = data.site || {};
  const doc = root.documentElement ? root : document;
  if (site.title) {
    doc.title = site.title;
  }
  const setMeta = (selector, value) => {
    const el = doc.querySelector(selector);
    if (el && value) {
      el.setAttribute("content", value);
    }
  };
  setMeta('meta[name="description"]', site.description);
  setMeta('meta[name="author"]', site.author);
  setMeta('meta[property="og:title"]', site.title);
  setMeta('meta[property="og:description"]', site.ogDescription || site.description);
  setMeta('meta[name="twitter:title"]', site.title);
  setMeta('meta[name="twitter:description"]', site.ogDescription || site.description);
};

const applyChrome = (root, data, base, options = {}) => {
  const site = data.site || {};
  const name = fullName(site);
  const homeHref = options.homeHref || (options.isHome ? "#top" : resolveHref("index.html", base));

  const logo = root.querySelector(".logo");
  if (logo) {
    logo.setAttribute("href", homeHref);
    logo.setAttribute("aria-label", `${name}, back to top`);
  }
  const logoMark = root.querySelector(".logo-mark");
  if (logoMark) {
    logoMark.textContent = site.monogram || "DK";
  }
  fillNameLockup(root.querySelector(".logo-text"), site);

  root.querySelectorAll(".nav-list a[data-nav-section]").forEach((link) => {
    const section = link.getAttribute("data-nav-section");
    const prefix = options.isHome ? "" : resolveHref("index.html", base);
    link.setAttribute("href", `${prefix}#${section}`);
  });

  const year = site.copyrightYear ?? new Date().getFullYear();
  setText(root, "[data-copyright-year]", String(year));
  fillNameLockup(root.querySelector(".footer-name"), site);
  setText(root, ".footer-course", site.footerCourse || "");
};

const applyHero = (root, data, base) => {
  const hero = data.hero || {};
  const site = data.site || {};
  setText(root, "[data-hero-kicker-left]", hero.kickerLeft || "");
  setText(root, "[data-hero-kicker-right]", hero.kickerRight || "");
  fillNameLockup(root.querySelector("#hero-title"), site);
  setText(root, "[data-hero-role-left]", hero.roleLeft || "");
  setText(root, "[data-hero-role-right]", hero.roleRight || "");
  setText(root, ".hero-lead", hero.lead || "");

  const actions = root.querySelector(".hero-actions");
  if (actions) {
    actions.innerHTML = (hero.actions || [])
      .map((item) => {
        const style = item.style === "ghost" ? "btn btn-ghost" : "btn btn-primary";
        return `<a class="${style}" href="${escapeHtml(resolveHref(item.href, base))}">${escapeHtml(item.label)}</a>`;
      })
      .join("");
  }

  const panel = hero.panel || {};
  setText(root, ".panel-kicker", panel.kicker || "");
  fillNameLockup(root.querySelector(".panel-name"), site);
  const monogram = root.querySelector(".monogram-letters");
  if (monogram) {
    monogram.textContent = site.monogram || "DK";
  }
  const meta = root.querySelector(".panel-meta");
  if (meta) {
    meta.innerHTML = (panel.meta || [])
      .map(
        (row) =>
          `<div><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.value)}</dd></div>`
      )
      .join("");
  }
};

const applyAbout = (root, data) => {
  const about = data.about || {};
  setText(root, "#about .section-index", about.index || "01");
  setText(root, "#about-title", about.title || "");
  const prose = root.querySelector(".about-prose");
  if (prose) {
    prose.innerHTML = (about.paragraphs || [])
      .map((p) => `<p>${formatInline(p)}</p>`)
      .join("");
  }
  setText(root, ".facts-title", about.factsTitle || "");
  const facts = root.querySelector(".facts-list");
  if (facts) {
    facts.innerHTML = (about.facts || [])
      .map(
        (row) =>
          `<div><dt>${escapeHtml(row.label)}</dt><dd>${escapeHtml(row.value)}</dd></div>`
      )
      .join("");
  }
};

const applyEducation = (root, data) => {
  const edu = data.education || {};
  setText(root, "#education .section-index", edu.index || "02");
  setText(root, "#education-title", edu.title || "");
  setText(root, ".edu-place", edu.place || "");
  setText(root, "#education .education-card h3", edu.programme || "");
  setText(root, ".edu-meta", edu.meta || "");
  setText(root, ".edu-detail", edu.detail || "");
};

const applyLeadership = (root, data) => {
  const block = data.leadership || {};
  setText(root, "#leadership .section-index", block.index || "03");
  setText(root, "#leadership-title", block.title || "");
  setText(root, "#leadership .section-intro", block.intro || "");
  const list = root.querySelector("#leadership .timeline");
  if (!list) {
    return;
  }
  list.innerHTML = (block.items || [])
    .map(
      (item) => `
          <li class="timeline-item" data-reveal>
            <p class="timeline-when">${escapeHtml(item.when)}</p>
            <article class="timeline-card glass-card">
              <p class="feature-kicker">${escapeHtml(item.kicker)}</p>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${formatInline(item.body)}</p>
            </article>
          </li>`
    )
    .join("");
};

const applySkills = (root, data) => {
  const block = data.skills || {};
  setText(root, "#skills .section-index", block.index || "04");
  setText(root, "#skills-title", block.title || "");
  setText(root, "#skills .section-intro", block.intro || "");
  const rows = root.querySelector(".skill-rows");
  if (!rows) {
    return;
  }
  rows.innerHTML = (block.groups || [])
    .map(
      (group) => `
          <article class="skill-row glass-card" data-reveal>
            <h3>${escapeHtml(group.title)}</h3>
            <ul class="chip-list">
              ${(group.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </article>`
    )
    .join("");
};

const applyCertifications = (root, data) => {
  const block = data.certifications || {};
  const items = block.items || [];
  setText(root, "#certifications .section-index", block.index || "05");
  setText(root, "#certifications-title", block.title || "");
  setText(root, "#certifications .section-intro", block.intro || "");
  const count = root.querySelector("#cert-count");
  if (count) {
    count.setAttribute("data-count", String(items.length));
    count.textContent = "0";
  }
  const list = root.querySelector(".cert-list");
  if (!list) {
    return;
  }
  list.innerHTML = items
    .map((item) => {
      const note = item.note
        ? `<p class="cert-note">${escapeHtml(item.note)}</p>`
        : "";
      const meta = item.meta ? `<p class="cert-meta">${escapeHtml(item.meta)}</p>` : "";
      return `
          <li class="glass-card" data-reveal>
            <p class="cert-issuer">${escapeHtml(item.issuer)}</p>
            <h3>${escapeHtml(item.title)}</h3>
            ${meta}
            ${note}
          </li>`;
    })
    .join("");
};

export const projectCardHtml = (item, base) => {
  const tags = (item.tags || [])
    .map((tag) => `<li>${escapeHtml(tag)}</li>`)
    .join("");
  const tagList = tags ? `<ul class="chip-list">${tags}</ul>` : "";
  const href = item.href ? resolveHref(item.href, base) : "";
  const link = href
    ? `<a class="btn btn-ghost" href="${escapeHtml(href)}">${escapeHtml(item.linkLabel || "Read the write-up")}</a>`
    : "";
  return `
        <li class="glass-card project-card" data-reveal>
          ${item.kicker ? `<p class="feature-kicker">${escapeHtml(item.kicker)}</p>` : ""}
          <h3>${escapeHtml(item.title)}</h3>
          <p>${formatInline(item.summary)}</p>
          ${tagList}
          ${link}
        </li>`;
};

const applyProjects = (root, data, base) => {
  const block = data.projects || {};
  const items = block.items || [];
  setText(root, "#projects .section-index", block.index || "06");
  setText(root, "#projects-title", block.title || "");
  const host = root.querySelector("#projects-content");
  if (!host) {
    return;
  }
  if (items.length === 0) {
    host.innerHTML = `
        <div class="notice-card glass-card" data-reveal>
          <p class="notice-kicker">${escapeHtml(block.emptyKicker || "Coming soon")}</p>
          <h3>${escapeHtml(block.emptyTitle || "Projects coming soon")}</h3>
          <p>${escapeHtml(block.emptyMessage || "")}</p>
        </div>`;
    return;
  }
  host.innerHTML = `<ul class="project-list">${items.map((item) => projectCardHtml(item, base)).join("")}</ul>`;
};

const applyContact = (root, data, base) => {
  const block = data.contact || {};
  const links = block.links || [];
  setText(root, "#contact .section-index", block.index || "07");
  setText(root, "#contact-title", block.title || "");
  const host = root.querySelector("#contact-content");
  if (!host) {
    return;
  }
  if (links.length === 0) {
    host.innerHTML = `
        <div class="notice-card glass-card" data-reveal>
          <p class="notice-kicker">${escapeHtml(block.emptyKicker || "To be added")}</p>
          <h3>${escapeHtml(block.emptyTitle || "Contact details to be added")}</h3>
          <p>${escapeHtml(block.emptyMessage || "")}</p>
        </div>`;
    return;
  }
  host.innerHTML = `
        <div class="notice-card glass-card contact-card" data-reveal>
          <ul class="contact-links">
          ${links
            .map((item) => {
              const kicker = item.kicker
                ? `<p class="notice-kicker">${escapeHtml(item.kicker)}</p>`
                : "";
              return `<li>${kicker}<a href="${escapeHtml(resolveHref(item.href, base))}">${escapeHtml(item.label)}</a></li>`;
            })
            .join("")}
          </ul>
        </div>`;
};

export const applyContent = (root, data, options = {}) => {
  const base = options.base || "./";
  applyMeta(root, data);
  applyChrome(root, data, base, options);
  if (root.querySelector("#home")) {
    applyHero(root, data, base);
  }
  if (root.querySelector("#about")) {
    applyAbout(root, data);
  }
  if (root.querySelector("#education")) {
    applyEducation(root, data);
  }
  if (root.querySelector("#leadership")) {
    applyLeadership(root, data);
  }
  if (root.querySelector("#skills")) {
    applySkills(root, data);
  }
  if (root.querySelector("#certifications")) {
    applyCertifications(root, data);
  }
  if (root.querySelector("#projects")) {
    applyProjects(root, data, base);
  }
  if (root.querySelector("#contact")) {
    applyContact(root, data, base);
  }
};

export const fetchContent = async (base = "./") => {
  if (window.__portfolioContent) {
    return window.__portfolioContent;
  }
  const url = contentUrl(base);
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`content.json returned ${response.status}`);
  }
  return response.json();
};

export const loadAndRender = async (root = document, options = {}) => {
  const doc = root.documentElement ? root : document;
  const base =
    options.base ||
    doc.documentElement.getAttribute("data-base") ||
    "./";
  const isHome = options.isHome ?? Boolean(root.querySelector("#home"));
  try {
    const data = await fetchContent(base);
    applyContent(root, data, { ...options, base, isHome });
    const banner = root.querySelector("#content-load-error");
    if (banner) {
      banner.hidden = true;
    }
    return data;
  } catch (error) {
    const banner = root.querySelector("#content-load-error");
    if (banner) {
      banner.hidden = false;
    }
    return null;
  }
};
