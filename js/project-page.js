/**
 * Render a dedicated project write-up from content.json.
 */

import { fetchContent } from "./render.js";
import { escapeHtml, formatInline } from "./util.js";

const paragraphs = (text) =>
  String(text || "")
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => `<p>${formatInline(part)}</p>`)
    .join("");

const methodDiagram = () => `
  <figure class="method-figure" aria-label="Three steps of semantic entropy">
    <svg class="method-svg" viewBox="0 0 900 220" role="img">
      <title>Semantic entropy has three steps: sample, group by meaning, then take entropy over groups</title>
      <rect x="8" y="28" width="250" height="164" rx="18" fill="currentColor" class="svg-card"/>
      <text x="133" y="62" text-anchor="middle" class="svg-kicker">Step 1</text>
      <text x="133" y="96" text-anchor="middle" class="svg-title">Sample</text>
      <text x="133" y="128" text-anchor="middle" class="svg-body">Ask the same question</text>
      <text x="133" y="152" text-anchor="middle" class="svg-body">10 times</text>
      <path d="M268 110 H 318" class="svg-arrow"/>
      <polygon points="318,100 338,110 318,120" class="svg-arrow-head"/>
      <rect x="348" y="28" width="250" height="164" rx="18" fill="currentColor" class="svg-card"/>
      <text x="473" y="62" text-anchor="middle" class="svg-kicker">Step 2</text>
      <text x="473" y="96" text-anchor="middle" class="svg-title">Group by meaning</text>
      <text x="473" y="128" text-anchor="middle" class="svg-body">Mutual entailment</text>
      <text x="473" y="152" text-anchor="middle" class="svg-body">A ⇒ B and B ⇒ A</text>
      <path d="M608 110 H 658" class="svg-arrow"/>
      <polygon points="658,100 678,110 658,120" class="svg-arrow-head"/>
      <rect x="688" y="28" width="204" height="164" rx="18" fill="currentColor" class="svg-card"/>
      <text x="790" y="62" text-anchor="middle" class="svg-kicker">Step 3</text>
      <text x="790" y="96" text-anchor="middle" class="svg-title">Entropy</text>
      <text x="790" y="128" text-anchor="middle" class="svg-body">Low SE: consistent</text>
      <text x="790" y="152" text-anchor="middle" class="svg-body">High SE: flag</text>
    </svg>
    <figcaption>Redrawn for this page from the poster’s three-step summary of the paper’s method. The original poster figure was not used, so no enrolment or class text is shown.</figcaption>
  </figure>
`;

const illustrationTable = (rows, note) => {
  const body = (rows || [])
    .map(
      (row) => `
      <tr>
        <th scope="row">${escapeHtml(row.id)}</th>
        <td>
          <strong>${escapeHtml(row.question)}</strong>
          <span class="table-muted">${escapeHtml(row.answers)}</span>
          <span class="table-muted">${escapeHtml(row.detail)}</span>
        </td>
        <td>${escapeHtml(row.naive)}</td>
        <td>${escapeHtml(row.semantic)}</td>
        <td>${escapeHtml(row.reading)}</td>
      </tr>`
    )
    .join("");
  return `
    <figure class="toy-figure">
      <figcaption>${escapeHtml(note)}</figcaption>
      <div class="table-wrap">
        <table class="toy-table">
          <thead>
            <tr>
              <th>Case</th>
              <th>Question and samples</th>
              <th>Naive</th>
              <th>Semantic</th>
              <th>Reading</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    </figure>`;
};

const resultBars = (results, intro) => {
  const max = 0.85;
  const min = 0.5;
  const bars = (results || [])
    .map((item) => {
      const width = Math.max(0, ((Number(item.value) - min) / (max - min)) * 100);
      const label = Number(item.value).toFixed(3);
      return `
        <div class="auroc-row">
          <p class="auroc-label">${escapeHtml(item.label)}</p>
          <div class="auroc-track" role="img" aria-label="${escapeHtml(item.label)} ${label}">
            <span class="auroc-bar" style="width: ${width}%"></span>
          </div>
          <p class="auroc-value">${escapeHtml(label)}</p>
        </div>`;
    })
    .join("");
  return `
    <figure class="auroc-figure">
      <figcaption>${escapeHtml(intro)}</figcaption>
      <div class="auroc-chart">${bars}</div>
      <p class="chart-axis">AUROC, axis starts at 0.5 (uninformative)</p>
    </figure>`;
};

