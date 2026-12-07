# Product

<!-- impeccable:product-schema 1 -->

The documentation site for Eigenpost webmail. Facts come from the owner's brief (2026-11-29), the owner's
answers in this session, and the webmail repository (`eigenpost/webmail`).

## Platform

web

## Stack

Delegated: Astro Starlight, pnpm, exact versions. Chosen because the landing page next to it is Astro, and
Starlight brings search (Pagefind, built at build time, no service), sidebar navigation, code copy and
light/dark without a client framework.

## Users

- **Use it**: people reading their mail in Eigenpost webmail, looking up how one thing works.
- **Host it**: operators installing and running Eigenpost for themselves or a small organisation, often with a
  terminal open beside the page.
- **Build on it**: developers using the REST API or MCP, contributors, and translators.

## Product Purpose

Eigenpost is a self-hosted mail suite; its first product is a webmail for the mail accounts people already
have, on any IMAP server. The docs answer one question at a time for each audience. Success: a reader finds
the page from the home page or search in seconds, and can read and copy from it on a laptop or a phone.

## Operating Context

- The webmail repository's `docs/`, `CONTRIBUTING.md` and `SECURITY.md` are the single source of truth.
  The site reads them from the `main` branch via git at build time (owner, 2026-11-29); only tracked files
  are public. The site never edits them; organisation problems go back to the webmail session as
  suggestions.
- Hosted on GitHub Pages with the landing page (owner, 2026-11-29): the landing page at the site root, the
  docs under `/docs/`. Domain not chosen yet; the site URL and base live in one config constant.
- Source: https://github.com/eigenpost/webmail.

## Capabilities and Constraints

- Current release 0.5.0. Released features only (main branch); coming features are labelled in the source.
- Content is English. The product itself ships in 13 languages including Arabic right to left.

## Brand Commitments

- Same product as the app: black/white shadcn look, Geist, teal accent (the dev brand's `#008579`), per
  `frontend/DESIGN.md` in the webmail repo. One visual language; no one-off themed screens.
- Voice: plain, short, no explanatory or reassuring prose.

## Evidence on Hand

- Real screenshots with demo data: webmail `docs/images/` (desktop light and dark, phone list, phone
  message).
- No testimonials, users, benchmarks; none may be invented.

## Product Principles

1. The webmail repo is the source; the site renders it and adds only wayfinding.
2. Three doors: Use it, Host it, Build on it.
3. Every page reads and copies well on a phone.

## Accessibility & Inclusion

WCAG 2.2 AA in light and dark.
