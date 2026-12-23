// Inject contextual internal links into en/ja content pages from a data file.
//
// Source of truth: scripts/internal-links.json
//   { "links": [ { "id": "IL-2026-12-23-1", "source": "/ja/mbti/infj/",
//                  "anchor": "ENFJ", "target": "/ja/mbti/enfj/" } ] }
//
// For each page the script first removes every link it injected earlier
// (<a ... data-pc-ilink="…">text</a> → text), then links the first eligible
// occurrence of each anchor. So it is idempotent, survives regenerating pages
// (run it after generate-type-pages.mjs and inject-head.mjs), and deleting an
// entry from the JSON and re-running removes that link.
//
// Eligible text: inside <p> or <li> in <body>, but never inside a, h1–h6,
// header, nav, footer, button, label, script, style, or the first <p> of the
// page content (the intro). English anchors match case-insensitively on word
// boundaries; other text matches exactly.
//
// Limits enforced: ≤5 injected links per source page, one link per target per
// page, no self links, target must exist as a file.
//
// Usage:
//   node scripts/inject-internal-links.mjs          apply
//   node scripts/inject-internal-links.mjs --check  exit 1 if pages are out of
//                                                   sync or an entry can't be placed

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const DATA = join(ROOT, 'scripts', 'internal-links.json');
const CHECK = process.argv.includes('--check');
const MAX_PER_PAGE = 5;

const BLOCKED = new Set(['a', 'strong', 'b', 'summary', 'th', 'dt', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'nav', 'footer', 'button', 'label', 'script', 'style', 'title', 'head', 'select', 'option', 'textarea']);
const ALLOWED = new Set(['p', 'li']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

function urlToFile(url) {
  const p = url.replace(/^https?:\/\/[^/]+/, '').replace(/^\//, '').split(/[?#]/)[0];
  if (p === '' || p.endsWith('/')) return join(ROOT, p, 'index.html');
  return join(ROOT, p);
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

export function stripInjected(html) {
  return html.replace(/<a [^>]*data-pc-ilink="[^"]*"[^>]*>([\s\S]*?)<\/a>/g, '$1');
}

function anchorRegex(anchor) {
  const esc = anchor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return /^[\x00-\x7F]+$/.test(anchor) ? new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, 'i') : new RegExp(esc);
}

/**
 * Walk the HTML and call visit(text, index) for each eligible text segment.
 * Returns the token array so callers can rewrite segments in place.
 */
export function eligibleSegments(html) {
  const tokens = html.split(/(<!--[\s\S]*?-->|<[^>]+>)/);
  const stack = [];
  let inBody = false;
  let firstPSeen = false;
  let inFirstP = false;
  const segs = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (!t) continue;
    if (t.startsWith('<!--')) continue;
    if (t.startsWith('<')) {
      const m = t.match(/^<\/?\s*([a-zA-Z0-9]+)/);
      if (!m) continue;
      const name = m[1].toLowerCase();
      if (name === 'body') inBody = !t.startsWith('</');
      if (t.startsWith('</')) {
        const idx = stack.lastIndexOf(name);
        if (idx !== -1) stack.length = idx;
        if (name === 'p' && inFirstP) inFirstP = false;
      } else if (!VOID.has(name) && !t.endsWith('/>')) {
        stack.push(name);
        if (name === 'p' && inBody && !stack.some((s) => BLOCKED.has(s)) && !firstPSeen) {
          firstPSeen = true;
          inFirstP = true;
        }
      }
      continue;
    }
    if (!inBody || inFirstP) continue;
    if (stack.some((s) => BLOCKED.has(s))) continue;
    if (!stack.some((s) => ALLOWED.has(s))) continue;
    segs.push(i);
  }
  return { tokens, segs };
}

export function findAnchor(html, anchor) {
  const { tokens, segs } = eligibleSegments(html);
  const re = anchorRegex(anchor);
  for (const i of segs) {
    const m = tokens[i].match(re);
    if (m) return { tokens, i, index: m.index, text: m[0] };
  }
  return null;
}

function applyToPage(html, entries, problems) {
  let out = stripInjected(html);
  const seenTargets = new Set();
  let count = 0;
  for (const e of entries) {
    if (count >= MAX_PER_PAGE) { problems.push(`${e.id}: more than ${MAX_PER_PAGE} links on ${e.source}`); continue; }
    if (seenTargets.has(e.target)) { problems.push(`${e.id}: duplicate target ${e.target} on ${e.source}`); continue; }
    const hit = findAnchor(out, e.anchor);
    if (!hit) { problems.push(`${e.id}: anchor "${e.anchor}" not found in eligible text of ${e.source}`); continue; }
    const { tokens, i, index, text } = hit;
    const seg = tokens[i];
    tokens[i] = seg.slice(0, index) + `<a href="${escapeHtml(e.target)}" data-pc-ilink="${escapeHtml(e.id)}">${text}</a>` + seg.slice(index + text.length);
    out = tokens.join('');
    seenTargets.add(e.target);
    count++;
  }
  return out;
}

function main() {
  const data = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : { links: [] };
  const problems = [];
  const bySource = new Map();
  for (const e of data.links || []) {
    if (!e.id || !e.source || !e.anchor || !e.target) { problems.push(`invalid entry: ${JSON.stringify(e)}`); continue; }
    if (!/^\/(en|ja)\//.test(e.source) || !/^\/(en|ja)\//.test(e.target)) { problems.push(`${e.id}: only /en/ and /ja/ pages are supported`); continue; }
    if (e.source.split('/')[1] !== e.target.split('/')[1]) { problems.push(`${e.id}: source and target must be the same language`); continue; }
    if (e.source === e.target) { problems.push(`${e.id}: self link`); continue; }
    if (!existsSync(urlToFile(e.source))) { problems.push(`${e.id}: source file missing for ${e.source}`); continue; }
    if (!existsSync(urlToFile(e.target))) { problems.push(`${e.id}: target file missing for ${e.target}`); continue; }
    if (!bySource.has(e.source)) bySource.set(e.source, []);
    bySource.get(e.source).push(e);
  }

  // Pages that currently carry injected links but have no entries any more
  // must be cleaned too, so scan every en/ja page referenced or previously
  // injected. Cheap approach: process sources in the data plus any page that
  // contains data-pc-ilink (found via the pages listed in previous runs).
  const pages = new Set(bySource.keys());
  for (const p of data.previouslyInjected || []) pages.add(p);

  let changed = 0;
  for (const src of pages) {
    const file = urlToFile(src);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    const next = applyToPage(html, bySource.get(src) || [], problems);
    if (next !== html) {
      changed++;
      if (!CHECK) writeFileSync(file, next);
    }
  }

  // Remember which pages hold injected links so removals are cleaned up later.
  const injected = [...bySource.keys()].sort();
  if (!CHECK && JSON.stringify(injected) !== JSON.stringify(data.previouslyInjected || [])) {
    data.previouslyInjected = injected;
    writeFileSync(DATA, JSON.stringify(data, null, 2) + '\n');
  }

  for (const p of problems) console.error('internal-links: ' + p);
  if (CHECK) {
    if (changed) console.error(`internal-links: ${changed} page(s) out of sync with scripts/internal-links.json — run node scripts/inject-internal-links.mjs`);
    if (changed || problems.length) process.exit(1);
    console.log(`internal-links: OK (${(data.links || []).length} links)`);
  } else {
    console.log(`internal-links: ${(data.links || []).length} links, ${changed} page(s) updated, ${problems.length} problem(s)`);
    if (problems.length) process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('inject-internal-links.mjs')) main();
