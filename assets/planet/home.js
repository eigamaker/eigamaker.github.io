const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const S = JSON.parse($('#strings').textContent); // 言語ごとの文言
const typeUrl = t => `/${S.lang}/mbti/${t}/`, track = (n, p) => window.pcTrack?.(n, p);
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

/* ---------- 4つの質問と星座(3Dがなくても動く) ---------- */
let world = null;
const ORDER = ['e', 'n', 't', 'j'], LETTER = S.letters;
const ans = {};
try { Object.assign(ans, JSON.parse(localStorage.getItem('pc-trip') || '{}')); } catch (e) {}
function drawSky(animate, chosen) {
  const y = { E: 45, I: 125, S: 130, N: 40, T: 50, F: 118, J: 58, P: 128 }, done = ORDER.every(k => ans[k]);
  const pts = ORDER.map((k, i) => [80 + i * 160, ans[k] ? y[ans[k]] : 85, ans[k]]);
  const star = (x, y, r) => `<polygon fill="#ffe37a" points="${Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, l = i % 2 ? r * .48 : r; return (x + Math.cos(a) * l).toFixed(1) + ',' + (y - Math.sin(a) * l).toFixed(1); }).join(' ')}"/>`;
  $('#sky').innerHTML = (done ? `<path d="M${pts.map(p => p[0] + ' ' + p[1]).join('L')}"/>` : '') + pts.map(([x, y, l]) => l ? star(x, y, 17) + `<text x="${x}" y="${y + 44}">${l} ${LETTER[l]}</text>` : `<circle cx="${x}" cy="${y}" r="5" fill="#8f9cff"/>`).join('');
  const box = $('#result');
  if (done) {
    const t = ORDER.map(k => ans[k]).join('').toLowerCase();
    box.innerHTML = fill(S.result, { type: t.toUpperCase(), name: S.names[t], url: typeUrl(t) });
    if (chosen) track('trip_completed', { type: t.toUpperCase() });
    if (world && (animate || world.st.guest?.userData.id !== t)) world.guest(t);
  } else {
    const left = ORDER.filter(k => !ans[k]).map(k => $(`[data-axis=${k}]`).closest('.stop'));
    left.sort((a, b) => a.dataset.pos - b.dataset.pos);
    box.innerHTML = fill(left.length === 1 ? S.left1 : S.left, { n: left.length, places: left.map(s => `<a href="#${s.id}">${$('h2', s).textContent}</a>`).join(S.comma) });
  }
}
$$('fieldset input').forEach(i => {
  if (ans[i.name] === i.value) i.checked = true;
  i.addEventListener('change', () => {
    ans[i.name] = i.value; try { localStorage.setItem('pc-trip', JSON.stringify(ans)); } catch (e) {}
    track('trip_question_answered', { axis: i.name, answer: i.value });
    drawSky(true, true); $$('.say', i.closest('.stop')).forEach(a => world?.hop(a.dataset.t));
  });
});
$('#again').onclick = () => { for (const k in ans) delete ans[k]; try { localStorage.removeItem('pc-trip'); } catch (e) {} $$('fieldset input').forEach(i => i.checked = false); drawSky(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); };
drawSky();

$('#trip').addEventListener('click', e => { const a = e.target.closest('.say,.card li a'); if (a) track('trip_type_clicked', { type: a.pathname.split('/')[3].toUpperCase() }); });

/* ---------- ふたり ---------- */
const AX = S.axes; // 4軸それぞれの [同じとき, 違うとき]
function pair() {
  const a = $('#pa').value, b = $('#pb').value;
  for (const [e, t] of [['#ia', a], ['#ib', b]]) { $(e).src = `/assets/planet/img/${t}.webp`; $(e).alt = t.toUpperCase(); }
  $('#axes').innerHTML = AX.map(([same, diff], i) => { const p = a[i].toUpperCase(), q = b[i].toUpperCase(); return p === q ? `<li class="same"><b>${fill(S.both, { p })}</b>${same}</li>` : `<li><b>${fill(S.and, { p, q })}</b>${diff}</li>`; }).join('');
}
$('#pa').onchange = $('#pb').onchange = pair; pair();

