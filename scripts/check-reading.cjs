// 結果ページの読み解きを確かめる。文章・採点表・reading.js のどれかを変えたら実行する。
//   node scripts/check-reading.cjs
const fs = require('fs'), path = require('path'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const LANGS = ['ja', 'en', 'ko', 'zh', 'zh_hant', 'fr', 'es', 'pt', 'de', 'it', 'id', 'hi', 'ar'];
const text = Object.fromEntries(LANGS.map(l => { const w = {}; new Function('window', read(`js/reading/${l}.js`))(w); return [l, w.READING]; }));
const shape = (o, at = '') => typeof o === 'string' ? [at] : Object.keys(o).sort().flatMap(k => shape(o[k], at + '.' + k));
const leaves = o => typeof o === 'string' ? [o] : Object.values(o).flatMap(leaves);
for (const l of LANGS) {
  assert.deepStrictEqual(shape(text[l]), shape(text.ja), `${l}: ja と項目がそろっていない`);
  assert(leaves(text[l]).every(s => s.trim()), `${l}: 空の文がある`);
  for (const [k, vars] of Object.entries({ sky: ['type'], near: ['a', 'b', 'type'], second: ['name'], more: ['type'], even: ['neutral'] }))
    for (const v of vars) assert(text[l].ui[k].includes(`{${v}}`), `${l}: ui.${k} に {${v}} がない`);
}
const load = (files, out) => new Function('module', files.map(read).join('\n') + `;return ${out}`)(undefined);
const { Reading, questions, Four, Disc } = load(['js/questions.js', 'js/calculators/four-indicator-calculator.js', 'js/calculators/disc-calculator.js', 'assets/js/reading.js'],
  '{Reading,questions:sharedQuestions,Four:FourIndicatorCalculator,Disc:DISCCalculator}');
assert.deepStrictEqual(Object.keys(text.ja.mix).sort(), Object.keys(Reading.MIX).sort(), '組み合わせの文と条件がそろっていない');
let seed = 7; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const seen = {}, few = [0, 0, 0, 0];
for (let i = 0; i < 6000; i++) {
  // 適当な答えではなく、人ごとに性格の傾きがある答えを作る
  const lean = {}, a = questions.map(q => {
    const f = q.mappings.sixteenFactor;
    lean[f.dimension] ??= rand() * 4 - 2;
    return { questionId: q.id, value: Math.max(-2, Math.min(2, Math.round(lean[f.dimension] * f.value + (rand() * 2 - 1)))) };
  });
  const r = Reading.read(a, new Four().calculate(a, questions).type);
  for (const x of r.axes) assert(x.at * (x.letter === x.pair[0] ? 1 : -1) > -1e-9, 'タイプが採点とちがう');
  const top = Object.entries(r.disc).sort((x, y) => y[1] - x[1]);
  if (top[0][1] > 0 && top[0][1] - top[1][1] > 1e-6) assert.strictEqual(top[0][0], new Disc().calculate(a, questions).primaryStyle, 'DISC が採点とちがう');
  few[r.mix.length]++;
  r.mix.forEach(m => { seen[m.id] = (seen[m.id] || 0) + 1; });
}
assert.deepStrictEqual(Object.keys(seen).sort(), Object.keys(Reading.MIX).sort(), '一度も出ない組み合わせがある');
console.log('OK', LANGS.length, '言語 / 組み合わせの数の内訳(0〜3):', few.join(' '), '\n', JSON.stringify(seen));
