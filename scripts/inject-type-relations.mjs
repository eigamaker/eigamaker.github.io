// Insert the "似ているタイプとの違い" and "相性のよいタイプ" sections into the
// 16 Japanese MBTI type pages (ja/mbti/{type}/index.html), right before the
// FAQ section. Content lives in scripts/content/ja/type-relations.mjs.
//
// Idempotent: the block sits between <!-- pc:relations --> markers and is
// replaced on every run. Run it after generate-type-pages.mjs / inject-head.mjs
// if pages are ever regenerated, and before inject-internal-links.mjs.
//
// Usage: node scripts/inject-type-relations.mjs [--check]

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JA_TYPE_NAMES, JA_COMPARISONS, JA_MATCHES } from './content/ja/type-relations.mjs';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const CHECK = process.argv.includes('--check');
const START = '<!-- pc:relations -->';
const END = '<!-- /pc:relations -->';
const IND = '      ';

const link = (code) => `<a href="/ja/mbti/${code.toLowerCase()}/">${code}（${JA_TYPE_NAMES[code]}）</a>`;
const render = (text) => text.replace(/\{\{([A-Z]{4})\}\}/g, (_, c) => {
  if (!JA_TYPE_NAMES[c]) throw new Error(`unknown type in placeholder: ${c}`);
  return link(c);
});

function block(type) {
  const cmp = JA_COMPARISONS[type];
  const matches = JA_MATCHES[type];
  if (!cmp || !matches) throw new Error(`missing content for ${type}`);
  const lines = [
    START,
    `${IND}<div class="section">`,
    `${IND}  <h2>${type}と似ているタイプとの違い</h2>`,
    ...cmp.flatMap(([other, text]) => [
      `${IND}  <h3>${type}と${other}の違い</h3>`,
      `${IND}  <p>${render(text)}</p>`,
    ]),
    `${IND}</div>`,
    `${IND}<div class="section">`,
    `${IND}  <h2>${type}と相性のよいタイプ</h2>`,
    `${IND}  <p>相性はタイプの組み合わせだけで決まるものではありませんが、${type}は次のタイプと補い合いやすいと言われます。</p>`,
    `${IND}  <ul>`,
    ...matches.map(([other, text]) => `${IND}    <li>${link(other)}：${text}</li>`),
    `${IND}  </ul>`,
    `${IND}  <p>実際の相性は、相手と一緒に受けられる<a href="/compatibility/">相性診断</a>で確かめられます。</p>`,
    `${IND}</div>`,
    `${IND}${END}`,
  ];
  return lines.join('\n');
}

let changed = 0;
const problems = [];
for (const type of Object.keys(JA_TYPE_NAMES)) {
  const file = join(ROOT, 'ja', 'mbti', type.toLowerCase(), 'index.html');
  const html = readFileSync(file, 'utf8');
  let next;
  if (html.includes(START)) {
    next = html.replace(new RegExp(`${START}[\\s\\S]*?${END}`), block(type));
  } else {
    const anchor = /(\n\s*)(<div class="section">\s*<h2>よくある質問<\/h2>)/;
    if (!anchor.test(html)) { problems.push(`${type}: FAQ section not found`); continue; }
    next = html.replace(anchor, (_, ws, faq) => `\n${IND}${block(type)}${ws}${faq}`);
  }
  if (next !== html) {
    changed++;
    if (!CHECK) writeFileSync(file, next);
  }
}
for (const p of problems) console.error('type-relations: ' + p);
if (CHECK && (changed || problems.length)) {
  console.error(`type-relations: ${changed} page(s) out of sync — run node scripts/inject-type-relations.mjs`);
  process.exit(1);
}
console.log(`type-relations: ${changed} page(s) ${CHECK ? 'out of sync' : 'updated'}, ${problems.length} problem(s)`);
if (problems.length) process.exit(1);
