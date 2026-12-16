/* คณิตศาสตร์ ป.4–ป.6 (ลำดับบทตามหนังสือเรียน สสวท. ฉบับปรับปรุง 2560) */
(function(){
const { reg, H, fig, nf, F, M, fr, gcd, lcm, tp, thaiNum, N, TD } = QB;
const I = (r, a, b) => r.int(a, b);
const PLACE = ['หน่วย','สิบ','ร้อย','พัน','หมื่น','แสน','ล้าน','สิบล้าน','ร้อยล้าน'];
const rnd = (r, dig) => { let s = '' + I(r, 1, 9); for (let i = 1; i < dig; i++) s += I(r, 0, 9); return +s; };
const fx = (x, k) => nf(+x.toFixed(k));
const UN = { 10: 'สิบ', 100: 'ร้อย', 1000: 'พัน', 10000: 'หมื่น', 100000: 'แสน', 1000000: 'ล้าน' };
const tnum = n => thaiNum(n);

/* ================= ป.4 ================= */
function m4c1(r, L){
  const dig = L === 1 ? 6 : L === 2 ? 7 : I(r, 7, 9); const t = I(r, 0, 5);
  if (t <= 1) { let n, s, p, d = 0;
    for (let k = 0; k < 60 && !d; k++) { n = rnd(r, dig); s = String(n); p = I(r, 0, dig - 1); d = +s[dig - 1 - p]; if (s.split('').filter(c => +c === d).length !== 1) d = 0; }
    if (!d) return null;
    if (t === 0) return { q: `เลขโดด ${d} ใน ${nf(n)} อยู่ในหลักใด`, a: 'หลัก' + PLACE[p], w: [p - 1, p + 1, p + 2, p - 2].filter(x => x >= 0 && x < 9).map(x => 'หลัก' + PLACE[x]), ex: `นับหลักจากขวาไปซ้าย หน่วย สิบ ร้อย พัน ... เลข ${d} อยู่ตำแหน่งที่ ${p + 1} จึงอยู่หลัก${PLACE[p]}` };
    const v = d * 10 ** p; return N(`เลขโดด ${d} ใน ${nf(n)} มีค่าเท่าใด`, v, [v * 10, v / 10, v * 100, d].filter(Number.isInteger), `${d} อยู่หลัก${PLACE[p]} มีค่า ${d} × ${nf(10 ** p)} = ${nf(v)}`);
  }
  if (t === 2) { let n; do n = rnd(r, dig); while (n % 10 === 1); const s = String(n), alt = [];
    for (let k = 0; k < 8; k++) { const arr = s.split(''); const i = I(r, 1, dig - 1); if (k % 2) { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; } else arr[i] = String((+arr[i] + I(r, 1, 8)) % 10); const m = +arr.join(''); if (arr[0] !== '0' && m !== n && m % 10 !== 1) alt.push(m); }
    if (r() < .5) return { q: `${nf(n)} อ่านว่าอย่างไร`, a: tnum(n), w: alt.map(tnum), ex: `${nf(n)} อ่านว่า ${tnum(n)}` };
    return { q: `"${tnum(n)}" เขียนเป็นตัวเลขได้ตามข้อใด`, a: nf(n), w: alt.map(nf), ex: `${tnum(n)} = ${nf(n)}`, lv: 2 }; }
  if (t === 3) { const n = rnd(r, Math.min(dig, 7)), s = String(n); const parts = []; s.split('').forEach((c, i) => { if (+c) parts.push(+c * 10 ** (s.length - 1 - i)); });
    if (parts.length < 3) return null; const show = p => p.map(nf).join(' + '); const w = [];
    for (let k = 0; k < 6; k++) { const p = parts.slice(); const i = I(r, 0, p.length - 1); p[i] = r() < .5 ? p[i] * 10 : p[i] / 10; if (Number.isInteger(p[i])) w.push(show(p)); }
    return { q: `${nf(n)} เขียนในรูปกระจายได้ตามข้อใด`, a: show(parts), w, ex: `แยกค่าของเลขโดดแต่ละหลัก: ${show(parts)}` }; }
  if (t === 4) { const n = rnd(r, dig), s = String(n).split(''); const set = new Set([n]);
    for (let k = 0; k < 12 && set.size < 4; k++) { const a = r.shuffle(s); if (a[0] !== '0') set.add(+a.join('')); }
    const arr = [...set]; if (arr.length < 4) return null; const big = r() < .5; const a = big ? Math.max(...arr) : Math.min(...arr);
    return { q: `จำนวนใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a: nf(a), w: arr.filter(x => x !== a).map(nf), ex: `เทียบทีละหลักจากหลักซ้ายสุด จะได้ ${nf(a)} ${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, lv: 2 }; }
  const u = r.pick(L === 1 ? [1000, 10000] : [10000, 100000, 1000000].filter(x => x < 10 ** dig)); const n = rnd(r, dig); const a = Math.round(n / u) * u;
  return N(`ค่าประมาณเป็นจำนวนเต็ม${UN[u]}ของ ${nf(n)} คือข้อใด`, a, [Math.floor(n / u) * u, Math.ceil(n / u) * u, Math.round(n / (u * 10)) * u * 10, Math.round(n / (u / 10)) * u / 10, a + u], `ดูหลักถัดจากหลัก${UN[u]}: ถ้าตั้งแต่ 5 ขึ้นไปให้ปัดขึ้น จึงได้ ${nf(a)}`, 3);
}
const ADDW = [['ฟาร์มแห่งหนึ่งเก็บไข่ไก่ได้เดือนแรก {a} ฟอง เดือนที่สอง {b} ฟอง รวมสองเดือนเก็บได้กี่ฟอง', ' ฟอง'], ['ห้องสมุดมีหนังสือ {a} เล่ม ได้รับบริจาคเพิ่มอีก {b} เล่ม ห้องสมุดมีหนังสือทั้งหมดกี่เล่ม', ' เล่ม'], ['งานกาชาดมีผู้เข้าชมวันเสาร์ {a} คน วันอาทิตย์ {b} คน สองวันมีผู้เข้าชมทั้งหมดกี่คน', ' คน'], ['พ่อขายข้าวได้เงิน {a} บาท ขายมันสำปะหลังได้ {b} บาท พ่อได้เงินทั้งหมดกี่บาท', ' บาท']];
const SUBW = [['โรงงานผลิตขวดน้ำได้ {a} ขวด ส่งขายไปแล้ว {b} ขวด เหลือขวดน้ำกี่ขวด', ' ขวด'], ['ปีนี้เมืองหนึ่งมีนักท่องเที่ยว {a} คน ปีที่แล้วมี {b} คน ปีนี้มีนักท่องเที่ยวมากกว่าปีที่แล้วกี่คน', ' คน'], ['แม่มีเงินในบัญชี {a} บาท ถอนไปซื้อตู้เย็น {b} บาท เหลือเงินในบัญชีกี่บาท', ' บาท'], ['ถนนยาว {a} เมตร ลาดยางแล้ว {b} เมตร เหลือถนนที่ยังไม่ได้ลาดยางกี่เมตร', ' เมตร']];
function m4c2(r, L){
  const dg = L === 1 ? 5 : L === 2 ? 6 : 7; const t = I(r, 0, 5); const a = rnd(r, dg), b = rnd(r, dg - (r() < .5 ? 0 : 1));
  const hi = Math.max(a, b), lo = Math.min(a, b); if (hi === lo) return null;
  if (t === 0) { const s = a + b; return N(`${nf(a)} + ${nf(b)} = ?`, s, [s + 10, s - 10, s + 1000, s - 100, s + 100000], `บวกทีละหลักจากหลักหน่วย อย่าลืมทด: ${nf(a)} + ${nf(b)} = ${nf(s)}`); }
  if (t === 1) { const d = hi - lo; return N(`${nf(hi)} − ${nf(lo)} = ?`, d, [d + 10, d - 10, d + 1000, d - 100, d + 100], `ลบทีละหลัก ถ้าตัวตั้งน้อยกว่าให้กระจายจากหลักถัดไป: ${nf(hi)} − ${nf(lo)} = ${nf(d)}`); }
  if (t === 2) { const [s, u] = r.pick(ADDW); return N(tp(s, { a: nf(a), b: nf(b) }), a + b, [a + b + 100, a + b - 10, hi - lo, a + b + 1000], `${nf(a)} + ${nf(b)} = ${nf(a + b)}${u}`, 2, u); }
  if (t === 3) { const [s, u] = r.pick(SUBW); return N(tp(s, { a: nf(hi), b: nf(lo) }), hi - lo, [hi + lo, hi - lo + 100, hi - lo - 10, hi - lo + 1000], `${nf(hi)} − ${nf(lo)} = ${nf(hi - lo)}${u}`, 2, u); }
  if (t === 4) { return N(`□ + ${nf(b)} = ${nf(a + b)}  จำนวนที่แทนใน □ คือข้อใด`, a, [a + 10, a - 10, a + b + b, a + 100], `□ = ${nf(a + b)} − ${nf(b)} = ${nf(a)}`, 2); }
  const c = rnd(r, dg - 1); const res = a + b - c; if (res < 0) return null;
  return N(`${nf(a)} + ${nf(b)} − ${nf(c)} = ?`, res, [a + b + c, res + 10, res - 100, res + 1000], `ทำจากซ้ายไปขวา: ${nf(a)} + ${nf(b)} = ${nf(a + b)} แล้ว − ${nf(c)} = ${nf(res)}`, 3);
}
const ANG = d => d < 90 ? 'มุมแหลม' : d === 90 ? 'มุมฉาก' : d < 180 ? 'มุมป้าน' : d === 180 ? 'มุมตรง' : 'มุมกลับ';
const GEOF = [
  ['เส้นตรงที่มีจุดปลายเพียงจุดเดียว เรียกว่าอะไร', 'รังสี', 'ส่วนของเส้นตรง', 'เส้นตรง', 'มุม', 'รังสีมีจุดปลายข้างเดียว อีกข้างยาวต่อไปไม่สิ้นสุด', 1],
  ['ส่วนของเส้นตรงมีจุดปลายกี่จุด', '2 จุด', '1 จุด', 'ไม่มีจุดปลาย', '3 จุด', 'ส่วนของเส้นตรงมีจุดปลายสองข้าง จึงวัดความยาวได้', 1],
  ['เส้นตรงมีจุดปลายกี่จุด', 'ไม่มีจุดปลาย', '1 จุด', '2 จุด', '4 จุด', 'เส้นตรงยาวต่อไปไม่สิ้นสุดทั้งสองข้าง', 1],
  ['มุมฉากมีขนาดกี่องศา', '90 องศา', '180 องศา', '45 องศา', '360 องศา', 'มุมฉาก = 90 องศา', 1],
  ['มุมตรงมีขนาดกี่องศา', '180 องศา', '90 องศา', '360 องศา', '100 องศา', 'มุมตรง = 180 องศา', 1],
  ['มุมรอบจุดมีขนาดกี่องศา', '360 องศา', '180 องศา', '270 องศา', '90 องศา', 'มุมรอบจุด = 360 องศา', 2],
  ['มุมประกอบด้วยรังสีกี่เส้นที่มีจุดปลายร่วมกัน', '2 เส้น', '1 เส้น', '3 เส้น', '4 เส้น', 'มุมเกิดจากรังสี 2 เส้นที่มีจุดปลายร่วมกัน', 1],
  ['จุดปลายร่วมของรังสีสองเส้นที่ทำให้เกิดมุม เรียกว่าอะไร', 'จุดยอดมุม', 'แขนของมุม', 'จุดกึ่งกลาง', 'จุดศูนย์กลาง', 'จุดปลายร่วม = จุดยอดมุม รังสีทั้งสอง = แขนของมุม', 2],
  ['เครื่องมือที่ใช้วัดขนาดของมุมคือข้อใด', 'โพรแทรกเตอร์', 'วงเวียน', 'ไม้บรรทัด', 'ตาชั่ง', 'ใช้โพรแทรกเตอร์วัดขนาดมุม', 1],
  ['มุมที่มีขนาดมากกว่า 180 องศา แต่น้อยกว่า 360 องศา เรียกว่าอะไร', 'มุมกลับ', 'มุมป้าน', 'มุมตรง', 'มุมแหลม', 'มุมกลับ: มากกว่า 180 แต่น้อยกว่า 360 องศา', 2],
  ['เส้นตรงสองเส้นที่ตัดกันเป็นมุมฉาก เรียกว่าอะไร', 'เส้นตั้งฉาก', 'เส้นขนาน', 'รังสี', 'เส้นทแยงมุม', 'เส้นตั้งฉากตัดกันทำมุม 90 องศา', 2]
];
function m4c3(r, L){
  const t = I(r, 0, 5);
  if (t <= 1) { const step = L === 1 ? 10 : L === 2 ? 5 : 1; let d; do d = I(r, 2, 16) * 10; while (0); d = step === 10 ? d : step === 5 ? I(r, 3, 33) * 5 : I(r, 15, 165); if (d === 90 || d === 180) d += step;
    const left = r() < .5; const ans = left ? 180 - d : d;
    return { q: 'จากภาพ นักเรียนวัดมุมด้วยโพรแทรกเตอร์ มุมนี้มีขนาดเท่าใด', a: ans + ' องศา', w: [180 - ans, ans + 10, ans - 10, ans + 5].filter(x => x > 0 && x < 180).map(x => x + ' องศา'), fig: fig.protractor(d, left), ex: `แขนของมุมข้างหนึ่งทับเลข 0 ของสเกล${left ? 'วงนอก (เริ่มทางซ้าย)' : 'วงใน (เริ่มทางขวา)'} จึงอ่านสเกลนั้น ได้ ${ans} องศา ไม่ใช่ ${180 - ans} องศา`, lv: L }; }
  if (t === 2) { const d = r.pick([I(r, 10, 85), 90, I(r, 95, 175), 180, I(r, 185, 350)]); return { q: `มุมขนาด ${d} องศา เป็นมุมชนิดใด`, a: ANG(d), w: ['มุมแหลม', 'มุมฉาก', 'มุมป้าน', 'มุมตรง', 'มุมกลับ'], ex: 'มุมแหลม < 90°, มุมฉาก = 90°, 90° < มุมป้าน < 180°, มุมตรง = 180°, มุมกลับ > 180°', lv: 1 }; }
  if (t === 3) { const st = r() < .5; const tot = st ? 180 : 90; const d = I(r, 5, tot - 5); return N(`มุมสองมุมรวมกันเป็น${st ? 'มุมตรง' : 'มุมฉาก'} ถ้ามุมหนึ่งกาง ${d} องศา อีกมุมหนึ่งกางกี่องศา`, tot - d, [st ? 90 - d : 180 - d, tot - d + 10, d, tot + d].filter(x => x > 0), `${tot} − ${d} = ${tot - d} องศา`, 2, ' องศา'); }
  if (t === 4) { const h = I(r, 1, 11); const ang = 30 * Math.min(h, 12 - h); return N(`เวลา ${h} นาฬิกาตรง เข็มยาวกับเข็มสั้นทำมุมที่เล็กกว่ากางกี่องศา`, ang, [ang + 30, ang - 30, 360 - ang, h * 10, h * 5], `ช่องระหว่างตัวเลขบนหน้าปัดกาง 360 ÷ 12 = 30 องศา ห่าง ${Math.min(h, 12 - h)} ช่อง = ${ang} องศา`, 3, ' องศา'); }
  return H.facts(GEOF)(r);
}
const MULW = [['ร้านค้าซื้อสมุดมา {a} กล่อง กล่องละ {b} เล่ม ร้านค้าซื้อสมุดทั้งหมดกี่เล่ม', ' เล่ม'], ['รถบัสคันหนึ่งนั่งได้ {b} คน ถ้ามีรถบัส {a} คัน จะนั่งได้ทั้งหมดกี่คน', ' คน'], ['ไข่ไก่ราคาแผงละ {b} บาท ซื้อ {a} แผง ต้องจ่ายเงินกี่บาท', ' บาท'], ['เครื่องจักรผลิตกระป๋องได้ชั่วโมงละ {a} ใบ ทำงาน {b} ชั่วโมง ผลิตได้กี่ใบ', ' ใบ']];
function m4c4(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const a = rnd(r, L === 1 ? 3 : 4), b = L === 3 ? rnd(r, 3) : rnd(r, L === 1 ? 1 : 2); const p = a * b; return N(`${nf(a)} × ${nf(b)} = ?`, p, [p + 10, p - 10, p + 100, a * (b + 1), p + 1000], `${nf(a)} × ${nf(b)} = ${nf(p)}`); }
  if (t === 1) { const [s, u] = r.pick(MULW); const a = rnd(r, L === 3 ? 3 : 2), b = I(r, 12, L === 1 ? 30 : 250); return N(tp(s, { a: nf(a), b: nf(b) }), a * b, [a * b + b, a * b - a, a + b, a * b + 100], `${nf(a)} × ${nf(b)} = ${nf(a * b)}${u}`, 2, u); }
  if (t === 2) { const a = rnd(r, 3), k = r.pick([10, 100, 1000]); return N(`${nf(a)} × ${nf(k)} = ?`, a * k, [a * k * 10, a * k / 10, a + k, a * 100 === a * k ? a * 1000 : a * 100], `คูณด้วย ${nf(k)} เติมศูนย์ ${String(k).length - 1} ตัวต่อท้าย`, 1); }
  if (t === 3) { const b = I(r, 3, 12), a = rnd(r, 3); return N(`□ × ${b} = ${nf(a * b)}  จำนวนใน □ คือข้อใด`, a, [a + 1, a - 1, a * b - b, a + 10], `□ = ${nf(a * b)} ÷ ${b} = ${nf(a)}`, 2); }
  const a = rnd(r, 3), b = rnd(r, 2); const est = Math.round(a / 100) * 100 * Math.round(b / 10) * 10;
  return N(`ค่าประมาณของ ${nf(a)} × ${nf(b)} โดยประมาณ ${nf(a)} เป็นจำนวนเต็มร้อย และ ${nf(b)} เป็นจำนวนเต็มสิบ คือข้อใด`, est, [est * 10, est / 10, a * b, est + 1000], `${nf(Math.round(a / 100) * 100)} × ${nf(Math.round(b / 10) * 10)} = ${nf(est)}`, 3);
}
function m4c5(r, L){
  const t = I(r, 0, 4); const b = L === 1 ? I(r, 2, 9) : I(r, 11, L === 2 ? 25 : 99); const q = rnd(r, L === 1 ? 3 : 3);
  if (t === 0) { const a = b * q; return N(`${nf(a)} ÷ ${b} = ?`, q, [q + 1, q - 1, q * 10, q + 10], `${nf(b)} × ${nf(q)} = ${nf(a)} ดังนั้น ${nf(a)} ÷ ${b} = ${nf(q)}`); }
  if (t === 1) { const rm = I(r, 1, b - 1); const a = b * q + rm; const A = `${nf(q)} เศษ ${rm}`; return { q: `${nf(a)} ÷ ${b} ได้ผลหารและเศษเท่าใด`, a: A, w: [`${nf(q + 1)} เศษ ${rm}`, `${nf(q)} เศษ ${rm + 1}`, `${nf(q - 1)} เศษ ${rm + b}`, `${nf(q)} เศษ ${b - rm}`], ex: `${b} × ${nf(q)} = ${nf(b * q)} เหลือ ${nf(a)} − ${nf(b * q)} = ${rm}`, lv: 2 }; }
  if (t === 2) { const per = I(r, 3, 12), k = I(r, 20, 150), rm = I(r, 1, per - 1), tot = per * k + rm; return { q: `มีส้ม ${nf(tot)} ผล แบ่งใส่ถุง ถุงละ ${per} ผล จะได้กี่ถุง และเหลือส้มกี่ผล`, a: `${k} ถุง เหลือ ${rm} ผล`, w: [`${k + 1} ถุง เหลือ ${rm} ผล`, `${k} ถุง เหลือ ${per - rm} ผล`, `${k - 1} ถุง เหลือ ${rm + per} ผล`, `${k + 1} ถุง ไม่เหลือ`], ex: `${nf(tot)} ÷ ${per} = ${k} เศษ ${rm}`, lv: 2 }; }
  if (t === 3) { const rm = I(r, 1, b - 1); const a = b * q + rm; return N(`จำนวนหนึ่งหารด้วย ${b} ได้ผลหาร ${nf(q)} เศษ ${rm} จำนวนนั้นคือข้อใด`, a, [b * q, b * q - rm, a + b, b * (q + rm)], `ตัวตั้ง = ตัวหาร × ผลหาร + เศษ = ${b} × ${nf(q)} + ${rm} = ${nf(a)}`, 3); }
  const n = I(r, 5, 60) * 100, s = r.pick([['ซื้อปากกา', 'ด้าม'], ['ซื้อตุ๊กตา', 'ตัว'], ['ซื้อเสื้อ', 'ตัว']]); const p = r.pick([5, 10, 20, 25, 50]); const tot = n * p;
  return N(`พี่มีเงิน ${nf(tot)} บาท ${s[0]}ราคา${s[1]}ละ ${p} บาท จะซื้อได้มากที่สุดกี่${s[1]}`, n, [n * 10, n / 10, n + p, tot - p], `${nf(tot)} ÷ ${p} = ${nf(n)}`, 2, ' ' + s[1]);
}
const THEMES = [['ผลไม้ที่นักเรียนชอบ', ['มะม่วง', 'ส้ม', 'กล้วย', 'แตงโม', 'เงาะ'], 'คน'], ['จำนวนหนังสือที่ยืมจากห้องสมุด', ['จันทร์', 'อังคาร', 'พุธ', 'พฤหัสฯ', 'ศุกร์'], 'เล่ม'], ['สัตว์เลี้ยงของนักเรียน', ['แมว', 'สุนัข', 'ปลา', 'นก', 'กระต่าย'], 'ตัว'], ['ยอดขายไอศกรีม', ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.'], 'แท่ง'], ['กีฬาที่นักเรียนชอบ', ['ฟุตบอล', 'แบดฯ', 'ว่ายน้ำ', 'ปิงปอง', 'วิ่ง'], 'คน']];
function m4c6(r, L){
  const [title, labs, u] = r.pick(THEMES); const k = L === 1 ? 4 : 5; const lab = labs.slice(0, k); const step = r.pick(L === 1 ? [1, 2, 5] : [5, 10, 20, 50]);
  const vals = r.shuffle([...Array(10)].map((_, i) => (i + 1) * step)).slice(0, k); const f = fig.bars(lab, vals, u, step);
  const t = I(r, 0, 4); const i = I(r, 0, k - 1); let j = I(r, 0, k - 1); if (j === i) j = (i + 1) % k; const pre = `จากแผนภูมิแท่ง "${title}" `;
  if (t === 0) return { ...N(pre + `${lab[i]} มีกี่${u}`, vals[i], [vals[i] + step, vals[i] - step, vals[j], vals[i] + 2 * step], `อ่านความสูงของแท่ง ${lab[i]} เทียบกับเส้นสเกล ได้ ${vals[i]} ${u}`, 1, ' ' + u), fig: f };
  if (t === 1) { const mx = Math.max(...vals), mi = Math.min(...vals); const big = r() < .5; const a = lab[vals.indexOf(big ? mx : mi)]; return { q: pre + `ข้อใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a, w: lab.filter(x => x !== a), fig: f, ex: `แท่งที่${big ? 'สูง' : 'ต่ำ'}ที่สุดคือ ${a}`, lv: 1 }; }
  if (t === 2) { const d = Math.abs(vals[i] - vals[j]); const [x, y] = vals[i] > vals[j] ? [i, j] : [j, i]; return { ...N(pre + `${lab[x]} มากกว่า ${lab[y]} กี่${u}`, d, [d + step, d - step, vals[x] + vals[y], vals[x]], `${vals[x]} − ${vals[y]} = ${d}`, 2, ' ' + u), fig: f }; }
  if (t === 3) { const s = vals.reduce((a, b) => a + b, 0); return { ...N(pre + `รวมทั้งหมดกี่${u}`, s, [s + step, s - step, s + 2 * step, Math.max(...vals) * k], `${vals.join(' + ')} = ${s}`, 3, ' ' + u), fig: f }; }
  const s = vals[i] + vals[j]; return { ...N(pre + `${lab[i]} และ ${lab[j]} รวมกันกี่${u}`, s, [s + step, s - step, Math.abs(vals[i] - vals[j]), s + 2 * step], `${vals[i]} + ${vals[j]} = ${s}`, 2, ' ' + u), fig: f };
}
function m4c7(r, L){
  const t = I(r, 0, 5);
  if (t <= 1) { const d = I(r, 3, L === 1 ? 8 : 12), n = I(r, 1, d - 1); const f = r() < .5 || d > 10 ? fig.fracRect(n, d) : fig.fracCircle(n, d);
    return { q: 'ส่วนที่แรเงาคิดเป็นเศษส่วนเท่าใดของทั้งหมด', a: F(n, d), w: [F(d - n, d), F(n, d + 1), F(d, n), F(n + 1, d)].filter((x, k) => !(k === 0 && d - n === n)), fig: f, ex: `แบ่งเป็น ${d} ส่วนเท่า ๆ กัน แรเงา ${n} ส่วน จึงเป็น ${n} ส่วน ${d}`, lv: 1 }; }
  if (t === 2) { const d = I(r, 2, 9), n = I(r, 1, d - 1), k = I(r, 2, 6); return { q: `${F(n, d)} = ${F('□', d * k)}  จำนวนใน □ คือข้อใด`, a: String(n * k), w: [n * k + 1, n + k, n * k - 1, d * k - n].map(String), ex: `ตัวส่วน ${d} × ${k} = ${d * k} ตัวเศษจึงต้อง × ${k} ด้วย: ${n} × ${k} = ${n * k}`, lv: 2 }; }
  if (t === 3) { const d = I(r, 3, 12); const ns = r.sample([...Array(d - 1)].map((_, i) => i + 1), 4); if (ns.length < 4) return null; const big = r() < .5; const a = big ? Math.max(...ns) : Math.min(...ns);
    return { q: `เศษส่วนใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a: F(a, d), w: ns.filter(x => x !== a).map(x => F(x, d)), ex: 'ตัวส่วนเท่ากัน ให้เทียบตัวเศษ', lv: 1 }; }
  if (t === 4) { const d = I(r, 2, 9), w = I(r, 1, 5), n = I(r, 1, d - 1); const im = w * d + n;
    if (r() < .5) return { q: `${F(im, d)} เขียนเป็นจำนวนคละได้ตามข้อใด`, a: M(w, n, d), w: [M(w + 1, n, d), M(w, d - n, d), M(n, w, d)].concat(n === 1 ? [] : [M(w - 1 || w + 2, n, d)]).filter(x => x !== M(w, n, d)), ex: `${im} ÷ ${d} = ${w} เศษ ${n} จึงได้ ${w} เศษ ${n} ส่วน ${d}`, lv: 2 };
    return { q: `${M(w, n, d)} เขียนเป็นเศษเกินได้ตามข้อใด`, a: F(im, d), w: [F(w + n, d), F(w * n + d, d), F(im + 1, d), F(w * d, d)].filter(x => x !== F(im, d)), ex: `${w} × ${d} + ${n} = ${im} จึงได้ ${im} ส่วน ${d}`, lv: 2 }; }
  const d = I(r, 3, 9); const kind = r.pick(['แท้', 'เกิน']); const prop = () => F(I(r, 1, d - 1), d), imp = () => F(I(r, d, d * 2), d);
  return { q: `ข้อใดเป็นเศษส่วน${kind}`, a: kind === 'แท้' ? prop() : imp(), w: kind === 'แท้' ? [imp(), F(d, d), F(d + 1, d), F(2 * d + 1, d)] : [prop(), prop(), prop(), prop()], ex: 'เศษส่วนแท้: ตัวเศษน้อยกว่าตัวส่วน / เศษเกิน: ตัวเศษมากกว่าหรือเท่ากับตัวส่วน', lv: 1 };
}
function fopt(n, d, extra){ return extra.map(([a, b]) => b > 0 && a >= 0 ? fr(a, b) : null).filter(Boolean); }
function m4c8(r, L){
  const t = I(r, 0, 3);
  if (t <= 1 && L < 3) { const d = I(r, 3, 12); const a = I(r, 1, d), b = I(r, 1, d); const add = t === 0; if (!add && a <= b) return null; const res = add ? a + b : a - b;
    return { q: `${F(a, d)} ${add ? '+' : '−'} ${F(b, d)} = ?`, a: fr(res, d), w: fopt(0, 0, [[res, d * 2], [res + 1, d], [res - 1, d], [add ? a * b : a + b, d]]), ex: `ตัวส่วนเท่ากัน นำตัวเศษมา${add ? 'บวก' : 'ลบ'}กัน: ${a} ${add ? '+' : '−'} ${b} = ${res} ได้ ${res} ส่วน ${d}${gcd(res, d) > 1 || res >= d ? ' แล้วทำให้อยู่ในรูปอย่างง่าย' : ''}`, lv: L }; }
  if (t === 2 || L === 3) { const d1 = I(r, 2, 6), k = I(r, 2, 3), d2 = d1 * k; const a = I(r, 1, d1 - 1), b = I(r, 1, d2 - 1); const add = r() < .6; const A = a * k; if (!add && A <= b) return null; const res = add ? A + b : A - b;
    return { q: `${F(a, d1)} ${add ? '+' : '−'} ${F(b, d2)} = ?`, a: fr(res, d2), w: fopt(0, 0, [[add ? a + b : Math.abs(a - b), d1 + d2], [add ? a + b : Math.abs(a - b), d2], [res + 1, d2], [res, d1]]), ex: `ทำตัวส่วนให้เท่ากัน: ${F(a, d1)} = ${F(A, d2)} แล้ว ${A} ${add ? '+' : '−'} ${b} = ${res} ได้ ${res} ส่วน ${d2}`, lv: 3 }; }
  const d = r.pick([4, 5, 6, 8, 10]); const a = I(r, 1, d - 2), b = I(r, 1, d - 1 - a); const ctx = r.pick([['แม่ทำขนม', 'ใช้แป้ง', 'ถ้วย'], ['พี่วิ่ง', 'ระยะ', 'กิโลเมตร'], ['น้องดื่มนม', 'ปริมาณ', 'ลิตร']]);
  return { q: `${ctx[0]} ช่วงเช้า${ctx[1]} ${F(a, d)} ${ctx[2]} ช่วงบ่ายอีก ${F(b, d)} ${ctx[2]} รวมทั้งหมดกี่${ctx[2]}`, a: fr(a + b, d) + ' ' + ctx[2], w: [[a + b, 2 * d], [a * b, d], [a + b + 1, d], [Math.abs(a - b) || a + b + 2, d]].map(([x, y]) => fr(x, y) + ' ' + ctx[2]), ex: `${a} + ${b} = ${a + b} จึงได้ ${a + b} ส่วน ${d}`, lv: 2 };
}
const HW = h => { const n = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า', 'สิบ', 'สิบเอ็ด'];
  if (h === 0 || h === 24) return 'เที่ยงคืน'; if (h <= 5) return 'ตี' + n[h]; if (h <= 11) return n[h] + 'โมงเช้า'; if (h === 12) return 'เที่ยงวัน'; if (h === 13) return 'บ่ายโมง'; if (h <= 15) return 'บ่าย' + n[h - 12] + 'โมง'; if (h <= 18) return n[h - 12] + 'โมงเย็น'; return n[h - 18] + 'ทุ่ม'; };
const tf = (h, m) => `${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')} น.`;
function m4c9(r, L){
  const t = I(r, 0, 5);
  if (t === 0) { const c = r.pick([['ชั่วโมง', 'นาที', 60], ['นาที', 'วินาที', 60], ['วัน', 'ชั่วโมง', 24], ['สัปดาห์', 'วัน', 7], ['ปี', 'เดือน', 12]]); const n = I(r, 2, 9); const x = I(r, 0, c[2] - 1);
    if (L === 1) return N(`${n} ${c[0]} เท่ากับกี่${c[1]}`, n * c[2], [n * 100, n * c[2] + c[2], n + c[2], n * 10], `1 ${c[0]} = ${c[2]} ${c[1]} → ${n} × ${c[2]} = ${n * c[2]}`, 1, ' ' + c[1]);
    return N(`${n} ${c[0]} ${x} ${c[1]} เท่ากับกี่${c[1]}`, n * c[2] + x, [n * 100 + x, n * c[2], n + x, n * c[2] + x + c[2]], `${n} × ${c[2]} + ${x} = ${n * c[2] + x}`, 2, ' ' + c[1]); }
  if (t === 1) { const h1 = I(r, 6, 14), m1 = I(r, 0, 11) * 5, dur = I(r, 25, 200); const e = h1 * 60 + m1 + dur; const h2 = Math.floor(e / 60), m2 = e % 60;
    const dh = Math.floor(dur / 60), dm = dur % 60; const fmt = (h, m) => (h ? `${h} ชั่วโมง ` : '') + (m ? `${m} นาที` : '').trim() || '0 นาที';
    return { q: `เริ่มเรียนพิเศษเวลา ${tf(h1, m1)} เลิกเวลา ${tf(h2, m2)} เรียนนานเท่าใด`, a: fmt(dh, dm), w: [fmt(dh + 1, dm), fmt(dh, (dm + 10) % 60), fmt(dh, Math.abs(m2 - m1)), fmt(h2 - h1, (m2 + 60 - m1) % 60 + (m2 < m1 ? 40 : 0))], ex: `นับจาก ${tf(h1, m1)} ถึง ${tf(h2, m2)} รวม ${dur} นาที = ${fmt(dh, dm)}`, lv: 2 }; }
  if (t === 2) { const h = I(r, 1, 23); return { q: `เวลา ${tf(h, 0)} อ่านแบบที่ใช้พูดกันทั่วไปว่าอย่างไร`, a: HW(h), w: [HW((h + 12) % 24 || 12), HW((h + 1) % 24), HW((h + 23) % 24), HW((h + 6) % 24)], ex: `${tf(h, 0)} = ${HW(h)}`, lv: 2 }; }
  if (t === 3) { const h = I(r, 1, 12), m = r.pick(L === 1 ? [0, 30] : [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]); return { q: 'นาฬิกาในภาพบอกเวลาใด', a: `${h}.${String(m).padStart(2, '0')}`, w: [`${(h % 12) + 1}.${String(m).padStart(2, '0')}`, `${m / 5 || 12}.${String((h % 12) * 5).padStart(2, '0')}`, `${h}.${String((m + 30) % 60).padStart(2, '0')}`, `${(h + 10) % 12 + 1}.${String(m).padStart(2, '0')}`], fig: fig.clock(h, m), ex: `เข็มสั้นชี้ชั่วโมง เข็มยาวชี้นาที (ช่องละ 5 นาที) อ่านได้ ${h}.${String(m).padStart(2, '0')}`, lv: L }; }
  if (t === 4) { const h = I(r, 13, 22), m = I(r, 0, 5) * 10; return { q: `เวลา ${HW(h)} ${m ? m + ' นาที' : 'ตรง'} เขียนแบบ 24 ชั่วโมงได้ตามข้อใด`, a: tf(h, m), w: [tf(h - 12, m), tf(h + 1 > 23 ? h - 1 : h + 1, m), tf(h, (m + 30) % 60), tf(h - 10, m)], ex: `${HW(h)} คือ ${h} นาฬิกา จึงเขียน ${tf(h, m)}`, lv: 2 }; }
  const d = r.pick([['สัปดาห์', 7], ['ปีปกติ', 365]]); const n = I(r, 2, 6); if (d[1] === 365) return { q: 'ปีอธิกสุรทินมีกี่วัน', a: '366 วัน', w: ['365 วัน', '364 วัน', '360 วัน'], ex: 'ปีอธิกสุรทิน เดือนกุมภาพันธ์มี 29 วัน รวม 366 วัน', lv: 2 };
  return N(`${n} ${d[0]} มีกี่วัน`, n * 7, [n * 7 + 7, n * 5, n * 10, n * 7 - 1], `1 สัปดาห์ = 7 วัน → ${n} × 7 = ${n * 7}`, 1, ' วัน');
}
const DPL = ['ส่วนสิบ', 'ส่วนร้อย', 'ส่วนพัน'];
const decRead = s => { const [i, d] = s.split('.'); return thaiNum(+i) + 'จุด' + d.split('').map(c => TD[+c]).join(''); };
function m4c10(r, L){
  const t = I(r, 0, 5); const k = L === 1 ? I(r, 1, 2) : I(r, 2, 3); const iv = I(r, 0, 99), dv = I(r, 1, 10 ** k - 1); const x = iv + dv / 10 ** k; const s = x.toFixed(k);
  if (t === 0) { const p = I(r, 1, k); const dig = s.split('.')[1][p - 1]; if (dig === '0' || s.split('.')[1].split('').filter(c => c === dig).length > 1) return null; const v = +dig / 10 ** p;
    return { q: `ใน ${s} เลขโดด ${dig} อยู่ในหลักใด และมีค่าเท่าใด`, a: `หลัก${DPL[p - 1]} มีค่า ${fx(v, p)}`, w: [1, 2, 3].filter(z => z !== p).map(z => `หลัก${DPL[z - 1]} มีค่า ${fx(+dig / 10 ** z, z)}`).concat([`หลัก${DPL[p - 1]} มีค่า ${dig}`, `หลัก${DPL[p - 1]} มีค่า ${fx(v * 10, p)}`]), ex: `ตำแหน่งที่ ${p} หลังจุดคือหลัก${DPL[p - 1]} จึงมีค่า ${fx(v, p)}`, lv: 2 }; }
  if (t === 1) { const d = 10 ** k; return { q: `${F(dv, d)} เขียนเป็นทศนิยมได้ตามข้อใด`, a: (dv / d).toFixed(k), w: [(dv / d * 10).toFixed(k), (dv / d / 10).toFixed(Math.min(k + 1, 4)), String(dv), (dv / d).toFixed(k).replace('0.', '1.')], ex: `ตัวส่วน ${d} → ทศนิยม ${k} ตำแหน่ง`, lv: 1 }; }
  if (t === 2) { return { q: `${s} อ่านว่าอย่างไร`, a: decRead(s), w: [decRead((x * 10).toFixed(k)), decRead((x + 1).toFixed(k)), decRead((x / 10).toFixed(k + 1)), thaiNum(+s.replace('.', ''))], ex: 'อ่านส่วนที่เป็นจำนวนเต็มตามปกติ หลังจุดอ่านเลขทีละตัว', lv: 1 }; }
  if (t === 3) { const set = new Set([s]); for (let z = 0; z < 10 && set.size < 4; z++) set.add((iv + I(r, 0, 1) + I(r, 1, 10 ** k - 1) / 10 ** k).toFixed(I(r, 1, k))); const arr = [...set]; if (arr.length < 4) return null; const big = r() < .5;
    const a = arr.reduce((p, c) => (big ? +c > +p : +c < +p) ? c : p); return { q: `ทศนิยมใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a, w: arr.filter(z => z !== a), ex: 'เทียบจำนวนเต็มก่อน แล้วเทียบหลักส่วนสิบ ส่วนร้อย ส่วนพันตามลำดับ', lv: 2 }; }
  if (t === 4) { const v = iv + I(r, 1, 999) / 1000; const s3 = v.toFixed(3); const to = r.pick([0, 1, 2]); const a = (Math.round(v * 10 ** to + 1e-9) / 10 ** to).toFixed(to); const nm = ['จำนวนเต็ม', 'ทศนิยม 1 ตำแหน่ง', 'ทศนิยม 2 ตำแหน่ง'][to];
    return { q: `ค่าประมาณของ ${s3} เป็น${nm} คือข้อใด`, a, w: [(Math.floor(v * 10 ** to) / 10 ** to).toFixed(to), (Math.ceil(v * 10 ** to) / 10 ** to).toFixed(to), (Math.round(v * 10 ** ((to + 1) % 3)) / 10 ** ((to + 1) % 3)).toFixed((to + 1) % 3), (+a + 1 / 10 ** to).toFixed(to)], ex: `ดูหลักถัดไป ถ้าตั้งแต่ 5 ปัดขึ้น ได้ ${a}`, lv: 3 }; }
  const n = I(r, 2, 9), d = r.pick([10, 100]); return { q: `${n} ${d === 10 ? 'ส่วนสิบ' : 'ส่วนร้อย'} เขียนเป็นทศนิยมได้ตามข้อใด`, a: (n / d).toFixed(d === 10 ? 1 : 2), w: [(n / d * 10).toFixed(d === 10 ? 1 : 2), (n / d / 10).toFixed(d === 10 ? 2 : 3), String(n), n + '.0'], ex: `${n} ÷ ${d} = ${(n / d).toFixed(d === 10 ? 1 : 2)}`, lv: 1 };
}
function m4c11(r, L){
  const k = L === 1 ? 1 : 2; const a = I(r, 10, 999) / 10 ** k, b = I(r, 10, 999) / 10 ** k; const t = I(r, 0, 3); const f = v => v.toFixed(k);
  if (t === 0) { const s = a + b; return { q: `${f(a)} + ${f(b)} = ?`, a: f(s), w: [f(s + 1), f(s + 1 / 10 ** k), f(s - 1 / 10 ** k * 10), f(s * 10)], ex: 'ตั้งจุดทศนิยมให้ตรงกัน แล้วบวกเหมือนจำนวนนับ', lv: L }; }
  if (t === 1) { const hi = Math.max(a, b), lo = Math.min(a, b); if (hi === lo) return null; const d = hi - lo; return { q: `${f(hi)} − ${f(lo)} = ?`, a: f(d), w: [f(d + 1), f(d + 1 / 10 ** k), f(Math.abs(d - 1 / 10 ** k * 10)), f(hi + lo)], ex: 'ตั้งจุดทศนิยมให้ตรงกัน แล้วลบเหมือนจำนวนนับ', lv: L }; }
  if (t === 2) { const p1 = I(r, 1050, 9975) / 100, p2 = I(r, 550, 4975) / 100; const it = r.sample(['ขนมปัง', 'นมกล่อง', 'สมุด', 'ปากกา', 'ไข่ไก่', 'น้ำผลไม้'], 2); const s = p1 + p2;
    return { q: `แม่ซื้อ${it[0]} ${p1.toFixed(2)} บาท และ${it[1]} ${p2.toFixed(2)} บาท รวมจ่ายเงินกี่บาท`, a: s.toFixed(2) + ' บาท', w: [(s + 1).toFixed(2), (s - 0.1).toFixed(2), (s + 0.01).toFixed(2), Math.abs(p1 - p2).toFixed(2)].map(x => x + ' บาท'), ex: `${p1.toFixed(2)} + ${p2.toFixed(2)} = ${s.toFixed(2)}`, lv: 2 }; }
  const tot = I(r, 50, 150) / 10, cut = I(r, 5, (tot * 10) - 5) / 10; const rem = tot - cut;
  return { q: `เชือกยาว ${tot.toFixed(1)} เมตร ตัดไปใช้ ${cut.toFixed(1)} เมตร เหลือเชือกยาวกี่เมตร`, a: rem.toFixed(1) + ' เมตร', w: [(rem + 1).toFixed(1), (rem - 0.1).toFixed(1), (tot + cut).toFixed(1), (rem + 0.1).toFixed(1)].map(x => x + ' เมตร'), ex: `${tot.toFixed(1)} − ${cut.toFixed(1)} = ${rem.toFixed(1)}`, lv: 2 };
}
function m4c12(r, L){
  const t = I(r, 0, 5); const w = I(r, 3, L === 1 ? 12 : 30), h = I(r, 2, w - 1);
  if (t === 0) return { ...N('รูปสี่เหลี่ยมผืนผ้าในภาพมีพื้นที่กี่ตารางเซนติเมตร', w * h, [2 * (w + h), w + h, w * h + w, w * h - h], `พื้นที่ = กว้าง × ยาว = ${h} × ${w} = ${w * h} ตารางเซนติเมตร`, 1, ' ตร.ซม.'), fig: fig.rect(w + ' ซม.', h + ' ซม.', w / h) };
  if (t === 1) return { ...N('รูปสี่เหลี่ยมผืนผ้าในภาพมีความยาวรอบรูปกี่เซนติเมตร', 2 * (w + h), [w * h, w + h, 2 * w + h, 4 * w], `ความยาวรอบรูป = 2 × (${w} + ${h}) = ${2 * (w + h)} ซม.`, 1, ' ซม.'), fig: fig.rect(w + ' ซม.', h + ' ซม.', w / h) };
  if (t === 2) { const s = I(r, 3, 20); return r() < .5 ? N(`รูปสี่เหลี่ยมจัตุรัสยาวด้านละ ${s} เมตร มีพื้นที่กี่ตารางเมตร`, s * s, [4 * s, 2 * s, s * s + s, s + s * 2], `พื้นที่ = ด้าน × ด้าน = ${s} × ${s} = ${s * s}`, 1, ' ตร.ม.') : N(`รูปสี่เหลี่ยมจัตุรัสมีความยาวรอบรูป ${4 * s} เซนติเมตร ยาวด้านละกี่เซนติเมตร`, s, [2 * s, s + 4, 4 * s / 2 + 1, s * 4 - 4], `${4 * s} ÷ 4 = ${s}`, 2, ' ซม.'); }
  if (t === 3) return N(`สี่เหลี่ยมผืนผ้ามีพื้นที่ ${w * h} ตารางเซนติเมตร กว้าง ${h} เซนติเมตร ยาวกี่เซนติเมตร`, w, [w + 1, w * h - h, w * 2, w - 1], `${w * h} ÷ ${h} = ${w}`, 2, ' ซม.');
  if (t === 4) { const tile = r.pick([[25, 0.25], [50, 0.5]]); const W = I(r, 2, 8), Hh = I(r, 2, 6); const cnt = (W * 100 / tile[0]) * (Hh * 100 / tile[0]);
    return N(`ห้องกว้าง ${Hh} เมตร ยาว ${W} เมตร ปูกระเบื้องรูปสี่เหลี่ยมจัตุรัสขนาด ${tile[0]} × ${tile[0]} เซนติเมตร ต้องใช้กระเบื้องกี่แผ่น`, cnt, [W * Hh, cnt / 2, cnt * 2, W * Hh * 4 === cnt ? cnt + 4 : W * Hh * 4], `ด้านยาววางได้ ${W * 100 / tile[0]} แผ่น ด้านกว้างวางได้ ${Hh * 100 / tile[0]} แผ่น รวม ${cnt} แผ่น`, 3, ' แผ่น'); }
  const W = I(r, 8, 15), Hh = I(r, 6, 10), cw = I(r, 2, W - 4), ch = I(r, 2, Hh - 3); const a = W * Hh - cw * ch;
  return N(`แผ่นกระดาษรูปสี่เหลี่ยมผืนผ้ากว้าง ${Hh} ซม. ยาว ${W} ซม. ตัดมุมออกเป็นรูปสี่เหลี่ยมผืนผ้ากว้าง ${ch} ซม. ยาว ${cw} ซม. เหลือพื้นที่กี่ตารางเซนติเมตร`, a, [W * Hh, a + cw, cw * ch, 2 * (W + Hh)], `${W} × ${Hh} − ${cw} × ${ch} = ${W * Hh} − ${cw * ch} = ${a}`, 3, ' ตร.ซม.');
}
reg(4, 'math', [['จำนวนนับที่มากกว่า 100,000', m4c1], ['การบวกและการลบ', m4c2], ['เส้นตรง รังสี และมุม', m4c3], ['การคูณ', m4c4], ['การหาร', m4c5], ['การนำเสนอข้อมูล (แผนภูมิแท่ง)', m4c6], ['เศษส่วน', m4c7], ['การบวก การลบเศษส่วน', m4c8], ['เวลา', m4c9], ['ทศนิยม', m4c10], ['การบวก การลบทศนิยม', m4c11], ['รูปสี่เหลี่ยมมุมฉาก', m4c12]]);

/* ================= ป.5 ================= */
function m5c1(r, L){
  const t = I(r, 0, 3);
  if (t === 0) { const d = I(r, 2, 9), n = I(r, 1, d - 1), k = I(r, 2, 8); if (gcd(n, d) !== 1) return null; return { q: `${F(n * k, d * k)} ทำเป็นเศษส่วนอย่างต่ำได้ตามข้อใด`, a: F(n, d), w: [F(n * k / (k > 2 && k % 2 === 0 ? 2 : 1) + (k > 2 && k % 2 === 0 ? 0 : 1), d * k / (k > 2 && k % 2 === 0 ? 2 : 1)), F(n + 1, d), F(d, n * k), F(n, d + 1)], ex: `นำ ห.ร.ม. ${k} ไปหารทั้งเศษและส่วน ได้ ${n} ส่วน ${d}`, lv: 1 }; }
  if (t === 1) { const d1 = I(r, 2, 9), d2 = I(r, 2, 9); if (d1 === d2) return null; const n1 = I(r, 1, d1 - 1), n2 = I(r, 1, d2 - 1); if (n1 * d2 === n2 * d1) return null; const big = n1 * d2 > n2 * d1;
    return { q: `${F(n1, d1)} กับ ${F(n2, d2)} ข้อใดถูกต้อง`, a: big ? `${F(n1, d1)} > ${F(n2, d2)}` : `${F(n1, d1)} < ${F(n2, d2)}`, w: [big ? `${F(n1, d1)} < ${F(n2, d2)}` : `${F(n1, d1)} > ${F(n2, d2)}`, `${F(n1, d1)} = ${F(n2, d2)}`, `เปรียบเทียบไม่ได้`], ex: `ทำตัวส่วนให้เท่ากัน: ${n1 * d2}/${d1 * d2} กับ ${n2 * d1}/${d1 * d2}`, lv: 2 }; }
  if (t === 2) { const d = I(r, 2, 9), w = I(r, 1, 9), n = I(r, 1, d - 1); const im = w * d + n; return r() < .5 ? { q: `${F(im, d)} เขียนเป็นจำนวนคละได้ตามข้อใด`, a: M(w, n, d), w: [M(w + 1, n, d), M(w - 1 || w + 2, n + d < im ? n : 1, d), M(w, (n + 1) % d || 1, d), M(n, w % d || 1, d)], ex: `${im} ÷ ${d} = ${w} เศษ ${n}`, lv: 1 } : { q: `${M(w, n, d)} เขียนเป็นเศษเกินได้ตามข้อใด`, a: F(im, d), w: [F(w + n, d), F(im - 1, d), F(w * n + d, d), F(im, d + 1)], ex: `${w} × ${d} + ${n} = ${im}`, lv: 1 }; }
  const d = r.pick([6, 8, 10, 12]); const fs = r.sample([...Array(d - 1)].map((_, i) => i + 1), 3).sort((a, b) => a - b); const show = arr => arr.map(n => fr(n, d)).join(', '); const asc = r() < .5;
  const ord = asc ? fs : fs.slice().reverse(); return { q: `เรียงเศษส่วน ${show(r.shuffle(fs))} จาก${asc ? 'น้อยไปมาก' : 'มากไปน้อย'} ได้ตามข้อใด`, a: show(ord), w: [show(ord.slice().reverse()), show([ord[1], ord[0], ord[2]]), show([ord[0], ord[2], ord[1]])], ex: `เขียนให้ตัวส่วนเป็น ${d} เท่ากัน แล้วเทียบตัวเศษ`, lv: 3 };
}
function m5c2(r, L){
  const t = I(r, 0, 2); const d1 = I(r, 2, 8), d2 = I(r, 2, 8); if (d1 === d2) return null; const n1 = I(r, 1, d1 - 1), n2 = I(r, 1, d2 - 1); const D = lcm(d1, d2), A = n1 * D / d1, B = n2 * D / d2;
  if (t === 0) { const s = A + B; return { q: `${F(n1, d1)} + ${F(n2, d2)} = ?`, a: fr(s, D), w: [fr(n1 + n2, d1 + d2), fr(n1 + n2, D), fr(s + 1, D), fr(n1 * n2, d1 * d2)], ex: `ค.ร.น. ของ ${d1} กับ ${d2} คือ ${D}: ${A}/${D} + ${B}/${D} = ${s}/${D}`, lv: 1 }; }
  if (t === 1) { if (A === B) return null; const [x, y, nx, ny, dx, dy] = A > B ? [A, B, n1, n2, d1, d2] : [B, A, n2, n1, d2, d1]; return { q: `${F(nx, dx)} − ${F(ny, dy)} = ?`, a: fr(x - y, D), w: [fr(Math.abs(nx - ny) || 1, Math.abs(dx - dy) || 1), fr(x - y + 1, D), fr(x + y, D), fr(Math.abs(nx - ny) || 2, D)], ex: `ทำส่วนให้เท่ากันเป็น ${D}: ${x}/${D} − ${y}/${D} = ${x - y}/${D}`, lv: 2 }; }
  const w1 = I(r, 1, 5), w2 = I(r, 1, 4); const tot = (w1 * d1 + n1) * D / d1 + (w2 * d2 + n2) * D / d2; const ctx = r.pick([['ผ้า', 'เมตร'], ['น้ำ', 'ลิตร'], ['ทราย', 'กิโลกรัม']]);
  return { q: `มี${ctx[0]} ${M(w1, n1, d1)} ${ctx[1]} และ ${M(w2, n2, d2)} ${ctx[1]} รวมกันกี่${ctx[1]}`, a: fr(tot, D) + ' ' + ctx[1], w: [fr(tot + D, D), fr(tot - 1, D), fr((w1 + w2) * (d1 + d2) + n1 + n2, d1 + d2), fr(tot + 1, D)].map(x => x + ' ' + ctx[1]), ex: `บวกจำนวนเต็ม ${w1} + ${w2} และบวกเศษส่วน ${n1}/${d1} + ${n2}/${d2} ได้ทั้งหมด ${fr(tot, D).replace(/<[^>]+>/g, ' ')}`, lv: 3 };
}
function m5c3(r, L){
  const t = I(r, 0, 3); const d1 = I(r, 2, 9), d2 = I(r, 2, 9), n1 = I(r, 1, d1 - 1), n2 = I(r, 1, d2 - 1);
  if (t === 0) return { q: `${F(n1, d1)} × ${F(n2, d2)} = ?`, a: fr(n1 * n2, d1 * d2), w: [fr(n1 + n2, d1 + d2), fr(n1 * d2, d1 * n2), fr(n1 * n2, d1 + d2), fr(n1 * n2 + 1, d1 * d2)], ex: `เศษคูณเศษ ส่วนคูณส่วน: ${n1 * n2}/${d1 * d2} แล้วทำเป็นอย่างต่ำ`, lv: 1 };
  if (t === 1) return { q: `${F(n1, d1)} ÷ ${F(n2, d2)} = ?`, a: fr(n1 * d2, d1 * n2), w: [fr(n1 * n2, d1 * d2), fr(d1 * n2, n1 * d2), fr(n1 * d2 + 1, d1 * n2), fr(n1 + d2, d1 + n2)], ex: `การหารเศษส่วน ให้กลับเศษเป็นส่วนของตัวหารแล้วคูณ: ${n1}/${d1} × ${d2}/${n2}`, lv: 2 };
  if (t === 2) { const d = I(r, 2, 10), n = I(r, 1, d - 1), k = I(r, 2, 15); const tot = d * k; const it = r.pick([['นักเรียน', 'คน', 'เป็นผู้หญิง'], ['ลูกอม', 'เม็ด', 'เป็นรสส้ม'], ['หนังสือ', 'เล่ม', 'เป็นการ์ตูน']]);
    return N(`${it[0]} ${tot} ${it[1]} ${F(n, d)} ของทั้งหมด${it[2]} มี${it[0]}${it[2]}กี่${it[1]}`, n * k, [tot - n * k, k, n * k + n, d * n], `${F(n, d).replace(/<[^>]+>/g, '')} ของ ${tot} → ${tot} ÷ ${d} × ${n} = ${n * k}`.replace(/(\d)(\d) ของ/, '$1/$2 ของ'), 2, ' ' + it[1]); }
  const d = r.pick([2, 3, 4, 5]), n = I(r, 1, d - 1), k = I(r, 3, 12), tot = d * k * 2; const spent = tot * n / d, left = tot - spent;
  return N(`พี่มีเงิน ${tot} บาท ใช้ไป ${F(n, d)} ของเงินที่มี พี่เหลือเงินกี่บาท`, left, [spent, left + d, tot / d, tot - n], `ใช้ไป ${tot} × ${n}/${d} = ${spent} เหลือ ${tot} − ${spent} = ${left}`, 3, ' บาท');
}
function m5c4(r, L){
  const t = I(r, 0, 4); const iv = I(r, 0, 50), dv = I(r, 1, 999); const x = iv + dv / 1000; const s = x.toFixed(3);
  if (t === 0) return { q: `${F(dv, 1000)} เขียนเป็นทศนิยมได้ตามข้อใด`, a: (dv / 1000).toFixed(3), w: [(dv / 100).toFixed(2), (dv / 10).toFixed(1), (dv / 10000).toFixed(4), '0.' + String(dv)].filter(z => z !== (dv / 1000).toFixed(3)), ex: 'ตัวส่วน 1,000 → ทศนิยม 3 ตำแหน่ง', lv: 1 };
  if (t === 1) { const ds = s.split('.')[1]; const parts = [String(iv)].concat(ds.split('').map((c, i) => +c ? (+c / 10 ** (i + 1)).toFixed(i + 1) : null)).filter(z => z && z !== '0'); if (parts.length < 3) return null;
    const show = p => p.join(' + '); const w = [show(parts.map((p, i) => i === 1 ? (+p * 10).toFixed(Math.max(0, p.split('.')[1].length - 1)) : p)), show(parts.map((p, i) => i === parts.length - 1 ? (+p / 10).toFixed(p.split('.')[1] ? p.split('.')[1].length + 1 : 1) : p)), show(parts.slice().reverse())];
    return { q: `${s} เขียนในรูปกระจายได้ตามข้อใด`, a: show(parts), w, ex: 'แยกค่าของเลขโดดแต่ละหลัก', lv: 2 }; }
  if (t === 2) { const a = (Math.round(x * 100 + 1e-9) / 100).toFixed(2); return { q: `ค่าประมาณของ ${s} เป็นทศนิยม 2 ตำแหน่ง คือข้อใด`, a, w: [(Math.floor(x * 100) / 100).toFixed(2), (Math.ceil(x * 100) / 100).toFixed(2), (Math.round(x * 10) / 10).toFixed(1), (+a + 0.1).toFixed(2)], ex: `ดูหลักส่วนพัน ${s[s.length - 1]} ${+s[s.length - 1] >= 5 ? 'ตั้งแต่ 5 ปัดขึ้น' : 'น้อยกว่า 5 ปัดทิ้ง'}`, lv: 2 }; }
  if (t === 3) { const d = r.pick([2, 4, 5, 8, 20, 25, 50]), n = I(r, 1, d - 1); if (gcd(n, d) !== 1) return null; const v = n / d; return { q: `${F(n, d)} เขียนเป็นทศนิยมได้ตามข้อใด`, a: nf(v), w: [nf(v * 10), nf(v / 10), `${n}.${d}`, nf(+(v + 0.1).toFixed(3))], ex: `ทำตัวส่วนให้เป็น 10, 100 หรือ 1,000 หรือ ${n} ÷ ${d} = ${nf(v)}`, lv: 3 }; }
  const set = new Set([s]); while (set.size < 4) set.add((iv + I(r, 1, 999) / 1000).toFixed(3)); const arr = [...set]; const big = r() < .5; const a = arr.reduce((p, c) => (big ? +c > +p : +c < +p) ? c : p);
  return { q: `ทศนิยมใด${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a, w: arr.filter(z => z !== a), ex: 'จำนวนเต็มเท่ากัน ให้เทียบหลักส่วนสิบ ส่วนร้อย ส่วนพัน', lv: 1 };
}
function m5c5(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const a = I(r, 11, 99) / 10, b = I(r, 2, 9); const p = a * b; return { q: `${a.toFixed(1)} × ${b} = ?`, a: nf(+p.toFixed(1)), w: [nf(+(p * 10).toFixed(1)), nf(+(p / 10).toFixed(2)), nf(+(p + b / 10).toFixed(1)), nf(+(p + 1).toFixed(1))], ex: 'คูณเหมือนจำนวนนับ แล้วใส่จุดทศนิยมตามจำนวนตำแหน่งของตัวตั้ง', lv: 1 }; }
  if (t === 1) { const a = I(r, 11, 99) / 10, b = I(r, 11, 99) / 10; const p = +(a * b).toFixed(2); return { q: `${a.toFixed(1)} × ${b.toFixed(1)} = ?`, a: nf(p), w: [nf(+(p * 10).toFixed(2)), nf(+(p / 10).toFixed(3)), nf(+(p + 0.1).toFixed(2)), nf(+(p + 1).toFixed(2))], ex: `ทศนิยมรวม 2 ตำแหน่ง: ${a * 10} × ${b * 10} = ${Math.round(p * 100)} → ${nf(p)}`, lv: 2 }; }
  if (t === 2) { const a = I(r, 101, 999) / 100, k = r.pick([10, 100, 1000]); const p = +(a * k).toFixed(2); return r() < .5 ? { q: `${a.toFixed(2)} × ${nf(k)} = ?`, a: nf(p), w: [nf(+(p * 10).toFixed(2)), nf(+(p / 10).toFixed(3)), nf(+(a * k / 100).toFixed(4)), nf(+(p + 1).toFixed(2))].filter(z => z !== nf(p)), ex: `คูณด้วย ${nf(k)} เลื่อนจุดไปทางขวา ${String(k).length - 1} ตำแหน่ง`, lv: 1 } : { q: `${a.toFixed(2)} ÷ ${nf(k)} = ?`, a: nf(+(a / k).toFixed(6)), w: [nf(+(a / k * 10).toFixed(6)), nf(+(a / k / 10).toFixed(7)), nf(p), nf(+(a / k * 100).toFixed(6))].filter(z => z !== nf(+(a / k).toFixed(6))), ex: `หารด้วย ${nf(k)} เลื่อนจุดไปทางซ้าย ${String(k).length - 1} ตำแหน่ง`, lv: 2 }; }
  if (t === 3) { const b = I(r, 2, 9), q = I(r, 11, 199) / 10; const a = +(q * b).toFixed(1); return { q: `${a.toFixed(1)} ÷ ${b} = ?`, a: nf(q), w: [nf(+(q * 10).toFixed(1)), nf(+(q / 10).toFixed(2)), nf(+(q + 0.1).toFixed(1)), nf(+(q + 1).toFixed(1))], ex: `${b} × ${nf(q)} = ${a.toFixed(1)}`, lv: 2 }; }
  const p = I(r, 105, 995) / 10, n = I(r, 3, 12); const tot = +(p * n).toFixed(1); const it = r.pick(['ข้าวสาร', 'น้ำตาล', 'แป้ง']);
  return { q: `${it}ราคากิโลกรัมละ ${p.toFixed(1)} บาท ซื้อ ${n} กิโลกรัม ต้องจ่ายเงินกี่บาท`, a: nf(tot) + ' บาท', w: [nf(+(tot + p).toFixed(1)), nf(+(tot / 10).toFixed(2)), nf(+(tot - n).toFixed(1)), nf(+(tot + 1).toFixed(1))].map(z => z + ' บาท'), ex: `${p.toFixed(1)} × ${n} = ${nf(tot)}`, lv: 3 };
}
const PARF = [['เส้นตรงสองเส้นบนระนาบเดียวกันที่ไม่ตัดกัน และห่างกันเท่ากันตลอด เรียกว่าอะไร', 'เส้นขนาน', 'เส้นตั้งฉาก', 'เส้นทแยงมุม', 'รังสี', 'เส้นขนานห่างเท่ากันตลอดและไม่ตัดกัน', 1],
  ['ถ้าเส้นตรงเส้นหนึ่งตัดเส้นขนานคู่หนึ่ง มุมภายในที่อยู่บนข้างเดียวกันของเส้นตัดรวมกันได้กี่องศา', '180 องศา', '90 องศา', '360 องศา', '270 องศา', 'มุมภายในบนข้างเดียวกันของเส้นตัดรวมกัน 180 องศา', 2],
  ['สัญลักษณ์ ⊥ หมายถึงข้อใด', 'ตั้งฉากกับ', 'ขนานกับ', 'เท่ากับ', 'มากกว่า', '⊥ แทน "ตั้งฉากกับ"', 1],
  ['สัญลักษณ์ // หมายถึงข้อใด', 'ขนานกับ', 'ตั้งฉากกับ', 'หารด้วย', 'ไม่เท่ากับ', '// แทน "ขนานกับ"', 1],
  ['ถ้าเส้นตัดเส้นขนานคู่หนึ่ง มุมแย้งที่เกิดขึ้นมีขนาดเป็นอย่างไร', 'เท่ากัน', 'รวมกันได้ 90 องศา', 'รวมกันได้ 360 องศา', 'ต่างกัน 90 องศา', 'มุมแย้งมีขนาดเท่ากันเสมอเมื่อเส้นทั้งสองขนานกัน', 2],
  ['มุมที่เกิดจากเส้นตั้งฉากตัดกันมีขนาดกี่องศา', '90 องศา', '180 องศา', '45 องศา', '60 องศา', 'เส้นตั้งฉากตัดกันเป็นมุมฉาก', 1],
  ['มุมตรงข้ามที่เกิดจากเส้นตรงสองเส้นตัดกัน มีขนาดเป็นอย่างไร', 'เท่ากัน', 'รวมกันได้ 180 องศา', 'รวมกันได้ 90 องศา', 'ไม่แน่นอน', 'มุมตรงข้ามมีขนาดเท่ากัน', 2]];
function m5c6(r, L){
  if (r() < .25) return H.facts(PARF)(r);
  const th = I(r, 35, 80); const pos = ['TR', 'TL', 'BL', 'BR']; const at1 = I(r, 0, 1), p1 = r.pick(pos); let at2 = I(r, 0, 1), p2 = r.pick(pos); if (at1 === at2 && p1 === p2) at2 = 1 - at2;
  const val = p => (p === 'TR' || p === 'BL') ? th : 180 - th; const known = val(p1), ans = val(p2);
  return { q: 'จากภาพ เส้น ก ขนานกับเส้น ข และมีเส้นตรงตัดผ่าน มุม x มีขนาดกี่องศา', a: ans + ' องศา', w: [180 - ans, 90 - ans > 0 ? 90 - ans : ans + 20, ans + 10, Math.abs(ans - 10), 360 - ans].filter(z => z !== ans && z > 0).map(z => z + ' องศา'), fig: fig.parallel(th, [{ at: at1, pos: p1, text: known + '°' }, { at: at2, pos: p2, text: 'x', x: 1 }]), ex: ans === known ? `มุม x เท่ากับมุม ${known}° (มุมตรงข้าม/มุมแย้ง/มุมภายนอกและภายในข้างเดียวกันเท่ากัน)` : `มุม x กับมุม ${known}° รวมกันได้ 180° จึงได้ x = ${180 - known}°`, lv: at1 === at2 ? 1 : 3 };
}
function m5c7(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const p = r.pick([10, 20, 25, 30, 40, 50, 60, 75, 15, 5]), y = r.pick([20, 40, 60, 80, 100, 200, 300, 400, 500, 120]); const a = p * y / 100; if (!Number.isInteger(a)) return null; return N(`ร้อยละ ${p} ของ ${y} เท่ากับเท่าใด`, a, [p + y, y - a, a * 10, a + p], `${y} × ${p}/100 = ${a}`, 1); }
  if (t === 1) { const d = r.pick([2, 4, 5, 10, 20, 25, 50]), n = I(r, 1, d - 1); if (gcd(n, d) !== 1) return null; const p = n * 100 / d; return { q: `${F(n, d)} คิดเป็นร้อยละเท่าใด`, a: 'ร้อยละ ' + p, w: ['ร้อยละ ' + n, 'ร้อยละ ' + (p / 10), 'ร้อยละ ' + (100 - p), 'ร้อยละ ' + d], ex: `ทำตัวส่วนเป็น 100: ${n}/${d} = ${p}/100`, lv: 1 }; }
  if (t === 2) { const tot = r.pick([20, 25, 40, 50]), sc = I(r, Math.ceil(tot / 2), tot); const p = sc * 100 / tot; if (!Number.isInteger(p)) return null; return { q: `น้องสอบได้ ${sc} คะแนน จากคะแนนเต็ม ${tot} คะแนน คิดเป็นร้อยละเท่าใด`, a: 'ร้อยละ ' + p, w: ['ร้อยละ ' + sc, 'ร้อยละ ' + (100 - p), 'ร้อยละ ' + (p - 5), 'ร้อยละ ' + (p + 5 > 100 ? p - 10 : p + 5)], ex: `${sc}/${tot} × 100 = ${p}`, lv: 2 }; }
  if (t === 3) { const price = I(r, 2, 40) * 50, p = r.pick([10, 20, 25, 30, 40, 50]); const disc = price * p / 100; return N(`เสื้อราคา ${nf(price)} บาท ลดราคาร้อยละ ${p} ต้องจ่ายเงินกี่บาท`, price - disc, [disc, price - p, price + disc, price - disc / 2], `ส่วนลด ${nf(price)} × ${p}/100 = ${nf(disc)} จ่าย ${nf(price)} − ${nf(disc)} = ${nf(price - disc)}`, 2, ' บาท'); }
  const cost = I(r, 2, 20) * 100, p = r.pick([10, 20, 25, 30, 40]); const sell = cost * (100 + p) / 100;
  return { q: `แม่ค้าซื้อสินค้ามา ${nf(cost)} บาท ขายไป ${nf(sell)} บาท ได้กำไรร้อยละเท่าใด`, a: 'ร้อยละ ' + p, w: ['ร้อยละ ' + (sell - cost), 'ร้อยละ ' + (p + 10), 'ร้อยละ ' + (100 - p), 'ร้อยละ ' + p / 2], ex: `กำไร ${nf(sell - cost)} บาท คิดเป็น ${nf(sell - cost)}/${nf(cost)} × 100 = ${p}`, lv: 3 };
}
const LTH = [['อุณหภูมิตอนเที่ยงของแต่ละวัน', ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'], 'องศาเซลเซียส', 1, 25, 39], ['ส่วนสูงของต้นถั่ว', ['สัปดาห์ 1', 'ส. 2', 'ส. 3', 'ส. 4', 'ส. 5'], 'เซนติเมตร', 2, 2, 30], ['ยอดขายข้าวกล่อง', ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.'], 'กล่อง', 50, 100, 500], ['จำนวนผู้ชมพิพิธภัณฑ์', ['2564', '2565', '2566', '2567', '2568'], 'คน', 100, 200, 1000]];
function m5c8(r, L){
  const [title, labs, u, step, lo, hi] = r.pick(LTH); const vals = labs.map(() => I(r, Math.ceil(lo / step), Math.floor(hi / step)) * step); const gstep = step === 1 ? 5 : step === 2 ? 5 : step * 2;
  const f = fig.line(labs, vals, u, gstep); const pre = `จากกราฟเส้นแสดง${title} `; const t = I(r, 0, 3); const i = I(r, 0, labs.length - 1);
  const ok = vals.every(v => v % gstep === 0) || t > 0; if (!ok && t === 0) return null;
  if (t === 0) return { ...N(pre + `ช่วง ${labs[i]} มีค่าเท่าใด`, vals[i], [vals[i] + gstep, vals[i] - gstep, vals[(i + 1) % vals.length]], `อ่านจุดบนกราฟตรงกับ ${labs[i]} ได้ ${vals[i]}`, 1, ' ' + u), fig: f };
  if (t === 1) { const mx = Math.max(...vals), mi = Math.min(...vals); const big = r() < .5; const tgt = big ? mx : mi; if (vals.filter(v => v === tgt).length > 1) return null; const a = labs[vals.indexOf(tgt)]; return { q: pre + `ช่วงใดมีค่า${big ? 'มากที่สุด' : 'น้อยที่สุด'}`, a, w: labs.filter(x => x !== a), fig: f, ex: `จุดที่${big ? 'สูง' : 'ต่ำ'}ที่สุดอยู่ที่ ${a}`, lv: 1 }; }
  if (t === 2) { if (!vals.every(v => v % gstep === 0)) return null; const j = Math.min(i + 1, labs.length - 1), k = j === i ? i - 1 : i; const d = Math.abs(vals[j] - vals[k]); if (!d) return null; return { ...N(pre + `จาก ${labs[k]} ถึง ${labs[j]} ค่า${vals[j] > vals[k] ? 'เพิ่มขึ้น' : 'ลดลง'}เท่าใด`, d, [d + gstep, vals[j], vals[k], d * 2], `${Math.max(vals[j], vals[k])} − ${Math.min(vals[j], vals[k])} = ${d}`, 2, ' ' + u), fig: f }; }
  if (!vals.every(v => v % gstep === 0)) return null; const diffs = vals.slice(1).map((v, k) => v - vals[k]); const mx = Math.max(...diffs); if (mx <= 0 || diffs.filter(d => d === mx).length > 1) return null; const k = diffs.indexOf(mx);
  const opt = labs.slice(1).map((x, z) => `${labs[z]} → ${x}`); return { q: pre + 'ช่วงใดค่าเพิ่มขึ้นมากที่สุด', a: opt[k], w: opt.filter((_, z) => z !== k), fig: f, ex: `เส้นกราฟชันขึ้นมากที่สุดช่วง ${opt[k]} (เพิ่ม ${mx})`, lv: 3 };
}
const QUAD = [['สี่เหลี่ยมคางหมู', 'มีด้านขนานกันเพียงหนึ่งคู่'], ['สี่เหลี่ยมด้านขนาน', 'ด้านตรงข้ามขนานกันและยาวเท่ากันสองคู่ แต่มุมไม่เป็นมุมฉาก'], ['สี่เหลี่ยมขนมเปียกปูน', 'ด้านยาวเท่ากันทุกด้าน มุมไม่เป็นมุมฉาก และเส้นทแยงมุมตัดกันเป็นมุมฉาก'], ['สี่เหลี่ยมรูปว่าว', 'ด้านประชิดยาวเท่ากันสองคู่ แต่ด้านตรงข้ามไม่เท่ากัน'], ['สี่เหลี่ยมจัตุรัส', 'ด้านยาวเท่ากันทุกด้าน และทุกมุมเป็นมุมฉาก'], ['สี่เหลี่ยมผืนผ้า', 'ด้านตรงข้ามยาวเท่ากัน ทุกมุมเป็นมุมฉาก แต่ด้านไม่เท่ากันทุกด้าน']];
function m5c9(r, L){
  const t = I(r, 0, 4);
  if (t === 0) return H.pairs(QUAD, { fq: t => `${t} มีลักษณะตามข้อใด`, rq: d => `รูปสี่เหลี่ยมที่ "${d}" คือรูปใด` })(r);
  if (t === 1) { const a = I(r, 60, 120), b = I(r, 60, 120), c = I(r, 50, 120); const x = 360 - a - b - c; if (x < 30 || x > 170) return null; return N(`รูปสี่เหลี่ยมมีมุมขนาด ${a}°, ${b}° และ ${c}° มุมที่เหลือมีขนาดกี่องศา`, x, [180 - a - b - c + 180 === x ? x + 10 : 180 - (a + b + c) % 180, x + 10, x - 10, 360 - x], `มุมภายในรูปสี่เหลี่ยมรวมกัน 360°: 360 − ${a} − ${b} − ${c} = ${x}`, 2, ' องศา'); }
  if (t === 2) { const b = I(r, 4, 20), h = I(r, 3, 15); return { ...N('รูปสี่เหลี่ยมด้านขนานในภาพมีพื้นที่กี่ตารางเซนติเมตร', b * h, [b * h / 2, 2 * (b + h), b + h, b * h + b], `พื้นที่ = ฐาน × สูง = ${b} × ${h} = ${b * h}`, 1, ' ตร.ซม.'), fig: fig.para(b + ' ซม.', h + ' ซม.') }; }
  if (t === 3) { const d1 = I(r, 3, 12) * 2, d2 = I(r, 2, 12); return N(`รูปสี่เหลี่ยมขนมเปียกปูนมีเส้นทแยงมุมยาว ${d1} ซม. และ ${d2} ซม. มีพื้นที่กี่ตารางเซนติเมตร`, d1 * d2 / 2, [d1 * d2, d1 + d2, (d1 + d2) * 2, d1 * d2 / 4], `พื้นที่ = ½ × ผลคูณเส้นทแยงมุม = ½ × ${d1} × ${d2} = ${d1 * d2 / 2}`, 2, ' ตร.ซม.'); }
  const s = I(r, 3, 25); const kind = r.pick([['ขนมเปียกปูน', 4], ['จัตุรัส', 4]]); return N(`รูปสี่เหลี่ยม${kind[0]}ยาวด้านละ ${s} ซม. มีความยาวรอบรูปกี่เซนติเมตร`, 4 * s, [s * s, 2 * s, 3 * s, 4 * s + 4], `4 × ${s} = ${4 * s}`, 1, ' ซม.');
}
function m5c10(r, L){
  const t = I(r, 0, 4); const l = I(r, 3, 20), w = I(r, 2, 12), h = I(r, 2, 15);
  if (t === 0) return { ...N('ทรงสี่เหลี่ยมมุมฉากในภาพมีปริมาตรกี่ลูกบาศก์เซนติเมตร', l * w * h, [l * w + w * h + l * h, l + w + h, l * w * h + l * w, 2 * l * w * h], `ปริมาตร = กว้าง × ยาว × สูง = ${w} × ${l} × ${h} = ${l * w * h}`, 1, ' ลบ.ซม.'), fig: fig.box(l + ' ซม.', w + ' ซม.', h + ' ซม.') };
  if (t === 1) { const s = I(r, 2, 12); return N(`ลูกบาศก์ยาวด้านละ ${s} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, s ** 3, [s * s, 6 * s * s, 3 * s, s ** 3 + s], `${s} × ${s} × ${s} = ${s ** 3}`, 1, ' ลบ.ซม.'); }
  if (t === 2) { const L1 = I(r, 2, 10) * 10, W1 = I(r, 2, 6) * 10, H1 = I(r, 2, 6) * 10; const v = L1 * W1 * H1; return N(`ตู้ปลาทรงสี่เหลี่ยมมุมฉาก กว้าง ${W1} ซม. ยาว ${L1} ซม. สูง ${H1} ซม. จุน้ำได้กี่ลิตร`, v / 1000, [v, v / 100, v / 10000, v / 1000 + 10], `${L1} × ${W1} × ${H1} = ${nf(v)} ลบ.ซม. = ${nf(v / 1000)} ลิตร (1,000 ลบ.ซม. = 1 ลิตร)`, 2, ' ลิตร'); }
  if (t === 3) return N(`กล่องทรงสี่เหลี่ยมมุมฉากมีปริมาตร ${nf(l * w * h)} ลูกบาศก์เซนติเมตร ฐานกว้าง ${w} ซม. ยาว ${l} ซม. สูงกี่เซนติเมตร`, h, [h + 1, l * w, h * 2, h + w], `สูง = ${nf(l * w * h)} ÷ (${w} × ${l}) = ${h}`, 3, ' ซม.');
  const c = r.pick([['ลิตร', 'มิลลิลิตร', 1000], ['ลูกบาศก์เมตร', 'ลิตร', 1000], ['ลูกบาศก์เซนติเมตร', 'มิลลิลิตร', 1]]); const n = I(r, 2, 15); return N(`${n} ${c[0]} เท่ากับกี่${c[1]}`, n * c[2], [n * 100, n * 10, n * 10000, n + 1000].filter(x => x !== n * c[2]), `1 ${c[0]} = ${nf(c[2])} ${c[1]}`, 1, ' ' + c[1]);
}
function m5c11(r, L){
  const t = I(r, 0, 3); const U = [['กิโลเมตร', 'เมตร', 1000], ['เมตร', 'เซนติเมตร', 100], ['เซนติเมตร', 'มิลลิเมตร', 10], ['กิโลกรัม', 'กรัม', 1000], ['ตัน', 'กิโลกรัม', 1000]]; const u = r.pick(U);
  if (t === 0) { const n = I(r, 2, 40); return N(`${n} ${u[0]} เท่ากับกี่${u[1]}`, n * u[2], [n * u[2] * 10, n * u[2] / 10, n + u[2], n * 100 === n * u[2] ? n * 10 : n * 100], `1 ${u[0]} = ${nf(u[2])} ${u[1]}`, 1, ' ' + u[1]); }
  if (t === 1) { const n = I(r, 1, 9), m = I(r, 1, u[2] - 1); return N(`${n} ${u[0]} ${m} ${u[1]} เท่ากับกี่${u[1]}`, n * u[2] + m, [n * 10 + m, n * u[2], n * u[2] * 10 + m, n + m], `${n} × ${nf(u[2])} + ${m} = ${nf(n * u[2] + m)}`, 2, ' ' + u[1]); }
  if (t === 2) { const v = I(r, 1001, 9999); const uu = u[2] === 1000 ? u : U[0]; return { q: `${nf(v)} ${uu[1]} เท่ากับกี่${uu[0]}`, a: nf(v / 1000) + ' ' + uu[0], w: [nf(v / 100), nf(v / 10000), nf(Math.floor(v / 1000))].map(x => x + ' ' + uu[0]), ex: `${nf(v)} ÷ 1,000 = ${nf(v / 1000)}`, lv: 2 }; }
  const a = I(r, 2, 9) * 1000 + I(r, 1, 9) * 100, b = I(r, 1, 3) * 1000 + I(r, 1, 9) * 50; return N(`บ้านอยู่ห่างโรงเรียน ${nf(a)} เมตร น้องเดินไปแล้ว ${nf(b)} เมตร ยังเหลือระยะทางอีกกี่กิโลเมตร`, (a - b) / 1000, [a - b, (a + b) / 1000, (a - b) / 100], `${nf(a)} − ${nf(b)} = ${nf(a - b)} เมตร = ${nf((a - b) / 1000)} กิโลเมตร`, 3, ' กม.');
}
reg(5, 'math', [['เศษส่วน', m5c1], ['การบวก การลบเศษส่วนและจำนวนคละ', m5c2], ['การคูณ การหารเศษส่วน', m5c3], ['ทศนิยม', m5c4], ['การคูณ การหารทศนิยม', m5c5], ['เส้นตั้งฉากและเส้นขนาน', m5c6], ['ร้อยละและเปอร์เซ็นต์', m5c7], ['สถิติและกราฟเส้น', m5c8], ['รูปสี่เหลี่ยม', m5c9], ['ปริมาตรและความจุ', m5c10], ['ความยาวและน้ำหนัก', m5c11]]);

/* ================= ป.6 ================= */
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
function m6c1(r, L){
  const t = I(r, 0, 5); const g = I(r, 2, 12), a = g * I(r, 2, 9), b = g * I(r, 2, 9); if (a === b) return null; const G = gcd(a, b), Lc = lcm(a, b);
  if (t === 0) return N(`ห.ร.ม. ของ ${a} และ ${b} คือข้อใด`, G, [Lc, G * 2, G / 2, Math.min(a, b), 1].filter(Number.isInteger), `ตัวหารร่วมที่มากที่สุดของ ${a} กับ ${b} คือ ${G}`, 1);
  if (t === 1) return N(`ค.ร.น. ของ ${a} และ ${b} คือข้อใด`, Lc, [a * b, G, Lc * 2, Lc / 2].filter(Number.isInteger), `ตัวคูณร่วมที่น้อยที่สุดของ ${a} กับ ${b} คือ ${Lc}`, 1);
  if (t === 2) return N(`ริบบิ้นสองเส้นยาว ${a} ซม. และ ${b} ซม. ต้องการตัดเป็นท่อนยาวเท่ากันโดยไม่เหลือเศษ ให้ยาวที่สุด จะยาวท่อนละกี่เซนติเมตร`, G, [Lc, G / 2, Math.abs(a - b), G * 2].filter(x => Number.isInteger(x) && x > 0), `ใช้ ห.ร.ม. ของ ${a} กับ ${b} = ${G}`, 2, ' ซม.');
  if (t === 3) { const x = I(r, 2, 15), y = I(r, 2, 15); if (x === y) return null; const l = lcm(x, y); return N(`ระฆังสองใบตีพร้อมกันตอน 8 นาฬิกา ใบแรกตีทุก ${x} นาที ใบที่สองตีทุก ${y} นาที อีกกี่นาทีจะตีพร้อมกันอีกครั้ง`, l, [x * y === l ? l + x : x * y, gcd(x, y) || l + 1, x + y, l * 2], `ใช้ ค.ร.น. ของ ${x} กับ ${y} = ${l}`, 2, ' นาที'); }
  if (t === 4) { const ps = [], np = []; for (let n = 2; n < 100; n++) (isPrime(n) ? ps : np).push(n); const p = r.pick(ps.filter(x => x > 10)); return r() < .5 ? { q: 'จำนวนใดเป็นจำนวนเฉพาะ', a: String(p), w: r.sample(np.filter(x => x % 2 && x > 9), 3).map(String), ex: `${p} มีตัวประกอบเพียง 1 และ ${p}`, lv: 2 } : { q: 'จำนวนใดไม่ใช่จำนวนเฉพาะ', a: String(r.pick(np.filter(x => x % 2 && x > 9))), w: r.sample(ps.filter(x => x > 10), 3).map(String), ex: 'จำนวนเฉพาะมีตัวประกอบเพียง 1 กับตัวมันเองเท่านั้น', lv: 2 }; }
  return N(`จำนวนสองจำนวนมี ห.ร.ม. เป็น ${G} และผลคูณของสองจำนวนเป็น ${nf(a * b)} ค.ร.น. ของสองจำนวนนี้คือข้อใด`, Lc, [a * b, G * 2, Lc * G, a + b], `ห.ร.ม. × ค.ร.น. = ผลคูณของสองจำนวน → ค.ร.น. = ${nf(a * b)} ÷ ${G} = ${Lc}`, 3);
}
function m6c2(r, L){
  const t = I(r, 0, 3); const d1 = I(r, 2, 6), d2 = I(r, 2, 6), d3 = I(r, 2, 6), n1 = I(r, 1, d1 - 1), n2 = I(r, 1, d2 - 1), n3 = I(r, 1, d3 - 1);
  if (t === 0) { const N1 = n1 * d2 + n2 * d1, D1 = d1 * d2; return { q: `(${F(n1, d1)} + ${F(n2, d2)}) × ${F(n3, d3)} = ?`, a: fr(N1 * n3, D1 * d3), w: [fr(n1 * n3 * d2 + n2 * d1, D1 * d3), fr((n1 + n2) * n3, (d1 + d2) * d3), fr(N1 * d3, D1 * n3), fr(N1 * n3 + 1, D1 * d3)], ex: 'ทำในวงเล็บก่อน แล้วจึงคูณ', lv: 2 }; }
  if (t === 1) { return { q: `${F(n1, d1)} + ${F(n2, d2)} × ${F(n3, d3)} = ?`, a: fr(n1 * d2 * d3 + n2 * n3 * d1, d1 * d2 * d3), w: [fr((n1 * d2 + n2 * d1) * n3, d1 * d2 * d3), fr(n1 + n2 * n3, d1 + d2 * d3), fr(n1 * d2 * d3 + n2 * n3 * d1 + d1, d1 * d2 * d3), fr(n1 * n2 * n3, d1 * d2 * d3)], ex: 'คูณก่อนบวก: ทำ × ก่อน แล้วจึงบวก', lv: 3 }; }
  if (t === 2) { const d = r.pick([3, 4, 5, 6]), n = I(r, 1, d - 1); const tot = d * I(r, 4, 20) * 2; const used = tot * n / d; const rem = tot - used; const h = rem / 2;
    return N(`แม่มีไข่ ${tot} ฟอง ใช้ทำขนม ${F(n, d)} ของทั้งหมด ที่เหลือนำไปต้มครึ่งหนึ่ง แม่ต้มไข่กี่ฟอง`, h, [rem, used / 2, used, h + n], `ทำขนม ${used} ฟอง เหลือ ${rem} ฟอง ต้มครึ่งหนึ่ง = ${h} ฟอง`, 3, ' ฟอง'); }
  const w = I(r, 2, 6), d = r.pick([2, 3, 4]), n = I(r, 1, d - 1); const tot = (w * d + n); const per = r.pick([2, 3, 4, 5]);
  return { q: `น้ำผลไม้ ${M(w, n, d)} ลิตร แบ่งใส่ขวดเท่า ๆ กัน ${per} ขวด จะได้ขวดละกี่ลิตร`, a: fr(tot, d * per) + ' ลิตร', w: [fr(tot * per, d), fr(w, per), fr(tot, d + per), fr(tot + per, d * per)].map(x => x + ' ลิตร'), ex: `${tot}/${d} ÷ ${per} = ${tot}/${d * per}`, lv: 2 };
}
function m6c3(r, L){
  const t = I(r, 0, 3);
  if (t === 0) { const d = r.pick([8, 16, 40, 125, 20, 25, 4, 5]), n = I(r, 1, d - 1); if (gcd(n, d) !== 1) return null; const v = n / d; return { q: `${F(n, d)} เขียนเป็นทศนิยมได้ตามข้อใด`, a: nf(v), w: [nf(+(v * 10).toFixed(4)), nf(+(v / 10).toFixed(5)), `${n}.${d}`, nf(+(v + 0.01).toFixed(4))], ex: `${n} ÷ ${d} = ${nf(v)}`, lv: 2 }; }
  if (t === 1) { const b = r.pick([0.2, 0.25, 0.5, 0.4, 0.05, 1.5, 2.5, 0.8]), q = I(r, 3, 60); const a = +(b * q).toFixed(3); return N(`${nf(a)} ÷ ${nf(b)} = ?`, q, [q * 10, q / 10, +(a * b).toFixed(3), q + 1], `ทำตัวหารให้เป็นจำนวนนับ: คูณทั้งตัวตั้งและตัวหารด้วย 10 หรือ 100 แล้วหาร ได้ ${q}`, 2); }
  if (t === 2) { const per = I(r, 15, 95) + r.pick([0.25, 0.5, 0.75]), n = I(r, 3, 12); const tot = per * n; return N(`ซื้อปากกา ${n} ด้าม จ่ายเงิน ${nf(tot)} บาท ปากการาคาด้ามละกี่บาท`, per, [per * 10, +(per + 1).toFixed(2), tot - n, +(per - 0.5).toFixed(2)], `${nf(tot)} ÷ ${n} = ${nf(per)}`, 2, ' บาท'); }
  const a = I(r, 11, 99) / 10, b = I(r, 11, 99) / 100; const p = +(a * b).toFixed(3); return { q: `${a.toFixed(1)} × ${b.toFixed(2)} = ?`, a: nf(p), w: [nf(+(p * 10).toFixed(3)), nf(+(p / 10).toFixed(4)), nf(+(p + 0.01).toFixed(3)), nf(+(a + b).toFixed(2))], ex: 'ทศนิยมของผลคูณมีตำแหน่งเท่ากับผลรวมตำแหน่งของตัวตั้งและตัวคูณ (3 ตำแหน่ง)', lv: 1 };
}
function m6c4(r, L){
  const t = I(r, 0, 5);
  if (t === 0) { const a = I(r, 1, 9), b = I(r, 1, 9), k = I(r, 2, 9); if (a === b) return null; return N(`${a} : ${b} = □ : ${b * k}  จำนวนใน □ คือข้อใด`, a * k, [a + k, b * k - a, a * k + 1, a * b], `${b} × ${k} = ${b * k} จึง ${a} × ${k} = ${a * k}`, 1); }
  if (t === 1) { const a = I(r, 1, 7), b = I(r, 1, 7), k = I(r, 2, 30) * 10; if (a === b) return null; const tot = (a + b) * k; return N(`แบ่งเงิน ${nf(tot)} บาท ให้พี่กับน้องในอัตราส่วน ${a} : ${b} พี่ได้เงินกี่บาท`, a * k, [b * k, tot / 2, a * tot / b, tot - a], `แบ่งเป็น ${a + b} ส่วน ส่วนละ ${nf(k)} บาท พี่ได้ ${a} ส่วน = ${nf(a * k)}`, 2, ' บาท'); }
  if (t === 2) { const sc = r.pick([10000, 20000, 50000, 100000]), cm = I(r, 2, 15); const km = cm * sc / 100000; return { q: `แผนที่มาตราส่วน 1 : ${nf(sc)} ระยะบนแผนที่ ${cm} ซม. ระยะทางจริงกี่กิโลเมตร`, a: nf(km) + ' กม.', w: [nf(km * 10), nf(km / 10), nf(cm * sc / 1000)].map(x => x + ' กม.').concat([nf(cm * sc / 100) + ' ม.' === nf(km * 1000) + ' ม.' ? nf(km * 100) + ' กม.' : nf(km + 1) + ' กม.']), ex: `${cm} × ${nf(sc)} = ${nf(cm * sc)} ซม. = ${nf(km)} กม.`, lv: 3 }; }
  if (t === 3) { const p = I(r, 2, 20) * 1000, rate = r.pick([1, 2, 3, 4, 5]), y = I(r, 1, 3); const i = p * rate * y / 100; return N(`ฝากเงิน ${nf(p)} บาท ได้ดอกเบี้ยร้อยละ ${rate} ต่อปี เมื่อครบ ${y} ปี ได้ดอกเบี้ยกี่บาท (ไม่นำดอกเบี้ยมาคิดซ้ำ)`, i, [p + i, i / y, i * 10, p * rate / 100 * (y + 1)], `${nf(p)} × ${rate}/100 × ${y} = ${nf(i)}`, 3, ' บาท'); }
  if (t === 4) { const old = I(r, 2, 20) * 50, p = r.pick([10, 20, 25, 50]); const up = r() < .5; const nw = old * (100 + (up ? p : -p)) / 100; return { q: `สินค้าเดิมราคา ${nf(old)} บาท ราคาใหม่ ${nf(nw)} บาท ราคา${up ? 'เพิ่มขึ้น' : 'ลดลง'}ร้อยละเท่าใด`, a: 'ร้อยละ ' + p, w: ['ร้อยละ ' + Math.abs(nw - old), 'ร้อยละ ' + (100 - p), 'ร้อยละ ' + (p + 5), 'ร้อยละ ' + (p * 2)], ex: `เปลี่ยน ${nf(Math.abs(nw - old))} บาท จากเดิม ${nf(old)} → ${p}%`, lv: 3 }; }
  const g = I(r, 2, 9), a = g * I(r, 1, 6), b = g * I(r, 1, 6); const G = gcd(a, b); if (a === b) return null; return { q: `อัตราส่วน ${a} : ${b} เขียนในรูปอย่างต่ำได้ตามข้อใด`, a: `${a / G} : ${b / G}`, w: [`${b / G} : ${a / G}`, `${a / G + 1} : ${b / G}`, `${a} : ${b + G}`, `${a / G} : ${b / G + 1}`], ex: `หารทั้งสองจำนวนด้วย ${G}`, lv: 1 };
}
function m6c5(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const a = I(r, 1, 30), d = I(r, 2, 12); const s = [0, 1, 2, 3].map(k => a + k * d); return N(`${s.join(', ')}, □  จำนวนใน □ คือข้อใด`, a + 4 * d, [a + 5 * d, a + 4 * d + 1, a + 3 * d + 1, a * 4], `เพิ่มขึ้นทีละ ${d}: ${s[3]} + ${d} = ${a + 4 * d}`, 1); }
  if (t === 1) { const a = I(r, 1, 20), d = I(r, 2, 9), n = I(r, 8, 30); const v = a + (n - 1) * d; return N(`แบบรูป ${[0, 1, 2, 3].map(k => a + k * d).join(', ')}, ... จำนวนลำดับที่ ${n} คือข้อใด`, v, [a + n * d, v - d, n * d, v + 1], `จำนวนลำดับที่ n = ${a} + (n − 1) × ${d} → ${a} + ${n - 1} × ${d} = ${v}`, 3); }
  if (t === 2) { const a = I(r, 1, 5), k = r.pick([2, 3]); const s = [0, 1, 2, 3].map(z => a * k ** z); return N(`${s.join(', ')}, □  จำนวนใน □ คือข้อใด`, a * k ** 4, [s[3] + (s[3] - s[2]), a * k ** 5, s[3] * 2 + 1, s[3] + k], `คูณด้วย ${k} ทุกครั้ง: ${s[3]} × ${k} = ${a * k ** 4}`, 2); }
  if (t === 3) { const st = I(r, 1, 5); const s = [0, 1, 2, 3].map(z => (st + z) ** 2); return N(`${s.join(', ')}, □  จำนวนใน □ คือข้อใด`, (st + 4) ** 2, [s[3] + (s[3] - s[2]), (st + 4) ** 2 + 1, (st + 5) ** 2, s[3] * 2], `เป็นจำนวนยกกำลังสอง: ${st + 4} × ${st + 4} = ${(st + 4) ** 2}`, 3); }
  const per = r.pick([[3, 1, 'สามเหลี่ยม'], [4, 1, 'สี่เหลี่ยม'], [2, 1, 'บันได']]); const c = per[0] - per[1]; const n = I(r, 5, 20); const f0 = per[1];
  return N(`ใช้ไม้ขีดเรียงรูป${per[2]}ต่อกันเป็นแถว รูปที่ 1 ใช้ ${c + f0} ก้าน รูปที่ 2 ใช้ ${2 * c + f0} ก้าน รูปที่ 3 ใช้ ${3 * c + f0} ก้าน รูปที่ ${n} ใช้กี่ก้าน`, c * n + f0, [(c + f0) * n, c * n, c * n + f0 + c, n + c], `เพิ่มขึ้นครั้งละ ${c} ก้าน: ${c} × ${n} + ${f0} = ${c * n + f0}`, 3, ' ก้าน');
}
function m6c6(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const a = I(r, 20, 100), b = I(r, 20, 150 - a); const c = 180 - a - b; if (c < 10) return null; return N(`รูปสามเหลี่ยมมีมุมสองมุมขนาด ${a}° และ ${b}° มุมที่สามมีขนาดกี่องศา`, c, [360 - a - b, c + 10, 90 - a > 0 ? 90 - a : c - 10, a + b], `180 − ${a} − ${b} = ${c}`, 1, ' องศา'); }
  if (t === 1) { const a = I(r, 20, 100), b = I(r, 20, 150 - a), c = 180 - a - b; if (c < 10) return null; const mx = Math.max(a, b, c); const T = mx < 90 ? 'สามเหลี่ยมมุมแหลม' : mx === 90 ? 'สามเหลี่ยมมุมฉาก' : 'สามเหลี่ยมมุมป้าน'; return { q: `รูปสามเหลี่ยมที่มีมุม ${a}°, ${b}° และ ${c}° เป็นรูปสามเหลี่ยมชนิดใด`, a: T, w: ['สามเหลี่ยมมุมแหลม', 'สามเหลี่ยมมุมฉาก', 'สามเหลี่ยมมุมป้าน', 'สามเหลี่ยมด้านเท่า'], ex: `มุมที่ใหญ่ที่สุด ${mx}° ${mx < 90 ? 'น้อยกว่า 90°' : mx === 90 ? 'เท่ากับ 90°' : 'มากกว่า 90°'}`, lv: 2 }; }
  if (t === 2) { const b = I(r, 4, 24), h = I(r, 3, 20); if ((b * h) % 2) return null; return { ...N('รูปสามเหลี่ยมในภาพมีพื้นที่กี่ตารางเซนติเมตร', b * h / 2, [b * h, b + h, b * h / 4, (b + h) * 2].filter(Number.isInteger), `½ × ฐาน × สูง = ½ × ${b} × ${h} = ${b * h / 2}`, 1, ' ตร.ซม.'), fig: fig.tri(b + ' ซม.', h + ' ซม.') }; }
  if (t === 3) { const b = I(r, 4, 20) * 2, h = I(r, 3, 20); return N(`รูปสามเหลี่ยมมีพื้นที่ ${b * h / 2} ตารางเซนติเมตร ฐานยาว ${b} ซม. สูงกี่เซนติเมตร`, h, [h * 2, h / 2, b * h / 2 - b, h + 2].filter(Number.isInteger), `สูง = 2 × พื้นที่ ÷ ฐาน = 2 × ${b * h / 2} ÷ ${b} = ${h}`, 3, ' ซม.'); }
  const v = I(r, 30, 140); if (v % 2) return null; const base = (180 - v) / 2; return N(`รูปสามเหลี่ยมหน้าจั่วมีมุมยอด ${v}° มุมที่ฐานแต่ละมุมมีขนาดกี่องศา`, base, [180 - v, v / 2, base + 10, 90 - base > 0 ? 90 - base + 5 : base - 5], `มุมฐานเท่ากัน: (180 − ${v}) ÷ 2 = ${base}`, 2, ' องศา');
}
const POLY = { 5: 'ห้าเหลี่ยม', 6: 'หกเหลี่ยม', 7: 'เจ็ดเหลี่ยม', 8: 'แปดเหลี่ยม', 9: 'เก้าเหลี่ยม', 10: 'สิบเหลี่ยม', 12: 'สิบสองเหลี่ยม' };
function m6c7(r, L){
  const t = I(r, 0, 4); const n = r.pick([5, 6, 8, 9, 10, 12]); const S = (n - 2) * 180;
  if (t === 0) return N(`ผลรวมของขนาดมุมภายในรูป${POLY[n]}เท่ากับกี่องศา`, S, [n * 180, (n - 1) * 180, 360, S + 180], `(n − 2) × 180 = (${n} − 2) × 180 = ${nf(S)}`, 1, ' องศา');
  if (t === 1) return N(`รูป${POLY[n]}ด้านเท่ามุมเท่า มีมุมภายในแต่ละมุมกี่องศา`, S / n, [360 / n, S / n + 10, 180 - 360 / n === S / n ? S / (n - 1) : 180 - 360 / n, S / (n + 1)].filter(Number.isInteger), `${nf(S)} ÷ ${n} = ${S / n}`, 2, ' องศา');
  if (t === 2) { const a = I(r, 3, 12), b = a + I(r, 2, 10), h = I(r, 2, 12); if (((a + b) * h) % 2) return null; return { ...N('รูปสี่เหลี่ยมคางหมูในภาพมีพื้นที่กี่ตารางเซนติเมตร', (a + b) * h / 2, [(a + b) * h, a * b, (a + b + h) * 2, b * h], `½ × ผลบวกด้านคู่ขนาน × สูง = ½ × (${a} + ${b}) × ${h} = ${(a + b) * h / 2}`, 2, ' ตร.ซม.'), fig: fig.trap(a + ' ซม.', b + ' ซม.', h + ' ซม.') }; }
  if (t === 3) { const s = I(r, 3, 20); return N(`รูป${POLY[n]}ด้านเท่ายาวด้านละ ${s} ซม. มีความยาวรอบรูปกี่เซนติเมตร`, n * s, [(n - 1) * s, n + s, s * s, (n + 1) * s], `${n} × ${s} = ${n * s}`, 1, ' ซม.'); }
  const w = I(r, 4, 12), h = I(r, 3, 10), th = I(r, 2, 8) ; if ((w * th) % 2) return null; const A = w * h + w * th / 2;
  return N(`รูปบ้านประกอบด้วยรูปสี่เหลี่ยมผืนผ้ากว้าง ${w} ซม. สูง ${h} ซม. ด้านบนเป็นรูปสามเหลี่ยมฐาน ${w} ซม. สูง ${th} ซม. มีพื้นที่ทั้งหมดกี่ตารางเซนติเมตร`, A, [w * h + w * th, w * h, w * (h + th), A + w], `${w} × ${h} + ½ × ${w} × ${th} = ${w * h} + ${w * th / 2} = ${A}`, 3, ' ตร.ซม.');
}
function m6c8(r, L){
  const t = I(r, 0, 4); const rr = 7 * I(r, 1, 6);
  if (t === 0) return { ...N(`วงกลมในภาพมีความยาวรอบวงกี่เซนติเมตร (ใช้ π ≈ 22/7)`, 2 * 22 * rr / 7, [22 * rr / 7, 22 * rr * rr / 7, 2 * rr, 4 * 22 * rr / 7], `2πr = 2 × 22/7 × ${rr} = ${2 * 22 * rr / 7}`, 1, ' ซม.'), fig: fig.circle(`r = ${rr} ซม.`) };
  if (t === 1) return N(`วงกลมรัศมี ${rr} ซม. มีพื้นที่กี่ตารางเซนติเมตร (ใช้ π ≈ 22/7)`, 22 * rr * rr / 7, [2 * 22 * rr / 7, 22 * rr / 7, rr * rr, 22 * rr * rr / 7 * 2], `πr² = 22/7 × ${rr} × ${rr} = ${nf(22 * rr * rr / 7)}`, 2, ' ตร.ซม.');
  if (t === 2) { const d = 2 * rr; return { ...N(`วงกลมในภาพมีความยาวเส้นผ่านศูนย์กลาง ${d} ซม. ยาวรอบวงกี่เซนติเมตร (ใช้ π ≈ 22/7)`, 22 * d / 7, [22 * d * 2 / 7, 22 * d * d / 28, d * 3, 22 * d / 14], `πd = 22/7 × ${d} = ${22 * d / 7}`, 2, ' ซม.'), fig: fig.circle(`${d} ซม.`, true) }; }
  if (t === 3) { const n = I(r, 5, 50); const c = 2 * 22 * rr / 7; return N(`ล้อจักรยานรัศมี ${rr} ซม. หมุนไป ${n} รอบ ได้ระยะทางกี่เซนติเมตร (ใช้ π ≈ 22/7)`, c * n, [c, 22 * rr / 7 * n, rr * n, c * n * 2], `เส้นรอบวง ${c} ซม. × ${n} รอบ = ${nf(c * n)}`, 3, ' ซม.'); }
  const R = I(r, 2, 30); return r() < .5 ? N(`วงกลมมีรัศมี ${R} ซม. เส้นผ่านศูนย์กลางยาวกี่เซนติเมตร`, 2 * R, [R / 2, R, 4 * R, R + 2].filter(Number.isInteger), 'เส้นผ่านศูนย์กลาง = 2 × รัศมี', 1, ' ซม.') : N(`วงกลมมีเส้นผ่านศูนย์กลาง ${2 * R} ซม. รัศมียาวกี่เซนติเมตร`, R, [2 * R, 4 * R, R + 2, R * R], 'รัศมี = เส้นผ่านศูนย์กลาง ÷ 2', 1, ' ซม.');
}
const SOL = [['ลูกบาศก์', 6, 12, 8], ['ปริซึมสามเหลี่ยม', 5, 9, 6], ['ปริซึมสี่เหลี่ยม', 6, 12, 8], ['ปริซึมห้าเหลี่ยม', 7, 15, 10], ['ปริซึมหกเหลี่ยม', 8, 18, 12], ['พีระมิดฐานสามเหลี่ยม', 4, 6, 4], ['พีระมิดฐานสี่เหลี่ยม', 5, 8, 5], ['พีระมิดฐานห้าเหลี่ยม', 6, 10, 6], ['พีระมิดฐานหกเหลี่ยม', 7, 12, 7]];
const SOLF = [['รูปเรขาคณิตสามมิติใดมีหน้าตัดเป็นวงกลม 2 หน้า และหน้าตัดทั้งสองขนานกัน', 'ทรงกระบอก', 'กรวย', 'ทรงกลม', 'พีระมิด', 'ทรงกระบอกมีฐานเป็นวงกลม 2 หน้าที่ขนานกัน', 1], ['รูปเรขาคณิตสามมิติใดมีฐานเป็นวงกลมและมียอดแหลม', 'กรวย', 'ทรงกระบอก', 'ทรงกลม', 'ปริซึม', 'กรวยมีฐานเป็นวงกลม 1 ฐานและยอดแหลม', 1], ['รูปเรขาคณิตสามมิติใดทุกจุดบนผิวอยู่ห่างจากจุดศูนย์กลางเท่ากัน', 'ทรงกลม', 'กรวย', 'ลูกบาศก์', 'ทรงกระบอก', 'ทรงกลม เช่น ลูกบอล', 1], ['หน้าข้างของปริซึมเป็นรูปอะไร', 'รูปสี่เหลี่ยมด้านขนาน', 'รูปสามเหลี่ยม', 'รูปวงกลม', 'รูปห้าเหลี่ยม', 'หน้าข้างของปริซึมเป็นรูปสี่เหลี่ยมด้านขนาน (ปริซึมตรงเป็นสี่เหลี่ยมผืนผ้า)', 2], ['หน้าข้างของพีระมิดเป็นรูปอะไร', 'รูปสามเหลี่ยม', 'รูปสี่เหลี่ยม', 'รูปวงกลม', 'รูปหกเหลี่ยม', 'หน้าข้างของพีระมิดเป็นรูปสามเหลี่ยมที่มียอดร่วมกัน', 2], ['กระป๋องนมมีรูปร่างคล้ายรูปเรขาคณิตสามมิติใด', 'ทรงกระบอก', 'กรวย', 'ปริซึมสามเหลี่ยม', 'ทรงกลม', 'กระป๋องมีฐานเป็นวงกลม 2 ฐาน', 1], ['ลูกเต๋ามีรูปร่างคล้ายรูปเรขาคณิตสามมิติใด', 'ลูกบาศก์', 'ทรงกลม', 'พีระมิด', 'กรวย', 'ลูกเต๋ามี 6 หน้าเป็นสี่เหลี่ยมจัตุรัส', 1]];
function m6c9(r, L){
  const t = I(r, 0, 4);
  if (t === 0) { const [nm, f, e, v] = r.pick(SOL); const k = I(r, 0, 2); const what = ['หน้า', 'สัน', 'จุดยอด'][k]; const a = [f, e, v][k]; return N(`${nm}มีกี่${what}`, a, [f, e, v, a + 1, a - 1].filter(x => x !== a), `${nm}มี ${f} หน้า ${e} สัน ${v} จุดยอด`, 2, ' ' + what); }
  if (t === 1) return H.facts(SOLF)(r);
  if (t === 2) { const l = I(r, 3, 15), w = I(r, 2, 10), h = I(r, 2, 12); return { ...N('กล่องในภาพมีปริมาตรกี่ลูกบาศก์เซนติเมตร', l * w * h, [2 * (l * w + w * h + l * h), l * w * h / 2, l + w + h, l * w], `${l} × ${w} × ${h} = ${l * w * h}`, 1, ' ลบ.ซม.'), fig: fig.box(l + ' ซม.', w + ' ซม.', h + ' ซม.') }; }
  if (t === 3) { const b = I(r, 3, 12) * 2, h = I(r, 3, 10), len = I(r, 5, 20); const v = b * h / 2 * len; return N(`ปริซึมสามเหลี่ยมมีฐานเป็นรูปสามเหลี่ยมฐานยาว ${b} ซม. สูง ${h} ซม. ปริซึมยาว ${len} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`, v, [b * h * len, b * h / 2 + len, v / 2, v + len], `พื้นที่ฐาน ½ × ${b} × ${h} = ${b * h / 2} × ความยาว ${len} = ${nf(v)}`, 3, ' ลบ.ซม.'); }
  const s = I(r, 2, 6), n = I(r, 3, 10); return N(`ลูกบาศก์ขนาด ${s} × ${s} × ${s} ซม. จำนวน ${n} ลูก มีปริมาตรรวมกี่ลูกบาศก์เซนติเมตร`, s ** 3 * n, [s * s * n, s ** 3 + n, 6 * s * s * n, s * n], `${s ** 3} × ${n} = ${s ** 3 * n}`, 2, ' ลบ.ซม.');
}
const PTH = [['ค่าใช้จ่ายของครอบครัวในหนึ่งเดือน', ['อาหาร', 'ค่าบ้าน', 'ค่าเดินทาง', 'การศึกษา', 'อื่น ๆ'], 'บาท'], ['กีฬาที่นักเรียนชอบ', ['ฟุตบอล', 'วอลเลย์บอล', 'ว่ายน้ำ', 'แบดมินตัน', 'บาสเกตบอล'], 'คน'], ['การใช้เวลาใน 1 วันของน้อง', ['นอน', 'เรียน', 'เล่น', 'ทำการบ้าน', 'อื่น ๆ'], 'ชั่วโมง'], ['พื้นที่เพาะปลูกของหมู่บ้าน', ['ข้าว', 'อ้อย', 'มันสำปะหลัง', 'ยางพารา', 'ผัก'], 'ไร่']];
function m6c10(r, L){
  const [title, labs0, u] = r.pick(PTH); const k = I(r, 3, 5); const labs = labs0.slice(0, k);
  let p = []; let rem = 20; for (let i = 0; i < k - 1; i++) { const v = I(r, 1, rem - (k - 1 - i)); p.push(v); rem -= v; } p.push(rem); p = r.shuffle(p).map(x => x * 5); if (new Set(p).size < k) return null;
  const tot = r.pick(u === 'ชั่วโมง' ? [24, 40, 60] : u === 'คน' ? [40, 80, 120, 200, 400] : [1000, 2000, 4000, 10000, 20000]); const f = fig.pie(labs, p); const i = I(r, 0, k - 1); let j = I(r, 0, k - 1); if (i === j) j = (i + 1) % k;
  const t = I(r, 0, 3); const pre = `จากแผนภูมิรูปวงกลมแสดง${title} ทั้งหมด ${nf(tot)} ${u} `;
  if (t === 0) { const a = tot * p[i] / 100; if (!Number.isInteger(a * 10)) return null; return { ...N(pre + `${labs[i]}มีกี่${u}`, a, [p[i], tot * p[j] / 100, a * 2, tot - a], `${nf(tot)} × ${p[i]}/100 = ${nf(a)}`, 2, ' ' + u), fig: f }; }
  if (t === 1) { const mx = Math.max(...p); const a = labs[p.indexOf(mx)]; return { q: `จากแผนภูมิรูปวงกลมแสดง${title} ข้อใดมีสัดส่วนมากที่สุด`, a, w: labs.filter(x => x !== a), fig: f, ex: `${a} คิดเป็น ${mx}% มากที่สุด`, lv: 1 }; }
  if (t === 2) { const d = Math.abs(p[i] - p[j]) * tot / 100; if (!d) return null; const [x, y] = p[i] > p[j] ? [i, j] : [j, i]; return { ...N(pre + `${labs[x]}มากกว่า${labs[y]}กี่${u}`, d, [Math.abs(p[i] - p[j]), (p[i] + p[j]) * tot / 100, d * 2, tot * p[x] / 100], `(${p[x]}% − ${p[y]}%) × ${nf(tot)} = ${nf(d)}`, 3, ' ' + u), fig: f }; }
  return { ...N(`จากแผนภูมิรูปวงกลมแสดง${title} ส่วนของ${labs[i]}มีขนาดมุมที่จุดศูนย์กลางกี่องศา`, p[i] * 3.6, [p[i], p[i] * 3.6 + 18, 360 - p[i] * 3.6, p[i] * 2], `${p[i]}% ของ 360° = ${p[i]} × 3.6 = ${nf(p[i] * 3.6)}°`, 3, ' องศา'), fig: f };
}
reg(6, 'math', [['ห.ร.ม. และ ค.ร.น.', m6c1], ['เศษส่วน (บวก ลบ คูณ หารระคน)', m6c2], ['ทศนิยม', m6c3], ['อัตราส่วนและร้อยละ', m6c4], ['แบบรูป', m6c5], ['รูปสามเหลี่ยม', m6c6], ['รูปหลายเหลี่ยม', m6c7], ['วงกลม', m6c8], ['รูปเรขาคณิตสามมิติและปริมาตร', m6c9], ['แผนภูมิรูปวงกลม', m6c10]]);
})();
