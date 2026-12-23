// 文字の種類がちがう言語で、見出しと本文に使うフォント。ファイルは subset-fonts.py が書き出す。
// 韓国語の Jua は太さが1つだけなので1ファイルを共用する。ラテン文字と数字はどの言語も planet.css の Maru を使い、ここでは足りない文字だけを補う。
const RANGE = {
  ko: 'U+1100-11FF,U+3130-318F,U+AC00-D7AF',
  zh: 'U+3000-303F,U+4E00-9FFF,U+FF00-FFEF',
  zh_hant: 'U+3000-303F,U+4E00-9FFF,U+FF00-FFEF',
  ar: 'U+00AB,U+00BB,U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF',
  hi: 'U+0900-097F,U+200C-200D',
};
export const faces = Object.fromEntries(Object.entries(RANGE).map(([lang, range]) =>
  [lang, (lang === 'ko' ? [['500 900', 900]] : [['500 700', 700], ['900', 900]]).map(([weight, file]) => ({ weight, range, url: `/assets/planet/font/maru-${file}-${lang}.woff2` }))]));
