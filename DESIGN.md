# Design

Minimal, light-first portfolio with frosted glass on the surfaces that float over content. Shares its palette with the CV and résumé (cobalt blue on white, taken from the CMG monogram), so the documents and the site read as one identity. Source of truth: `assets/css/style.css`.

## Principles
- Clarity first: name, role, CV and email in the first viewport; results before method.
- Glass is a material, not decoration: only the sticky navigation, the sticky project filter bar, featured project panels, the contact panel, certificate panels and the dialog are glass. Everything else is plain ground with hairline dividers.
- Two still colour fields (a faint cobalt tint top right, fainter still top left; kept low so the ground reads as white and cobalt stays an accent) sit behind the top of each page so the glass has something real to refract. Nothing animates except one short hero entrance, disabled under reduced motion.
- No eyebrows, section numbers, monospace labels, italic display accents or metaphors.

## Colour tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | #FFFFFF | #0C111C | Page ground |
| `--ink` | #0E2352 | #F2F5FC | Headings, primary text (deep cobalt navy) |
| `--ink-2` | #3F4D6E | #BCC7E2 | Body copy |
| `--ink-3` | #5A6788 | #93A0C2 | Meta text |
| `--accent` | #1F4FD6 | #8EAEFF | Role line, category labels, link hover, focus ring (cobalt) |
| `--accent-soft` | cobalt 12% | light cobalt 18% | Result highlight, selection |
| `--btn-bg` / `--btn-ink` | #1F4FD6 / #FFF | #2F5FE8 / #FFF | Primary buttons, active filter |
| `--glass` | white 62% | graphite 60% | Glass fill (blur 18px, saturate 1.5) |

Light is always the default (daytime desk scene), whatever the visitor's system setting; dark appears only when chosen with the toggle, stored in `localStorage` under `portfolio-theme`.

## Type
Funnel Display (500–800) for headings, the name, the role line and the nav logo; Funnel Sans (400–700) for body and UI, both from Google Fonts. Name 44–72px / 750; page titles 36–52px; section titles 26–32px / 650; card titles 20px; body 16px; meta 13–15px. Tracking tightens with size (−0.03em at the top). Tabular numerals available via `.num`.

## Components
- **Nav:** sticky pill of glass; active page tinted; CV button; theme toggle; collapses to a menu under 860px.
- **Case (featured project):** glass panel; title, stack line, GitHub link; cobalt-tinted Result block first, then Problem / Method / Limits in three columns (one column under 860px).
- **List item:** hairline-separated row; title, description, category · stack meta, GitHub link; optional disclosure for Problem / Method / Result / Limits.
- **Filter bar:** sticky glass segmented control; pressed state uses the primary button colours.
- **Buttons:** pill, 44px tall; primary (cobalt, white text), secondary (glass with hairline).
- **Spacing:** sections 56–96px apart; 16px gaps between panels; radii 16px (panels), 24px (portrait, contact), pill for controls.
