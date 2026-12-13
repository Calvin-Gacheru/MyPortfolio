# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: recruiters and hiring managers screening a graduate or junior data scientist / analyst candidate, usually arriving from the CV, LinkedIn or GitHub and giving the site about a minute. Their job: confirm what Calvin does, see a handful of strong projects with real results, then open the CV or make contact. Secondary: technical reviewers who click through to a project's GitHub repo for depth.

## Product Purpose
Personal portfolio of Calvin Gacheru Mwangi, final-year BSc Data Science & Analytics student at USIU-Africa (expected 2027), Nairobi. Success: a recruiter understands within one screen that he is a data scientist and analyst, finds featured projects with measured results, and reaches the CV, email or LinkedIn without hunting.

## Positioning
Data science and analytics first: statistics, experimentation (A/B testing), analytics engineering (SQL, dbt), forecasting and machine learning, often on African data, where every analysis ends in a decision. AI engineering (LLM agents, RAG) is a real secondary skill, presented as "also builds", never the headline. Must match the CV, résumé and GitHub profile wording: "Data Scientist & Analyst".

## Operating Context
Static site on GitHub Pages (https://calvin-gacheru.github.io/MyPortfolio/). Four pages: index.html (home), projects.html (all 26 projects, filterable), about.html, contact.html. CV and résumé PDFs at the repo root are linked from the site and from external profiles; their URLs must not change. Plain HTML, one stylesheet (assets/css/style.css), one script (assets/js/script.js); no build step.

## Capabilities and Constraints
- Keep all four pages and their URLs.
- Featured projects keep a Problem / Method / Result / Limits breakdown.
- Projects page keeps category filtering over all 26 projects.
- Keep a dark/light option.
- Keep JSON-LD structured data, Open Graph/Twitter metadata and the sitemap accurate.

## Brand Commitments
Name: Calvin Gacheru Mwangi. Title: Data Scientist & Analyst. The user explicitly asked for a minimal, professional, easy-to-scan site with a glass material, and for the previous themed design (the "model card" metaphor, decorative effects) to be removed.

## Evidence on Hand
- Portrait: assets/img/portrait.webp (keep).
- Certificates: assets/certificates/simplilearn-langgraph-agents.pdf, assets/certificates/prodigy-data-science-internship.pdf (keep links).
- CV and résumé PDFs at repo root.
- Project facts: each project's GitHub README; the current pages' copy. No testimonials, employers' quotes or metrics beyond those sources exist; do not invent them.

## Product Principles
1. One-minute clarity: role, proof and contact are reachable without scrolling far or decoding a metaphor.
2. Results over adjectives: every featured project states a measured result and its limits.
3. Data science leads; AI engineering supports.
4. Consistency with the CV, résumé and GitHub profile.

## Accessibility & Inclusion
WCAG 2.1 AA contrast in both light and dark modes, including text on glass; respect prefers-reduced-motion; keyboard-reachable navigation and filters.
