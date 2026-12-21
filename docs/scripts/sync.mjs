// Pulls the webmail repository's public Markdown into the site at build time. The webmail repository is the
// single source of truth: this reads it through git at one ref (only tracked files, so private planning files
// never leak), never writes to it, and rewrites links and image paths for the site's routes.
//
//   EIGENPOST_WEBMAIL_PATH  the webmail checkout (default ../webmail next to this repository)
//   EIGENPOST_WEBMAIL_REF   the ref to read (default origin/main, then main)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOCS_BASE, EDIT_BRANCH, GITHUB_URL, WEBMAIL_PATH, WEBMAIL_REF } from '../site.config.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = join(root, 'src/content/docs');
const mediaDir = join(root, 'public/media');
const generatedDir = join(root, 'src/generated');

const git = (args, opts = {}) =>
  execFileSync('git', ['-C', WEBMAIL_PATH, ...args], { maxBuffer: 64 * 1024 * 1024, ...opts });

function resolveRef() {
  const tries = WEBMAIL_REF ? [WEBMAIL_REF] : ['origin/main', 'main'];
  for (const ref of tries) {
    try {
      git(['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], { stdio: 'pipe' });
      return ref;
    } catch {}
  }
  throw new Error(`No ref ${tries.join(' or ')} in ${WEBMAIL_PATH}. Set EIGENPOST_WEBMAIL_PATH / EIGENPOST_WEBMAIL_REF.`);
}

const ref = resolveRef();
const commit = git(['rev-parse', '--short', ref]).toString().trim();
const allFiles = new Set(git(['ls-tree', '-r', '--name-only', ref]).toString().split('\n').filter(Boolean));
const show = (p) => git(['show', `${ref}:${p}`]);

// What is published, and where. Every tracked Markdown file under docs/, plus the two root policies.
const ROOT_PAGES = { 'CONTRIBUTING.md': 'contributing', 'SECURITY.md': 'security' };
const pages = new Map(); // repo path -> slug ('' never: the home page is the site's own)
const media = [];
for (const p of allFiles) {
  if (ROOT_PAGES[p]) pages.set(p, ROOT_PAGES[p]);
  else if (p.startsWith('docs/') && p.endsWith('.md')) {
    const rel = p.slice('docs/'.length, -'.md'.length);
    pages.set(p, rel.endsWith('README') ? rel.slice(0, -'README'.length).replace(/\/$/, '') : rel);
  } else if (p.startsWith('docs/') && /\.(png|jpe?g|gif|svg|webp|avif)$/i.test(p)) media.push(p);
}

const directories = new Set();
for (const p of allFiles) for (let d = posix.dirname(p); d !== '.'; d = posix.dirname(d)) directories.add(d);

const pageUrl = (slug) => `${DOCS_BASE}/${slug ? `${slug}/` : ''}`;
const warnings = [];

/** A link target in `from`'s source, as the site should write it. */
function rewriteTarget(target, from) {
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) return target;
  const [pathPart, fragment] = splitOnce(target, '#');
  const hash = fragment !== undefined ? `#${fragment}` : '';
  if (pathPart.startsWith('/')) return target;
  let p = posix.normalize(posix.join(posix.dirname(from), decodeURI(pathPart)));
  if (p.endsWith('/')) p = p.slice(0, -1);
  if (directories.has(p) && allFiles.has(`${p}/README.md`)) p = `${p}/README.md`;
  if (pages.has(p)) return pageUrl(pages.get(p)) + hash;
  if (media.includes(p)) return `${DOCS_BASE}/media/${p.slice('docs/'.length)}`;
  if (allFiles.has(p)) return `${GITHUB_URL}/blob/main/${p}${hash}`;
  if (directories.has(p)) return `${GITHUB_URL}/tree/main/${p}`;
  warnings.push(`${from}: link to ${target} (${p}) is not in ${ref}`);
  return `${GITHUB_URL}/blob/main/${p}${hash}`;
}

function splitOnce(s, sep) {
  const i = s.indexOf(sep);
  return i === -1 ? [s] : [s.slice(0, i), s.slice(i + 1)];
}

/** A link whose text is only a file name ("errors.md") reads as the page's title on the site. */
function linkText(text, target, from) {
  if (!/^[\w./-]+\.md(#[\w-]+)?$/.test(text.trim())) return text;
  const [pathPart] = splitOnce(target, '#');
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) return text;
  return titles.get(posix.normalize(posix.join(posix.dirname(from), pathPart))) ?? text;
}
const titles = new Map();

const HTML_OK = /^(<(https?|mailto):|<\/?(img|br|kbd|sup|sub|details|summary|a|picture|source|div|p|span)\b)/i;

/** Rewrites links outside code: inline links, images, reference definitions, <img src>; escapes stray tags. */
function rewriteInline(text, from) {
  // Code spans stay verbatim: set them aside (link text may hold one), rewrite the rest, put them back.
  const spans = [];
  const held = text.replace(/`+[^`]*`+/g, (m) => `\u0000${spans.push(m) - 1}\u0000`);
  return held
    .replace(/(!?)\[([^\]]*)\]\(([^)\s]+)((?:\s+"[^"]*")?\))/g, (_, bang, text, t, b) =>
      `${bang}[${bang ? text : linkText(text, t, from)}](${rewriteTarget(t, from)}${b}`)
    .replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/gi, (_, a, t, b) => a + rewriteTarget(t, from) + b)
    .replace(/<(?=\/?[a-z][^>]*>)/gi, (m, offset, s) => (HTML_OK.test(s.slice(offset)) ? m : '&lt;'))
    .replace(/\u0000(\d+)\u0000/g, (_, i) => spans[Number(i)]);
}

function convert(source, from) {
  const lines = source.split('\n');
  let fence = null;
  let title = null;
  const out = [];
  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (fenceMatch && fenceMatch[1][0] === fence[0] && fenceMatch[1].length >= fence.length) fence = null;
      out.push(line);
      continue;
    }
    if (fenceMatch) {
      fence = fenceMatch[1];
      out.push(line);
      continue;
    }
    if (title === null && /^# /.test(line)) {
      title = line.slice(2).trim();
      continue;
    }
    const def = line.match(/^(\s*\[[^\]]+\]:\s*)(\S+)(.*)$/);
    out.push(def ? def[1] + rewriteTarget(def[2], from) + def[3] : rewriteInline(line, from));
  }
  return { title: title ?? posix.basename(from, '.md'), body: out.join('\n').replace(/^\s+/, '') };
}

/** The first paragraph's first sentence, as plain text. */
function firstSentence(body) {
  const para = body
    .split(/\n\s*\n/)
    .find((b) => b.trim() && !/^\s*(#|```|\||-|\d+\.|<)/.test(b));
  if (!para) return '';
  const text = plain(para.replace(/\n/g, ' '));
  const sentences = text.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [text];
  // A greeting is not a summary: skip a short first sentence when there is another.
  return (sentences[0].length < 32 && sentences[1] ? sentences[1] : sentences[0]).trim();
}

const plain = (s) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_]{1,2}([^*_]+)[*_]{1,2}/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

