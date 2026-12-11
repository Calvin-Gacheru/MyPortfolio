# Calvin Gacheru Mwangi — Portfolio

Personal portfolio of a Data Scientist & AI Engineer: **AI systems that ship, not just notebooks.**

**Live:** https://calvin-gacheru.github.io/MyPortfolio/

The site is built around a *model card* design language: every featured project is documented with its task, method, result and limits.

## Structure

```
.
├── index.html              Home: hero, about, featured case studies
├── projects.html           Project registry (all projects, filterable)
├── about.html              Profile, skills, training log, certificates
├── contact.html            Contact
├── assets/
│   ├── css/style.css       All styles (light/dark themes via CSS variables)
│   ├── js/script.js        Theme, nav, reveal, filters, dialog, hero canvas
│   ├── img/                Portrait and social-share image
│   └── certificates/       Certificate PDFs
├── cv/                     CV and résumé sources (LaTeX + Markdown)
├── Calvin_Gacheru_CV.pdf       Built CV (stable public URL)
├── Calvin_Gacheru_Resume.pdf   Built résumé (stable public URL)
├── favicon.svg, favicon-32.png, apple-touch-icon.png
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

Requires XeLaTeX, TikZ and the Inter font (shared styling lives in `cv/cvstyle.tex`). From the repo root:

```bash
xelatex -output-directory=. cv/Calvin_Gacheru_CV.tex
xelatex -output-directory=. cv/Calvin_Gacheru_Resume.tex
```

Run each twice if links or spacing look off. Keep `cv/*.md` in step with the `.tex` sources.

## Deploy

GitHub Pages serves the `main` branch. Push to `main` and the site rebuilds in about a minute.

## License

MIT
