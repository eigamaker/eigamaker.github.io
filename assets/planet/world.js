// 小さな星と16タイプの住人。トップページの背景(home.js)と、
// 静止画の書き出し(scripts/planet/render-images.mjs)で共用する。
import * as T from '../js/vendor/three-0.160.0.module.min.js';

const R = 10, D = Math.PI / 180;
const SIGNS = { station: 'はじまり駅', cinema: '名画座', shop: 'おみやげ', cafe: '喫茶', music: '音楽' };

// shape: egg / ball / box、hue は今の type-palettes.css と同じ
export const TYPES = {
  estj:{s:'box',h:230,a:'badge',f:'keen'},   istj:{s:'box',h:220,a:'tie',f:'calm'},
  intp:{s:'ball',h:268,a:'antenna',f:'wow'}, istp:{s:'box',h:40,a:'wrench',f:'calm'},
  enfp:{s:'ball',h:135,a:'star',f:'wink'},   entp:{s:'ball',h:285,a:'bolt',f:'wink'},
  estp:{s:'box',h:48,a:'cap',f:'joy'},       entj:{s:'egg',h:245,a:'crown',f:'keen'},
  intj:{s:'egg',h:255,a:'glasses',f:'soft'}, infp:{s:'ball',h:145,a:'flower',f:'calm'},
  isfp:{s:'ball',h:18,a:'beret',f:'soft'},   esfp:{s:'ball',h:30,a:'note',f:'joy'},
  esfj:{s:'ball',h:195,a:'bow',f:'joy'},     isfj:{s:'ball',h:205,a:'scarf',f:'soft'},
  infj:{s:'egg',h:160,a:'moon',f:'soft'},    enfj:{s:'egg',h:172,a:'heart',f:'joy'},
};
const CAST = [['estj','istj'],['intp','istp'],['enfp','entp'],['estp','entj'],['intj','infp'],['isfp','esfp'],['esfj','isfj'],['infj','enfj']];

/* ---------- 小さな部品 ---------- */
const mats = new Map();
function mat(c, o = {}) {
  const k = c + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, new T.MeshStandardMaterial({ color: c, roughness: .72, ...o }));
  return mats.get(k);
}
const glows = [];
function glow(c, day = .15, night = 1.5) {
  const m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: day, roughness: .6 });
  glows.push([m, day, night]);
  return m;
}
function add(g, geo, m, x = 0, y = 0, z = 0, o = {}) {
  const e = new T.Mesh(geo, typeof m === 'string' ? mat(m) : m);
  e.position.set(x, y, z);
  if (o.r) e.rotation.set(...o.r);
  if (o.s) Array.isArray(o.s) ? e.scale.set(...o.s) : e.scale.setScalar(o.s);
  e.castShadow = o.cast !== false; e.receiveShadow = true;
  g.add(e); return e;
}
const ball = (r = 1, n = 32) => new T.SphereGeometry(r, n, n * .75 | 0);
const cyl = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n);
const cone = (r, h, n = 24) => new T.ConeGeometry(r, h, n);
const ring = (r, t, arc = Math.PI * 2) => new T.TorusGeometry(r, t, 12, 40, arc);
function rbox(w, h, d, r = .08) {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01);
  const s = new T.Shape(), a = w / 2 - r, b = h / 2 - r, q = Math.min(r, a, b) || .001;
  s.moveTo(-a + q, -b); s.lineTo(a - q, -b); s.quadraticCurveTo(a, -b, a, -b + q);
  s.lineTo(a, b - q); s.quadraticCurveTo(a, b, a - q, b); s.lineTo(-a + q, b);
  s.quadraticCurveTo(-a, b, -a, b - q); s.lineTo(-a, -b + q); s.quadraticCurveTo(-a, -b, -a + q, -b);
  const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, -(d - 2 * r) / 2); return g;
}
function flat(points, depth = .08, bevel = .03) {
  const g = new T.ExtrudeGeometry(new T.Shape(points.map(p => new T.Vector2(...p))), { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 });
  g.translate(0, 0, -depth / 2); return g;
}
const starPts = (r, q = .5, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / n, l = i % 2 ? r * q : r; return [Math.cos(a) * l, Math.sin(a) * l]; });
function heartGeo(s) {
  const h = new T.Shape(); h.moveTo(0, -s); h.bezierCurveTo(-1.5 * s, 0, -1.1 * s, 1.1 * s, 0, .45 * s); h.bezierCurveTo(1.1 * s, 1.1 * s, 1.5 * s, 0, 0, -s);
  return new T.ExtrudeGeometry(h, { depth: .05, bevelEnabled: true, bevelSize: .025, bevelThickness: .03, bevelSegments: 3 });
}
function sign(text, w, h, bg, fg, font = 900) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512 * h / w | 0;
  const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  const v = h > w; const L = [...text];
  if (v) { const z = Math.min(c.width * .74, c.height / L.length * .86); x.font = `${font} ${z}px Maru,sans-serif`; L.forEach((t, i) => x.fillText(t, c.width / 2, c.height * (i + .5) / L.length)); }
  else { let z = c.height * .66; x.font = `${font} ${z}px Maru,sans-serif`; const q = x.measureText(text).width; if (q > 460) z *= 460 / q; x.font = `${font} ${z}px Maru,sans-serif`; x.fillText(text, 256, c.height * .53); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
function board(g, tex, w, h, x, y, z, night = 0) {
  const m = new T.MeshStandardMaterial({ map: tex, roughness: .6, emissive: '#fff', emissiveMap: tex, emissiveIntensity: 0 });
  if (night) glows.push([m, .05, night]);
  return add(g, new T.PlaneGeometry(w, h), m, x, y, z, { cast: false });
}

// 動かない部品を材質ごとに1つのメッシュへまとめ、描画回数を減らす
function bake(root, keep = []) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), sets = new Map(), old = [];
  (function walk(o) { if (keep.includes(o)) return; if (o.isMesh) { const k = o.material.uuid + o.castShadow; if (!sets.has(k)) sets.set(k, []); sets.get(k).push(o); old.push(o); } o.children.forEach(walk); })(root);
  const made = [], m4 = new T.Matrix4();
  for (const list of sets.values()) {
    const P = [], N = [], U = [];
    for (const o of list) { const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(m4.multiplyMatrices(inv, o.matrixWorld)); P.push(g.attributes.position.array); N.push(g.attributes.normal.array); if (o.material.map) U.push(g.attributes.uv.array); }
    const join = a => { const f = new Float32Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { f.set(x, i); i += x.length; } return f; };
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(join(P), 3)); g.setAttribute('normal', new T.BufferAttribute(join(N), 3)); if (U.length) g.setAttribute('uv', new T.BufferAttribute(join(U), 2));
    const e = new T.Mesh(g, list[0].material); e.castShadow = list[0].castShadow; e.receiveShadow = true; made.push(e);
  }
  old.forEach(o => { o.removeFromParent(); o.geometry.dispose(); }); root.add(...made);
}