/** The order and one-line summaries an index page gives its section: list items and table rows. */
function indexEntries(source, from) {
  const entries = [];
  // A list item's wrapped lines belong to it.
  const lines = source.replace(/\n[ \t]+(?![-*]\s|\d+\.\s)(?=\S)/g, ' ').split('\n');
  for (const line of lines) {
    const item = line.match(/^\s*(?:[-*]|\d+\.)\s+\[([^\]]+)\]\(([^)#\s]+)[^)]*\)\s*:\s*(.*)$/);
    const row = line.match(/^\|\s*\[([^\]]+)\]\(([^)#\s]+)[^)]*\)\s*\|\s*(.+?)\s*\|\s*$/);
    const m = item ?? row;
    if (!m) continue;
    const p = posix.normalize(posix.join(posix.dirname(from), m[2]));
    if (!pages.has(p)) continue;
    let summary = plain(m[3]).replace(/\s*\.$/, '');
    if (summary) summary = summary[0].toUpperCase() + summary.slice(1);
    entries.push({ path: p, summary });
  }
  return entries;
}

const lastUpdated = (p) => git(['log', '-1', '--format=%cs', ref, '--', p]).toString().trim();

// Write the pages.
for (const entry of readdirSync(contentDir, { withFileTypes: true })) {
  if (entry.name !== 'index.mdx') rmSync(join(contentDir, entry.name), { recursive: true, force: true });
}
rmSync(mediaDir, { recursive: true, force: true });

for (const p of pages.keys()) {
  const h1 = show(p).toString().match(/^# (.+)$/m);
  if (h1) titles.set(p, h1[1].trim());
}

const docs = new Map();
for (const [p, slug] of pages) {
  const source = show(p).toString();
  const { title, body } = convert(source, p);
  docs.set(p, { slug, title, body, source, summary: firstSentence(body) });
}
for (const [p, doc] of docs) {
  if (!p.endsWith('README.md')) continue;
  for (const { path, summary } of indexEntries(doc.source, p)) if (summary) docs.get(path).summary = summary;
}

for (const [p, doc] of docs) {
  const updated = (doc.updated = lastUpdated(p));
  const fm = [
    '---',
    `title: ${JSON.stringify(doc.title)}`,
    doc.summary && `description: ${JSON.stringify(doc.summary)}`,
    `editUrl: ${JSON.stringify(`${GITHUB_URL}/edit/${EDIT_BRANCH}/${p}`)}`,
    updated && `lastUpdated: ${updated}`,
    '---',
  ].filter(Boolean);
  const file = join(contentDir, doc.slug ? `${doc.slug}.md` : 'index.md');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${fm.join('\n')}\n\n${doc.body}`);
}

for (const p of media) {
  const file = join(mediaDir, p.slice('docs/'.length));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, show(p));
}

// The navigation: three audiences, each in its index page's own order, then anything the index leaves out.
function section(indexPath, prefix) {
  const index = docs.get(indexPath);
  const listed = indexEntries(index.source, indexPath).map((e) => e.path);
  const rest = [...pages.keys()]
    .filter((p) => p.startsWith(prefix) && p !== indexPath && !listed.includes(p))
    .sort();
  return [indexPath, ...new Set([...listed, ...rest])].filter((p) => docs.has(p));
}
const item = (p, label) => ({
  path: p,
  updated: docs.get(p).updated,
  slug: docs.get(p).slug,
  title: docs.get(p).title,
  label: label ?? docs.get(p).title,
  summary: docs.get(p).summary,
});

const apiPaths = section('docs/api/README.md', 'docs/api/');
const nav = [
  {
    id: 'use',
    label: 'Use it',
    summary: 'Reading, writing and organising mail in Eigenpost.',
    items: section('docs/guide/README.md', 'docs/guide/').map((p, i) => item(p, i === 0 ? 'Overview' : undefined)),
  },
  {
    id: 'host',
    label: 'Host it',
    summary: 'Installing and running Eigenpost, with a mail server of its own or for the mailboxes you have.',
    items: section('docs/hosting/README.md', 'docs/hosting/').map((p, i) => item(p, i === 0 ? 'Overview' : undefined)),
  },
  {
    id: 'build',
    label: 'Build on it',
    summary: 'The REST API, MCP, how the code works, and how to contribute.',
    items: [
      item(apiPaths[0], 'API overview'),
      ...apiPaths.slice(1).map((p) => item(p)),
      ...['docs/architecture.md', 'docs/translating.md', 'CONTRIBUTING.md', 'SECURITY.md']
        .filter((p) => docs.has(p))
        .map((p) => item(p, { 'docs/architecture.md': 'Architecture', 'docs/translating.md': 'Translating', 'CONTRIBUTING.md': 'Contributing', 'SECURITY.md': 'Security policy' }[p])),
    ],
  },
];
const placed = new Set(nav.flatMap((s) => s.items.map((i) => i.slug)));
const unplaced = [...docs.values()].filter((d) => !placed.has(d.slug));
if (unplaced.length) nav[2].items.push(...unplaced.map((d) => ({ slug: d.slug, title: d.title, label: d.title, summary: d.summary })));

mkdirSync(generatedDir, { recursive: true });
writeFileSync(
  join(generatedDir, 'nav.json'),
  `${JSON.stringify({ ref, commit, pages: docs.size, sections: nav }, null, 2)}\n`,
);

for (const w of warnings) console.warn(`sync: ${w}`);
console.log(`sync: ${docs.size} pages and ${media.length} images from ${WEBMAIL_PATH} at ${ref} (${commit})`);
