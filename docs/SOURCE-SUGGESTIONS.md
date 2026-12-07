# Suggestions for the webmail docs

For the webmail session: things in the webmail repository's Markdown that the docs site works around today.
The site renders the source as it is; none of these block it.

1. **Link text that is a file name.** About 85 links read `errors.md`, `README.md`,
   `live-and-notifications.md` and so on, mostly in `docs/api/` (the `api/README.md` Files table is all file
   names). The site swaps them for the page title, but they read badly on GitHub too. Use the page's name:
   `[Errors](errors.md)`.
2. **Long or project-named titles.** `Eigenpost webmail architecture notes`, `Translating Eigenpost webmail`,
   `Contributing to Eigenpost webmail`, `Server configuration that shapes the API`, `Pages, branding and the
   installable app`. The site shortens the first three in the sidebar by hand. Shorter H1s (`Architecture`,
   `Translating`, `Contributing`) would need no special case.
3. **Index entries without a summary.** `hosting/README.md` lists `Backup and restore` and `Upgrading, and
   going back` with no `: summary`, so the docs home falls back to each page's first sentence ("Each release
   publishes ghcr.io/eigenpost/webmail:<version> and moves latest."). Give every index entry the
   `[Title](file.md): what it covers.` form the others use.
4. **Openings that are not summaries.** `CONTRIBUTING.md` opens with "Thanks for wanting to help." and
   `SECURITY.md` with a heading, so neither has a first sentence that says what the page is. One plain
   opening line each would serve search results and the home page.
5. **No top-level docs index.** There is no `docs/README.md` saying the docs have three audiences (using,
   hosting, building) and where each starts. The site's home page does that, and repeats the README's tagline
   by hand. A short `docs/README.md` would give GitHub readers the same entry and let the site read the
   tagline from the source.
6. **`architecture.md` is one 674-line page** of about 30 areas. It reads fine with the table of contents,
   but a `docs/architecture/` folder of one file per area would make search results and links land closer.
7. **Screenshots are only used by the README.** `docs/images/` has four real screenshots; the user's guide
   has none. `reading.md` (the list and a conversation) and `phones.md` (the phone layout) would gain most.
8. **Links out of `docs/`.** `architecture.md` links `../frontend/DESIGN.md` twice and `api/README.md`
   links the root `README.md`; the site sends these to GitHub. That's fine, as long as they stay deliberate.
9. **Local `main` lags `origin/main`.** Not a docs problem: the site reads `origin/main` by default for that
   reason. A `git fetch` in the webmail checkout before a docs build keeps it current.