/* ---------- 住人 ---------- */
export function character(id) {
  const t = TYPES[id], g = new T.Group(), body = new T.Group(); g.add(body);
  const sat = t.h < 60 ? 85 : 66, lit = t.h < 60 ? 57 : 55;
  const main = new T.MeshStandardMaterial({ color: new T.Color(`hsl(${t.h},${sat}%,${lit}%)`), roughness: .5 });
  const deep = mat(`hsl(${t.h},${sat - 6}%,${lit - 19}%)`), ink = mat('#1d1b33', { roughness: .25 }), white = mat('#ffffff', { roughness: .4 });
  const w = t.s === 'egg' ? .5 : .6, h = t.s === 'egg' ? .7 : .57, cy = h + .1;
  if (t.s === 'box') add(body, rbox(1.12, 1.12, .92, .2), main, 0, cy, 0);
  else {
    const geo = ball(1, 48);
    if (t.s === 'egg') { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 - .17 * y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } geo.computeVertexNormals(); }
    add(body, geo, main, 0, cy, 0, { s: [w, h, w * .92] });
  }
  // 体の表面 (x,y) の z を求めて顔を貼る
  const surf = (x, y) => t.s === 'box' ? .455 : w * .92 * (t.s === 'egg' ? 1 - .17 * y / h : 1) * Math.sqrt(Math.max(.05, 1 - (x / w) ** 2 - (y / h) ** 2));
  const eyes = [];
  const ey = t.s === 'egg' ? .13 : .08, ex = .19;
  for (const sx of [-1, 1]) {
    const x = ex * sx, z = surf(x, ey);
    const closed = t.f === 'calm' || (t.f === 'wink' && sx < 0), happy = t.f === 'joy' || (t.f === 'wink' && sx < 0);
    const e = new T.Group(); e.position.set(x, cy + ey, z); e.rotation.y = Math.asin(Math.min(.8, x / w * .8)); body.add(e);
    if (happy) add(e, ring(.075, .023, Math.PI), ink, 0, -.03, 0, { cast: false });
    else if (closed) add(e, ring(.075, .023, Math.PI), ink, 0, .03, 0, { r: [0, 0, Math.PI], cast: false });
    else { add(e, ball(.082, 20), ink, 0, 0, 0, { s: [.85, 1.15, .5], cast: false }); add(e, ball(.027, 10), white, -.02, .04, .04, { cast: false }); eyes.push(e); }
    if (t.f === 'keen') add(e, rbox(.18, .04, .04, .018), ink, 0, .15, .01, { r: [0, 0, sx * .28], cast: false });
    const cz = surf(x * 1.75, ey - .17);
    add(body, ball(.075, 16), mat(`hsl(${(t.h + (t.h < 60 ? 340 : 0)) % 360},90%,${t.h < 60 ? 66 : 76}%)`), x * 1.75, cy + ey - .17, cz - .012, { s: [1, .7, .35], cast: false });
    add(body, new T.CapsuleGeometry(.075, .16, 4, 12), main, sx * (t.s === 'box' ? .6 : w * .98), cy - .1, .06, { r: [0, 0, sx * .55] });
    add(body, ball(.15, 20), deep, sx * .23, .08, .1, { s: [1, .58, 1.3] });
  }
  const my = ey - .19, mz = surf(0, my);
  if (t.f === 'joy') { const m = new T.Shape(); m.absarc(0, 0, .11, Math.PI, 0, false); m.closePath(); add(body, new T.ExtrudeGeometry(m, { depth: .02, bevelEnabled: false }), ink, 0, cy + my + .04, mz - .005, { cast: false }); add(body, ball(.055, 12), '#ff6a6a', 0, cy + my - .025, mz, { s: [1, .55, .5], cast: false }); }
  else if (t.f === 'wow') add(body, ball(.05, 14), ink, 0, cy + my, mz, { s: [1, 1.25, .5], cast: false });
  else add(body, ring(.08, .02, Math.PI * .8), ink, 0, cy + my + .05, mz, { r: [0, 0, Math.PI * 1.1], cast: false });
  // 持ちもの
  const top = cy + h, A = {
    badge() { add(body, cyl(.13, .13, .05), '#ffffff', .28, cy - .2, .47, { r: [Math.PI / 2, 0, 0] }); add(body, flat([[-.07, .0], [-.02, -.06], [.08, .06], [.05, .09], [-.02, 0], [-.05, .03]], .02, .006), '#e8432e', .28, cy - .2, .505); },
    tie() { add(body, flat([[-.05, 0], [.05, 0], [.08, -.26], [0, -.34], [-.08, -.26]], .03, .012), '#e8432e', 0, cy - .2, .48); add(body, rbox(.13, .09, .07, .03), '#c22f1d', 0, cy - .18, .49); },
    antenna() { add(body, cyl(.018, .018, .3), deep, 0, top + .1, 0); add(body, ball(.085, 18), glow('#ffd23f', .3, 1.4), 0, top + .28, 0); },
    wrench() { const q = new T.Group(); q.position.set(.66, cy + .1, .16); q.rotation.z = -.35; add(q, rbox(.07, .42, .05, .02), '#c9d3de'); add(q, ring(.085, .035, Math.PI * 1.5), '#c9d3de', 0, .28, 0, { r: [0, 0, -Math.PI * .5 + 1.25] }); body.add(q); },
    star() { add(body, flat(starPts(.17)), glow('#ffd23f', .15, .7), .3, top - .02, .12, { r: [0, 0, -.3] }); },
    bolt() { add(body, flat([[.03, .2], [-.12, -.02], [-.02, -.02], [-.06, -.2], [.12, .05], [.02, .05], [.1, .2]], .05), glow('#ffd23f', .15, .7), .3, top + .04, .08, { r: [0, 0, -.3] }); },
    cap() { add(body, new T.SphereGeometry(.47, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), '#e8432e', 0, top - .1, -.02, { s: [1, .62, .95] }); add(body, cyl(.3, .3, .05), '#c22f1d', 0, top - .07, .38, { s: [1.1, 1, .85] }); add(body, ball(.045, 12), '#fff', 0, top + .19, -.02); },
    crown() { const c = new T.Group(); c.position.y = top + .03; add(c, cyl(.25, .22, .12, 32), glow('#ffc62e', .1, .4)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .52; add(c, cone(.075, .18, 12), glow('#ffc62e', .1, .4), Math.sin(a) * .2, .13, Math.cos(a) * .2); add(c, ball(.032, 10), '#e8432e', Math.sin(a) * .2, .23, Math.cos(a) * .2); } body.add(c); },
    glasses() { for (const sx of [-1, 1]) add(body, ring(.135, .022), ink, ex * sx, cy + ey, surf(ex, ey) + .05, { r: [0, sx * .22, 0] }); add(body, cyl(.017, .017, .1), ink, 0, cy + ey + .03, surf(0, ey) + .055, { r: [0, 0, Math.PI / 2] }); },
    flower() { const f = new T.Group(); f.position.set(.3, top - .05, .2); f.rotation.set(-.2, .3, 0); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; add(f, ball(.09, 16), '#ff8fb8', Math.cos(a) * .115, Math.sin(a) * .115, 0, { s: [1, 1, .5] }); } add(f, ball(.075, 16), '#ffd23f', 0, 0, .04, { s: [1, 1, .6] }); body.add(f); },
    beret() { add(body, ball(.42), '#7a2f3d', -.06, top + .01, 0, { s: [1, .33, .95], r: [0, 0, .16] }); add(body, cyl(.02, .025, .12), '#7a2f3d', -.1, top + .17, 0); },
    note() { const n = new T.Group(); n.position.set(.62, top + .12, .1); n.rotation.z = -.12; add(n, ball(.085, 16), ink, 0, 0, 0, { s: [1.15, .8, .7] }); add(n, cyl(.02, .02, .36), ink, .085, .18, 0); add(n, rbox(.16, .07, .04, .02), ink, .15, .33, 0, { r: [0, 0, -.45] }); body.add(n); },
    bow() { for (const sx of [-1, 1]) add(body, cone(.13, .22, 20), '#ff8fb8', sx * .13, top + .04, .12, { r: [0, 0, sx * Math.PI / 2], s: [1, 1, .6] }); add(body, ball(.065, 14), '#f0568c', 0, top + .04, .13); },
    scarf() { add(body, ring(.53, .1), '#ffd23f', 0, cy - .27, 0, { r: [Math.PI / 2, 0, 0], s: [1, .95, 1] }); add(body, rbox(.18, .34, .08, .04), '#ffd23f', .24, cy - .42, .52, { r: [-.1, .2, .1] }); },
    moon() { const m = new T.Shape(); m.absarc(0, 0, .17, .5, 5.2, false); m.absarc(.09, .035, .15, 4.75, .85, true); add(body, new T.ExtrudeGeometry(m, { depth: .05, bevelEnabled: true, bevelSize: .015, bevelThickness: .02 }), glow('#ffd23f', .25, 1.1), .24, top + .1, .02, { r: [0, 0, .3] }); },
    heart() { add(body, heartGeo(.12), '#ff5d7e', 0, cy - .3, .5); },
  };
  A[t.a](); bake(body, eyes);
  g.userData = { id, body, eyes, main, phase: t.h * .13, hop: 0 };
  return g;
}

