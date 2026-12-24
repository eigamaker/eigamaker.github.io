// Run after generating travel pages. No network or npm dependencies needed.
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import stories from '../js/travel-stories.js';

const root = new URL('../', import.meta.url);
let checked = 0;
for (const [lang, copy] of Object.entries(stories)) {
  function check(path, ...expected) {
    const file = new URL(lang + '/' + path + 'index.html', root);
    const html = readFileSync(file, 'utf8');
    // 診断への入口。タイプのページはトップページの旅へ送る(scripts/inject-trip-cta.mjs)
    const entrance = /^mbti\/\w{4}\/$/.test(path) ? '<!-- pc:trip-cta -->' : '/test.html?lang=' + lang;
    for (const text of [...expected, entrance]) {
      assert(html.includes(text), 'Missing content in ' + file + ': ' + text);
    }
    for (const [, link] of html.matchAll(/(?:href|src|data)="(\/[^"#?]*)/g)) {
      const target = link.slice(1) + (link.endsWith('/') ? 'index.html' : '');
      assert(existsSync(new URL(target, root)), 'Broken link in ' + file + ': ' + link);
    }
    assert(!html.includes('undefined'), 'Missing translation in ' + file);
    checked++;
    return html;
  }
  const home = check('', copy.title, copy.rain, copy.coverText, copy.askText, copy.photoText);
  assert.equal(Object.keys(copy.stories).length, 16);
  for (const [code, story] of Object.entries(copy.stories)) {
    const path = 'mbti/' + code.toLowerCase() + '/';
    assert(home.includes(story.quote) && home.includes('/' + lang + '/' + path));
    check(path, story.scene, story.quote, story.tip, story.strength);
  }
  for (const path of ['mbti/', 'mbti/types/', '16-personality-test/']) check(path, copy.choose);
  const nine = check('enneagram/', copy.enneagram);
  for (let i = 1; i <= 9; i++) {
    const path = 'enneagram/' + i + '/';
    assert(nine.includes('/' + lang + '/' + path));
    check(path, copy.enneagram);
  }
}
console.log('Travel pages verified:', checked);
