# Eigenpost docs

The documentation site for Eigenpost webmail, built with Astro Starlight. The content is not here: it is the
webmail repository's Markdown (`docs/`, `CONTRIBUTING.md`, `SECURITY.md`), read through git at build time.

```sh
pnpm install
pnpm dev      # sync, then http://localhost:4321/docs/
pnpm build    # sync, build to dist/, check every internal link
```

## The content sync

`scripts/sync.mjs` runs before `dev` and `build`. It reads the files git tracks at one ref of the webmail
repository (so untracked or private files never appear), writes them to `src/content/docs/`, rewrites
relative links and image paths to the site's routes (files outside the published set link to GitHub),
copies images to `public/media/`, and writes the sidebar and home page order to `src/generated/nav.json`
from the guide, hosting and API index pages. All three outputs are generated and ignored by git; only the
home page (`src/content/docs/index.mdx`) lives here.

| Variable | Default |
|---|---|
| `EIGENPOST_WEBMAIL_PATH` | `../webmail` next to this repository |
| `EIGENPOST_WEBMAIL_REF` | `origin/main`, then `main` |

## Addresses

`site.config.mjs` holds the site URL, the docs base (`/docs`), the landing page link and the GitHub link.
GitHub Pages serves the landing page at the root and these docs under `/docs/`. The default
`https://eigenpost.github.io` assumes a repository named `eigenpost.github.io`; with a custom domain, set
`SITE_URL` there.

Suggestions for the webmail docs' own organisation are in [SOURCE-SUGGESTIONS.md](SOURCE-SUGGESTIONS.md).
