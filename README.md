# Dhaarmi Kanjiya — AI Project Portfolio

A responsive static portfolio website built for **Experiment 1** of **Intelligent Web Designing (01AL0501)** at Marwadi University.

**Student:** Dhaarmi Kanjiya  
**Programme:** B.S. Artificial Intelligence & Data Science  
**Institution:** Faculty of Engineering and Technology, Marwadi University, Rajkot  
**Academic year:** 2026-27

The page contains only facts that were provided for this practical (student records and LinkedIn profile screenshots). No project, metric, contact address, skill percentage, internship or affiliation was invented. Sections that are still unknown are marked clearly as “coming soon” or “to be added”. The public page focuses on profile details (about, education, leadership, skills and certifications) and does not display a student enrolment number or class code.

Live URL (GitHub Pages): **pending** — the site has not been pushed or published yet.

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
- Projects marked “coming soon”; contact marked “to be added”
- No email address, phone number, GitHub link or LinkedIn URL (those details were not provided)
- Vanilla JavaScript (ES6+ only; no build tools or frameworks)
- Ready for GitHub Pages (static files only)

## Folder structure

```
.
├── index.html
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── main.js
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

Earlier feature branches remain in the local history. Inspect the history with:

```bash
git log --oneline --graph --all
```

## Publish on GitHub and enable GitHub Pages

These steps are written here so the site can be published later. They have **not** been carried out yet. A GitHub username is not on record, so no repository URL or live Pages address is claimed.

1. Sign in to [GitHub](https://github.com) and create a new empty repository (for example `AI_Project_Portfolio`).
2. In this project folder, add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<repository-name>.git
git branch -M main
git push -u origin main
```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set the branch to `main` and the folder to `/ (root)`, then click **Save**.

Do not push from the lab machine until the preview has been approved.

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Google Fonts (Cormorant Garamond, Syne, Sora, IBM Plex Mono) loaded from a CDN
- Canvas 2D, IntersectionObserver, localStorage
- Git and GitHub Pages (hosting pending)

## Course

Intelligent Web Designing (01AL0501), Marwadi University.
