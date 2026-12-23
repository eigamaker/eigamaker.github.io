// 小さな星の静止画(3Dの読み込み前に出す絵と、16タイプの絵)を assets/planet/img/ に書き出す。
// world.js の見た目を変えたら実行する。Playwright が必要: npm i --no-save playwright
//   node scripts/planet/render-images.mjs [--hero]   --hero は言語ごとの大きい絵だけ
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import main from './home-content.mjs';
import i18n from './home-i18n.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = resolve(fileURLToPath(import.meta.url), '../../..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2' };
const server = createServer(async (q, r) => {
  try {
    const f = resolve(ROOT, '.' + decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (!f.startsWith(ROOT + sep)) throw 0;
    r.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }).end(await readFile(f));
  } catch { r.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => server.once('listening', r));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', e => console.error(e.message));
const open = async () => { await page.goto(`http://127.0.0.1:${server.address().port}/scripts/planet/render.html`); await page.waitForFunction('window.ready'); };
const save = async (name, js) => { const b = Buffer.from((await page.evaluate(js)).split(',')[1], 'base64'); await writeFile(`${ROOT}/assets/planet/img/${name}.webp`, b); console.log(name, b.length); };
await open();
if (!process.argv.includes('--hero')) for (const id of ['intj', 'intp', 'entj', 'entp', 'infj', 'infp', 'enfj', 'enfp', 'istj', 'isfj', 'estj', 'esfj', 'istp', 'isfp', 'estp', 'esfp']) await save(id, `drawPortrait('${id}')`);
// WebGLの同時使用数の上限に当たらないよう、言語ごとに読み直す
for (const [lang, c] of Object.entries({ ...main, ...i18n })) {
  await open();
  const rest = `0,'${lang}',${JSON.stringify(c.signs)},${!!c.rtl}`;
  await save(`hero-${lang}`, `drawScene(1600,900,${rest})`); await save(`hero-${lang}-m`, `drawScene(780,1688,${rest})`);
}
await browser.close(); server.close();
