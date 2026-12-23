// Insert type-to-type sections into the MBTI type pages of every language:
//   ja: "似ているタイプとの違い" + "相性のよいタイプ" before the FAQ
//       (scripts/content/ja/type-relations.mjs)
//   en: "Similar types" + "Good matches" before the FAQ
//       (scripts/content/en/type-relations.mjs)
//   de, es, fr, pt, it, ko, zh, zh_hant, id, hi, ar (travel-story pages):
//       compact "similar types" + "good matches" before the start button
//       (scripts/content/type-relations-i18n.mjs)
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
import { EN_TYPE_NAMES, EN_COMPARISONS, EN_MATCHES } from './content/en/type-relations.mjs';
import { I18N } from './content/type-relations-i18n.mjs';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const CHECK = process.argv.includes('--check');
const START = '<!-- pc:relations -->';
const END = '<!-- /pc:relations -->';
const IND = '      ';

const TYPES = Object.keys(JA_TYPE_NAMES);
const link = (code) => `<a href="/ja/mbti/${code.toLowerCase()}/">${code}（${JA_TYPE_NAMES[code]}）</a>`;
const render = (text) => text.replace(/\{\{([A-Z]{4})\}\}/g, (_, c) => {
  if (!JA_TYPE_NAMES[c]) throw new Error(`unknown type in placeholder: ${c}`);
  return link(c);
});

function blockJa(type) {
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

// ---------------------------------------------------------------- en ----
const EIND = '            ';
const enLink = (code) => `<a href="/en/mbti/${code.toLowerCase()}/">${code} (${EN_TYPE_NAMES[code]})</a>`;
const enRender = (text) => text.replace(/\{\{([A-Z]{4})\}\}/g, (_, c) => enLink(c));
function blockEn(type) {
  const lines = [
    START,
    `${EIND}<div class="section">`,
    `${EIND}    <h2>${type} vs. Similar Types</h2>`,
    ...EN_COMPARISONS[type].flatMap(([other, text]) => [
      `${EIND}    <h3>${type} vs. ${other}</h3>`,
      `${EIND}    <p>${enRender(text)}</p>`,
    ]),
    `${EIND}</div>`,
    `${EIND}<div class="section">`,
    `${EIND}    <h2>Good Matches for ${type}</h2>`,
    `${EIND}    <p>Compatibility is never decided by type alone, but ${type}s are often said to complement these types:</p>`,
    `${EIND}    <ul>`,
    ...EN_MATCHES[type].map(([other, text]) => `${EIND}        <li>${enLink(other)}: ${text}</li>`),
    `${EIND}    </ul>`,
    `${EIND}    <p>See how you really match with the <a href="/compatibility/">compatibility test</a> you can take together.</p>`,
    `${EIND}</div>`,
    `${EIND}${END}`,
  ];
  return lines.join('\n');
}

// ------------------------------------------------------- other languages ----
const AXES = [['E', 'I', 'EI'], ['T', 'F', 'TF'], ['J', 'P', 'JP']];
function axisSentence(lang, a, b, aLinked, bLinked) {
  const i = [...a].findIndex((ch, k) => ch !== b[k]);
  const ax = AXES.find(([x, y]) => (a[i] === x && b[i] === y) || (a[i] === y && b[i] === x));
  if (!ax) throw new Error(`no axis template for ${a}/${b}`);
  const [x, y, key] = ax;
  const map = { [a[i]]: aLinked, [b[i]]: bLinked };
  return I18N[lang][key].replace(`{${x}}`, map[x]).replace(`{${y}}`, map[y]);
}
function blockI18n(lang, type) {
  const t = I18N[lang];
  const l = (code) => `<a href="/${lang}/mbti/${code.toLowerCase()}/">${code}</a>`;
  const list = JA_MATCHES[type].map(([o]) => l(o)).join(t.and);
  const lines = [
    START,
    `    <h2>${t.similar}</h2>`,
    ...JA_COMPARISONS[type].map(([other]) => `    <p>${axisSentence(lang, type, other, type, l(other))}</p>`),
    `    <h2>${t.matches}</h2>`,
    `    <p>${t.matchLine.replace('{A}', type).replace('{LIST}', list)}</p>`,
    `    <p>${t.compat.replace('{LINK}', '<a href="/compatibility/">').replace('{/LINK}', '</a>')}</p>`,
    `    ${END}`,
  ];
  return lines.join('\n');
}

// ----------------------------------------------------------------- run ----
const JOBS = [
  { lang: 'ja', block: blockJa, anchor: /(\n\s*)(<div class="section">\s*<h2>よくある質問<\/h2>)/, indent: IND },
  { lang: 'en', block: blockEn, anchor: /(\n\s*)(<div class="section">\s*<h2>Frequently Asked Questions<\/h2>)/, indent: EIND },
  ...Object.keys(I18N).map((lang) => ({ lang, block: (type) => blockI18n(lang, type), anchor: /(\n\s*)(<a class="start")/, indent: '    ' })),
];

let changed = 0;
const problems = [];
for (const job of JOBS) {
  for (const type of TYPES) {
    const file = join(ROOT, job.lang, 'mbti', type.toLowerCase(), 'index.html');
    let html;
    try { html = readFileSync(file, 'utf8'); } catch { problems.push(`${job.lang}/${type}: page missing`); continue; }
    let next;
    if (html.includes(START)) {
      next = html.replace(new RegExp(`${START}[\\s\\S]*?${END}`), job.block(type));
    } else {
      if (!job.anchor.test(html)) { problems.push(`${job.lang}/${type}: insertion point not found`); continue; }
      next = html.replace(job.anchor, (_, ws, at) => `\n${job.indent}${job.block(type)}${ws}${at}`);
    }
    if (next !== html) {
      changed++;
      if (!CHECK) writeFileSync(file, next);
    }
  }
}
for (const p of problems) console.error('type-relations: ' + p);
if (CHECK && (changed || problems.length)) {
  console.error(`type-relations: ${changed} page(s) out of sync — run node scripts/inject-type-relations.mjs`);
  process.exit(1);
}
console.log(`type-relations: ${changed} page(s) ${CHECK ? 'out of sync' : 'updated'}, ${problems.length} problem(s)`);
if (problems.length) process.exit(1);
