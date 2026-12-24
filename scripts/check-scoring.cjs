// 質問文と採点の対応を確かめる。質問・翻訳・採点表のどれかを変えたら実行する。
//   node scripts/check-scoring.cjs
const fs = require('fs'), path = require('path'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const load = (files, out, args = {}) => new Function(...Object.keys(args), files.map(read).join('\n') + `;return ${out}`)(...Object.values(args));
const { translations, parseCSV, isStarterQuestion } = load(['js/translations.js', 'js/questions-loader.js'], '{translations,parseCSV,isStarterQuestion}');
const COLUMN = { ja: '_ja', en: '', ko: '_ko', zh: '_zh_hans', zh_hant: '_zh_hant', es: '_es', fr: '_fr', pt: '_pt', ar: '_ar', hi: '_hi', de: '_de', it: '_it', id: '_id' };
const plain = s => s.replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim(); // 引用符の字形のちがいは問わない
const rows = parseCSV(read('questions_rows.csv')).filter(r => isStarterQuestion(r.starter) && +r.question_id >= 1 && +r.question_id <= 40);
assert.deepStrictEqual(rows.map(r => +r.question_id).sort((a, b) => a - b), Array.from({ length: 40 }, (_, i) => i + 1));
for (const r of rows) for (const [lang, col] of Object.entries(COLUMN))
  assert.strictEqual(plain(translations[lang]['question' + r.question_id]), plain(r['question_text' + col]), `${lang} question${r.question_id}: translations.js と CSV の文が違う`);

const { questions, Four, Factor, Disc, Own } = load(['js/questions.js', 'js/calculators/four-indicator-calculator.js', 'js/calculators/sixteen-factor-calculator.js', 'js/calculators/disc-calculator.js', 'js/calculators/profilecode-calculator.js'],
  '{questions:sharedQuestions,Four:FourIndicatorCalculator,Factor:SixteenFactorCalculator,Disc:DISCCalculator,Own:ProfilecodeCalculator}', { resultTranslations: undefined });
const answer = fn => questions.map(q => ({ questionId: q.id, value: fn(q.id) }));
const type = map => new Four().calculate(answer(id => map[id] || 0), questions).type;
// 質問文を読んで決めた、はっきりした人物の答え方(採点表とは別に手で書いたもの)
const PEOPLE = [
  ['人といるのが苦手で、静かで控えめ', { 1: 2, 25: 2, 4: -2, 21: -2, 23: -2 }, /^I/],
  ['初対面でも話しかけ、場を盛り上げる', { 1: -2, 25: -2, 4: 2, 21: 2, 33: 2 }, /^E/],
  ['細部に丁寧で、空想はしない', { 20: 2, 15: -2, 39: -2 }, /^.S/],
  ['抽象的な考えや空想が好き', { 15: 2, 39: 2, 20: -1 }, /^.N/],
  ['論理で分析し、自分で決める', { 16: 2, 32: 2, 8: -1, 13: -1 }, /^..T/],
  ['人の気持ちに気づき、共感する', { 8: 2, 13: 2, 17: 2, 9: 2, 16: -1 }, /^..F/],
  ['ルールを守り、基準を下げない', { 2: 2, 11: 2, 19: 2, 26: -2 }, /^...J/],
  ['変化が好きで、ルールにこだわらない', { 6: 2, 26: 2, 2: -2 }, /^...P/],
];
for (const [who, map, want] of PEOPLE) assert.match(type(map), want, who);
// すべて同じ答えでも、特定の軸に大きく寄らない
const same = new Four().calculate(answer(() => 2), questions).scores;
for (const [a, b] of ['EI', 'SN', 'TF', 'JP']) assert(Math.abs(same[a] - same[b]) < 0.01, `${a}/${b} の重みが偏っている`);
// 適当に答えても、16タイプと各診断のすべての結果が出る
let seed = 1; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const seen = {}, count = (k, v) => ((seen[k] ??= {})[v] = (seen[k][v] || 0) + 1);
for (let i = 0; i < 5000; i++) {
  const a = answer(() => Math.floor(rand() * 5) - 2), own = new Own();
  own.getCareerTypes = own.getLearningTypes = () => ({});
  const r = own.calculateAll(a, questions);
  count('type', new Four().calculate(a, questions).type); count('disc', new Disc().calculate(a, questions).primaryStyle);
  count('career', r.career.type); count('learning', r.learning.type);
}
for (const [k, n] of [['type', 16], ['disc', 4], ['career', 8], ['learning', 6]]) assert.strictEqual(Object.keys(seen[k]).length, n, k);
new Factor().calculate(answer(() => 0), questions);
console.log('scoring OK', JSON.stringify(seen));
