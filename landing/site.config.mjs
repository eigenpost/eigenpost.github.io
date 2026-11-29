// The one place for the landing page's addresses. Until the owner picks a domain, the docs base points at the
// docs site's own placeholder (served under /docs/ on the same site). Change DOCS_BASE (or set IMAPIO_DOCS_BASE)
// when the docs move; every docs link on the page is built from it.
export const SITE_URL = process.env.IMAPIO_SITE_URL ?? 'https://imapio.github.io';
export const DOCS_BASE = (process.env.IMAPIO_DOCS_BASE ?? '/docs').replace(/\/$/, '');
export const GITHUB_URL = 'https://github.com/imapio/webmail';
export const VERSION = '0.5.0';

export const docs = (path = '') => `${DOCS_BASE}/${path}`;
