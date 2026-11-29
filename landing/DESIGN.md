---
name: Imapio landing
description: The page as a mail message; headers state the facts, the subject is the promise, the body is the real app.
colors:
  paper: "#fafafa"
  paper-2: "#f0f0ef"
  ink: "#0a0a0a"
  muted: "#5f5f5f"
  rule: "#e2e2e0"
  teal: "#008579"
  teal-deep: "#00766b"
  on-field: "#ffffff"
  on-field-2: "#d9f0ec"
  paper-dark: "#0a0a0a"
  paper-2-dark: "#141414"
  ink-dark: "#fafafa"
  muted-dark: "#a3a3a3"
  rule-dark: "#262626"
  teal-text-dark: "#2bb3a3"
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
    backgroundColor: "{colors.teal}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.teal-deep}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    height: "3rem"
    padding: "0 1.25rem"
  field-band:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.on-field}"
---

# Design System: Imapio landing

Recorded from the built page (`src/styles/site.css`, `src/pages/index.astro`) on 2026-11-29. Documented
inline by the building session, not by a separate documenter.

## Overview

The page is one mail message. Facts are set as header fields (`From:`, `Received:`, `X-May:`,
`Content-Type:`, `X-Planned:`), the promise is the `Subject:` set very large, and the real app is the
body. It shares the webmail's ground (black and white, Geist, hairlines, 12px radii, no drop shadows) and
lets the app's teal own whole bands. Light and dark follow the system, with a toggle that stores the choice.

## Colors

### Primary
- **teal** `#008579`: the app's own accent. Primary buttons and text selection only; white on it is 4.53:1.
- **teal-deep** `#00766b`: the full-width bands (assistants, footer), button hover, and teal as small text on
  paper (5.3:1). Same value in both themes.

### Neutral
- paper / paper-2 / ink / muted / rule, with dark counterparts. `paper-2` is the one secondary surface
  (trace block, sign-in stage, Attachments band).
- On teal: white for text, `on-field-2` `#d9f0ec` for header keys and secondary text (4.6:1), white at 28% for
  rules.

### Named Rules
- **Teal owns bands, not sprinkles.** Teal appears as whole sections or as the one primary action; never as
  decorative accents on neutral ground.
- **Example colours are labelled.** The brand demo's violet and orange belong to the "Example brands" stage only.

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
(`--=_imapio-<version>` followed by a hairline), with the section padding above the boundary and a smaller
gap below. Two-column splits from 60rem; everything stacks on phones, grid children carry `min-width: 0`.
Phones see the phone screenshot in the hero; wider screens the desktop one, swapped by theme.

## Elevation & Depth

Flat. Surfaces are outlined with a 1px rule; the only shadow is the draft card lifting off the teal band
(`0 24px 48px -24px rgb(0 0 0 / 0.45)`).

## Shapes

12px for surfaces (screenshots, stage, code, draft), 10px buttons, 8px controls and fake inputs, pills only
for the example-domain radios. Phone screenshots round to 20px.

## Components

- **Header fields** (`dl.fields`): two-column grid, muted key, ink value; continuation lines fold under the value.
- **Buttons**: primary teal, secondary outlined; 3rem tall; inverted (white on teal) inside teal bands.
- **Screens**: real screenshots with a rule outline, captioned in mono.
- **Folder lists**: feature groups headed by an icon and a 1px ink rule, rows split by hairlines.
- **Code**: near-black block with a mono title bar and Copy; lines wrap with a hanging `$` prompt.
- **Icons**: Lucide geometry inline, 1.75 stroke.

## Do's and Don'ts

- Do state only what the webmail does today; label anything later as planned.
- Do use example.com/org/net for every hostname and address.
- Don't add counts, section numbers or labels above headings.
- Don't put teal text on paper at small sizes except `teal-deep` (light) or `#2bb3a3` (dark).