/* ---------- 星 ---------- */
async function start() {
  const canvas = $('#world');
  const fonts = Promise.race([document.fonts.load('900 40px Maru', Object.values(S.signs).join('') + 'BARゆ〒'), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
  const [{ createWorld }] = await Promise.all([import('./world.js'), fonts]);
  const small = innerWidth < 700;
  try { world = createWorld(canvas, { signs: S.signs, flip: S.rtl, shadow: small ? 1024 : 2048, ratio: Math.min(devicePixelRatio, small ? 1.6 : 1.75) }); } catch (e) { return; }
  let lost = false;
  canvas.addEventListener('webglcontextlost', () => { lost = true; document.documentElement.classList.remove('live'); $$('.say').forEach(a => a.style.transform = ''); });
  document.documentElement.classList.add('live');
  const secs = $$('[data-pos]'), says = $$('.say'), trip = $('#trip');
  let marks = [], lifts = [], H = innerHeight, W = innerWidth, lastW = 0;
  function measure() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    if (W !== lastW || Math.abs(world.st.h - H) > 1) { world.size(W, H); lastW = W; }
    const vh = innerHeight; const tall = W / H <= .95;
    // 縦長の画面でカードが高いとき、足もとがカードに隠れないぶんだけ星を持ち上げる(吹き出しが上にはみ出さない範囲で)
    const unit = H / 2 / (Math.tan(Math.PI / 12) * (21 + Math.max(0, .62 - W / H) * 26)), feet = H * .365;
    lifts = secs.map(s => { const c = $('.card', s); if (!tall || !c) return 0;
      const over = feet + 6 - (vh - 12 - c.offsetHeight), room = feet - 1.75 * unit - Math.max(...$$('.say', s).map(a => a.offsetHeight)) - 20;
      return Math.max(0, Math.min(over, room)) * 2 / H; });
    // 停留所ごとに、カードが読める区間は星を止める
    marks = [[0, 0]];
    secs.slice(1).forEach(s => { const y = s.getBoundingClientRect().top + scrollY, h = s.offsetHeight, p = +s.dataset.pos;
      if (p === 9) marks.push([y - vh * .1, 9]);
      else if (tall) marks.push([y + vh * .12, p], [y + h - vh * .75, p]);
      else marks.push([y - vh * .35, p], [y + h - vh * .95, p]); });
  }
  const posAt = y => { let i = marks.findIndex(m => m[0] > y); if (i < 0) return 9; if (i === 0) return 0; const [a, p] = marks[i - 1], [b, q] = marks[i]; return p + (q - p) * (y - a) / (b - a); };
  measure(); new ResizeObserver(measure).observe(document.body); addEventListener('resize', measure);
  if (ORDER.every(k => ans[k])) drawSky(true);
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !calm.matches) { world.st.mx = e.clientX / W * 2 - 1; world.st.my = 1 - e.clientY / H * 2; } }, { passive: true });
  trip.addEventListener('click', e => { if (e.target.closest('a,button,.card')) return; const c = world.pick(e.clientX, e.clientY); if (c) c.userData.hop = 1; });
  let t0 = performance.now(), T = 0, first = true;
  function tick(now) {
    if (lost) return;
    requestAnimationFrame(tick);
    if (trip.getBoundingClientRect().bottom < 0 || document.hidden) { t0 = now; return; }
    const dt = Math.min(.05, (now - t0) / 1000); t0 = now; if (!calm.matches) T += dt;
    world.st.pos = posAt(scrollY);
    const at = first || calm.matches ? world.st.pos : world.st.cur, n = Math.floor(at); world.st.lift = lifts[n] + ((lifts[n + 1] ?? 0) - lifts[n]) * (at - n);
    const s = world.frame(T, dt, first || calm.matches); first = false;
    const st = document.body.style; st.setProperty('--s1', s.top.getStyle()); st.setProperty('--s2', s.bottom.getStyle());
    const cur = world.st.cur, k = Math.round(cur), on = Math.abs(cur - k) < .16 && k > 0 && k < 9;
    for (const a of says) { const show = on && +a.closest('.stop').dataset.pos === k; a.classList.toggle('on', show); if (!show) continue;
      const h = world.headOf(a.dataset.t), w = a.offsetWidth, left = a.previousElementSibling.classList.contains('card');
      const mid = (world.headOf(a.parentElement.querySelectorAll('.say')[0].dataset.t).x + world.headOf(a.parentElement.querySelectorAll('.say')[1].dataset.t).x) / 2;
      let x = h.x - w / 2; x = left ? Math.min(x, mid - w - 4) : Math.max(x, mid + 4); x = Math.max(8, Math.min(W - w - 8, x));
      a.style.transform = `translate(${x.toFixed(1)}px,${(h.y - a.offsetHeight - 12).toFixed(1)}px)`; }
  }
  requestAnimationFrame(tick);
}
// 通信量を抑える設定の人には静止画のまま見せる。それ以外は、最初の表示が終わってから3Dを読み込む
if (!navigator.connection?.saveData) {
  if (document.readyState === 'complete') start(); else addEventListener('load', () => setTimeout(start, 50));
}
