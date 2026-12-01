# Dhaarmi Kanjiya — AI Project Portfolio

A responsive static portfolio website built for **Experiment 1** of **Intelligent Web Designing (01AL0501)** at Marwadi University.

**Student:** Dhaarmi Kanjiya  
**Programme:** B.S. Artificial Intelligence & Data Science  
**Institution:** Faculty of Engineering and Technology, Marwadi University, Rajkot  
**Academic year:** 2026-27

The page contains only facts that were provided for this practical (student records, LinkedIn profile screenshots, and a research poster on semantic entropy). No metric, skill percentage, internship or affiliation was invented. The only contact detail shown is the university email that was provided. Other contact details have not been added. The public page does not display a student enrolment number or class code.

Live URL (GitHub Pages): https://dhaarmi01.github.io/AI_Project_Portfolio/

The public page is built from `content.json`. A research-poster write-up, Catching LLM Confabulations with Semantic Entropy, is included as a project, with a dedicated page at `projects/semantic-entropy.html`. New work in this tree is committed locally and is not on the live site until it is pushed.

## Features

- Semantic HTML5 layout (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Dark-first design with near-black surfaces, soft ivory type, and a signature green accent (#76B900 family)
- An equally polished light theme on warm paper
- Original compute-grid and neural-mesh canvas in the hero, and a subtle fixed field of twinkling sparkles behind the page (CSS and Canvas 2D only; motion is paused when the tab is hidden and disabled or static when `prefers-reduced-motion` is set)
- Distinctive typography: Cormorant Garamond for the name lockup, with Syne, Sora and IBM Plex Mono, loaded from Google Fonts
- Sticky blurred header, active navigation highlight, and a mobile menu
- CSS custom properties for theming; the colour theme is remembered with `localStorage` (dark is the designed default)
- Glass cards with gradient borders, scroll-reveal, and an animated counter only for the number of certificates shown
- Skills listed as named chips in groups — no invented proficiency percentages
- Leadership presented as a timeline
- Initials monogram (DK) and an SVG favicon; no photograph
- A research-poster project on semantic entropy and LLM confabulations, with a card on the home page and a dedicated write-up
- Page copy is stored in `content.json` and rendered in the browser
- Contact lists the university email as a mailto link; no phone number, GitHub link or LinkedIn URL has been added
- Vanilla JavaScript (ES6+ only; no build tools or frameworks)
- Hosted on GitHub Pages (static files only)

## Folder structure

```
.
├── index.html
├── content.json
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── render.js
│   ├── util.js
│   └── project-page.js
├── projects/
│   └── semantic-entropy.html
└── README.md
```

## Run the site locally

Because this is a static site, you can open `index.html` in a browser. A local server is also fine:

```bash
# from this folder
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Git workflow used in this practical

The following commands were run in this repository. The user name and a placeholder Git author email are set **locally for this repo only** (they do not change a global Git identity). The email `dhaarmi.kanjiya@example.com` is a Git author placeholder on the reserved `example.com` domain; it is not a contact address.

```bash
git init -b main
git config user.name "Dhaarmi Kanjiya"
git config user.email "dhaarmi.kanjiya@example.com"
git add index.html css/style.css js/main.js README.md
git commit -m "Initial commit: responsive AI Project Portfolio site"
git checkout -b feature/dark-mode
git add index.html css/style.css js/main.js README.md
git commit -m "Add dark/light theme toggle with localStorage"
git checkout main
git merge --no-ff feature/dark-mode -m "Merge branch 'feature/dark-mode'"
git checkout -b feature/pink-redesign
git add index.html css/style.css js/main.js README.md
git commit -m "Redesign portfolio with a light-first rose editorial theme"
git checkout main
git merge --no-ff feature/pink-redesign -m "Merge branch 'feature/pink-redesign'"
git checkout -b feature/premium-redesign
git add index.html css/style.css js/main.js README.md assets/favicon.svg
git commit -m "Rebuild the portfolio with a dark-first premium design"
git checkout main
git merge --no-ff feature/premium-redesign -m "Merge branch 'feature/premium-redesign'"
```

```bash
git checkout -b feature/research-paper-project
git add index.html content.json css/style.css js/ projects/ README.md
git commit -m "Keep only the semantic-entropy research poster as a project"
git checkout main
git merge --no-ff feature/research-paper-project -m "Merge branch 'feature/research-paper-project'"
```

```bash
git checkout -b feature/contact-email
git add index.html content.json css/style.css js/render.js README.md
git commit -m "Add the university email to the contact section"
git checkout main
git merge --no-ff feature/contact-email -m "Merge branch 'feature/contact-email'"
```

Earlier feature branches remain in the local history. Inspect the history with:

```bash
git log --oneline --graph --all
```

## Repository and GitHub Pages

The live site is served from `https://github.com/dhaarmi01/AI_Project_Portfolio`, with Pages set to deploy from the `main` branch root. The semantic-entropy project page and `content.json` rendering in this tree are local until they are pushed.

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Cormorant Garamond, Syne, Sora, IBM Plex Mono) loaded from a CDN
- Canvas 2D, IntersectionObserver, localStorage
- Git and GitHub Pages

## Course

Intelligent Web Designing (01AL0501), Marwadi University.
