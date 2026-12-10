// The one place for the landing page's addresses. Until the owner picks a domain, the docs base points at the
// docs site's own placeholder (served under /docs/ on the same site). Change DOCS_BASE (or set EIGENPOST_DOCS_BASE)
// when the docs move; every docs link on the page is built from it.
export const SITE_URL = process.env.EIGENPOST_SITE_URL ?? 'https://eigenpost.github.io';
export const DOCS_BASE = (process.env.EIGENPOST_DOCS_BASE ?? '/docs').replace(/\/$/, '');
export const GITHUB_URL = 'https://github.com/eigenpost/webmail';
export const VERSION = '0.12.0';

export const docs = (path = '') => `${DOCS_BASE}/${path}`;
