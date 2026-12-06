// @ts-check
import { readFileSync } from 'node:fs';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLinksValidator from 'starlight-links-validator';
import { DOCS_BASE, GITHUB_URL, SITE_URL } from './site.config.mjs';

// Written by scripts/sync.mjs from the webmail repository's index pages (pnpm dev and pnpm build run it first).
const nav = JSON.parse(readFileSync(new URL('./src/generated/nav.json', import.meta.url), 'utf8'));

/** @param {{slug: string, label: string}} i */
const link = (i) => ({ label: i.label, slug: i.slug });

const sidebar = nav.sections.map((/** @type {any} */ s) => {
  if (s.id !== 'build') return { label: s.label, items: s.items.map(link) };
  const api = s.items.filter((/** @type {any} */ i) => i.slug.startsWith('api/'));
  const rest = s.items.filter((/** @type {any} */ i) => !i.slug.startsWith('api'));
  return {
    label: s.label,
    items: [link(s.items[0]), { label: 'API reference', items: api.map(link) }, ...rest.map(link)],
  };
});

export default defineConfig({
  site: SITE_URL,
  base: DOCS_BASE,
  trailingSlash: 'always',
  outDir: './dist',
  integrations: [
    starlight({
      title: 'Eigenpost Docs',
      description: 'Documentation for Eigenpost webmail: using it, hosting it, and building on it.',
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'Eigenpost webmail on GitHub', href: GITHUB_URL }],
      sidebar,
      customCss: [
        '@fontsource-variable/geist',
        '@fontsource-variable/geist-mono',
        './src/styles/theme.css',
      ],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        SkipLink: './src/components/SkipLink.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        defaultProps: { frame: 'code' },
        styleOverrides: {
          borderRadius: '0.5rem',
          borderColor: 'var(--sl-color-hairline-light)',
          codeFontFamily: 'var(--sl-font-mono)',
          codeFontSize: '0.8125rem',
          codeLineHeight: '1.6',
          codeBackground: 'var(--eigenpost-code-bg)',
          frames: {
            frameBoxShadowCssValue: 'none',
            editorBackground: 'var(--eigenpost-code-bg)',
            terminalBackground: 'var(--eigenpost-code-bg)',
            inlineButtonBorder: 'var(--sl-color-hairline-light)',
            inlineButtonBackground: 'var(--sl-color-bg)',
            inlineButtonForeground: 'var(--sl-color-text)',
            inlineButtonBackgroundIdleOpacity: '1',
            inlineButtonBackgroundHoverOrFocusOpacity: '1',
            tooltipSuccessBackground: 'var(--sl-color-accent)',
            tooltipSuccessForeground: 'var(--sl-color-text-invert)',
          },
        },
      },
      lastUpdated: false,
      pagination: true,
      editLink: { baseUrl: `${GITHUB_URL}/edit/development/` },
      plugins: [starlightLinksValidator({ errorOnLocalLinks: true, errorOnRelativeLinks: true })],
    }),
  ],
});
