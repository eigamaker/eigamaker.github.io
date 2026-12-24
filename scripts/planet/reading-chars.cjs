// 結果ページに出る文字を言語ごとに集めて JSON で出す(subset-fonts.py が使う)
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '../..', f), 'utf8');
const data = new Function(['translations', 'result-translations', 'result-translations-id', 'result-details-en', 'result-details-id', 'result-translations-fallback', 'travel-stories', 'travel-results']
  .map(f => read(`js/${f}.js`)).join('\n') + ';return { translations, resultTranslations }')();
const all = o => typeof o === 'string' ? o : o && typeof o === 'object' ? Object.values(o).map(all).join('') : '';
const out = {};
for (const lang of ['ja', 'ko', 'zh', 'zh_hant', 'ar', 'hi', 'fr', 'es', 'pt', 'de', 'it', 'id']) {
  // 日本語の名前や紹介は計算のファイルの中にある。相性診断のページの文も足す
  const text = read(`js/reading/${lang}.js`) + all(data.translations[lang]) + all((data.resultTranslations[lang] || {}).mbti) + (lang === 'ja' ? ['profilecode', 'four-indicator', 'sixteen-factor', 'disc'].map(n => read(`js/calculators/${n}-calculator.js`)).join('') + read('assets/js/compat-translations.js') + read('assets/js/compat-engine.js') + read('compatibility/index.html') : '');
  out[lang] = [...new Set(text)].filter(c => c > ' ').join('');
}
console.log(JSON.stringify(out));
