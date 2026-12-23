"""トップページで使う文字だけを抜き出した Zen Maru Gothic(OFL)を書き出す。
文言を変えて generate-home.mjs を実行したあとに走らせる。
  pip install fonttools brotli
  python3 scripts/planet/subset-fonts.py <Zen Maru Gothic の ttf があるフォルダ>
"""
import re, sys
from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1])
text = ''.join((ROOT / lang / 'index.html').read_text('utf-8') for lang in ('ja', 'en'))
# フッターの他言語名は端末のフォントに任せる
text = re.sub(r'<nav class="langs".*?</nav>', '', text, flags=re.S) + 'ゆ〒日本語−'
latin = ''.join(map(chr, [*range(0x20, 0x7F), *range(0x2010, 0x2028)]))  # planet.css の unicode-range と同じ範囲
for name, weight in (('Bold', 700), ('Black', 900)):
    for part, chars in (('latin', latin), ('ja', ''.join(sorted(set(text) - set(latin))))):
        out = ROOT / f'assets/planet/font/maru-{weight}-{part}.woff2'
        subset.main([str(SRC / f'ZenMaruGothic-{name}.ttf'), f'--text={chars}', '--flavor=woff2', '--layout-features=kern,liga', f'--output-file={out}'])
        print(out.name, out.stat().st_size)
