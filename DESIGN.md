# Design

Minimal, light-first portfolio with frosted glass on the surfaces that float over content. Shares its palette with the CV and résumé (navy ink, one amber accent), so the documents and the site read as one identity. Source of truth: `assets/css/style.css`.

## Principles
- Clarity first: name, role, CV and email in the first viewport; results before method.
- Glass is a material, not decoration: only the sticky navigation, the sticky project filter bar, featured project panels, the contact panel, certificate panels and the dialog are glass. Everything else is plain ground with hairline dividers.
- Two still colour fields (navy-blue top right, amber top left) sit behind the top of each page so the glass has something real to refract. Nothing animates except one short hero entrance, disabled under reduced motion.
- No eyebrows, section numbers, monospace labels, italic display accents or metaphors.

## Colour tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #F3F5F8 | #0B1220 | Page ground |
| `--ink` | #13203A | #E9EDF4 | Headings, primary text |
| `--ink-2` | #47536B | #B0BACB | Body copy |
| `--ink-3` | #5E6A80 | #8E99AD | Meta text |
| `--accent` | #8F5E12 | #E7B455 | Role line, category labels, link hover, focus ring |
| `--accent-soft` | amber 18% | amber 16% | Result highlight, selection |
| `--btn-bg` / `--btn-ink` | #13203A / #FFF | #E7B455 / #13203A | Primary buttons, active filter |
| `--glass` | white 60% | navy 55% | Glass fill (blur 18px, saturate 1.5) |

Light is always the default (daytime desk scene), whatever the visitor's system setting; dark appears only when chosen with the toggle, stored in `localStorage` under `portfolio-theme`.

## Type
Funnel Display (500–800) for headings, the name, the role line and the nav logo; Funnel Sans (400–700) for body and UI, both from Google Fonts. Name 44–72px / 750; page titles 36–52px; section titles 26–32px / 650; card titles 20px; body 16px; meta 13–15px. Tracking tightens with size (−0.03em at the top). Tabular numerals available via `.num`.

## Components
- **Nav:** sticky pill of glass; active page tinted; CV button; theme toggle; collapses to a menu under 860px.
- **Case (featured project):** glass panel; title, stack line, GitHub link; amber-tinted Result block first, then Problem / Method / Limits in three columns (one column under 860px).
- **List item:** hairline-separated row; title, description, category · stack meta, GitHub link; optional disclosure for Problem / Method / Result / Limits.
- **Filter bar:** sticky glass segmented control; pressed state uses the primary button colours.
- **Buttons:** pill, 44px tall; primary (navy / amber in dark), secondary (glass with hairline).
- **Spacing:** sections 56–96px apart; 16px gaps between panels; radii 16px (panels), 24px (portrait, contact), pill for controls.
