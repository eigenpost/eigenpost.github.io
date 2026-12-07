---
name: Eigenpost Docs
description: The documentation site for Eigenpost webmail.
---

# Design System: Eigenpost Docs

## Overview

The app's look on Starlight in Eigenpost's own palette: pine ink on warm paper, vermilion in dark, Geist,
hairline borders, small radii. The header carries the wordmark (`src/components/Wordmark.astro`, the mark as
the dot of the i) and "Docs". Tokens live in `src/styles/theme.css`; components override only `SiteTitle`,
`SocialIcons` and `SkipLink` (which carries the design contract comment).

## Colours

Starlight's gray scale is mapped to the palette, light and dark:

| Role | Light | Dark |
|---|---|---|
| Text accent (links, current page, Overview) | pine `#1f3d34` (10.9 on `#f7f5f0`) | vermilion `#ff6b42` (6.9 on `#141514`) |
| Fill accent (focus ring, copy tooltip) | `#1f3d34` | `#ff6b42` |
| Page | `#f7f5f0` | `#141514` |
| Hairlines | `#e0dbd0` | `#2a2d2b` |
| Muted text | `#56615c` | `#9c9f9b` |

Selection tints are vermilion; the scrollbar and focus rings are themed. No other colours.

## Typography

Geist Variable for everything; Geist Mono Variable only for code. Body 16px / 1.7 at a 46rem measure.
Headings 600 weight, -0.015em tracking, balanced; more space above than below.

## The home page

The docs as the app's message list (`src/components/DocsIndex.astro`): three folder chips (Use it, Host it,
Build on it) with page counts; each section opens with a pane bar (title left, Overview right, one line
under) and lists its pages as rows of title and one-line summary, one line on desktop, two on phones.
Summaries come from the webmail index pages. The home takes a 56rem measure since it has no table of
contents.

## Content pages

Starlight's three columns: sidebar of the three audiences (the API reference nested under Build on it),
content, and the table of contents. Code blocks: Expressive Code, no window frame, copy button, the app's
muted code surface. Tables hug their columns and scroll inside themselves on phones.
