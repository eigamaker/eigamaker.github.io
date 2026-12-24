"""トップページで使う文字だけを抜き出したフォント(すべて OFL)を assets/planet/font/ に書き出す。
文言を変えて generate-home.mjs を実行したあとに走らせる。結果ページ(js/reading/)の文字は read-*.woff2 に分けて書き出す。
  pip install fonttools brotli
  python3 scripts/planet/subset-fonts.py <ttf があるフォルダ>
フォルダに置くもの(Google Fonts の配布元): ZenMaruGothic-Bold / ZenMaruGothic-Black / Jua-Regular /
Baloo2 / BalooBhaijaan2 / NotoSansSC / NotoSansTC(後ろの4つは可変フォント)
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1])
MARU = {700: ('ZenMaruGothic-Bold', None), 900: ('ZenMaruGothic-Black', None)}
OTHER = {
    'ko': {900: ('Jua-Regular', None)},
    'zh': {700: ('NotoSansSC', 600), 900: ('NotoSansSC', 900)},
    'zh_hant': {700: ('NotoSansTC', 600), 900: ('NotoSansTC', 900)},
    'ar': {700: ('BalooBhaijaan2', 600), 900: ('BalooBhaijaan2', 800)},
    'hi': {700: ('Baloo2', 600), 900: ('Baloo2', 800)},
}


def page(*langs):
    text = ''.join((ROOT / lang / 'index.html').read_text('utf-8') for lang in langs)
    # フッターの他言語名は端末のフォントに任せる
    return set(re.sub(r'<nav class="langs".*?</nav>', '', text, flags=re.S))


def reading(*langs):
    # 結果ページ: 読み解き・質問文・タイプの紹介に出る文字
    return set(''.join(json.loads(subprocess.run(['node', str(ROOT / 'scripts/planet/reading-chars.cjs')], capture_output=True, text=True, check=True).stdout)[lang] for lang in langs))


def write(name, fonts, chars, features, head='maru'):
    for weight, (font, wght) in fonts.items():
        src = SRC / f'{font}.ttf'
        out = ROOT / f'assets/planet/font/{head}-{weight}-{name}.woff2'
        with tempfile.TemporaryDirectory() as tmp:
            have = set(TTFont(src).getBestCmap())
            missing = [c for c in chars if ord(c) not in have]
            if missing:
                print(f'  {name}: フォントにない文字', ''.join(missing))
            small = Path(tmp) / 'small.ttf'
            subset.main([str(src), f'--text={"".join(sorted(chars))}', f'--layout-features={features}', f'--output-file={small}'])
            f = TTFont(small)
            if wght:
                f = instancer.instantiateVariableFont(f, {'wght': wght})
            f.flavor = 'woff2'
            f.save(out)
        print(out.name, out.stat().st_size)


# planet.css と fonts.mjs の unicode-range に合わせて分ける
latin = set(map(chr, [*range(0x20, 0x7F), *range(0x2010, 0x2028)]))
write('latin', MARU, latin, 'kern,liga')
write('ja', MARU, (page('ja', 'en') | set('ゆ〒日本語−')) - latin - {'\n'}, 'kern,liga')
write('ext', MARU, {c for c in page('fr', 'es', 'pt', 'de', 'it', 'id') if 0xA0 <= ord(c) <= 0x24F}, 'kern,liga')
for lang, fonts in OTHER.items():
    extra = {c for c in page(lang) if ord(c) > 0x24F or c in '«»'} - latin
    if lang == 'hi':
        extra |= {'\u200c', '\u200d'}
    write(lang, fonts, extra, '*')

# 結果ページ(assets/css/reading.css)
write('ext', MARU, {c for c in reading('fr', 'es', 'pt', 'de', 'it', 'id') if 0xA0 <= ord(c) <= 0x24F}, 'kern,liga', 'read')
write('ja', MARU, {c for c in reading('ja') if ord(c) > 0x24F} - latin, 'kern,liga', 'read')
for lang, fonts in OTHER.items():
    extra = {c for c in reading(lang) if ord(c) > 0x24F or c in '«»'} - latin
    if lang == 'hi':
        extra |= {'\u200c', '\u200d'}
    write(lang, fonts, extra, '*', 'read')
