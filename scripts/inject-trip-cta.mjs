// タイプの解説ページ(13言語 × 16タイプ)の、最初の説明のすぐ下に、トップページの旅への案内を入れる。
// ページ末尾の「診断をはじめる」も、行き先をトップページにそろえる。
// 何度実行しても同じ結果になる。解説ページを作り直したあとに実行する。
//   node scripts/inject-trip-cta.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
import { CTA } from './content/trip-cta-i18n.mjs';

const root = new URL('../', import.meta.url);
const CHECK = process.argv.includes('--check');
const TYPES = ['intj', 'intp', 'entj', 'entp', 'infj', 'infp', 'enfj', 'enfp', 'istj', 'isfj', 'estj', 'esfj', 'istp', 'isfp', 'estp', 'esfp'];
const BLOCK = /\n?[ \t]*<!-- pc:trip-cta -->[\s\S]*?<!-- \/pc:trip-cta -->/g;
const CSS = '<link rel="stylesheet" href="/assets/css/trip-cta.css">';
let changed = 0;

for (const [lang, [title, text, button]] of Object.entries(CTA)) for (const type of TYPES) {
  const file = new URL(`${lang}/mbti/${type}/index.html`, root);
  const before = readFileSync(file, 'utf8');
  const track = at => `onclick="if(window.pcTrack)pcTrack('type_page_cta_clicked',{type:'${type}',position:'${at}'})"`;
  const card = `
<!-- pc:trip-cta -->
<aside class="trip-cta"><img src="/assets/planet/img/${type}.webp" alt="" width="150" height="150">
<div><p class="trip-cta-title">${title.replace('{T}', type.toUpperCase())}</p><p>${text}</p><a href="/${lang}/" ${track('top')}>${button}</a></div></aside>
<!-- /pc:trip-cta -->`;
  let html = before.replace(BLOCK, '').replace('\n  ' + CSS, '');
  // 日英は「概要」の章の中、ほかの言語は見出しの下の紹介文の、最初の段落のうしろ
  const from = html.search(/<h2>|<section class="story">/);
  const at = html.indexOf('</p>', html[from + 1] === 's' ? html.indexOf('</h1>', from) : from) + 4;
  if (from < 0 || at < 4) throw new Error(`${lang}/${type}: 入れる場所が見つからない`);
  html = html.slice(0, at) + card + html.slice(at);
  html = html.replace('</head>', '  ' + CSS + '\n</head>');
  html = html.replace(/href="\/test\.html(?:\?lang=\w+)?"(?: onclick="if\(window\.pcTrack\)[^"]*")?/g, `href="/${lang}/" ${track('page')}`);
  if (html === before) continue;
  changed++;
  if (!CHECK) writeFileSync(file, html);
}
if (CHECK && changed) { console.error(`${changed} ページが古い。node scripts/inject-trip-cta.mjs を実行してください`); process.exit(1); }
console.log(CHECK ? 'trip-cta OK' : `${changed} ページを更新`);
