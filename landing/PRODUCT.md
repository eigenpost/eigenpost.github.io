# Product

<!-- impeccable:product-schema 1 -->

Written from the owner's brief; every fact below is from that brief or from the webmail repository's README
and user's guide. Owner decisions (2026-11-29): the main action is the install guide, GitHub second; the visual world is "Message source" (the page as a mail message).
Owner decision (2026-11-30): too many colours. Eigenpost is white-label, so the page is black and white like the
app's own default look, and colour appears only where the example brands are shown. Screenshots show
Eigenpost's own look, including messages tiled side by side and compose.
Owner decision (2026-12-07): Eigenpost now has its own palette (pine ink on warm paper, vermilion for the
primary action) and a wordmark with the mark as the i-dot; clients' brands still replace it.

## Platform

web

## Stack

Astro 7.4.13 (static output, no client framework), pnpm, exact versions pinned, the same versions as the docs
site. `pnpm dev`, `pnpm build` (to `dist/`). Addresses live in `site.config.mjs` (`DOCS_BASE`, overridable with
`EIGENPOST_DOCS_BASE`). The only scripts are the theme toggle and the copy button.

## Users

- People who run their own mail, or a small organisation's, and want a good webmail on top of the IMAP
  server they already have. They read the page, then decide whether to install.
- Operators who serve several domains (white-label) and need each to carry its own name, logo and colours.
- Contributors and the curious, arriving from GitHub.

## Product Purpose

Eigenpost is a self-hosted mail suite; the webmail and calendar, the admin app and a mail server, or the
webmail alone for the mail accounts people already have, on any IMAP server. Success for the landing page: a visitor understands that in seconds, sees
the real app, and either reads the docs or goes to the source.

## Positioning

- Works on any IMAP server the visitor already runs; it does not replace the mail server.
- Mail stays on the mail server; Eigenpost stores only its own users, sessions and sealed passwords.
- One install, several domains, each with its own look.
- AI assistants (Claude, ChatGPT, any MCP client) can search, read and draft through the visitor's own
  Eigenpost, but can never send or delete: a person sends.
- Free software under the AGPL.

## Operating Context

Self-hosters evaluate by reading the feature list, looking at screenshots, and judging the install step.
The published image is `ghcr.io/eigenpost/webmail` for x86 and ARM, run with Docker or Podman. Docs live on a
separate docs site (base URL not decided yet). Source: https://github.com/eigenpost/eigenpost.

## Capabilities and Constraints

- Features: conversations, rich text, attachments, signatures, drafts, scheduled send, contacts; server
  filters and auto-reply; list filters beside search; undo for every move; drag and drop; keyboard
  shortcuts; installable app with offline reading and push notifications; works on phones; 13 languages,
  including Arabic right to left; several accounts in a click.
- AI assistants over MCP (search, read, draft; never send or delete); sign-in with Google and Microsoft
  accounts; a calendar; the admin app; the one-script install, with or without a mail server.
- Coming next (must be labelled as not yet shipped): upgrades from the admin app; webhooks and API keys;
  assistant chat.
- Undecided: the site's domain, the docs base URL.

## Brand Commitments

- Name: Eigenpost. The app's own look is a shadcn dashboard in pine and paper with a vermilion accent; each client's brand adds its own
  accent, logo and surfaces (`frontend/DESIGN.md` in the webmail repo). The landing page may be stronger but must feel like the same
  product.
- Voice: plain, confident, short. No explanatory or reassuring prose.

## Evidence on Hand

- Real screenshots with demo data only: `src/assets/shots/` (desktop light, desktop dark, phone list, phone
  message), copied from the webmail repo's `docs/images/`.
- No testimonials, customer logos, user counts or benchmarks exist; none may be invented.

## Product Principles

1. Say only what the software does today; label what is coming.
2. Show the real app rather than describing it.
3. The visitor's mail server stays the source of truth; the page never implies Eigenpost hosts mail.
4. Respect the self-hoster's time: the install is visible on the page.

## Accessibility & Inclusion

WCAG 2.2 AA. Light and dark. Phone first. The product ships in 13 languages including right to left; the
page itself is English for now.