/* ---------- 風景 ---------- */
const at = (g, x, y, z, ry = 0, s = 1) => { const q = new T.Group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); g.add(q); return q; };
function house(g, x, z, w, h, wall, roof, ry = 0, y = 0) {
  const q = at(g, x, y, z, ry); add(q, rbox(w, h, w * .85, .06), wall, 0, h / 2 - .05, 0);
  add(q, cone(w * .86, w * .55, 4), roof, 0, h + w * .22, 0, { r: [0, Math.PI / 4, 0], s: [1, 1, .9] });
  const win = glow('#ffe08a', .05, 1.6);
  for (const [a, b] of [[-.24, .68], [.24, .68]]) add(q, rbox(w * .22, w * .26, .04, .015), win, a * w, h * b, w * .425, { cast: false });
  add(q, rbox(w * .24, h * .38, .05, .02), '#6b4a3a', 0, h * .17, w * .43, { cast: false }); return q;
}
function lamp(g, x, z) { add(g, cyl(.03, .045, 1.5), '#2c3158', x, .7, z); add(g, ball(.13, 18), glow('#ffe9a8', .1, 2.4), x, 1.5, z); }

const SCENES = [
  (g, sg) => { // 駅
    add(g, rbox(5.2, .3, 1.5, .08), '#d9dbe4', 0, .08, -.95); add(g, rbox(5.2, .06, .14, .02), '#ffd23f', 0, .25, -1.55);
    for (const x of [-1.9, 0, 1.9]) add(g, cyl(.06, .06, 1.7), '#ffffff', x, 1.05, -.8);
    add(g, rbox(4.9, .16, 1.7, .07), '#e8432e', 0, 1.95, -.85, { r: [.08, 0, 0] });
    board(g, sign(sg.station, 1.7, .42, '#ffffff', '#1f2350'), 1.7, .42, 0, 1.6, -.02);
    add(g, cyl(.28, .28, .1, 32), '#ffffff', -2.25, 2.45, -.6, { r: [Math.PI / 2, 0, 0] }); add(g, ring(.28, .04), '#1f2350', -2.25, 2.45, -.55);
    add(g, rbox(.03, .17, .02, .01), '#1f2350', -2.29, 2.47, -.53, { r: [0, 0, 1.1] }); add(g, rbox(.03, .22, .02, .01), '#1f2350', -2.32, 2.5, -.52, { r: [0, 0, .82] });
    add(g, cyl(.05, .05, 2.4), '#ffffff', -2.25, 1.1, -.7); add(g, rbox(.7, .1, .3, .04), '#b0713f', 1.5, .5, -.6); add(g, rbox(.5, .34, .22, .07), '#7a4b2c', 1.5, .72, -.6);
  },
  g => { // 路線図と踏切
    add(g, cyl(.05, .05, 1.3), '#ffffff', -.55, .6, -.75); add(g, cyl(.05, .05, 1.3), '#ffffff', .95, .6, -.75);
    add(g, rbox(1.9, 1.15, .08, .04), '#ffffff', .2, 1.55, -.78);
    const m = (p, c) => add(g, new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q => new T.Vector3(q[0], q[1], -.71)), false, 'catmullrom', .15), 50, .032, 8), c, 0, 0, 0, { cast: false });
    m([[-.6, 1.8], [-.2, 1.8], [.05, 1.35], [.4, 1.35], [.55, 1.75], [1, 1.75]], '#e8432e'); m([[-.6, 1.3], [-.1, 1.3], [.3, 1.6], [1, 1.35]], '#2d9cdb');
    for (const [x, y] of [[-.45, 1.8], [.22, 1.35], [.8, 1.75], [-.4, 1.3]]) add(g, ball(.055, 12), '#1f2350', x, y, -.69, { cast: false });
    const q = at(g, 1.95, 0, .45, -.35); add(q, rbox(.55, .72, .3, .09), '#e8432e', 0, .5, 0); add(q, ring(.14, .03, Math.PI), '#1f2350', 0, .86, 0); for (const x of [-.18, .18]) add(q, ball(.075, 12), '#1f2350', x, .08, 0);
    add(q, rbox(.57, .06, .32, .02), '#ffd23f', 0, .55, 0);
    add(g, cyl(.05, .05, 1.9), '#ffd23f', -2.4, .9, -1); for (const r of [.78, -.78]) add(g, rbox(.9, .13, .05, .02), '#ffd23f', -2.4, 1.75, -.94, { r: [0, 0, r] });
    for (const x of [-2.58, -2.22]) add(g, ball(.09, 14), glow('#ff4433', .5, 1.6), x, 1.25, -.9);
  },
  (g, sg) => { // 街と映画館
    const q = at(g, .1, 0, -1.1); add(q, rbox(2.2, 2.1, 1.1, .1), '#f3587a', 0, 1, 0); add(q, rbox(2.5, .55, .6, .08), '#ffffff', 0, 1.55, .5);
    board(q, sign(sg.cinema, 2.2, .42, '#fff6d8', '#e8432e'), 2.2, .42, 0, 1.55, .81, .75); add(q, rbox(.8, .95, .1, .03), '#3a2350', 0, .4, .54);
    const bulb = glow('#ffd23f', .5, 2.6); for (let i = 0; i < 9; i++) add(q, ball(.05, 10), bulb, -1.1 + i * .275, 1.87, .78, { cast: false });
    add(q, flat(starPts(.32), .08), glow('#ffd23f', .2, 1.4), 0, 2.45, .1);
    for (const x of [-.75, .75]) add(q, rbox(.42, .6, .05, .02), x < 0 ? '#2d9cdb' : '#ffd23f', x, .62, .56);
    house(g, -2.2, -1.2, 1.15, 1.35, '#ffd98a', '#2d7fc1', .15); house(g, 2.35, -1.3, 1.2, 1.7, '#9bdcf5', '#e8432e', -.15); house(g, -3.3, -1.6, 1, 1.9, '#ffffff', '#7d5bd0', .2);
    lamp(g, -1.5, -.15); lamp(g, 1.75, -.15);
  },
  g => { // 港
    const l = at(g, -2.35, 0, -1.1); add(l, cyl(.34, .48, 2.1), '#ffffff', 0, 1, 0); add(l, cyl(.4, .435, .42), '#e8432e', 0, .85, 0); add(l, cyl(.355, .385, .38), '#e8432e', 0, 1.65, 0);
    add(l, cyl(.24, .24, .34), glow('#fff0b0', .3, 3), 0, 2.2, 0); add(l, cone(.36, .32), '#1f2350', 0, 2.52, 0);
    add(g, rbox(2.8, .12, .75, .04), '#c98d5a', .3, .2, .1); for (const x of [-.9, .3, 1.5]) add(g, cyl(.08, .08, .5), '#8a5a35', x, .1, .42);
    const s = at(g, 1.5, .1, -1.35, -.12); g.userData.ship = s; add(s, flat([[-1.25, .55], [1.35, .55], [.95, -.1], [-.95, -.1]], .8, .06), '#ffffff'); add(s, flat([[-1.09, .2], [1.14, .2], [.95, -.1], [-.95, -.1]], .84, .06), '#e8432e');
    add(s, rbox(1.3, .5, .6, .08), '#ffe9c4', -.1, .85, 0); add(s, cyl(.17, .17, .55), '#2d9cdb', -.35, 1.3, 0); add(s, cyl(.175, .175, .12), '#fff', -.35, 1.4, 0);
    for (const x of [-.5, -.1, .3]) add(s, cyl(.09, .09, .04), glow('#ffe08a', .1, 1.5), x, .87, .31, { r: [Math.PI / 2, 0, 0], cast: false });
    const o = at(g, 3.7, -.1, -.9); add(o, ball(.7), '#f5d38c', 0, 0, 0, { s: [1, .4, 1] }); add(o, cyl(.05, .08, 1), '#8a5a35', 0, .6, 0, { r: [0, 0, -.12] }); for (let i = 0; i < 6; i++) add(o, ball(.4, 14), '#3fa65a', .06 + Math.cos(i * 1.05) * .3, 1.08, Math.sin(i * 1.05) * .3, { s: [.9, .14, .35], r: [0, -i * 1.05, -.3] });
  },
  (g, sg) => { // 夕日の丘
    add(g, ball(2.6), '#7cc36a', .2, -1.35, -2, { s: [1.35, 1, .8] });
    const h = at(g, 2.35, .35, -.85, -.3); add(h, rbox(1.3, 1.05, .9, .06), '#ffe9c4', 0, .5, 0); add(h, rbox(1.6, .14, 1.25, .05), '#2d7fc1', 0, 1.15, .1, { r: [.18, 0, 0] }); board(h, sign(sg.shop, 1, .28, '#ffffff', '#1f2350'), 1, .28, 0, .92, .47);
    ['#ff8fb8', '#9bdcf5', '#ffd23f', '#ffffff', '#f3587a', '#8fd6a0'].forEach((c, i) => add(h, rbox(.22, .16, .02, .005), c, -.32 + i % 3 * .32, .62 - (i / 3 | 0) * .24, .47, { cast: false }));
    const p = at(g, -.15, .12, -.45, .1); add(p, cyl(.22, .24, .95), '#e8432e', 0, .45, 0); add(p, new T.SphereGeometry(.26, 24, 12, 0, 6.283, 0, 1.571), '#e8432e', 0, .92, 0, { s: [1, .6, 1] }); add(p, cyl(.27, .27, .06), '#c22f1d', 0, .92, 0); add(p, rbox(.26, .05, .04, .01), '#1f2350', 0, .74, .215); board(p, sign('〒', .2, .2, '#ffffff', '#e8432e'), .2, .2, 0, .5, .245);
    const b = at(g, -2.1, .3, -.8, .2); add(b, rbox(1.3, .1, .4, .04), '#b0713f', 0, .42, 0); add(b, rbox(1.3, .28, .07, .03), '#b0713f', 0, .72, -.18, { r: [-.15, 0, 0] }); for (const x of [-.5, .5]) add(b, rbox(.08, .42, .35, .03), '#1f2350', x, .2, 0);
  },
  (g, sg) => { // 雨上がりの広場
    const wet = c => new T.MeshStandardMaterial({ color: c, roughness: .08, metalness: .55, emissive: c, emissiveIntensity: .35 });
    for (const [x, z, r, c] of [[-.2, .75, .62, '#ff5fa2'], [2.1, .55, .45, '#49c9ff'], [-2.3, .5, .4, '#b58cff']]) add(g, cyl(r, r, .03, 40), wet(c), x, .0 + (z > .6 ? -.02 : .03), z, { s: [1.3, 1, .6], cast: false });
    add(g, cyl(1.25, 1.35, .28, 40), '#8f78d8', .1, .1, -1); add(g, cyl(1.12, 1.12, .05, 40), '#ffffff', .1, .26, -1);
    const n = (t, x, y, w, h, bg, fg) => { add(g, rbox(w + .16, h + .16, .2, .06), '#241f4d', x, y, -1.72); board(g, sign(t, w, h, bg, fg), w, h, x, y, -1.6, 1.3); };
    add(g, rbox(1.3, 2.7, .9, .08), '#5a55a8', -2.15, 1.25, -2.1); add(g, rbox(1.5, 2.2, .9, .08), '#6e4f9e', 2.35, 1, -2.1); add(g, rbox(1.2, 3.2, .8, .08), '#453f8c', .7, 1.4, -2.7);
    n(sg.cafe, -2.05, 1.6, .5, 1.1, '#2a1748', '#ff7bb8'); n(sg.music, 2.2, 1.45, .5, 1.05, '#10284f', '#5fe0ff'); n('BAR', .75, 2.35, .8, .38, '#33123f', '#ffd23f');
    const cs = ['#ffd23f', '#ff7bb8', '#5fe0ff']; for (let i = 0; i <= 14; i++) { const u = i / 14; add(g, ball(.065, 10), glow(cs[i % 3], .6, 2.4), -2.6 + u * 5.2, 2.75 - Math.sin(u * Math.PI) * .75, -.75, { cast: false }); }
    for (const x of [-2.65, 2.65]) add(g, cyl(.035, .05, 2.8), '#241f4d', x, 1.35, -.75);
    const u = at(g, -1.05, .5, -1.05, .5); add(u, rbox(.34, .6, .22, .1), '#c4472d', 0, .2, 0); add(u, rbox(.08, .7, .05, .02), '#5b3520', 0, .75, 0);
  },
  g => { // 宿の食卓
    const h = at(g, .1, 0, -1.6); add(h, rbox(4.4, 1.35, 1.3, .06), '#fff1d6', 0, .65, 0); add(h, flat([[-2.6, 0], [2.6, 0], [2, .75], [-2, .75]], 1.5, .06), '#33406f', 0, 1.35, 0); add(h, rbox(2.4, .85, 1, .05), '#fff1d6', 0, 2.4, 0); add(h, flat([[-1.6, 0], [1.6, 0], [1.15, .6], [-1.15, .6]], 1.2, .06), '#33406f', 0, 2.8, 0);
    const w = glow('#ffcf70', .1, 1.5); for (const x of [-1.7, -.95, .95, 1.7]) add(h, rbox(.58, .75, .05, .01), w, x, .7, .66, { cast: false }); for (const x of [-.7, 0, .7]) add(h, rbox(.5, .45, .05, .01), w, x, 2.4, .51, { cast: false });
    for (const x of [-1.7, -.95, .95, 1.7]) { add(h, rbox(.03, .75, .03, .005), '#7a4b2c', x, .7, .7, { cast: false }); add(h, rbox(.58, .03, .03, .005), '#7a4b2c', x, .7, .7, { cast: false }); }
    board(h, sign('ゆ', .62, .62, '#c22f1d', '#ffffff'), .62, .62, 0, .95, .68, .5);
    for (const x of [-.62, .62]) add(h, ball(.19, 20), glow('#ff6a3d', .3, 2), x, 1.12, .85, { s: [1, 1.25, 1] });
    const t = at(g, 0, 0, .15); add(t, cyl(.62, .62, .09, 36), '#a8643a', 0, .42, 0); add(t, cyl(.1, .2, .4), '#7a4b2c', 0, .2, 0);
    for (const [x, z, c] of [[-.3, .2, '#fff'], [.28, .22, '#9bdcf5'], [.05, -.25, '#ffd23f']]) { add(t, cyl(.09, .07, .13), c, x, .53, z); } add(t, ball(.17, 20), '#3b7f5a', 0, .6, .02, { s: [1, .8, 1] }); add(t, cyl(.025, .035, .16), '#3b7f5a', .19, .62, .02, { r: [0, 0, -.8] });
  },
  g => { // 星見の丘
    add(g, ball(2.2), '#7cc36a', -1.6, -1.3, -2.2, { s: [1.4, 1, .8] });
    const t = at(g, 2.35, 0, -1, -.35); add(t, cone(1.05, 1.5, 4), '#ff8a3d', 0, .72, 0, { r: [0, Math.PI / 4, 0], s: [1.1, 1, .9] }); add(t, flat([[-.28, 0], [.28, 0], [0, .85]], .02, .005), glow('#ffe08a', .1, 1.4), 0, .02, .55, { r: [-.5, 0, 0], cast: false });
    const s = at(g, -2.3, .15, -.75, .5); for (let i = 0; i < 3; i++) { const a = i * 2.094; add(s, cyl(.03, .03, 1.1), '#7a4b2c', Math.sin(a) * .2, .45, Math.cos(a) * .2, { r: [-Math.cos(a) * .38, 0, Math.sin(a) * .38] }); } add(s, cyl(.17, .12, 1.15), '#ffffff', .12, 1.15, 0, { r: [0, 0, -.9] }); add(s, cyl(.18, .18, .14), '#e8432e', .55, 1.49, 0, { r: [0, 0, -.9] });
    const f = at(g, 0, .02, -.55); for (let i = 0; i < 3; i++) add(f, cyl(.06, .06, .6), '#7a4b2c', 0, .08, 0, { r: [Math.PI / 2, 0, i * 1.05] }); add(f, cone(.2, .55, 12), glow('#ff8a2b', 1, 2.2), 0, .36, 0, { cast: false }); add(f, cone(.11, .32, 12), glow('#ffe37a', 1.4, 3), 0, .3, .1, { cast: false }); g.userData.fire = f;
  },
];

