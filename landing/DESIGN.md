---
name: Eigenpost landing
description: The page as a mail message; headers state the facts, the subject is the promise, the body is the real app.
colors:
  paper: "#f7f5f0"
  paper-2: "#ece8df"
  ink: "#1f3d34"
  muted: "#56615c"
  rule: "#e0dbd0"
  field: "#1f3d34"
  on-field: "#f7f5f0"
  on-field-2: "#b9c4bd"
  highlight: "#e4572e"
  on-highlight: "#ffffff"
  code-bg: "#1b1d1c"
  brand-org: "#7a3b69"
  brand-net: "#2f5d8a"
  paper-dark: "#141514"
  paper-2-dark: "#1b1d1c"
  ink-dark: "#eceae5"
  muted-dark: "#9c9f9b"
  rule-dark: "#2a2d2b"
  highlight-dark: "#ff6b42"
  on-highlight-dark: "#141514"
typography:
  display:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7.6vw, 6rem)"
    fontWeight: 680
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 5vw, 3.75rem)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  field:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "8px"
  button: "10px"
  surface: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 10vw, 8rem)"
  max: "76rem"
components:
  button-primary:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-highlight}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.25rem"
  button-primary-hover:
    backgroundColor: "color-mix(in oklab, {colors.highlight} 85%, {colors.ink})"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.25rem"
  field-band:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field}"
---

# Design System: Eigenpost landing

Recorded from the built page (`src/styles/site.css`, `src/pages/index.astro`) on 2026-11-29; recoloured
to black and white on 2026-11-30, then to Eigenpost's own palette (pine, paper, vermilion) on 2026-12-07. Documented
inline by the building session, not by a separate documenter.

## Overview

The page is one mail message. Facts are set as header fields (`From:`, `Received:`, `X-May:`,
`Content-Type:`, `X-Planned:`), the promise is the `Subject:` set very large, and the real app is the
body. It shares the webmail's ground (Geist, hairlines, 12px radii, no drop shadows). Eigenpost's own
palette is pine ink on warm paper with vermilion for the one thing to act on; each client's brand replaces
it with its own colours, shown in the example-brands section. Light and dark follow the system, with a toggle that stores the choice.

## Colors

### Neutral
- paper / paper-2 / ink / muted / rule, with dark counterparts. `paper-2` is the one secondary surface
  (trace block, sign-in stage, Attachments band).
- Focus rings, selection and emphasis are ink on paper (paper on ink in dark).
- **highlight** `#e4572e` (dark `#ff6b42`): vermilion, only for the primary button and the lower chevron
  of the mark. One per view.
- **field** `#1f3d34` (pine, both themes): the full-width bands (assistants, footer). On it: `on-field`
  for text, `on-field-2` `#b9c4bd` for secondary text, paper at 18% for rules.

### Example brands
- `brand-org` `#7a3b69` (Plum) and `brand-net` `#2f5d8a` (Harbour) drive the sign-in stage; example.com is
  Eigenpost's own pine and paper. The looks video under the picker cycles Eigenpost's own dark look and four
  example brands.

### Named Rules
- **One vermilion.** The highlight marks the one thing to act on (the primary button) and the mark's
  lower chevron; nothing else.
- **Example brands are labelled.** Other colours appear only in the example-brands section, always labelled
  as examples.
- **Screenshots are the default look.** Every screenshot outside the brands section shows Eigenpost's own
  look, light or dark to match the page theme.

## Typography

Geist for everything the reader reads as rendered mail; Geist Mono only for header fields, boundaries, file
names, hostnames and code. Hierarchy: display subject (up to 6rem, -0.04em) → section heading (up to
3.75rem, -0.03em) → 1.0625rem body; muted ledes at 1.06–1.25rem. Headings are `text-wrap: balance`.

### Named Rules
- **Mono means message source.** A mono line must be something a mail or a shell would literally contain.
- **Fields replace eyebrows.** Context above a heading is a header field directly under a MIME boundary,
  never a free-floating label.

## Layout

Left-aligned in a 76rem column with a fluid gutter. Sections are separated by MIME boundary rules
(`--=_eigenpost-<version>` followed by a hairline), with the section padding above the boundary and a smaller
gap below. Two-column splits from 60rem; everything stacks on phones, grid children carry `min-width: 0`.
Phones see the phone screenshot in the hero; wider screens the desktop one, swapped by theme.

## Elevation & Depth

Flat. Surfaces are outlined with a 1px rule; the only shadow is the draft card lifting off the ink band
(`0 24px 48px -24px rgb(0 0 0 / 0.45)`).

## Shapes

12px for surfaces (screenshots, stage, code, draft), 10px buttons, 8px controls and fake inputs, pills only
for the example-domain radios. Phone screenshots round to 20px.

## Components

- **Header fields** (`dl.fields`): two-column grid, muted key, ink value; continuation lines fold under the value.
- **Wordmark**: "eigenpost" in Geist SemiBold with the two-chevron mark as the dot of the i
  (`Wordmark.astro`); the favicon is the mark on a pine tile.
- **Buttons**: primary vermilion, secondary outlined; 3rem tall.
- **Screens**: real screenshots with a rule outline, captioned in mono; each in a light and a dark capture
  (`Shot.astro`), swapped by theme. The hero is a looping walkthrough video (two messages and a draft
  tiled side by side, then the calendar), a still for reduced motion; the gallery
  three phone shots (folders, message, compose), scrolling sideways on phones.
- **Folder lists**: feature groups headed by an icon and a 1px ink rule, rows split by hairlines.
- **Code**: near-black block with a mono title bar and Copy; lines wrap with a hanging `$` prompt.
- **Icons**: Lucide geometry inline, 1.75 stroke.

## Do's and Don'ts

- Do state only what the webmail does today; label anything later as planned.
- Do use example.com/org/net for every hostname and address.
- Don't add counts, section numbers or labels above headings.
- Don't add colours beyond the palette; other colours only in the example-brands section.
