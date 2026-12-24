// 共有質問データ（統一質問セット）
// 1つの質問セットで複数の診断タイプの結果を計算

// 質問セットのスキーマ版。質問の追加・削除・意味変更をしたら必ず上げること。
// 相性診断の共有リンク(#c=<v>....)がこの版数で検証される。
var QUESTIONS_VERSION = 1;

// 採点表。画面に出る質問文(questions_rows.csv のスターター40問、translations.js の question1〜40)と
// 必ず同じ番号・同じ内容で対応させること。値は [次元, 重み]。
// 重みがマイナスなら、「同意」するほどその次元が下がる(指標なら反対側に寄る)。
//   axis: 4指標。E/I なら + が E、- が I(S/N, T/F, J/P も同じ)
//   factor: 16因子 / disc: DISC / career: キャリア適性 / learning: 学習スタイル
// 4指標は、全部に「同意」しても片側に寄らないよう、軸ごとに + と - の重みの合計をそろえている。
var QUESTION_SCORING = {
  // 他人と一緒にいると居心地が悪く感じる
  1: { axis: ['E/I', -1.1], factor: ['warmth', -1], disc: ['I', -0.8] },
  // 定められたルールに従うことを好む
  2: { axis: ['J/P', 0.8], factor: ['rule_consciousness', 1], disc: ['C', 0.8], career: ['organizational', 1] },
  // 自分の意見をはっきりと伝えることが多い
  3: { axis: ['T/F', 0.6], factor: ['dominance', 1], disc: ['D', 1], career: ['organizational', 0.9] },
  // 新しい人に話しかけるのは簡単だと感じる
  4: { axis: ['E/I', 1], factor: ['social_boldness', 1], disc: ['I', 1], learning: ['auditory', 0.9] },
  // 集団の前で話すことに自信がある
  5: { axis: ['E/I', 0.6], factor: ['social_boldness', 1], disc: ['I', 1] },
  // 日常の変化にワクワクする
  6: { axis: ['J/P', -1.2], factor: ['openness_to_change', 1], career: ['growth', 1.1], learning: ['experiential', 0.9] },
  // 他人の意図には慎重である
  7: { axis: ['T/F', 0.5], factor: ['vigilance', 1], disc: ['C', 0.5] },
  // 他人の感情に共感しやすい
  8: { axis: ['T/F', -0.9], factor: ['warmth', 1], disc: ['S', 0.8], career: ['social', 0.8] },
  // 他人のニーズに敏感だ
  9: { axis: ['T/F', -0.8], factor: ['sensitivity', 1], disc: ['S', 1], career: ['social', 0.7] },
  // 自分の仕事に対してよく批判的になる
  10: { factor: ['apprehension', 1], disc: ['C', 0.7], career: ['analytical', 0.8] },
  // 定められたルールを破ると落ち着かない
  11: { axis: ['J/P', 0.8], factor: ['rule_consciousness', 1], disc: ['C', 0.7], career: ['stable', 1] },
  // 個人的なことは秘密にしておく
  12: { axis: ['E/I', -0.8], factor: ['privateness', 1] },
  // 共感を表現するのが得意だ
  13: { axis: ['T/F', -0.9], factor: ['warmth', 1], disc: ['S', 1], career: ['social', 0.8] },
  // 困難なときでも前向きでいられる
  14: { factor: ['emotional_stability', 1], disc: ['I', 0.6] },
  // 抽象的なアイデアを考えるのが好きだ
  15: { axis: ['S/N', -1], factor: ['abstractedness', 1], career: ['creative', 1], learning: ['reading', 0.9] },
  // 論理的に問題を分析する傾向がある
  16: { axis: ['T/F', 1.2], factor: ['reasoning', 1], disc: ['C', 1], career: ['analytical', 1.2], learning: ['reading', 0.9] },
  // 他人の感情の小さな変化によく気づく
  17: { axis: ['T/F', -0.7], factor: ['sensitivity', 1], disc: ['S', 0.8], career: ['social', 0.6], learning: ['visual', 0.9] },
  // 自分のことを秘密にしておくのが簡単だ
  18: { axis: ['E/I', -0.8], factor: ['privateness', 1] },
  // 常に高い基準を満たすよう努力している
  19: { axis: ['J/P', 0.8], factor: ['perfectionism', 1], disc: ['C', 1], career: ['organizational', 1], learning: ['practical', 0.9] },
  // 私は細部に注意を払い丁寧に物事を行う
  20: { axis: ['S/N', 1.6], factor: ['perfectionism', 1], disc: ['C', 1], career: ['analytical', 0.9], learning: ['practical', 0.9] },
  // 私は社交的な場に活気をもたらすことを楽しむ
  21: { axis: ['E/I', 1], factor: ['liveliness', 1], disc: ['I', 1] },
  // 人を信頼する前に慎重に見極める
  22: { axis: ['T/F', 0.6], factor: ['vigilance', 1], disc: ['C', 0.7], career: ['stable', 0.9] },
  // 私はグループで最初に自己紹介することが多い
  23: { axis: ['E/I', 0.9], factor: ['social_boldness', 1], disc: ['I', 1], learning: ['auditory', 0.9] },
  // 私は課題に一人で取り組むことをよく選ぶ
  24: { axis: ['E/I', -0.8], factor: ['self_reliance', 1], career: ['independent', 1.1] },
  // 私は社交の場では静かで控えめな傾向がある
  25: { axis: ['E/I', -1.2], factor: ['liveliness', -1], disc: ['S', 0.6] },
  // 必要に応じてルールを曲げることに抵抗はない
  26: { axis: ['J/P', -1.2], factor: ['rule_consciousness', -1], disc: ['D', 0.6], career: ['growth', 0.8] },
  // 私はストレスを効果的に管理できる
  27: { factor: ['tension', -1], disc: ['S', 0.7] },
  // 自分の考えを表現することに自信がある
  28: { axis: ['E/I', 0.4], factor: ['dominance', 1], disc: ['D', 1] },
  // 社交的な挑戦に取り組むのが好きだ
  29: { axis: ['E/I', 0.8], factor: ['social_boldness', 1], disc: ['D', 0.8], career: ['growth', 1], learning: ['experiential', 0.9] },
  // 私は芸術や音楽、文学に感動することが多い
  30: { axis: ['S/N', -0.4], factor: ['sensitivity', 1], career: ['creative', 0.9], learning: ['visual', 0.9] },
  // 私は社交の場でのプライバシーを大切にする
  31: { axis: ['E/I', -0.9], factor: ['privateness', 1] },
  // 私は意思決定において自立している
  32: { axis: ['T/F', 0.7], factor: ['self_reliance', 1], disc: ['D', 1], career: ['independent', 1.1] },
  // 私は活発な性格で知られている
  33: { axis: ['E/I', 0.9], factor: ['liveliness', 1], disc: ['I', 1] },
  // 私は将来について不安を感じることが多い
  34: { factor: ['apprehension', 1] },
  // 私は他人に主導権を任せる傾向がある
  35: { factor: ['dominance', -1], disc: ['D', -0.8] },
  // 他人に隠し事をするのは気が引ける
  36: { axis: ['T/F', -0.3], factor: ['privateness', -1], disc: ['S', 0.6] },
  // 私は自分の能力に自信がある
  37: { factor: ['apprehension', -1], disc: ['D', 1], career: ['independent', 0.7] },
  // 私は権威を尊重することに気をつけている
  38: { axis: ['S/N', 0.8], factor: ['rule_consciousness', 1], disc: ['S', 0.7], career: ['stable', 1] },
  // 私は仮のシナリオを想像するのが好きだ
  39: { axis: ['S/N', -1], factor: ['abstractedness', 1], career: ['creative', 1] },
  // 物事がうまくいかないと不安を感じることが多い
  40: { factor: ['tension', 1] }
};

// 質問データを取得する関数（多言語対応）
function getSharedQuestions() {
  const fallbackLang = 'en';
  const t = typeof i18n !== 'undefined'
    ? (key) => i18n.t(key)
    : (key) => (typeof translations !== 'undefined' && translations[fallbackLang] && translations[fallbackLang][key]) || key;
  const mapping = (entry) => entry && {
    dimension: entry[0],
    weight: Math.abs(entry[1]),
    value: Math.sign(entry[1])
  };

  return Object.keys(QUESTION_SCORING).map(Number).map((id) => {
    const s = QUESTION_SCORING[id];
    return {
      id: id,
      question: t('question' + id),
      options: [
        { text: t('stronglyAgree'), value: 2 },
        { text: t('agree'), value: 1 },
        { text: t('neutral'), value: 0 },
        { text: t('disagree'), value: -1 },
        { text: t('stronglyDisagree'), value: -2 }
      ],
      mappings: {
        profilecode: { career: mapping(s.career), learning: mapping(s.learning) },
        fourIndicator: mapping(s.axis),
        sixteenFactor: mapping(s.factor),
        disc: mapping(s.disc)
      }
    };
  });
}

// 後方互換性のため、グローバル変数としても提供
let sharedQuestions = getSharedQuestions();
