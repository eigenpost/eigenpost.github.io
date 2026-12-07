// The one place for the site's addresses. GitHub Pages serves the landing page at the site root and the docs
// under /docs/ (one Pages site from the eigenpost.github.io repository). When the owner picks a domain, change SITE_URL here (or set
// EIGENPOST_SITE_URL); nothing else needs to move.
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const SITE_URL = process.env.EIGENPOST_SITE_URL ?? 'https://eigenpost.github.io';
export const DOCS_BASE = process.env.EIGENPOST_DOCS_BASE ?? '/docs';
export const LANDING_URL = `${SITE_URL}/`;
export const GITHUB_URL = 'https://github.com/eigenpost/webmail';

// The webmail repository the Markdown comes from, and the git ref it is read at. Only files git tracks at
// that ref are published. The ref defaults to origin/main (the released branch, as the remote last showed
// it), then main.
const siteRepo = resolve(here, '..');
const candidates = [process.env.EIGENPOST_WEBMAIL_PATH, resolve(siteRepo, '../webmail')];
export const WEBMAIL_PATH = candidates.find((p) => p && existsSync(resolve(p, '.git'))) ?? candidates[1];
export const WEBMAIL_REF = process.env.EIGENPOST_WEBMAIL_REF ?? null;
// Where "Edit page" opens: pull requests go into development (CONTRIBUTING.md).
export const EDIT_BRANCH = 'development';
