// 13言語のトップページを書き出す。文言は日英が scripts/planet/home-content.mjs、ほかの11言語が home-i18n.mjs。
// <head> の title・description・canonical・pc:head はいまのファイルの内容をそのまま残し、
// <body> だけを作り直す。何度実行しても同じ結果になる。
//   node scripts/generate-home.mjs && python3 scripts/planet/subset-fonts.py
import { readFileSync, writeFileSync } from 'node:fs';
import main from './planet/home-content.mjs';
import i18n from './planet/home-i18n.mjs';
import { faces } from './planet/fonts.mjs';

const content = { ...main, ...i18n };
const ROOT = new URL('../', import.meta.url);
const IMG = '/assets/planet/img/';
const GROUPS = [['intj', 'intp', 'entj', 'entp'], ['infj', 'infp', 'enfj', 'enfp'], ['istj', 'isfj', 'estj', 'esfj'], ['istp', 'isfp', 'estp', 'esfp']];
const LANGS = { en: 'English', ja: '日本語', ko: '한국어', zh: '简体中文', zh_hant: '繁體中文', fr: 'Français', es: 'Español', de: 'Deutsch', pt: 'Português', it: 'Italiano', id: 'Bahasa Indonesia', hi: 'हिन्दी', ar: 'العربية' };
const tag = lang => lang === 'zh_hant' ? 'zh-Hant' : lang;
const map = (a, f, s = '') => a.map(f).join(s);

for (const [lang, c] of Object.entries(content)) {
  const url = t => `/${lang}/mbti/${t}/`, TEST = `/test.html?lang=${lang}`, COMPAT = `/compatibility/?lang=${lang}`;
  const [ql, qr] = c.quote;
  const who = Object.fromEntries(c.stops.flatMap(s => s[3]).map(([id, name, line]) => [id, { name, line }]));
  const names = Object.fromEntries(Object.entries(who).map(([k, v]) => [k, v.name]));
  const options = sel => map(GROUPS.flat(), id => `<option value="${id}"${id === sel ? ' selected' : ''}>${id.toUpperCase()} ${who[id].name}</option>`);
  const question = q => q ? `
    <fieldset data-axis="${q[0]}"><legend>${q[1]}</legend>${map(q.slice(2), ([v, t]) => `<label><input type="radio" name="${q[0]}" value="${v}"><span>${t}</span></label>`)}</fieldset>` : '';
  const stops = map(c.stops, ([time, place, line, cast, q], i) => `
<section class="stop" id="stop${i + 1}" data-pos="${i + 1}">
  <div class="card">
    <p class="time">${time}</p>
    <h2>${place}</h2>
    <p>${line}</p>
    <ul>${map(cast, ([id, name, , about]) => `
      <li><a href="${url(id)}"><img src="${IMG}${id}.webp" alt="" width="64" height="64" loading="lazy"><span><b>${id.toUpperCase()}<small>${name}</small></b>${about}</span></a></li>`)}
    </ul>${question(q)}
  </div>
  ${map(cast, ([id, , say]) => `<a class="say" data-t="${id}" href="${url(id)}">${say}</a>`, '\n  ')}
</section>`);
  const dex = map(GROUPS, (ids, i) => `
  <div class="row"><h3>${c.types.groups[i]}</h3><ul>${map(ids, id => `
    <li><a href="${url(id)}"><img src="${IMG}${id}.webp" alt="${c.types.alt.replace('{t}', id.toUpperCase())}" width="220" height="220" loading="lazy"><b>${id.toUpperCase()}</b><span>${who[id].name}</span><em>${ql}${who[id].line}${qr}</em></a></li>`)}
  </ul></div>`);
  const strings = JSON.stringify({ lang, rtl: c.rtl, names, signs: c.signs, ...c.strings }).replace(/</g, '\\u003c');

  const body = `<body style="--hero:url(${IMG}hero-${lang}.webp);--hero-m:url(${IMG}hero-${lang}-m.webp)">
<canvas id="world" aria-hidden="true"></canvas>
<header>
  <a class="brand" href="/${lang}/"><svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="22" r="13" fill="#86cc6d"/><path d="M8 27a13 13 0 0 0 24 0c-6-5-18-5-24 0" fill="#3aa5ea"/><rect x="13" y="4" width="12" height="9" rx="3" fill="#e8432e"/><path d="M15 6.500h8v3h-8z" fill="#fff"/></svg>Profilecode</a>
  <nav aria-label="${c.navLabel}"><a href="#types">${c.nav[0]}</a><a href="/${lang}/mbti/">MBTI</a><a href="/${lang}/enneagram/">${c.nav[2]}</a><a href="#futari">${c.nav[1]}</a></nav>
  <a class="lang" href="/${c.other[0]}/" lang="${c.other[0]}">${c.other[1]}</a>
  <a class="btn small" href="${TEST}">${c.test}</a>
</header>
<main>
<div id="trip">
<section class="hero" data-pos="0">
  <div>
    <h1>${c.h1}</h1>
    <p>${c.lead}</p>
    <p class="go"><a class="btn" href="#stop1">${c.go}</a><a class="txt" href="${TEST}">${c.direct}</a></p>
  </div>
</section>
${stops}
<section class="finale" id="hoshizora" data-pos="9">
  <div>
    <h2>${c.finale.h2}</h2>
    <svg id="sky" viewBox="0 0 640 190" role="img" aria-label="${c.finale.sky}"></svg>
    <div id="result" aria-live="polite"><p>${c.finale.empty}</p></div>
    <p class="go"><a class="btn" href="${TEST}">${c.finale.cta}</a><button class="txt" id="again" type="button">${c.finale.again}</button></p>
  </div>
</section>
</div>
<section id="types"><div class="wrap">
  <h2>${c.types.h2}</h2>
  <p>${c.types.p}</p>${dex}
</div></section>
<section id="futari"><div class="wrap">
  <div><h2>${c.pair.h2}</h2>
  <p>${c.pair.p}</p>
  <div class="pick"><label for="pa">${c.pair.me}</label><select id="pa">${options('infp')}</select><label for="pb">${c.pair.you}</label><select id="pb">${options('entj')}</select></div>
  <p class="go"><a class="btn" href="${COMPAT}">${c.pair.cta}</a></p></div>
  <div class="pair"><div class="duo"><img id="ia" src="${IMG}infp.webp" alt="INFP" width="260" height="260" loading="lazy"><img id="ib" src="${IMG}entj.webp" alt="ENTJ" width="260" height="260" loading="lazy"></div><ul id="axes"></ul></div>
</div></section>
<section id="ame"><div class="wrap">
  <h2>${c.rain.h2}</h2>
  <p>${c.rain.p}</p>
  <div class="ans">${map(c.rain.a, ([q, a]) => `
    <details><summary>${q}</summary><p>${a}</p></details>`)}
  </div>
  <p>${c.rain.end}</p>
</div></section>
<section id="shikumi"><div class="wrap">
  <div><h2>${c.how.h2}</h2>
  <p>${c.how.p}</p>
  <p class="go"><a class="btn" href="${TEST}">${c.how.cta}</a>${c.how.more ? `<a class="txt" href="/${lang}/16-personality-test/">${c.how.more}</a>` : ''}</p></div>
  <dl>${map(c.how.dl, ([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`)}</dl>