const refList = (items) =>
  `<ul class="ref-list">
    ${(items || [])
      .map((item) => {
        const label = escapeHtml(item.id);
        const text = escapeHtml(item.text);
        const link = item.href
          ? `<a href="${escapeHtml(item.href)}">${text}</a>`
          : text;
        return `<li><span class="ref-id">[${label}]</span> ${link}</li>`;
      })
      .join("")}
  </ul>`;

export const renderProjectPage = async (projectId) => {
  const base = document.documentElement.getAttribute("data-base") || "../";
  const data = await fetchContent(base);
  const project = (data.projects?.items || []).find((item) => item.id === projectId);
  const root = document.querySelector("#project-article");
  if (!project || !root) {
    if (root) {
      root.innerHTML = "<p>This project write-up could not be loaded.</p>";
    }
    return;
  }
  const page = project.page || {};
  document.title = `${project.title} | ${data.site?.givenName || "Dhaarmi"} ${data.site?.familyName || "Kanjiya"}`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    desc.setAttribute("content", project.summary || "");
  }

  const sections = (page.seminarSections || [])
    .map(
      (item) => `
      <article class="seminar-card glass-card" data-reveal>
        <h3>${escapeHtml(item.title)}</h3>
        ${paragraphs(item.body)}
      </article>`
    )
    .join("");

  const notes = (page.resultsNotes || [])
    .map((item) => `<li>${formatInline(item)}</li>`)
    .join("");

  root.innerHTML = `
    <header class="project-hero">
      <p class="kicker"><span>${escapeHtml(project.kicker || "Project")}</span></p>
      <h1 id="project-title" class="project-title">${escapeHtml(project.title)}</h1>
      <p class="hero-lead">${formatInline(project.summary)}</p>
    </header>

    <section class="project-block" data-reveal>
      <h2>Overview</h2>
      ${paragraphs(page.overview)}
      ${page.credit ? `<p class="credit-note">${formatInline(page.credit)}</p>` : ""}
    </section>

    <section class="project-block" data-reveal>
      <h2>The problem</h2>
      ${paragraphs(page.problem)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Key idea</h2>
      ${paragraphs(page.keyIdea)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Method: semantic entropy</h2>
      ${paragraphs(page.methodIntro)}
      ${methodDiagram()}
      <ol class="method-steps">
        ${(page.methodSteps || [])
          .map((step) => `<li><h3>${escapeHtml(step.title)}</h3><p>${formatInline(step.body)}</p></li>`)
          .join("")}
      </ol>
      <p class="formula">${escapeHtml(page.formula || "")}</p>
      ${paragraphs(page.formulaNote)}
      ${paragraphs(page.discreteNote)}
      ${paragraphs(page.needs)}
    </section>

    <section class="project-block" data-reveal>
      <h2>A worked illustration</h2>
      ${illustrationTable(page.illustration, page.illustrationNote)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Long answers</h2>
      ${paragraphs(page.longAnswers)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Experiments reported in the paper</h2>
      ${paragraphs(page.experiments)}
      ${resultBars(page.results, page.resultsIntro)}
      <ul class="result-notes">${notes}</ul>
    </section>

    <section class="project-block" data-reveal>
      <h2>Strengths and limits</h2>
      ${paragraphs(page.strengths)}
      ${paragraphs(page.limits)}
      ${paragraphs(page.studentView)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Seminar highlights</h2>
      ${paragraphs(page.seminarIntro)}
      <div class="seminar-grid">${sections}</div>
    </section>

    <section class="project-block" data-reveal>
      <h2>Takeaway</h2>
      ${paragraphs(page.takeaway)}
    </section>

    <section class="project-block" data-reveal>
      <h2>Tools and sources</h2>
      ${paragraphs(page.tools)}
    </section>

    <section class="project-block" data-reveal>
      <h2>References</h2>
      <h3 class="ref-heading">Poster sources</h3>
      ${refList(page.posterReferences)}
      <h3 class="ref-heading">Seminar sources</h3>
      ${refList(page.seminarReferences)}
    </section>
  `;
};
