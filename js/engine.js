/* ห้องฝึกลูก — engine: random, helpers, figures, registry */
(function(){
const QB = window.QB = {};

/* ---------- random ---------- */
function rng(seed){
  let a = seed >>> 0;
  const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.int = (lo, hi) => lo + Math.floor(f() * (hi - lo + 1));
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  f.shuffle = arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  f.sample = (arr, k) => f.shuffle(arr).slice(0, k);
  return f;
}
function hash(s){ let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
QB.rng = rng; QB.hash = hash;

/* ---------- number & text helpers ---------- */
const nf = x => { let s = (+(+x).toFixed(6)).toString(); let [i, d] = s.split('.'); const neg = i[0] === '-'; if (neg) i = i.slice(1); i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (neg ? '-' : '') + i + (d ? '.' + d : ''); };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const F = (n, d) => `<span class="fr" data-t="${n} ส่วน ${d}"><i>${n}</i><i>${d}</i></span>`;
const M = (w, n, d) => `<span class="mx" data-t="${w} เศษ ${n} ส่วน ${d}">${w}${F(n, d)}</span>`;
/* simplified fraction, as mixed number when > 1 */
function fr(n, d, mixed = true){
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (d === 1) return String(n);
  if (mixed && n > d) return M(Math.floor(n / d), n % d, d);
  return F(n, d);
}
const tp = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const TD = ['ศูนย์','หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'], TP = ['','สิบ','ร้อย','พัน','หมื่น','แสน'];
function thai6(n){ const s = String(n), L = s.length; let o = '';
  for (let i = 0; i < L; i++) { const d = +s[i], p = L - 1 - i; if (!d) continue;
    if (p === 1 && d === 1) o += 'สิบ'; else if (p === 1 && d === 2) o += 'ยี่สิบ'; else if (p === 0 && d === 1 && L > 1) o += 'เอ็ด'; else o += TD[d] + TP[p]; }
  return o; }
function thaiNum(n){ if (n === 0) return 'ศูนย์'; if (n < 1e6) return thai6(n); const hi = Math.floor(n / 1e6), lo = n % 1e6; return thaiNum(hi) + 'ล้าน' + (lo ? thai6(lo) : ''); }
Object.assign(QB, { nf, gcd, lcm, F, M, fr, tp, thaiNum, TD });

/* numeric answer builder */
QB.N = (q, a, cands, ex, lv, unit = '') => ({ q, a: nf(a) + unit, w: cands.filter(x => x !== a && Number.isFinite(x) && x >= 0).map(x => nf(x) + unit), ex, lv });

/* ---------- bank helpers ---------- */
const H = QB.H = {};
/* list of [term, description, explain?] */
H.pairs = (list, o = {}) => {
  const fq = o.fq === false ? null : (o.fq || (t => `"${t}" หมายถึงข้อใด`));
  const rq = o.rq === false ? null : (o.rq || (d => `ข้อใดหมายถึง "${d}"`));
  return r => {
    const [t, d, ex] = r.pick(list);
    const oth = list.filter(x => x[1] !== d && x[0] !== t);
    const exp = ex || (o.ex ? o.ex(t, d) : `${t} — ${d}`);
    const rev = rq && (!fq || r() < 0.5);
    if (rev) return { q: rq(d, t), a: t, w: r.sample(oth, 6).map(x => x[0]), ex: exp, lv: o.lvR || 2 };
    return { q: fq(t, d), a: d, w: r.sample(oth, 6).map(x => x[1]), ex: exp, lv: o.lvF || 1 };
  };
};
/* {category: [items]} */
H.cats = (obj, o = {}) => {
  const names = Object.keys(obj);
  const all = names.flatMap(c => obj[c].map(it => [it, c]));
  const lab = o.label || (c => c);
  const is = o.is || (c => `ข้อใดเป็น${lab(c)}`);
  const not = o.not === false ? null : (o.not || (c => `ข้อใดไม่ใช่${lab(c)}`));
  const of = (names.length >= 4 && o.of !== false) ? (o.of || (it => `"${it}" จัดอยู่ในกลุ่มใด`)) : null;
  const exf = o.ex || ((it, c) => `"${it}" จัดเป็น${lab(c)}`);
  return r => {
    const [it, c] = r.pick(all);
    const f = r.int(0, 2);
    if (f === 1 && not) {
      const d = r.pick(names.filter(x => x !== c && obj[x].length >= 3 && !/ไม่/.test(lab(x))));
      if (!d) return null;
      return { q: not(d), a: it, w: r.sample(obj[d], 3), ex: `${exf(it, c)} จึงไม่ใช่${lab(d)}`, lv: 2 };
    }
    if (f === 2 && of) return { q: of(it), a: lab(c), w: names.filter(x => x !== c).map(lab), ex: exf(it, c), lv: 2 };
    const other = all.filter(x => x[1] !== c).map(x => x[0]);
    return { q: is(c), a: it, w: r.sample(other, 6), ex: exf(it, c), lv: 1 };
  };
};
/* [q, a, w1, w2, w3, ex, lv?] */
H.facts = list => r => { const f = r.pick(list); return { q: f[0], a: f[1], w: [f[2], f[3], f[4]], ex: f[5] || '', lv: f[6] || 2 }; };
H.mix = (...gs) => { const items = gs.map(g => Array.isArray(g) ? g : [g, 1]); const tot = items.reduce((s, x) => s + x[1], 0);
  return (r, L) => { let x = r() * tot; for (const [g, w] of items) { if ((x -= w) < 0) return g(r, L); } return items[0][0](r, L); }; };

/* ---------- figures (SVG strings) ---------- */
const fig = QB.fig = {};
const P = (cx, cy, R, deg) => [cx + R * Math.cos(deg * Math.PI / 180), cy - R * Math.sin(deg * Math.PI / 180)];
const r1 = x => Math.round(x * 10) / 10;
fig.protractor = (deg, fromLeft) => {
  const cx = 200, cy = 205, R = 172; let s = `<svg viewBox="0 0 400 240" class="fg" role="img" aria-label="โพรแทรกเตอร์">`;
  s += `<path d="M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z" class="pt"/>`;
  for (let d = 0; d <= 180; d++) { const len = d % 10 === 0 ? 14 : d % 5 === 0 ? 9 : 5; const [x1, y1] = P(cx, cy, R, d), [x2, y2] = P(cx, cy, R - len, d); s += `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="tk"/>`; }
  for (let d = 0; d <= 180; d += 10) { const [ox, oy] = P(cx, cy, R - 24, d), [ix, iy] = P(cx, cy, R - 50, d); s += `<text x="${r1(ox)}" y="${r1(oy + 4)}" text-anchor="middle" class="t11">${180 - d}</text><text x="${r1(ix)}" y="${r1(iy + 3)}" text-anchor="middle" class="t9">${d}</text>`;
    const [a1, b1] = P(cx, cy, R - 60, d), [a2, b2] = P(cx, cy, R - 66, d); s += `<line x1="${r1(a1)}" y1="${r1(b1)}" x2="${r1(a2)}" y2="${r1(b2)}" class="tk"/>`; }
  const base = fromLeft ? 180 : 0;
  const [bx, by] = P(cx, cy, R + 22, base), [rx, ry] = P(cx, cy, R + 26, deg);
  const lo = Math.min(base, deg), hi = Math.max(base, deg);
  const [ax1, ay1] = P(cx, cy, 34, lo), [ax2, ay2] = P(cx, cy, 34, hi);
  s += `<line x1="${cx}" y1="${cy}" x2="${r1(bx)}" y2="${r1(by)}" class="ray"/><line x1="${cx}" y1="${cy}" x2="${r1(rx)}" y2="${r1(ry)}" class="ray"/>`;
  s += `<path d="M${r1(ax1)},${r1(ay1)} A34,34 0 0 0 ${r1(ax2)},${r1(ay2)}" class="arc"/><circle cx="${cx}" cy="${cy}" r="4" class="dot"/></svg>`;
  return s;
};
function niceStep(mx){ for (const s of [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000]) if (mx / s <= 10) return s; return 10000; }
fig.bars = (labels, vals, unit = '', stepIn) => {
  const W = 400, Hh = 250, l = 48, b = 42, t = 22, rg = 8; const step = stepIn || niceStep(Math.max(...vals)); const mx = step * Math.ceil(Math.max(...vals) / step + 0.001);
  const ih = Hh - t - b, iw = W - l - rg, bw = iw / labels.length; let s = `<svg viewBox="0 0 ${W} ${Hh}" class="fg" role="img" aria-label="แผนภูมิแท่ง">`;
  for (let v = 0; v <= mx + 1e-9; v += step) { const y = r1(t + ih - v / mx * ih); s += `<line x1="${l}" x2="${W - rg}" y1="${y}" y2="${y}" class="gr"/><text x="${l - 6}" y="${y + 4}" text-anchor="end" class="t10">${nf(v)}</text>`; }
  labels.forEach((lb, i) => { const h = vals[i] / mx * ih, x = l + i * bw + bw * .22; s += `<rect x="${r1(x)}" y="${r1(t + ih - h)}" width="${r1(bw * .56)}" height="${r1(h)}" rx="3" class="bk"/><text x="${r1(x + bw * .28)}" y="${Hh - b + 20}" text-anchor="middle" class="t11">${lb}</text>`; });
  s += `<line x1="${l}" x2="${l}" y1="${t - 6}" y2="${t + ih}" class="ax"/><line x1="${l}" x2="${W - rg}" y1="${t + ih}" y2="${t + ih}" class="ax"/>`;
  if (unit) s += `<text x="${l - 40}" y="12" class="t10">(${unit})</text>`;
  return s + '</svg>';
};
fig.line = (labels, vals, unit = '', stepIn) => {
  const W = 400, Hh = 250, l = 48, b = 42, t = 22, rg = 18; const step = stepIn || niceStep(Math.max(...vals)); const mx = step * Math.ceil(Math.max(...vals) / step + 0.001);
  const ih = Hh - t - b, iw = W - l - rg, dx = iw / (labels.length - 1 || 1); let s = `<svg viewBox="0 0 ${W} ${Hh}" class="fg" role="img" aria-label="กราฟเส้น">`;
  for (let v = 0; v <= mx + 1e-9; v += step) { const y = r1(t + ih - v / mx * ih); s += `<line x1="${l}" x2="${W - rg}" y1="${y}" y2="${y}" class="gr"/><text x="${l - 6}" y="${y + 4}" text-anchor="end" class="t10">${nf(v)}</text>`; }
  const pts = vals.map((v, i) => [r1(l + i * dx), r1(t + ih - v / mx * ih)]);
  s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="pl"/>`;
  pts.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" class="pd"/><text x="${p[0]}" y="${Hh - b + 20}" text-anchor="middle" class="t11">${labels[i]}</text>`; });
  s += `<line x1="${l}" x2="${l}" y1="${t - 6}" y2="${t + ih}" class="ax"/><line x1="${l}" x2="${W - rg}" y1="${t + ih}" y2="${t + ih}" class="ax"/>`;
  if (unit) s += `<text x="${l - 40}" y="12" class="t10">(${unit})</text>`;
  return s + '</svg>';
};
fig.pie = (labels, pcts) => {
  const cx = 108, cy = 112, R = 96; let a0 = 90, s = `<svg viewBox="0 0 400 225" class="fg" role="img" aria-label="แผนภูมิรูปวงกลม">`;
  pcts.forEach((p, i) => { const a1 = a0 - p * 3.6; const [x1, y1] = P(cx, cy, R, a0), [x2, y2] = P(cx, cy, R, a1);
    s += `<path d="M${cx},${cy} L${r1(x1)},${r1(y1)} A${R},${R} 0 ${p > 50 ? 1 : 0} 1 ${r1(x2)},${r1(y2)} Z" class="p${i}"/>`;
    if (p >= 8) { const [tx, ty] = P(cx, cy, R * .62, (a0 + a1) / 2); s += `<text x="${r1(tx)}" y="${r1(ty + 4)}" text-anchor="middle" class="t11 pw">${p}%</text>`; }
    a0 = a1; });
  labels.forEach((lb, i) => { const y = 30 + i * 32; s += `<rect x="232" y="${y - 12}" width="16" height="16" rx="3" class="p${i}"/><text x="256" y="${y + 1}" class="t12">${lb} ${pcts[i]}%</text>`; });
  return s + '</svg>';
};
fig.clock = (h, m) => {
  const c = 100, R = 88; let s = `<svg viewBox="0 0 200 200" class="fg sq" role="img" aria-label="นาฬิกา"><circle cx="${c}" cy="${c}" r="${R}" class="ck"/>`;
  for (let i = 0; i < 60; i++) { const a = 90 - i * 6, len = i % 5 ? 4 : 9; const [x1, y1] = P(c, c, R - 3, a), [x2, y2] = P(c, c, R - 3 - len, a); s += `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="tk"/>`; }
  for (let i = 1; i <= 12; i++) { const [x, y] = P(c, c, R - 24, 90 - i * 30); s += `<text x="${r1(x)}" y="${r1(y + 6)}" text-anchor="middle" class="t16">${i}</text>`; }
  const ha = 90 - ((h % 12) + m / 60) * 30, ma = 90 - m * 6; const [hx, hy] = P(c, c, R * .5, ha), [mx, my] = P(c, c, R * .78, ma);
  s += `<line x1="${c}" y1="${c}" x2="${r1(hx)}" y2="${r1(hy)}" class="hh"/><line x1="${c}" y1="${c}" x2="${r1(mx)}" y2="${r1(my)}" class="mh"/><circle cx="${c}" cy="${c}" r="5" class="dot"/></svg>`;
  return s;
};
fig.fracRect = (n, d) => { const W = 320, h = 60, w = W / d; let s = `<svg viewBox="-4 -4 ${W + 8} ${h + 8}" class="fg wide" role="img" aria-label="รูปแบ่งส่วน">`;
  for (let i = 0; i < d; i++) s += `<rect x="${r1(i * w)}" y="0" width="${r1(w)}" height="${h}" class="${i < n ? 'sh' : 'un'}"/>`; return s + '</svg>'; };
fig.fracCircle = (n, d) => { const c = 80, R = 72; let s = `<svg viewBox="0 0 160 160" class="fg sq" role="img" aria-label="วงกลมแบ่งส่วน">`;
  for (let i = 0; i < d; i++) { const a0 = 90 - i * 360 / d, a1 = 90 - (i + 1) * 360 / d; const [x1, y1] = P(c, c, R, a0), [x2, y2] = P(c, c, R, a1); s += `<path d="M${c},${c} L${r1(x1)},${r1(y1)} A${R},${R} 0 0 1 ${r1(x2)},${r1(y2)} Z" class="${i < n ? 'sh' : 'un'}"/>`; }
  return s + '</svg>'; };
fig.rect = (wl, hl, ratio = 1.6) => { const W = 300, Hh = 170; let w = 220, h = Math.max(50, Math.min(130, w / ratio)); if (ratio < 1.2) { h = 120; w = Math.max(70, h * ratio); }
  const x = (W - w) / 2 - 10, y = (Hh - h) / 2 - 8; return `<svg viewBox="0 0 ${W} ${Hh}" class="fg" role="img" aria-label="รูปสี่เหลี่ยม"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" class="shp"/><text x="${r1(x + w / 2)}" y="${r1(y + h + 20)}" text-anchor="middle" class="t13">${wl}</text><text x="${r1(x + w + 8)}" y="${r1(y + h / 2 + 5)}" class="t13">${hl}</text></svg>`; };
fig.tri = (bl, hl) => `<svg viewBox="0 0 300 180" class="fg" role="img" aria-label="รูปสามเหลี่ยม"><path d="M40,140 L250,140 L170,25 Z" class="shp"/><line x1="170" y1="25" x2="170" y2="140" class="dsh"/><path d="M170,130 h10 v10" class="thin"/><text x="145" y="162" text-anchor="middle" class="t13">${bl}</text><text x="178" y="88" class="t13">${hl}</text></svg>`;
fig.trap = (al, bl, hl) => `<svg viewBox="0 0 300 180" class="fg" role="img" aria-label="รูปสี่เหลี่ยมคางหมู"><path d="M40,140 L260,140 L200,40 L90,40 Z" class="shp"/><line x1="120" y1="40" x2="120" y2="140" class="dsh"/><text x="145" y="30" text-anchor="middle" class="t13">${al}</text><text x="150" y="162" text-anchor="middle" class="t13">${bl}</text><text x="126" y="95" class="t13">${hl}</text></svg>`;
fig.para = (bl, hl) => `<svg viewBox="0 0 300 170" class="fg" role="img" aria-label="รูปสี่เหลี่ยมด้านขนาน"><path d="M30,130 L210,130 L270,40 L90,40 Z" class="shp"/><line x1="110" y1="40" x2="110" y2="130" class="dsh"/><text x="120" y="152" text-anchor="middle" class="t13">${bl}</text><text x="116" y="92" class="t13">${hl}</text></svg>`;
fig.circle = (lab, dia) => `<svg viewBox="0 0 200 180" class="fg sq" role="img" aria-label="วงกลม"><circle cx="100" cy="90" r="75" class="shp"/><circle cx="100" cy="90" r="3" class="dot"/>${dia ? `<line x1="25" y1="90" x2="175" y2="90" class="ray2"/>` : `<line x1="100" y1="90" x2="175" y2="90" class="ray2"/>`}<text x="${dia ? 100 : 137}" y="82" text-anchor="middle" class="t13">${lab}</text></svg>`;
fig.box = (ll, wl, hl) => `<svg viewBox="0 0 300 190" class="fg" role="img" aria-label="ทรงสี่เหลี่ยมมุมฉาก"><path d="M50,70 L190,70 L190,160 L50,160 Z" class="shp"/><path d="M50,70 L100,30 L240,30 L190,70 Z" class="shp2"/><path d="M190,70 L240,30 L240,120 L190,160 Z" class="shp3"/><text x="120" y="180" text-anchor="middle" class="t13">${ll}</text><text x="225" y="152" class="t13">${wl}</text><text x="8" y="120" class="t13">${hl}</text></svg>`;
/* parallel lines cut by a transversal; marks: [{at:0|1, pos:'TR'|'TL'|'BL'|'BR', text}] */
fig.parallel = (th, marks) => {
  const y = [70, 160], dxv = 90 / Math.tan(th * Math.PI / 180); const X = [200 + dxv / 2, 200 - dxv / 2];
  const [ex1, ey1] = P(X[0], y[0], 60, th), [ex2, ey2] = P(X[1], y[1], 60, th + 180);
  let s = `<svg viewBox="0 0 400 230" class="fg" role="img" aria-label="เส้นขนานและเส้นตัด"><line x1="20" y1="70" x2="380" y2="70" class="ln"/><line x1="20" y1="160" x2="380" y2="160" class="ln"/><line x1="${r1(ex2)}" y1="${r1(ey2)}" x2="${r1(ex1)}" y2="${r1(ey1)}" class="ln"/>`;
  s += `<text x="384" y="66" class="t11" text-anchor="end">ก</text><text x="384" y="156" class="t11" text-anchor="end">ข</text>`;
  const bis = { TR: th / 2, TL: 90 + th / 2, BL: 180 + th / 2, BR: 270 + th / 2 };
  marks.forEach(m => { const [tx, ty] = P(X[m.at], y[m.at], 30, bis[m.pos]); s += `<text x="${r1(tx)}" y="${r1(ty + 5)}" text-anchor="middle" class="t13 ${m.x ? 'acc' : ''}">${m.text}</text>`; });
  return s + `<text x="20" y="215" class="t10">เส้น ก ขนานกับเส้น ข</text></svg>`;
};
/* moon phase: day 1-15, waxing true/false */
fig.moon = (day, waxing) => {
  const c = 80, R = 62; let s = `<svg viewBox="0 0 160 160" class="fg sq" role="img" aria-label="ดวงจันทร์"><rect width="160" height="160" rx="14" class="sky"/><circle cx="${c}" cy="${c}" r="${R}" class="mdark"/>`;
  const k = waxing ? day / 15 : 1 - day / 15;
  if (k >= 0.99) s += `<circle cx="${c}" cy="${c}" r="${R}" class="mlit"/>`;
  else if (k > 0.02) { const rx = r1(Math.abs(1 - 2 * k) * R);
    if (waxing) s += `<path d="M${c},${c - R} A${R},${R} 0 0 1 ${c},${c + R} A${rx},${R} 0 0 ${k < .5 ? 0 : 1} ${c},${c - R} Z" class="mlit"/>`;
    else s += `<path d="M${c},${c - R} A${R},${R} 0 0 0 ${c},${c + R} A${rx},${R} 0 0 ${k < .5 ? 1 : 0} ${c},${c - R} Z" class="mlit"/>`; }
  return s + '</svg>';
};
/* map grid with places [{name, x, y}] on 4x4 */
fig.map = places => { const cs = 62, ox = 46, oy = 16; let s = `<svg viewBox="0 0 340 270" class="fg" role="img" aria-label="แผนที่">`;
  for (let i = 0; i <= 4; i++) s += `<line x1="${ox}" x2="${ox + 4 * cs}" y1="${oy + i * cs}" y2="${oy + i * cs}" class="gr"/><line y1="${oy}" y2="${oy + 4 * cs}" x1="${ox + i * cs}" x2="${ox + i * cs}" class="gr"/>`;
  places.forEach(p => { const x = ox + p.x * cs + cs / 2, y = oy + p.y * cs + cs / 2; s += `<circle cx="${x}" cy="${y - 6}" r="9" class="pin"/><text x="${x}" y="${y + 20}" text-anchor="middle" class="t11">${p.name}</text>`; });
  s += `<g transform="translate(318,40)"><path d="M0,-22 L7,0 L0,-5 L-7,0 Z" class="pin"/><text x="0" y="16" text-anchor="middle" class="t12">N</text></g></svg>`; return s; };

/* ---------- registry & builder ---------- */
QB.SUBJ = [
  { id: 'thai', name: 'ไทย', full: 'ภาษาไทย', icon: '📖' },
  { id: 'social', name: 'สังคม', full: 'สังคมศึกษาฯ', icon: '🌏' },
  { id: 'math', name: 'คณิต', full: 'คณิตศาสตร์', icon: '📐' },
  { id: 'science', name: 'วิทย์', full: 'วิทยาศาสตร์', icon: '🔬' },
  { id: 'english', name: 'อังกฤษ', full: 'ภาษาอังกฤษ', icon: '🔤' }
];
QB.GRADES = [1, 2, 3, 4, 5, 6];
QB.PER = 300;
const REG = {}, CACHE = {};
QB.reg = (grade, subj, chapters) => { REG[grade + '-' + subj] = chapters.map(([name, gen]) => ({ name, gen })); };
QB.chapters = (grade, subj) => REG[grade + '-' + subj] || [];

function norm(g, r){
  if (!g || !g.q) return null;
  const a = String(g.a); if (!a || /NaN|undefined|Infinity/.test(a + g.q)) return null;
  const seen = new Set([a]); const w = [];
  for (const x of (g.w || [])) { const s = String(x); if (!s || seen.has(s) || /NaN|undefined|Infinity/.test(s)) continue; seen.add(s); w.push(s); }
  if (w.length < 3) return null;
  const choices = r.shuffle([a, ...r.sample(w, 3)]);
  return { q: g.q, choices, ans: choices.indexOf(a), ex: g.ex || '', fig: g.fig || '' };
}
QB.build = (grade, subj) => {
  const key = grade + '-' + subj; if (CACHE[key]) return CACHE[key];
  const chs = REG[key] || []; const n = chs.length; const out = [];
  const base = Math.floor(QB.PER / n), extra = QB.PER % n;
  chs.forEach((ch, ci) => {
    const target = base + (ci < extra ? 1 : 0); const r = rng(hash(key + '|' + ci + '|' + ch.name));
    const seen = new Set(), list = []; let tries = 0;
    while (list.length < target && tries < target * 120) {
      tries++; const L = list.length < target * 0.4 ? 1 : list.length < target * 0.75 ? 2 : 3;
      let g = null; try { g = ch.gen(r, L); } catch (e) { if (QB.debug) console.error(key, ch.name, e); g = null; }
      const it = norm(g, r); if (!it) continue;
      const k = it.q + '§' + it.choices[it.ans]; if (seen.has(k)) continue; seen.add(k);
      it.level = Math.max(1, Math.min(3, (g.lv || L))); list.push(it);
    }
    list.sort((a, b) => a.level - b.level);
    list.forEach((it, i) => { it.id = `${key}-${ci}-${i}`; it.ch = ci; });
    ch.count = list.length; out.push(...list);
  });
  out.forEach((q, i) => q.no = i + 1);
  CACHE[key] = out; return out;
};
})();
