# Calvin Gacheru Mwangi — Portfolio

Personal portfolio of a Data Scientist & Analyst: statistics, experimentation, analytics engineering, forecasting and machine learning, with AI engineering (LLM agents, RAG) as a secondary skill.

**Live:** https://calvin-gacheru.github.io/MyPortfolio/

A minimal, light-first design with frosted glass on the surfaces that float over content, in the same cobalt blue and white as the CV, résumé, cover letters and CMG monogram. Every featured project states its problem, method, result and limits. Design decisions are recorded in `PRODUCT.md` and `DESIGN.md`.

## Structure

```
.
├── index.html              Home: hero, about, featured case studies
├── projects.html           Project registry (all projects, filterable)
├── about.html              Profile, skills, training log, certificates
├── contact.html            Contact
├── assets/
│   ├── css/style.css       All styles (light and dark via CSS variables)
│   ├── js/script.js        Theme toggle, mobile menu, project filters, certificate dialog, copy email
│   ├── img/                Portrait and social-share image
│   └── certificates/       Certificate PDFs
├── cv/                     CV and résumé sources (LaTeX + Markdown)
├── Calvin_Gacheru_CV.pdf       Built CV (stable public URL)
├── Calvin_Gacheru_Resume.pdf   Built résumé (stable public URL)
├── favicon.ico, favicon-32.png, apple-touch-icon.png
└── sitemap.xml
```

The PDFs live at the root on purpose: their URLs are linked from GitHub, LinkedIn and applications.

## Run locally

Plain HTML, CSS and JavaScript, with no build step:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Rebuild the CV and résumé

Requires XeLaTeX, TikZ, the Inter font, and Funnel Display's static weights (`FunnelDisplay-Medium.ttf`, `-SemiBold.ttf`, `-Bold.ttf` from Google Fonts) in `~/.local/share/fonts/` (shared styling lives in `cv/cvstyle.tex`). From the repo root:

```bash
xelatex -output-directory=. cv/Calvin_Gacheru_CV.tex
xelatex -output-directory=. cv/Calvin_Gacheru_Resume.tex
```

Run each twice if links or spacing look off. Keep `cv/*.md` in step with the `.tex` sources.

## Deploy

GitHub Pages serves the `main` branch. Push to `main` and the site rebuilds in about a minute.

## License

MIT
