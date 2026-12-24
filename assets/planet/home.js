const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const S = JSON.parse($('#strings').textContent); // 言語ごとの文言
const typeUrl = t => `/${S.lang}/mbti/${t}/`, track = (n, p) => window.pcTrack?.(n, p);
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

/* ---------- 40問の診断と星座(3Dがなくても動く) ---------- */
// 回答は診断ページ(/test.html)と同じ場所・同じ形で保存するので、どちらで答えても続きから始められる
let world = null, type = null;
const TOTAL = 40, KEY = 'personalityTestAnswers', TEST = `/test.html?lang=${S.lang}`;
const ans = {};
try { for (const a of JSON.parse(localStorage.getItem(KEY) || '[]')) ans[a.questionId] = a.value; } catch (e) {}
const stops = $$('.stop').map(el => ({ el, qs: $$('fieldset', el), at: 0 })), idOf = f => f.dataset.q;
const count = () => Object.keys(ans).length, open = s => s.qs.findIndex(f => !(idOf(f) in ans));
const list = () => Object.entries(ans).map(([k, value]) => ({ questionId: +k, value }));
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(list()));
    localStorage.setItem('pcAnswersLocal', '1'); // 診断ページで、保存済みの古い回答に上書きされないようにする
  } catch (e) {}
}
function goTo(el, focus) {
  const y = el.getBoundingClientRect().top + scrollY, tall = innerWidth / innerHeight <= .95;
  const top = !el.matches('.stop') ? y + innerHeight * .1 : tall ? y + el.offsetHeight - innerHeight : y + innerHeight * .2;
  scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' });
  if (focus) $('.cur button', el)?.focus({ preventScroll: true });
}
function show(s) {
  s.qs.forEach((f, i) => {
    f.classList.toggle('cur', i === s.at);
    $$('button', f).forEach(b => b.setAttribute('aria-pressed', String(ans[idOf(f)] === +b.value)));
  });
  $$('.dots i', s.el).forEach((d, i) => { d.className = (idOf(s.qs[i]) in ans ? 'on' : '') + (i === s.at ? ' now' : ''); });
  $('.prev', s.el).disabled = s === stops[0] && !s.at;
}
// 次に答える停留所へ。いまの場所より先を優先し、なければ飛ばした場所へ戻る。全部答えていれば星空へ
function advance(from, focus) {
  const s = [...stops.slice(from + 1), ...stops.slice(0, from + 1)].find(s => open(s) >= 0);
  if (!s) return goTo($('#hoshizora'));
  s.at = open(s); show(s); goTo(s.el, focus);
}
const SKY = [[40, 96], [118, 44], [204, 84], [282, 34], [366, 92], [446, 46], [528, 108], [600, 58]];
const star = (x, y, r) => `<polygon fill="#ffe37a" points="${Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, l = i % 2 ? r * .48 : r; return (x + Math.cos(a) * l).toFixed(1) + ',' + (y - Math.sin(a) * l).toFixed(1); }).join(' ')}"/>`;
function refresh() {
  const n = count(), done = n === TOTAL;
  $$('.count').forEach(e => { e.textContent = `${n} / ${TOTAL}`; });
  $$('.btn.next').forEach(b => { b.textContent = done ? S.detail : n ? S.cont : S.go; b.href = done ? TEST + '&tab=mbti' : '#stop1'; });
  // 停留所をひとつ答え終えるごとに、星がひとつともる
  $('#sky').innerHTML = (done ? `<path d="M${SKY.map(p => p.join(' ')).join('L')}"/>` : '') + SKY.map(([x, y], i) => open(stops[i]) < 0 ? star(x, y, 17) : `<circle cx="${x}" cy="${y}" r="5" fill="#8f9cff"/>`).join('');
  if (!done) { type = null; $('#result').innerHTML = `<p>${fill(S.left, { n: TOTAL - n })}</p>`; world?.guest(null); }
}
// タイプの判定は、診断ページと同じ採点をそのまま読み込んで使う
let scoring = null;
const load = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); });
async function reveal(finished) {
  try { await (scoring ||= load('/js/questions.js').then(() => load('/js/calculators/four-indicator-calculator.js'))); } catch (e) { scoring = null; return; }
  if (count() !== TOTAL) return;
  const code = new FourIndicatorCalculator().calculate(list(), sharedQuestions).type;
  type = code.toLowerCase();
  $('#result').innerHTML = `<h3>${fill(S.result, { type: code, name: S.names[type] })}</h3><p class="letters">${[...code].map(l => `<span><b>${l}</b> ${S.letters[l]}</span>`).join('')}</p><p>${S.note} <a href="${typeUrl(type)}">${fill(S.visit, { type: code })}</a></p>`;
  world?.guest(type);
  if (finished) track('trip_completed', { type: code });
}
let busy = false;
stops.forEach((s, n) => {
  s.at = Math.max(0, open(s)); show(s);
  s.qs.forEach(f => f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    const before = count(), keys = !e.detail; // キーボードで選んだときは、次の質問へフォーカスも移す
    ans[idOf(f)] = +b.value; save();
    if (!before) track('test_started', { event_label: 'trip' });
    if (count() > before) track('trip_question_answered', { question: +idOf(f), count: count() });
    show(s); refresh(); if (count() === TOTAL) reveal(before < TOTAL);
    $$('.say', s.el).forEach(a => world?.hop(a.dataset.t));
    busy = true;
    setTimeout(() => {
      busy = false; const i = open(s);
      if (i < 0) return advance(n, keys);
      s.at = i; show(s); if (keys) $('button', s.qs[i]).focus({ preventScroll: true });
    }, calm.matches ? 150 : 420);
  }));
  $('.prev', s.el).onclick = () => { if (s.at) { s.at--; show(s); } else { const p = stops[n - 1]; p.at = p.qs.length - 1; show(p); goTo(p.el); } };
});
$$('.btn.next').forEach(b => b.addEventListener('click', e => { if (count() < TOTAL) { e.preventDefault(); advance(-1, !e.detail); } }));
$('#again').onclick = () => {
  if (count() && !confirm(S.reset)) return;
  for (const k in ans) delete ans[k];
  try { localStorage.removeItem(KEY); } catch (e) {}
  stops.forEach(s => { s.at = 0; show(s); }); refresh(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
};
refresh(); if (count() === TOTAL) reveal();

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
  if (type) world.guest(type);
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