/* ---------- 世界 ---------- */
// 空: [上の色, 下の色, 日差しの色, 日差しの強さ, 夜の度合い]。先頭はファーストビュー
const SKY = [
  ['#4db5f0', '#c4ecff', '#fff3dc', 2.6, 0], ['#63bdf0', '#ffe2c4', '#ffe6bf', 2.5, 0], ['#45aeee', '#c9eeff', '#fff6e6', 2.8, 0], ['#3aa5ea', '#bfeaff', '#fffaf0', 3, 0], ['#2f9be6', '#b5ecf7', '#fff6e0', 2.9, 0],
  ['#ef6a6e', '#ffd070', '#ffb56b', 2.7, .15], ['#41388f', '#ee8a9c', '#e6a0ff', 1.25, .7], ['#1c2160', '#5a55a8', '#a9b4ff', .8, 1], ['#0c1238', '#2c3a8c', '#9fb4ff', .75, 1], ['#0c1238', '#2c3a8c', '#9fb4ff', .75, 1],
].map(s => [new T.Color(s[0]), new T.Color(s[1]), new T.Color(s[2]), s[3], s[4]]);
const lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createWorld(canvas, { still = false, ratio = Math.min(devicePixelRatio, 1.75), shadow = 2048, signs = SIGNS, flip = false } = {}) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: still });
  renderer.setPixelRatio(ratio); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.NoToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 200);
  const hemi = new T.HemisphereLight('#ffffff', '#a8d08d', 1.5), sun = new T.DirectionalLight('#fff', 2.6);
  sun.castShadow = true; sun.shadow.mapSize.set(shadow, shadow); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { near: 1, far: 50 }); scene.add(hemi, sun, sun.target);
  const warm = new T.PointLight('#ffb060', 0, 12, 1.4); warm.position.set(0, R + 2.4, 5); scene.add(warm);

  const planet = new T.Group(); scene.add(planet);
  add(planet, new T.SphereGeometry(R, 96, 72), '#86cc6d', 0, 0, 0, { cast: false });
  const band = (lat, w, c, lift) => { const pts = []; for (let i = -6; i <= 6; i++) { const a = lat + w * i / 6; pts.push(new T.Vector2((R + lift) * Math.cos(a), (R + lift) * Math.sin(a))); } return add(planet, new T.LatheGeometry(pts, 160), new T.MeshStandardMaterial({ color: c, roughness: .9, side: T.DoubleSide }), 0, 0, 0, { r: [Math.PI / 2, 0, 0], cast: false }); };
  band(.055, .062, '#f6e3b8', .025); band(-.29, .04, '#b9a58c', .02);
  for (const l of [-.275, -.305]) band(l, .003, '#5b6178', .07);
  const pin = (ang, lat, lift = 0) => { const p = new T.Group(), q = new T.Group(); q.position.y = R + lift; p.add(q); p.quaternion.setFromAxisAngle(new T.Vector3(0, 0, 1), -ang).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), lat)); planet.add(p); q.pivot = p; return q; };
  // 海
  { const g = new T.SphereGeometry(R + .045, 48, 32, 0, 6.2832, 0, .36); const sea = pin(3 * 45 * D + .07, -.27); add(sea, g, new T.MeshStandardMaterial({ color: '#2f9fe0', roughness: .18, metalness: .1 }), 0, -R, 0, { s: [1.0, 1, 1], cast: false }); add(sea, new T.SphereGeometry(R + .03, 48, 32, 0, 6.2832, 0, .385), '#f8e6b4', 0, -R, 0, { cast: false }); }
  // 停留所と住人
  const chars = {}, stops = [];
  SCENES.forEach((f, i) => {
    const g = pin(i * 45 * D, 0); f(g, signs); stops.push(g);
    CAST[i].forEach((id, k) => { const c = character(id); const x = k ? .98 : -.98; c.position.set(x, -.04 - x * x / 20, .75); c.rotation.y = k ? -.2 : .2; c.scale.setScalar(1.04); c.userData.stop = i; c.userData.y0 = c.position.y; g.add(c); chars[id] = c; });
  });
  // 木と花
  let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const leaf = ['#3fa65a', '#5cb85c', '#2f8f57', '#8ccf58'];
  for (let i = 0; i < 120; i++) {
    const a = rnd() * 360, near = Math.abs(((a + 22.5) % 45) - 22.5), front = rnd() < .45, lat = front ? .2 + rnd() * .75 : -.42 - rnd() * .5;
    if (a > 118 && a < 158 && !front) continue; if (front && near < 15 && lat < .42) continue;
    const q = pin(a * D, lat, -.03), s = (front ? .45 : .8) + rnd() * .5; q.scale.setScalar(s); add(q, cyl(.07, .1, .5, 8), '#8a5a35', 0, .22, 0);
    const c = leaf[rnd() * 4 | 0]; if (rnd() < .5) add(q, ball(.45, 14), c, 0, .85, 0, { s: [1, 1.15, 1] }); else { add(q, cone(.48, .8, 12), c, 0, .75, 0); add(q, cone(.36, .65, 12), c, 0, 1.15, 0); }
  }
  for (let i = 0; i < 90; i++) { const q = pin(rnd() * 6.283, .16 + rnd() * .7, 0); add(q, ball(.05, 8), ['#fff', '#ff8fb8', '#ffd23f', '#f3587a'][rnd() * 4 | 0], 0, .05, 0, { cast: false }); }
  // 手前の斜面: 池、草地、小さな村、風車
  const cap = (a, lat, r, c, lift, o = {}) => { const q = pin(a * D, lat); add(q, new T.SphereGeometry(R + lift, 40, 8, 0, 6.2832, 0, r / R), new T.MeshStandardMaterial({ color: c, roughness: .9, ...o }), 0, -R, 0, { s: o.s || 1, cast: false }); return q; };
  for (let i = 0; i < 26; i++) cap(rnd() * 360, .25 + rnd() * .9, .5 + rnd() * 1.1, ['#79c05f', '#98d97c', '#a6df84'][i % 3], .008 + i * .0004);
  for (const [a, l, r] of [[-8, .52, 1.25], [70, .62, 1], [160, .6, 1.2], [245, .55, 1.1]]) { cap(a, l, r + .16, '#f6e3b8', .022); cap(a, l, r, '#4bb4ee', .03, { roughness: .15 }); }
  for (const [a, l, w, h, c, d] of [[24, .4, .7, .8, '#ffffff', '#e8432e'], [31, .5, .6, .7, '#ffd98a', '#2d7fc1'], [17, .6, .65, .75, '#ffc7d8', '#7d5bd0'], [-38, .42, .7, .8, '#ffffff', '#2d7fc1'], [-31, .56, .6, .7, '#ffd98a', '#e8432e'], [112, .5, .7, .8, '#ffffff', '#e8432e'], [203, .5, .7, .8, '#ffd98a', '#7d5bd0'], [292, .5, .7, .8, '#ffffff', '#2d7fc1']]) house(pin(a * D, l), 0, 0, w, h, c, d);
  const mills = [[48, .62], [-20, .3], [248, .42], [135, .45]].map(([a, l]) => { const q = pin(a * D, l); add(q, cyl(.2, .34, 1.3), '#ffffff', 0, .6, 0); add(q, cone(.3, .35), '#e8432e', 0, 1.4, 0); const b = at(q, 0, 1.2, .32); for (let i = 0; i < 4; i++) { const w = new T.Group(); w.rotation.z = i * 1.571; add(w, rbox(.17, .75, .03, .01), '#ffd23f', .05, .45, 0); b.add(w); } add(b, ball(.07, 12), '#1f2350'); return b; });
  bake(planet, [...Object.values(chars), ...mills, stops[3].userData.ship, stops[7].userData.fire]);
  // 気球
  const balloon = new T.Group(); scene.add(balloon); add(balloon, ball(1, 40), '#ffd23f', 0, 0, 0, { s: [1, 1.08, 1], cast: false }); for (let i = 0; i < 4; i++) add(balloon, ball(1.006, 40), '#e8432e', 0, 0, 0, { s: [.36, 1.08, 1], r: [0, i * .785, 0], cast: false }); add(balloon, rbox(.42, .32, .42, .06), '#a8643a', 0, -1.65, 0, { cast: false }); for (const x of [-.17, .17]) add(balloon, cyl(.012, .012, .7), '#7a4b2c', x, -1.25, 0, { cast: false });
  // 列車
  const train = new T.Group(); planet.add(train);
  const cars = [0, 1, 2, 3].map(i => { const p = new T.Group(), q = new T.Group(); q.position.y = R + .12; p.add(q); const z = i ? 1 : 0;
    add(q, rbox(1.7, .78, .72, .16), i ? '#e8432e' : '#e8432e', 0, .5, 0); add(q, rbox(1.72, .16, .735, .05), '#ffffff', 0, .3, 0); const w = glow('#ffe9a8', .12, 1.7); for (const x of [-.55, -.18, .19, .56]) add(q, rbox(.26, .27, .75, .03), w, x, .62, 0, { cast: false }); add(q, rbox(1.5, .08, .55, .03), '#c9d3de', 0, .92, 0); if (!z) add(q, ball(.08, 12), glow('#fff6c8', 1, 3), .86, .3, .2); train.add(p); return p; });
  // 雲
  const clouds = Array.from({ length: 11 }, (_, i) => { const q = pin(i * 32.7 * D, -.5 - rnd() * .3, 3.6 + rnd() * 2.4), m = new T.MeshStandardMaterial({ color: '#fff', roughness: 1, emissive: '#fff', emissiveIntensity: .16 }); for (const [x, y, r] of [[-.7, 0, .42], [0, .15, .62], [.65, 0, .46], [.2, -.1, .5]]) add(q, ball(r, 16), m, x, y, 0, { cast: false }); q.pivot.userData.m = m; return q.pivot; });
  // 夕日・月・星
  const disc = new T.Mesh(new T.CircleGeometry(3.4, 64), new T.MeshBasicMaterial({ color: '#fff0a8', transparent: true })); scene.add(disc);
  const moon = new T.Mesh(ball(1.1), new T.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffe9a0', emissiveIntensity: .75 })); scene.add(moon);
  const sp = []; for (let i = 0; i < 900; i++) { const a = rnd() * 6.283, b = rnd(); sp.push(Math.cos(a) * 70 * Math.sqrt(b), (rnd() - .35) * 70, -45 - rnd() * 20); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  const stars = new T.Points(sg, new T.PointsMaterial({ color: '#fff8dc', size: 2.1 * ratio, sizeAttenuation: false, transparent: true, opacity: 0 })); scene.add(stars);

  const st = { pos: 0, cur: 0, mx: 0, my: 0, lift: 0, w: 1, h: 1, guest: null };
  const camY = [], v = new T.Vector3(), sky = [new T.Color(), new T.Color()];
  function size(w, h) { st.w = w; st.h = h; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  // pos: 0=表紙, 1..8=停留所, 9=星空のしめくくり
  function frame(time, dt = 1 / 60, snap = false) {
    st.cur = snap ? st.pos : lerp(st.cur, st.pos, 1 - Math.exp(-dt * 6));
    const p = clamp(st.cur, 0, 9), i = Math.min(8, Math.floor(p)), f = ease(p - i), A = SKY[i], B = SKY[i + 1];
    sky[0].lerpColors(A[0], B[0], f); sky[1].lerpColors(A[1], B[1], f); sun.color.lerpColors(A[2], B[2], f); sun.intensity = lerp(A[3], B[3], f);
    const night = lerp(A[4], B[4], f); hemi.intensity = lerp(1.55, .95, night); hemi.color.set('#ffffff').lerp(v3c('#8f9cff'), night); hemi.groundColor.set('#a8d08d').lerp(v3c('#4a4fa0'), night);
    for (const [m, a, b] of glows) m.emissiveIntensity = lerp(a, b, night); warm.intensity = night * 16;
    const q = p < 1 ? lerp(-.42, 0, f) : p > 8 ? 7 : i - 1 + f; planet.rotation.z = q * 45 * D;
    const wide = st.w / st.h > .95, far = p < 1 ? 1 - f : 0, end = p > 8 ? f : 0;
    let dist = (wide ? 19 : 21 + Math.max(0, .62 - st.w / st.h) * 26); dist = lerp(dist, wide ? 39 : 52, far); dist = lerp(dist, wide ? 21 : 27, end);
    const hh = Math.tan(15 * D) * dist, hw = hh * cam.aspect;
    // 文字の置き場所を空けて星をずらす(広い画面は右(アラビア語は左)、縦長は上)
    const ox = wide ? (flip ? -1 : 1) * lerp(lerp(-hw * .36, -hw * .46, far), 0, end) : 0, oy = wide ? lerp(lerp(R + 1.75, R - 1.2, far), R + 3.1, end) : lerp(lerp(R - hh * .27, R + 4.3, far), R + 4.6, end) - hh * st.lift;
    const mx = st.mx * .5, my = st.my * .25;
    cam.position.set(ox + mx, oy + lerp(1.9, 5, far) + my, dist); cam.lookAt(ox, oy, 0); cam.updateMatrixWorld();
    sun.position.set(-7 + (p > 4 ? 3 : 0), R + 11, 11); sun.target.position.set(0, R - 1, 0); const sc = lerp(6.5, 15, far); Object.assign(sun.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc }); sun.shadow.camera.updateProjectionMatrix();
    const sset = clamp(1 - Math.abs(p - 5) * 1.15, 0, 1); disc.visible = sset > 0; disc.material.opacity = Math.min(1, sset * 2); disc.position.set(wide ? -.4 : .6, R + lerp(-3, 2.6, ease(sset)), -9);
    moon.visible = p > 6; const mn = ease(clamp(p - 6, 0, 1)); moon.position.set(wide ? 5.2 + end * 6 : 3.6, R + lerp(-2, wide ? 5.3 : 6.4, mn) - end * (wide ? .3 : 14), -9);
    stars.material.opacity = clamp((night - .55) * 2.4, 0, 1); stars.rotation.z = p * .06;
    clouds.forEach((c, k) => { c.rotation.z += dt * .012 * (1 + k % 3 * .4) * (still ? 0 : 1); c.userData.m.color.set('#ffffff').lerp(v3c('#5a62b0'), night); c.userData.m.emissiveIntensity = lerp(.2, .02, night); });
    const tr = still ? .32 : time * .13; cars.forEach((c, k) => c.quaternion.setFromAxisAngle(v.set(0, 0, 1), -(tr - k * .183)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -.29)));
    const all = Object.values(chars); if (st.guest) all.push(st.guest);
    for (const c of all) { const u = c.userData, a = time * 2.2 + u.phase, b = still ? 0 : Math.sin(a); u.hop = Math.max(0, u.hop - dt * 1.5); const jump = Math.sin((1 - u.hop) * Math.PI) * (u.hop > 0 ? .9 : 0);
      u.body.scale.set(1 - b * .022, 1 + b * .03, 1 - b * .022); u.body.rotation.z = still ? 0 : Math.sin(a * .5) * .045; u.body.position.y = jump; u.body.rotation.y = u.hop > 0 ? (1 - ease(1 - u.hop)) * -6.283 : 0;
      const bl = still ? 1 : (Math.sin(time * .9 + u.phase * 3) > .992 ? .1 : 1); for (const e of u.eyes) e.scale.y = bl; }
    if (!still) for (const b of mills) b.rotation.z = -time * .7;
    balloon.visible = p < 5.5 && !st.plain; balloon.position.set((flip && !wide ? -1 : 1) * ((wide ? 4.9 : 3.4) + Math.sin(time * .2) * .4 + far * 2.4 - Math.max(0, p - 1) * .35), R + (wide ? 5.2 : 5.6) - far * .7 + Math.sin(time * .5) * .15, -3); balloon.scale.setScalar(.75 + far * .55);
    const sh = stops[3].userData.ship; if (sh && !still) { sh.position.y = .1 + Math.sin(time * 1.4) * .05; sh.rotation.z = Math.sin(time * 1.1) * .03; }
    const fr = stops[7].userData.fire; if (fr && !still) fr.scale.set(1, 1 + Math.sin(time * 11) * .1, 1);
    renderer.render(scene, cam);
    return { top: sky[0], bottom: sky[1], night };
  }
  const tmp = {}; function v3c(h) { return tmp[h] || (tmp[h] = new T.Color(h)); }
  // 頭の上の画面座標
  function headOf(id) { const c = chars[id]; v.set(0, 1.75, 0); c.localToWorld(v); const inFront = v.y > 6; v.project(cam); return { x: (v.x + 1) / 2 * st.w, y: (1 - v.y) / 2 * st.h, inFront }; }
  const ray = new T.Raycaster();
  function pick(x, y) { ray.setFromCamera(new T.Vector2(x / st.w * 2 - 1, 1 - y / st.h * 2), cam); const cs = Object.values(chars).concat(st.guest || []); const hit = ray.intersectObjects(cs, true)[0]; if (!hit) return null; let o = hit.object; while (o && !o.userData.id) o = o.parent; return o; }
  function hop(id) { const c = chars[id]; if (c) c.userData.hop = 1; }
  const guestHome = { infj: chars.infj.position.x, enfj: chars.enfj.position.x };
  function guest(id) { if (st.guest) st.guest.removeFromParent(); if (!id) { st.guest = null; for (const k of ['infj', 'enfj']) { chars[k].visible = true; chars[k].position.x = guestHome[k]; } return; } const c = st.guest = character(id); c.position.set(0, -.1, 1.7); c.scale.setScalar(1.35); c.userData.hop = 1; stops[7].add(c); for (const k of ['infj', 'enfj']) { chars[k].visible = k !== id; chars[k].position.x = k === 'infj' ? -1.75 : 1.75; } }
  return { st, size, frame, headOf, pick, hop, guest, renderer, scene, cam, chars, dispose: () => renderer.dispose() };
}

// 図鑑用ポートレート(透過)
export function portrait(canvas, id, px) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(px, px, false);
  const s = new T.Scene(), c = new T.PerspectiveCamera(22, 1, .1, 50); c.position.set(0, 1.25, 5.4); c.lookAt(0, .78, 0);
  s.add(new T.HemisphereLight('#ffffff', '#c8c4e8', 1.7)); const d = new T.DirectionalLight('#fff4e0', 2.5); d.position.set(-3, 5, 5); s.add(d);
  const m = character(id); m.rotation.y = -.12; s.add(m); for (const [g, a] of glows) g.emissiveIntensity = a; r.render(s, c); return canvas;
}