</div></section>
</main>
<footer>
  <div><b>Profilecode</b><nav aria-label="${c.footLabel}">
    <a href="/${lang}/mbti/">MBTI</a>
    <a href="/${lang}/enneagram/">${c.nav[2]}</a>
    <a href="${COMPAT}">${c.foot[0]}</a>
    <a href="/privacy-policy.html">${c.foot[1]}</a>
    <a href="/eula.html">${c.foot[2]}</a>
    <a href="/contact.html">${c.foot[3]}</a>
    <a href="${c.appStore || 'https://apps.apple.com/jp/app/profilecode-codes/id6747016000'}">App Store</a>
    <a href="https://play.google.com/store/apps/details?id=com.profilecode.profilecode">Google Play</a>
  </nav></div>
  <nav class="langs" aria-label="${c.langLabel}">${map(Object.entries(LANGS), ([k, n]) => `<a href="/${k}/" lang="${tag(k)}">${n}</a>`)}</nav>
</footer>
<script type="application/json" id="strings">${strings}</script>
<script type="module" src="/assets/planet/home.js"></script>
</body>
</html>
`;
  const file = new URL(`${lang}/index.html`, ROOT), old = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  let head = old.slice(0, old.indexOf('</head>'))
    .replace(/[ \t]*<link rel="stylesheet" href="\/assets\/css\/home\.css">\n/, '')
    .replace(/[ \t]*<script defer src="\/assets\/js\/home\.js"><\/script>\n/, '')
    .replace('generate-travel-pages.mjs', 'generate-home.mjs')
    .replace(/[ \t]*<!-- hreflang -->\n/, '').replace(/[ \t]*<link rel="alternate" hreflang=.*\n/g, '')
    .replace(/[ \t]*<!-- planet -->[\s\S]*?<!-- \/planet -->\n/, '');
  const og = !c.title ? '' : `
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://profilecode.codes/${lang}/">
  <meta property="og:title" content="${c.title} | Profilecode">
  <meta property="og:description" content="${c.description}">`;
  const alternates = map([...Object.keys(LANGS), 'x-default'], k => `
  <link rel="alternate" hreflang="${tag(k)}" href="https://profilecode.codes/${k === 'x-default' ? 'en' : k}/">`);
  const own = faces[lang] ? `
  <style>${map(faces[lang], f => `@font-face{font-family:Maru;src:url(${f.url}) format("woff2");font-weight:${f.weight};font-display:swap;unicode-range:${f.range}}`)}</style>` : '';
  const first = faces[lang] ? faces[lang].at(-1).url : `/assets/planet/font/maru-900-${lang === 'ja' ? 'ja' : 'latin'}.woff2`;
  // theme-color は最初に書かれたものが使われるので、pc:head より前に置く
  head = head.replace(/[ \t]*<!-- pc:head v1 -->/, m => `  <!-- planet -->${alternates}${og}
  <meta name="theme-color" content="#4db5f0">
  <link rel="preload" as="image" href="${IMG}hero-${lang}.webp" media="(min-aspect-ratio: 95/100)" fetchpriority="high">
  <link rel="preload" as="image" href="${IMG}hero-${lang}-m.webp" media="not all and (min-aspect-ratio: 95/100)" fetchpriority="high">
  <link rel="preload" as="font" type="font/woff2" href="${first}" crossorigin>
  <link rel="stylesheet" href="/assets/planet/planet.css">${own}
  <!-- /planet -->
${m}`);
  writeFileSync(file, head + '</head>\n' + body);
  console.log(`${lang}/index.html`);
}
