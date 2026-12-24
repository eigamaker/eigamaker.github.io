// 結果ページ。答えそのものから、その人だけの読み解きを組み立てて描く。
// 文章は /js/reading/<言語>.js、採点表は /js/questions.js の QUESTION_SCORING。
// 点数の計算と保存(calculators, Supabase)には触らず、ここでは見せ方だけを決める。
const Reading = (() => {
  const AXES = ['EI', 'SN', 'TF', 'JP'];
  // 組み合わせの読み解きに使う条件。+ は強い、- は弱い
  const MIX = {
    warm_priv: '+warmth +privateness', perf_appr: '+perfectionism +apprehension', sens_vig: '+sensitivity +vigilance', open_tens: '+openness_to_change +tension',
    abst_rule: '+abstractedness +rule_consciousness', dom_warm: '+dominance +warmth', bold_priv: '+social_boldness +privateness', self_warm: '+self_reliance +warmth',
    low_perf: '-dominance +perfectionism', reas_sens: '+reasoning +sensitivity', stab_appr: '+emotional_stability +apprehension', quiet_sens: '-liveliness +sensitivity',
    steady_tens: '-openness_to_change +tension', abst_free: '+abstractedness -rule_consciousness', live_bold: '+liveliness +social_boldness', cool_reas: '-warmth +reasoning',
    self_vig: '+self_reliance +vigilance', calm_sure: '-tension -apprehension', home_priv: '-social_boldness +privateness', plain_free: '-perfectionism -rule_consciousness',
  };
  const SCENES = [[1, 3], [0, 2], [2, 3], [0, 3]]; // どの軸の文字を組み合わせて場面を選ぶか
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 答えを -1〜1 の強さに直す。1 は、関係する質問すべてにいちばん強く答えたとき
  // type は採点ずみのタイプ。ちょうど同点のときも、保存や共有と同じ文字にそろえる
  function read(answers, type) {
    const value = Object.fromEntries(answers.map(a => [a.questionId, a.value]));
    const pull = (kind, name) => Object.entries(QUESTION_SCORING).filter(([, s]) => s[kind] && s[kind][0] === name)
      .map(([id, s]) => ({ id: +id, value: value[id] || 0, by: (value[id] || 0) * s[kind][1], max: 2 * Math.abs(s[kind][1]) }));
    const level = list => list.reduce((n, q) => n + q.by, 0) / list.reduce((n, q) => n + q.max, 0);
    const axes = AXES.map((pair, i) => {
      const list = pull('axis', pair[0] + '/' + pair[1]), at = level(list);
      const letter = type[i], sign = letter === pair[0] ? 1 : -1, size = Math.abs(at);
      const sorted = [...list].sort((a, b) => b.by * sign - a.by * sign);
      return {
        pair, letter, other: letter === pair[0] ? pair[1] : pair[0], at, size, step: size < .1 ? 'mid' : size < .4 ? 'mild' : 'strong',
        stars: list.map(q => ({ ...q, side: Math.sign(q.by) * sign })),
        why: sorted.filter(q => q.by * sign > 0).slice(0, 3), but: sorted.reverse().filter(q => q.by * sign < 0).slice(0, 1),
      };
    });
    const names = [...new Set(Object.values(QUESTION_SCORING).filter(s => s.factor).map(s => s.factor[0]))];
    const factors = Object.fromEntries(names.map(n => [n, { name: n, at: level(pull('factor', n)), list: pull('factor', n) }]));
    const used = {};
    const mix = Object.entries(MIX).map(([id, rule]) => {
      const parts = rule.split(' ').map(p => ({ sign: p[0] === '+' ? 1 : -1, ...factors[p.slice(1)] }));
      return { id, parts, size: Math.min(...parts.map(p => p.at * p.sign)) };
    }).filter(m => m.size >= .25).sort((a, b) => b.size - a.size)
      // 同じ性格の話ばかりにならないよう、ひとつの性格は1回だけ使う
      .filter(m => m.parts.every(p => !used[p.name]) && m.parts.forEach(p => { used[p.name] = 1; }) === undefined).slice(0, 3)
      .map(m => ({ id: m.id, why: m.parts.map(p => [...p.list].sort((a, b) => b.by * p.sign - a.by * p.sign)[0]) }));
    const others = Object.keys(QUESTION_SCORING).filter(id => !QUESTION_SCORING[id].axis).map(id => ({ id: +id, value: value[id] || 0, side: 0 }));
    return { axes, type, factors: Object.values(factors).sort((a, b) => Math.abs(b.at) - Math.abs(a.at)), mix, others,
      disc: Object.fromEntries([...'DISC'].map(s => [s, pull('disc', s).reduce((n, q) => n + q.by, 0)])), even: axes.filter(a => a.step === 'mid').length > 2 };
  }

  // 星の並び。毎回同じ形になるよう、質問の番号だけで位置を決める
  function sky(axis, extra) {
    const n = axis.stars.length, jitter = (id, k) => ((id * k) % 17) / 17;
    const at = axis.stars.map((q, i) => ({ ...q, x: 26 + 248 * (n > 1 ? i / (n - 1) : .5), y: 34 + 112 * (i % 2 ? jitter(q.id, 7) * .5 + .5 : jitter(q.id, 5) * .45) }));
    const lone = extra.map((q, i) => ({ ...q, x: 60 + 170 * (i ? 1 : 0) + 20 * jitter(q.id, 3), y: i ? 170 : 14 }));
    const star = (s) => {
      const r = 4 + 3.5 * Math.abs(s.value);
      if (!s.value) return `<circle data-q="${s.id}" cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="3.5" class="s0"/>`;
      const pts = Array.from({ length: 10 }, (_, k) => { const a = Math.PI * (k / 5 - .5), d = k % 2 ? r * .52 : r; return (s.x + d * Math.cos(a)).toFixed(1) + ',' + (s.y + d * Math.sin(a)).toFixed(1); });
      return `<polygon data-q="${s.id}" points="${pts.join(' ')}" class="${s.side > 0 ? 'sy' : s.side < 0 ? 'sb' : 'sw'}"/>`;
    };
    return `<svg viewBox="0 0 300 186" aria-hidden="true"><polyline points="${at.map(s => s.x.toFixed(1) + ',' + s.y.toFixed(1)).join(' ')}" pathLength="1"/>${[...at, ...lone].map(star).join('')}</svg>`;
  }

  function render(el, { answers, questions, results, lang, links }) {
    const R = window.READING, U = R.ui, r = read(answers, results.mbti.type);
    const code = r.type.toLowerCase(), face = `/assets/planet/img/${code}.webp`;
    const ask = Object.fromEntries(questions.map(q => [q.id, q]));
    const said = id => { const a = answers.find(x => x.questionId === id), o = ask[id].options.find(x => x.value === (a ? a.value : 0)); return o ? o.text : ''; };
    const quote = q => `<li><span>${esc(ask[q.id].question)}</span> <b>${esc(said(q.id))}</b></li>`;
    const career = results.profilecode.career, learn = R.learning[results.profilecode.learning.type], job = R.career[career.type];
    const rank = Object.entries(career.scores).sort((a, b) => b[1] - a[1]).filter(e => e[1] > 0);
    const runner = rank[1] && Object.keys(R.career).find(k => k.startsWith({ creative: 'crea', analytical: 'anal', social: 'soci', organizational: 'orga', independent: 'inde', stable: 'stab', growth: 'grow' }[rank[1][0]]));
    const near = r.axes.filter(a => a.step === 'mid').map(a => ({ a: R.pole[a.pair[0]], b: R.pole[a.pair[1]], type: r.type.replace(a.letter, a.other) }));
    const lead = Object.entries(r.disc).sort((a, b) => b[1] - a[1])[0][0], style = R.disc[lead], top = Math.max(1, ...Object.values(r.disc).map(Math.abs));
    const extra = [0, 1, 2, 3].map(i => r.others.filter((_, k) => k % 4 === i));

    el.innerHTML = `
<section class="rd-night" data-part="mbti"><div class="rd-wrap">
  <p class="rd-lead">${U.lead}</p>
  <h1>${r.type} <span>${esc(results.mbti.typeName)}</span></h1>
  <p class="rd-story">${esc(results.mbti.typeDescription || '')}</p>
  <div class="rd-sky">${r.axes.map((a, i) => `<figure>${sky(a, extra[i])}<figcaption><b>${a.letter}</b> ${R.pole[a.letter]}</figcaption></figure>`).join('')}</div>
  <p class="rd-picked" aria-live="polite"></p>
  <p class="rd-hint">${fill(U.sky, { type: r.type })}</p>
  ${r.even ? `<p class="rd-even">${fill(U.even, { neutral: esc(ask[1].options[2].text) })}</p>` : ''}
  </div><img class="rd-me" src="${face}" alt="" width="200" height="200"></section>
<section class="rd-axes" data-part="axes"><div class="rd-wrap"><h2>${U.axes}</h2><p class="rd-lead">${U.axesLead}</p>
  ${r.axes.map((a, i) => `<article><div class="rd-road"><div class="rd-ends"><span${a.letter === a.pair[0] ? ' class="on"' : ''}><b>${a.pair[0]}</b> ${R.pole[a.pair[0]]}</span><span${a.letter === a.pair[1] ? ' class="on"' : ''}>${R.pole[a.pair[1]]} <b>${a.pair[1]}</b></span></div><div class="rd-track"><img src="${face}" alt="" width="60" height="60" style="--at:${(50 - a.at * 44).toFixed(1)}"></div>
  </div><div><h3>${a.step === 'mid' ? U.mid : (U[a.step].includes('{a}') ? U[a.step] : U[a.step] + ' {a}').replace('{a}', R.pole[a.letter])}</h3><p>${a.step === 'mid' ? R.mid[a.pair] : R.axis[a.letter][a.step === 'strong' ? 0 : 1]}</p></div><div class="rd-because">${a.why.length ? `<h4>${U.why}</h4><ul class="rd-said">${a.why.map(quote).join('')}</ul>` : ''}${a.but.length ? `<h4>${U.but}</h4><ul class="rd-said">${a.but.map(quote).join('')}</ul>` : ''}</div></article>`).join('')}
  ${near.length && near.length < 3 ? near.map(n => `<p class="rd-near">${fill(U.near, { ...n, type: `<a href="${links.type(n.type)}">${n.type}</a>` })}</p>`).join('') : ''}
</div></section>
${r.mix.length ? `<section class="rd-mix" data-part="mix"><div class="rd-wrap"><h2>${U.mix}</h2><p class="rd-lead">${U.mixLead}</p><div class="rd-three">
  ${r.mix.map(m => { const [h, p, t] = R.mix[m.id]; return `<article><h3>${h}</h3><p>${p}</p><ul class="rd-said">${m.why.map(quote).join('')}</ul><p class="rd-try"><b>${U.try}</b>${t}</p></article>`; }).join('')}
</div></div></section>` : ''}
<section class="rd-scenes" data-part="scenes"><div class="rd-wrap"><h2>${U.scenes}</h2><div class="rd-two">
  ${SCENES.map(([a, b], i) => { const [p, say] = R.scenes[i][r.type[a] + r.type[b]]; return `<article><h3>${U.scene[i]}</h3><p>${p}</p><div class="rd-say"><img src="${face}" alt="" width="84" height="84" loading="lazy"><p>${say}</p></div></article>`; }).join('')}
</div></div></section>
<section class="rd-work" data-part="profilecode"><div class="rd-wrap"><h2>${U.work}</h2><div class="rd-job"><img src="${face}" alt="" width="300" height="300" loading="lazy"><div>
  <h3>${job[0]}</h3><p>${job[1]}</p><dl><dt>${U.fit}</dt><dd>${job[2]}</dd><dt>${U.jobs}</dt><dd>${job[3]}</dd></dl>${runner && rank[1][1] > 0 ? `<p>${fill(U.second, { name: R.career[runner][0] })}</p>` : ''}
  <h3>${learn[0]}</h3><p>${learn[1]}</p><p class="rd-try"><b>${U.learn}</b>${learn[2]}</p></div></div></div></section>
<section class="rd-map" data-part="sixteenFactor"><div class="rd-wrap"><h2>${U.map}</h2><p class="rd-lead">${U.mapLead}</p><ol>
  ${r.factors.map((f, i) => { const [lo, hi] = R.factor[f.name]; return `<li${i < 5 && Math.abs(f.at) >= .25 ? ' class="big"' : ''}><span${f.at < 0 ? ' class="on"' : ''}>${lo}</span><i style="--at:${(50 + f.at * 42).toFixed(1)}"></i><span${f.at > 0 ? ' class="on"' : ''}>${hi}</span></li>`; }).join('')}</ol></div></section>
<section class="rd-style" data-part="disc"><div class="rd-wrap rd-two"><div><h2>${U.style}</h2><h3>${style[0]}</h3><p>${style[1]}</p><p class="rd-try"><b>${U.tell}</b>${style[2]}</p></div>
  <ul>${Object.entries(r.disc).sort((a, b) => b[1] - a[1]).map(([s, v]) => `<li${s === lead ? ' class="on"' : ''}><b>${s}</b><span>${R.disc[s][0]}</span><i style="--w:${Math.max(4, 50 + 50 * v / top).toFixed(0)}"></i></li>`).join('')}</ul></div></section>
<section class="rd-next"><div class="rd-wrap"><h2>${U.next}</h2><p class="rd-lead">${U.nextLead}</p><p class="rd-one">${esc(results.mbti.growthTips || '')}</p><a class="rd-btn" href="${links.type(r.type)}">${fill(U.more, { type: r.type })}</a></div></section>`;

    // 星を選ぶ。指でも選びやすいよう、押した場所からいちばん近い星を拾う
    const picked = el.querySelector('.rd-picked');
    const pick = (node) => {
      el.querySelectorAll('.rd-sky .on').forEach(n => n.classList.remove('on'));
      node.classList.add('on');
      const id = +node.dataset.q;
      picked.innerHTML = `<span>${esc(ask[id].question)}</span><b><small>${U.answer}</small> ${esc(said(id))}</b>`;
    };
    el.querySelectorAll('.rd-sky svg').forEach(svg => svg.addEventListener('pointerdown', e => {
      const far = n => { const b = n.getBoundingClientRect(); return Math.hypot(e.clientX - b.x - b.width / 2, e.clientY - b.y - b.height / 2); };
      pick([...svg.querySelectorAll('[data-q]')].sort((a, b) => far(a) - far(b))[0]);
    }));
    const first = r.axes.flatMap(a => a.why.slice(0, 1)).sort((a, b) => b.by * b.by - a.by * a.by)[0];
    pick(el.querySelector(`[data-q="${first ? first.id : 1}"]`));

    if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver(list => list.forEach(e => {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        if (typeof pcTrack === 'function') pcTrack('result_tab_viewed', { tab: e.target.dataset.part });
      }), { rootMargin: '-40% 0px -40%' });
      el.querySelectorAll('[data-part]').forEach(s => seen.observe(s));
    }
    return r;
  }

  let loaded = null;
  // 言語ごとの文章は、結果を出すときにその言語の分だけ読み込む
  const load = lang => loaded === lang ? Promise.resolve() : new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = `/js/reading/${lang}.js`;
    s.onload = () => { loaded = lang; ok(); };
    s.onerror = no;
    document.head.append(s);
  });
  return { read, render, load, MIX };
})();
if (typeof module !== 'undefined') module.exports = Reading;
