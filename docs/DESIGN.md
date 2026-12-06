---
name: Eigenpost Docs
description: The documentation site for Eigenpost webmail.
---

# Design System: Eigenpost Docs

## Overview

The app's look (webmail `frontend/DESIGN.md`) on Starlight: shadcn neutral black and white, Geist, hairline
borders, small radii, teal only where the reader acts. Tokens live in `src/styles/theme.css`; components
override only `SiteTitle`, `SocialIcons` and `SkipLink` (which carries the design contract comment).

## Colours

Starlight's gray scale is mapped to the app's neutral tokens, light and dark. Teal is the accent:

| Role | Light | Dark |
|---|---|---|
| Text accent (links, current page, Overview) | `#00736a` (5.74 on white) | `#3cc4b6` (9.20 on `#0a0a0a`) |
| Fill accent (focus ring, copy tooltip) | `#008579` | `#2bb3a6` |
| Muted surface (current page, table head, counts) | `#f5f5f5` | `#262626` |
| Muted text | `#5c5c5c` | `#a1a1a1` |

Selection, the scrollbar and focus rings are themed. No other colours.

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
