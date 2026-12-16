/* ฐานลับน้องภูมิ — UI */
{
const app = document.getElementById('app');
const SUBJ = QB.SUBJ, LV = ['', 'ง่าย', 'ปานกลาง', 'ระดับแข่ง'];
const SUBJ_DESC = {
  thai: 'หลักภาษา การอ่านจับใจความ สำนวน ราชาศัพท์ ภาษาถิ่น วรรณกรรม — ฝึกรายบทได้ครบทุกบท',
  social: 'ศาสนา หน้าที่พลเมือง เศรษฐศาสตร์ ภูมิศาสตร์ ประวัติศาสตร์ — ฝึกรายบทได้ครบทุกบท',
  math: 'ลำดับบทตามหนังสือเรียน สสวท. มีรูปประกอบ เช่น โพรแทรกเตอร์ แผนภูมิ นาฬิกา — เตรียมสอบกลางภาค ปลายภาคได้ด้วย',
  science: 'ลำดับหัวข้อตามหนังสือเรียน สสวท. สิ่งมีชีวิต สาร แรง พลังงาน โลกและอวกาศ — เตรียมสอบกลางภาค ปลายภาคได้ด้วย',
  english: 'คำศัพท์ ไวยากรณ์ บทสนทนา การอ่าน ตามตัวชี้วัดแต่ละชั้น — ฝึกรายบทได้ครบทุกบท',
  iq: 'โจทย์ประลองความคิดแนวแข่งขัน แบบรูป โจทย์พลิกแพลง นับรูป ตรรกะ ตัวเลขปริศนา คิดเร็ว — แต่งขึ้นใหม่ทั้งหมด'
};
const NAME = 'น้องภูมิ', FULL = 'พีรดนย์';
const PRAISE = ['เก่งมากเลย น้องภูมิ!', 'ถูกต้อง! พีรดนย์สุดยอดไปเลย', 'เยี่ยมมาก คิดได้ถูกต้องเลย!', 'ว้าว น้องภูมิเก่งจริง ๆ', 'ใช่แล้ว! ตั้งใจแบบนี้เก่งขึ้นทุกวัน', 'ถูกเผง! ฉลาดมากเลยน้องภูมิ', 'ปรบมือให้เลย 👏 ตอบถูกแล้ว', 'แม่นมาก! พีรดนย์ทำได้ดีมาก', 'สุดยอด! สมองไวสุด ๆ', 'ถูกต้อง เก่งที่สุดเลย!'];
const CHEER = ['ไม่เป็นไรนะน้องภูมิ ผิดเป็นครู ดูเฉลยแล้วสู้ข้อต่อไป 💪', 'เกือบแล้ว! ลองอ่านเฉลยดู ข้อหน้าเอาใหม่นะ', 'ไม่ต้องเสียใจนะ พีรดนย์เก่งขึ้นทุกครั้งที่ลอง', 'ข้อนี้ยากหน่อย จำเฉลยไว้ คราวหน้าได้แน่นอน', 'สู้ ๆ นะน้องภูมิ ทุกคนเคยผิดมาก่อนทั้งนั้น', 'ไม่เป็นไรเลย ลองใหม่ข้อต่อไป น้องภูมิทำได้!', 'ผิดไม่เป็นไร ที่สำคัญคือได้เรียนรู้ สู้ต่อนะ!'];
const COMBO = { 3: 'ถูกติดกัน 3 ข้อแล้ว 🔥', 5: 'ถูก 5 ข้อติด! ร้อนแรงมาก 🔥🔥', 7: 'ถูก 7 ข้อรวด! ไม่มีใครหยุดน้องภูมิได้ 🚀', 10: 'ถูก 10 ข้อติด! ระดับแชมป์เลย 🏆' };
const greet = () => { const h = new Date().getHours(); return h < 11 ? ['สวัสดีตอนเช้า', '☀️'] : h < 13 ? ['สวัสดีตอนเที่ยง', '🌤️'] : h < 17 ? ['สวัสดีตอนบ่าย', '🌈'] : h < 20 ? ['สวัสดีตอนเย็น', '🌇'] : ['สวัสดีตอนค่ำ', '🌙']; };
const pickMsg = arr => arr[Math.floor(Math.random() * arr.length)];
const dstr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dstr(new Date());
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'hongfuekluk-v1';
function load(){ let o = {}; try { o = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { o = {}; }
  return Object.assign({ voice: true, ans: {}, days: {}, goal: 20, grade: 4, subj: 'math', tab: 'ch', mode: 'auto', pick: {}, count: 10, examN: 20, missionGrade: 5, mockN: 30, missionN: 12, missionTopics: 2, logs: [], missions: {}, clips: {}, gifts: {}, spentDev: {}, td: { tw: [], wave: 1, best: 0, t: 0 } }, o); }
let S = load();
/* ---------- device id + per-device day counts (so several devices add up) ---------- */
let DEV; try { DEV = localStorage.getItem('hongfuekluk-dev'); if (!DEV) { DEV = 'd' + Math.random().toString(36).slice(2, 10); localStorage.setItem('hongfuekluk-dev', DEV); } } catch (e) { DEV = 'd' + Math.random().toString(36).slice(2, 10); }
if (!S.dayDev) { S.dayDev = {}; for (const [d, n] of Object.entries(S.days || {})) S.dayDev[d] = { [DEV]: n }; }
if (!S.resetAt) S.resetAt = 0;
function recomputeDays(){ const o = {}; for (const [d, m] of Object.entries(S.dayDev)) o[d] = Object.values(m).reduce((a, b) => a + b, 0); S.days = o; }
recomputeDays();
if (!S.xpDev) S.xpDev = {};
const xpTotal = () => Object.values(S.xpDev).reduce((a, b) => a + b, 0);
function lvl(x){ let L = 1, need = 100, base = 0; while (x >= base + need) { base += need; L++; need = 100 + 50 * (L - 1); } return { L, into: x - base, need }; }
const TITLES = ['มือใหม่หัดฝึก', 'นักสำรวจตัวน้อย', 'นักสู้ขยัน', 'ยอดนักคิด', 'นักไขปริศนา', 'อัจฉริยะน้อย', 'แชมป์ห้องเรียน', 'ปรมาจารย์ความรู้', 'ตำนานพีรดนย์'];
const titleOf = L => TITLES[Math.min(L - 1, TITLES.length - 1)];
function addXP(n){ const before = lvl(xpTotal()).L; S.xpDev[DEV] = (S.xpDev[DEV] || 0) + n; save(); markDirty('meta'); const after = lvl(xpTotal()).L; return after > before ? after : 0; }
const ptsFor = (q, run) => 10 + (q.level - 1) * 5 + (run >= 2 ? Math.min(run, 6) * 2 : 0);
const sync = { state: 'local', col: null, dirty: new Set(), timer: null, writing: false };
const groupKey = id => 'a-' + id.split('-').slice(0, 2).join('-');
function markDirty(k){ if (!sync.col) return; sync.dirty.add(k); clearTimeout(sync.timer); sync.timer = setTimeout(flush, 1200); }
async function flush(){ if (!sync.col) return; if (sync.writing) { clearTimeout(sync.timer); sync.timer = setTimeout(flush, 800); return; } sync.writing = true;
  try { for (const k of [...sync.dirty]) { sync.dirty.delete(k); let body;
      if (k === 'meta') body = { days: S.dayDev, goal: S.goal, resetAt: S.resetAt, xp: S.xpDev, spent: S.spentDev || {} };
      else if (k === 'td') body = { tw: S.td.tw, wave: S.td.wave, best: S.td.best, t: S.td.t };
      else if (k === 'logs') body = { logs: S.logs.slice(-300), missions: recentMissions(), clips: S.clips, gifts: S.gifts || {}, settings: { g: S.missionGrade, n: S.missionN, k: S.missionTopics } };
      else { const pre = k.slice(2) + '-', e = {}; for (const [id, v] of Object.entries(S.ans)) if (id.startsWith(pre)) e[id] = v; body = { e }; }
      try { await sync.col.doc(k).set(body); } catch (err) { if (err && err.code === 'unavailable') { sync.dirty.add(k); } else { sync.state = 'error'; sync.err = err && err.code; } } }
  } finally { sync.writing = false; renderSync(); if (sync.dirty.size) { clearTimeout(sync.timer); sync.timer = setTimeout(flush, 3000); } } }
function mergeSnap(qs){ let changed = false; const seen = new Set();
  const meta = qs.docs.find(d => d.id === 'meta'); const md = meta && meta.data();
  if (md && md.resetAt > S.resetAt) { S.resetAt = md.resetAt; for (const id of Object.keys(S.ans)) if (S.ans[id][2] <= S.resetAt) delete S.ans[id]; S.dayDev = {}; S.xpDev = {}; S.logs = S.logs.filter(l => l.t > S.resetAt); for (const d of Object.keys(S.missions)) if (S.missions[d].created <= S.resetAt) delete S.missions[d]; S.gifts = {}; S.spentDev = {}; S.td = { tw: [], wave: 1, best: 0, t: 0 }; changed = true; }
  if (md) { seen.add('meta'); let localMore = false; const rd = md.days || {};
    for (const [d, m] of Object.entries(rd)) { S.dayDev[d] = S.dayDev[d] || {}; for (const [dev, n] of Object.entries(m)) { if ((S.dayDev[d][dev] || 0) < n) { S.dayDev[d][dev] = n; changed = true; } } }
    for (const [d, m] of Object.entries(S.dayDev)) for (const [dev, n] of Object.entries(m)) if (!rd[d] || (rd[d][dev] || 0) < n) localMore = true;
    if (!meta.metadata.hasPendingWrites && md.goal && md.goal !== S.goal) { S.goal = md.goal; changed = true; }
    const rx = md.xp || {}; for (const [dev, n] of Object.entries(rx)) if ((S.xpDev[dev] || 0) < n) { S.xpDev[dev] = n; changed = true; }
    for (const [dev, n] of Object.entries(S.xpDev)) if ((rx[dev] || 0) < n) localMore = true;
    const rsp = md.spent || {}; for (const [dev, n] of Object.entries(rsp)) if ((S.spentDev[dev] || 0) < n) { S.spentDev[dev] = n; changed = true; } for (const [dev, n] of Object.entries(S.spentDev)) if ((rsp[dev] || 0) < n) localMore = true;
    if (localMore) markDirty('meta'); }
  const ldoc = qs.docs.find(d => d.id === 'logs'); if (ldoc) { seen.add('logs'); const ld = ldoc.data() || {}; let more = false;
    const have = new Set(S.logs.map(l => l.t + '|' + l.title)); for (const l of (ld.logs || [])) { if (l.t <= S.resetAt) continue; const key = l.t + '|' + l.title; if (!have.has(key)) { S.logs.push(l); have.add(key); changed = true; } }
    S.logs.sort((a, b) => a.t - b.t); const rk = new Set((ld.logs || []).map(l => l.t + '|' + l.title)); if (S.logs.some(l => !rk.has(l.t + '|' + l.title))) more = true;
    for (const [d, m] of Object.entries(ld.missions || {})) { const lm = S.missions[d]; if (!lm) { S.missions[d] = m; changed = true; continue; }
      const same = lm.topics.length === m.topics.length && lm.topics.every((t, i) => t.s === m.topics[i].s && t.c === m.topics[i].c && t.g === m.topics[i].g);
      if (!same) { if (m.created < lm.created && !lm.topics.some(t => t.read || t.quiz)) { S.missions[d] = m; changed = true; } else more = true; continue; }
      lm.topics.forEach((t, i) => { const r = m.topics[i]; if (r.read && !t.read) { t.read = 1; changed = true; } if (r.clip && !t.clip) { t.clip = 1; changed = true; } if (t.clip && !r.clip) more = true; if (r.quiz && (!t.quiz || r.quiz.t > t.quiz.t)) { t.quiz = r.quiz; changed = true; } if (t.read && !r.read || t.quiz && (!r.quiz || t.quiz.t > r.quiz.t)) more = true; });
      if (m.sent && !(lm.sent >= m.sent)) { lm.sent = m.sent; changed = true; } if (lm.sent && !(m.sent >= lm.sent)) more = true; if (m.bonus && !lm.bonus) { lm.bonus = 1; changed = true; } if (lm.bonus && !m.bonus) more = true; }
    for (const d of Object.keys(recentMissions())) if (!(ld.missions || {})[d]) more = true;
    const st = ld.settings; if (st && !ldoc.metadata.hasPendingWrites && (st.g !== S.missionGrade || st.n !== S.missionN || st.k !== S.missionTopics)) { S.missionGrade = st.g; S.missionN = st.n; S.missionTopics = st.k; changed = true; }
    const rc = ld.clips || {}; for (const [k, v] of Object.entries(rc)) if (S.clips[k] !== v && !ldoc.metadata.hasPendingWrites) { if (v) S.clips[k] = v; else delete S.clips[k]; changed = true; } for (const k of Object.keys(S.clips)) if (!(k in rc)) more = true;
    if (typeof mergeRewards === 'function') { const mr = mergeRewards(ld.gifts); if (mr.changed) changed = true; if (mr.more) more = true; }
    if (more) markDirty('logs'); } else if (S.logs.length || Object.keys(S.missions).length) markDirty('logs');
  for (const doc of qs.docs) { if (doc.id === 'meta' || doc.id === 'logs' || !doc.id.startsWith('a-')) continue; seen.add(doc.id); const e = (doc.data() || {}).e || {}; const pre = doc.id.slice(2) + '-';
    for (const [id, v] of Object.entries(e)) { if (!Array.isArray(v) || v[2] <= S.resetAt) continue; const l = S.ans[id]; if (!l || v[2] > l[2]) { S.ans[id] = v; changed = true; } }
    for (const [id, l] of Object.entries(S.ans)) if (id.startsWith(pre) && (!e[id] || e[id][2] < l[2])) { markDirty(doc.id); break; } }
  const groups = new Set(Object.keys(S.ans).map(groupKey)); groups.forEach(k => { if (!seen.has(k)) markDirty(k); }); if (!seen.has('meta') && (Object.keys(S.dayDev).length || S.resetAt || xpTotal())) markDirty('meta');
  if (tdMerge(qs)) changed = true;
  if (changed) { recomputeDays(); save(); if (view !== 'quiz' && view !== 'lesson') render(); else renderSync(); } }
function syncText(){ if (sync.mode === 'fb') return { on: `☁️ ซิงก์แล้ว — ทุกเครื่องที่ใส่รหัสครอบครัว ${famCode()} เห็นสถิติเดียวกัน`, loading: '☁️ กำลังเชื่อมต่อ…', slow: '☁️ ยังเชื่อมต่อไม่ได้ ตอนนี้บันทึกในเครื่องนี้ไว้ก่อน จะส่งขึ้นเมื่อมีอินเทอร์เน็ต', error: `⚠️ ซิงก์ไม่สำเร็จ (${sync.err || 'ไม่ทราบสาเหตุ'}) ตอนนี้บันทึกในเครื่องนี้เท่านั้น`, local: window.FB_CONFIG ? '📱 บันทึกในเครื่องนี้เท่านั้น — สร้างหรือใส่รหัสครอบครัวด้านล่างเพื่อซิงก์ข้ามเครื่อง' : '📱 บันทึกในเครื่องนี้เท่านั้น' }[sync.state];
  return { on: '☁️ ซิงก์แล้ว — คอม แท็บเล็ต มือถือ เห็นสถิติเดียวกัน (ต้องล็อกอิน claude.ai บัญชีเดียวกัน)', loading: '☁️ กำลังเชื่อมต่อ…', slow: '☁️ ยังเชื่อมต่อไม่ได้ ตอนนี้บันทึกในเครื่องนี้ไว้ก่อน จะส่งขึ้นเมื่อเชื่อมต่อได้', error: '⚠️ ซิงก์ไม่สำเร็จ ตอนนี้บันทึกในเครื่องนี้เท่านั้น', local: '📱 บันทึกในเครื่องนี้เท่านั้น (เปิดผ่านลิงก์และล็อกอิน claude.ai เพื่อซิงก์ข้ามเครื่อง)' }[sync.state]; }
function renderSync(){ const el = document.getElementById('sync'); if (el) { el.textContent = sync.state === 'on' ? '☁️' : sync.state === 'local' ? '📱' : sync.state === 'error' ? '⚠️' : '⏳'; el.title = syncText(); }
  const st = document.getElementById('streak'); if (st) st.textContent = `🔥 ${streak()}`; const xc = document.getElementById('xpchip'); if (xc) { const lv = lvl(xpTotal()); xc.innerHTML = `<b>Lv.${lv.L}</b> ⭐ ${xpTotal().toLocaleString()}`; } const g = document.getElementById('synctext'); if (g) g.textContent = syncText(); }
/* ---------- Firebase family sync (used when the app runs outside claude.ai, e.g. GitHub Pages) ---------- */
const FAM_KEY = 'hongfuekluk-fam';
const famCode = () => { try { return localStorage.getItem(FAM_KEY) || ''; } catch (e) { return ''; } };
const FB_VER = '10.14.1', fbSrc = n => `https://cdn.jsdelivr.net/npm/firebase@${FB_VER}/firebase-${n}-compat.js`;
const loadJS = src => new Promise((ok, no) => { const el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = () => no(new Error('load ' + src)); document.head.appendChild(el); });
const fbReady = () => !!window.FB_CONFIG && !(window.claude && typeof window.claude.use === 'function');
function attachCol(col){ sync.col = col; sync.state = 'loading'; renderSync();
  const to = setTimeout(() => { if (sync.state === 'loading') { sync.state = 'slow'; renderSync(); } }, 10000);
  sync.unsub = sync.col.onSnapshot(qs => { if (!qs.metadata.fromCache && sync.state !== 'error') { clearTimeout(to); sync.state = 'on'; } mergeSnap(qs); renderSync(); }, err => { clearTimeout(to); sync.state = 'error'; sync.err = err && (err.code || err.message); renderSync(); }); }
async function startFirebase(){ sync.mode = 'fb'; const code = famCode(); if (!window.FB_CONFIG || !code) { sync.state = 'local'; renderSync(); return; }
  sync.state = 'loading'; renderSync();
  try { if (!window.firebase || !firebase.firestore) { if (!window.firebase) await loadJS(fbSrc('app')); await loadJS(fbSrc('auth')); await loadJS(fbSrc('firestore')); }
    if (!firebase.apps.length) { firebase.initializeApp(window.FB_CONFIG); firebase.firestore().settings({ ignoreUndefinedProperties: true, experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true }); }
    if (!firebase.auth().currentUser) await firebase.auth().signInAnonymously();
    attachCol(fbWrap(firebase.firestore().collection('families/' + code + '/data')));
  } catch (e) { sync.state = 'error'; sync.err = e && (e.code || e.message); console.error('fb', e && e.message); renderSync(); } }
/* Firestore cannot store arrays inside arrays, so each document is kept as one JSON string */
function fbWrap(raw){ const dec = d => { const v = d.data() || {}; if (typeof v.j !== 'string') return v; try { return JSON.parse(v.j); } catch (e) { return {}; } };
  return { doc: k => ({ set: body => raw.doc(k).set({ j: JSON.stringify(body), t: Date.now() }) }),
    onSnapshot: (next, err) => raw.onSnapshot(qs => next({ metadata: qs.metadata, docs: qs.docs.map(d => ({ id: d.id, metadata: d.metadata, data: () => dec(d) })) }), err) }; }
function setFamily(code){ try { if (code) localStorage.setItem(FAM_KEY, code); else localStorage.removeItem(FAM_KEY); } catch (e) {}
  if (sync.unsub) { try { sync.unsub(); } catch (e) {} sync.unsub = null; } sync.col = null; sync.dirty.clear(); startFirebase(); }
const newFamCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; const r = crypto.getRandomValues(new Uint32Array(10)); for (let i = 0; i < 10; i++) c += A[r[i] % A.length]; return 'PHUM-' + c.slice(0, 5) + '-' + c.slice(5); };
/* ---------- backup / move data between the claude.ai link and the web version ---------- */
function exportData(){ const docs = []; const pushDoc = (id, data) => docs.push({ id, data });
  pushDoc('meta', { days: S.dayDev, goal: S.goal, resetAt: S.resetAt, xp: S.xpDev, spent: S.spentDev || {} });
  pushDoc('logs', { logs: S.logs.slice(-300), missions: recentMissions(), clips: S.clips, gifts: S.gifts || {}, settings: { g: S.missionGrade, n: S.missionN, k: S.missionTopics } });
  pushDoc('td', { tw: S.td.tw, wave: S.td.wave, best: S.td.best, t: S.td.t });
  const g = {}; for (const [id, v] of Object.entries(S.ans)) { const k = groupKey(id); (g[k] = g[k] || {})[id] = v; } for (const [k, e] of Object.entries(g)) pushDoc(k, { e });
  return 'NPHUM1:' + btoa(unescape(encodeURIComponent(JSON.stringify(docs)))); }
function importData(txt){ const m = String(txt || '').trim().match(/NPHUM1:([A-Za-z0-9+/=]+)/); if (!m) return false; let docs;
  try { docs = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return false; } if (!Array.isArray(docs)) return false;
  const qs = { metadata: { fromCache: false }, docs: docs.map(d => ({ id: d.id, data: () => d.data, metadata: { hasPendingWrites: false } })) };
  const meta = docs.find(d => d.id === 'meta'); if (meta && meta.data) { const g = meta.data.goal; meta.data.goal = 0; mergeSnap(qs); if (g && !S.goal) S.goal = g; } else mergeSnap(qs);
  recomputeDays(); save(); if (sync.col) { ['meta', 'logs', 'td'].concat(Object.keys(S.ans).map(groupKey)).forEach(markDirty); } return true; }
async function startSync(){ if (!window.claude || typeof window.claude.use !== 'function') { startFirebase(); return; }
  const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); const uid = user ? await user.id() : null;
  if (!db || !uid) { sync.state = 'local'; renderSync(); return; }
  sync.col = db.collection('data/users/' + uid); sync.state = 'loading'; renderSync();
  const to = setTimeout(() => { if (sync.state === 'loading') { sync.state = 'slow'; renderSync(); } }, 10000);
  sync.col.onSnapshot(qs => { if (!qs.metadata.fromCache && sync.state !== 'error') { clearTimeout(to); sync.state = 'on'; } mergeSnap(qs); renderSync(); }, () => { clearTimeout(to); sync.state = 'error'; renderSync(); }); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable: progress lives for this visit only */ } }
let pending = null;
let view = 'home', sess = null, openSubj = null, confirmReset = false, timerId = null, speaking = false;
const K = () => S.grade + '-' + S.subj;
const subjOf = id => SUBJ.find(s => s.id === id.split('-')[1]);
const byId = id => { const [g, s] = id.split('-'); return QB.build(+g, s).find(q => q.id === id); };

/* ---------- stats ---------- */
function chStat(g, s, ci){ let total = 0, done = 0, ok = 0; for (const q of QB.build(g, s)) { if (q.ch !== ci) continue; total++; const a = S.ans[q.id]; if (a) { done++; if (a[0]) ok++; } } return { total, done, ok }; }
function subjStat(g, s){ let done = 0, ok = 0; const all = QB.build(g, s); for (const q of all) { const a = S.ans[q.id]; if (a) { done++; if (a[0]) ok++; } } return { total: all.length, done, ok }; }
function streak(){ let n = 0; const d = new Date(); if (!S.days[dstr(d)]) d.setDate(d.getDate() - 1); while (S.days[dstr(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

/* ---------- picking questions ---------- */
function orderPool(pool){ return pool.slice().sort((a, b) => { const x = S.ans[a.id], y = S.ans[b.id];
  const rx = !x ? 0 : !x[0] ? 1 : 2, ry = !y ? 0 : !y[0] ? 1 : 2; if (rx !== ry) return rx - ry; if (x && y && x[2] !== y[2]) return x[2] - y[2]; return a.no - b.no; }); }
function autoChapters(){ const n = QB.chapters(S.grade, S.subj).length; const arr = [];
  for (let i = 0; i < n; i++) { const s = chStat(S.grade, S.subj, i); arr.push({ i, done: s.done, acc: s.done ? s.ok / s.done : 1, total: s.total }); }
  arr.sort((a, b) => (a.done / a.total) - (b.done / b.total) || a.acc - b.acc || a.i - b.i); return arr.slice(0, 2).map(x => x.i).sort((a, b) => a - b); }
function startSession(mode, items, title){ if (!items.length) { toast('ไม่มีข้อให้ฝึกในส่วนนี้'); return; }
  sess = { mode, title, ids: items.map(q => q.id), items, i: 0, picks: Array(items.length).fill(-1), msgs: [], pts: [], score: 0, levelUp: 0, xp0: xpTotal(), run: 0, best: 0, start: Date.now(), done: false }; view = 'quiz'; stopSpeak(); render(); window.scrollTo(0, 0); }
function practice(chList){ const all = QB.build(S.grade, S.subj); const pool = all.filter(q => chList.includes(q.ch)); const items = orderPool(pool).slice(0, S.count).sort((a, b) => a.level - b.level || a.no - b.no);
  const sb = SUBJ.find(s => s.id === S.subj); goLesson({ mode: 'practice', items, title: `${sb.full} ป.${S.grade}`, chs: chList.slice(), grade: S.grade, subj: S.subj }); }
function exam(sem){ const chs = QB.chapters(S.grade, S.subj); const half = Math.ceil(chs.length / 2); const range = sem === 1 ? [0, half] : [half, chs.length];
  const r = QB.rng(Date.now() & 0xffffffff); const pool = QB.build(S.grade, S.subj).filter(q => q.ch >= range[0] && q.ch < range[1]); const per = {}; pool.forEach(q => (per[q.ch] = per[q.ch] || []).push(q));
  const out = []; const keys = Object.keys(per); let k = 0; const sh = {}; keys.forEach(c => sh[c] = r.shuffle(per[c]));
  while (out.length < S.examN && keys.some(c => sh[c].length)) { const c = keys[k++ % keys.length]; if (sh[c].length) out.push(sh[c].pop()); }
  out.sort((a, b) => a.level - b.level || a.ch - b.ch); const sb = SUBJ.find(s => s.id === S.subj); const rr = []; for (let c = range[0]; c < range[1]; c++) rr.push(c); goLesson({ mode: 'exam', items: out, title: `สอบ${sem === 1 ? 'กลางภาค' : 'ปลายภาค'} ${sb.full} ป.${S.grade}`, chs: rr, grade: S.grade, subj: S.subj }); }
const MOCK_ALL = ['thai', 'math', 'science', 'social', 'english'];
const MOCK = { 1: ['ข้อสอบแนว RT', 'แนวประเมินการอ่านชั้น ป.1 (RT) เน้นภาษาไทย อ่านออก อ่านรู้เรื่อง', ['thai']], 3: ['ข้อสอบแนว NT', 'แนวประเมินคุณภาพผู้เรียนชั้น ป.3 (NT) ด้านภาษาไทยและคณิตศาสตร์', ['thai', 'math']], 6: ['ข้อสอบแนว O-NET', 'แนว O-NET ป.6 ครบ 4 วิชา ไทย คณิต วิทย์ อังกฤษ', ['thai', 'math', 'science', 'english']] };
const mockOf = g => MOCK[g] || ['สอบรวมปลายปี 5 วิชา', `ข้อสอบรวมปลายปี ป.${g} ทุกวิชา ปูพื้นฐานสู่ O-NET ป.6`, MOCK_ALL];
function mockExam(kind){ const g = S.grade; const M = mockOf(g); const subs = kind === 'all' ? MOCK_ALL : M[2]; const per = Math.max(2, Math.round(S.mockN / subs.length)); const r = QB.rng(Date.now() & 0xffffffff); const items = [];
  subs.forEach(sid => { const pool = QB.build(g, sid); if (!pool.length) return; const hard = pool.filter(q => q.level >= 2); const src = r.shuffle(hard.length >= per * 2 ? hard : pool.slice()); const byCh = {}; src.forEach(q => (byCh[q.ch] = byCh[q.ch] || []).push(q));
    const keys = r.shuffle(Object.keys(byCh)); let k = 0; const got = []; while (got.length < per && keys.some(c => byCh[c].length)) { const c = keys[k++ % keys.length]; if (byCh[c].length) got.push(byCh[c].pop()); }
    got.sort((a, b) => a.level - b.level); items.push(...got); });
  startSession('exam', items, `${kind === 'all' ? 'สอบรวม 5 วิชา' : M[0]} ป.${g}`); }
function mockCardHTML(){ const g = S.grade, M = mockOf(g); const names = M[2].map(id => SUBJ.find(x => x.id === id).name).join(' · ');
  return `<section class="card mockcard"><div class="tags"><span class="tag y">🏅 สนามสอบจำลอง</span><span class="tag">ป.${g}</span></div>
    <h3>${M[0]} ป.${g}</h3><p class="sub">${M[1]} — สุ่มข้อปานกลางถึงยากกระจายทุกบท (${names}) โจทย์แต่งขึ้นใหม่ตามแนวข้อสอบ ไม่ใช่ข้อสอบจริง</p>
    <div class="counts">${[20, 30, 50].map(n => `<button class="cnt ${n === S.mockN ? 'on' : ''}" data-act="mockN" data-v="${n}">${n} ข้อ</button>`).join('')}</div>
    <button class="cta" data-act="mock" data-v="nat">เริ่ม${M[0]} ${S.mockN} ข้อ</button>${M[2].length < 5 ? `<button class="ghost" data-act="mock" data-v="all" style="margin-top:8px">หรือสอบรวม 5 วิชา ${S.mockN} ข้อ</button>` : ''}</section>`; }
function sequential(){ const all = QB.build(S.grade, S.subj); const startAt = all.findIndex(q => !S.ans[q.id]); const from = startAt < 0 ? 0 : startAt; const items = all.slice(from, from + S.count);
  const sb = SUBJ.find(s => s.id === S.subj); goLesson({ mode: 'practice', items, title: `${sb.full} ป.${S.grade} — ชุดที่ 1` }); }
function wrongList(){ return Object.entries(S.ans).filter(([, a]) => a[0] === 0).sort((x, y) => y[1][2] - x[1][2]).map(([id]) => byId(id)).filter(Boolean); }

const refsOf = items => { const seen = new Set(), out = []; items.forEach(q => { const [g, s] = q.id.split('-'); const k = g + '-' + s + '-' + q.ch; if (!seen.has(k)) { seen.add(k); out.push([+g, s, q.ch]); } }); return out; };
function goLesson(p){ clipEdit = null; if (!p.refs) p.refs = p.chs ? p.chs.map(c => [p.grade, p.subj, c]) : refsOf(p.items); if (!p.items.length) { toast('ไม่มีข้อให้ฝึกในส่วนนี้'); return; } p.t0 = Date.now(); p.away = 0; p.hidAt = 0; p.warn = 0; pending = p; view = 'lesson'; stopSpeak(); render(); window.scrollTo(0, 0); }
function lessonCard(g, s, ci, open){ const L = (QB.LESSONS[g + '-' + s] || [])[ci]; const ch = QB.chapters(g, s)[ci]; if (!L || !ch) return '';
  const photos = L.filter(x => x.startsWith('photo:') && QB.PHOTOS && QB.PHOTOS[x.slice(6)]); const pts = L.filter(x => !x.startsWith('ตัวอย่าง') && !x.startsWith('fig:') && !x.startsWith('photo:')), ex = L.filter(x => x.startsWith('ตัวอย่าง')), figs = L.filter(x => x.startsWith('fig:') && QB.LFIG && QB.LFIG[x.slice(4)]);
  return `<details class="lesson" ${open ? 'open' : ''}><summary><span class="lnum">${ci + 1}</span><span>${esc(ch.name)}</span></summary>${photos.map(x => { const ph = QB.PHOTOS[x.slice(6)]; return `<figure class="photo"><img src="${ph.src}" alt="${esc(ph.th)}" loading="lazy"><figcaption><b>${esc(ph.th)}</b><span>ภาพ: ${esc(ph.author)} · ${esc(ph.license)} · <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(ph.file)}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption></figure>`; }).join('')}<ul>${pts.map(x => `<li>${x}</li>`).join('')}</ul>${figs.map(f => `<div class="figbox lfig">${QB.LFIG[f.slice(4)]()}</div>`).join('')}${ex.map(x => `<div class="lex">💡 ${x}</div>`).join('')}</details>`; }
/* ---------- daily mission + parent log ---------- */
function recentMissions(){ const out = {}; Object.keys(S.missions).sort().slice(-60).forEach(d => out[d] = S.missions[d]); return out; }
function missionDone(t){ return !!(t.quiz && !t.quiz.partial); }
function makeMission(d){ const g = S.missionGrade; const r = QB.rng(QB.hash('mission|' + d + '|' + g)); const cands = [];
  SUBJ.forEach(sb => QB.chapters(g, sb.id).forEach((c, ci) => { const st = chStat(g, sb.id, ci); const before = Object.values(S.missions).some(m => m.topics.some(t => t.g === g && t.s === sb.id && t.c === ci && missionDone(t)));
    cands.push({ g, s: sb.id, c: ci, score: (before ? 1000 : 0) + st.done * 2 + r() * 8 }); }));
  cands.sort((a, b) => a.score - b.score); const out = [];
  for (const c of cands) { if (out.length >= S.missionTopics) break; if (out.some(o => o.s === c.s)) continue; out.push({ g: c.g, s: c.s, c: c.c, read: 0, quiz: null }); }
  return { grade: g, n: S.missionN, topics: out, created: Date.now() }; }
function missionToday(){ const d = today(); if (!S.missions[d]) { S.missions[d] = makeMission(d); save(); markDirty('logs'); } return S.missions[d]; }
function startMission(k){ const d = today(), m = missionToday(), t = m.topics[k]; if (!t) return; const all = QB.build(t.g, t.s); const pool = all.filter(q => q.ch === t.c);
  const items = orderPool(pool).slice(0, m.n || S.missionN).sort((a, b) => a.level - b.level || a.no - b.no); const ch = QB.chapters(t.g, t.s)[t.c];
  goLesson({ mode: 'practice', items, title: `ภารกิจ ${k + 1}/${m.topics.length}: ${ch.name}`, refs: [[t.g, t.s, t.c]], mission: { d, k } }); }
function logSession(){ if (!sess || sess.logged) return; const ansd = sess.items.map((q, i) => [q, sess.picks[i]]).filter(([, p]) => p >= 0); if (!ansd.length) return; sess.logged = 1;
  const ok = ansd.filter(([q, p]) => p === q.ans).length; const refs = refsOf(ansd.map(([q]) => q)).map(([g, s2, c]) => g + '-' + s2 + '-' + c);
  S.logs.push({ t: sess.start, d: dstr(new Date(sess.start)), mode: sess.mode, title: sess.title, refs, n: ansd.length, of: sess.ids.length, ok, secs: Math.round(((sess.end || Date.now()) - sess.start) / 1000), ls: sess.lessonSecs || 0, vid: sess.clip ? 1 : 0, wrong: ansd.filter(([q, p]) => p !== q.ans).map(([q]) => q.id), pts: sess.score || 0, ms: sess.mission ? 1 : 0 });
  if (S.logs.length > 300) S.logs = S.logs.slice(-300); save(); markDirty('logs'); }
function finishMissionPart(){ if (!sess || !sess.mission) return; const m = S.missions[sess.mission.d]; if (!m) return; const t = m.topics[sess.mission.k]; if (!t) return;
  const n = sess.picks.filter(p => p >= 0).length, ok = sess.items.filter((q, i) => sess.picks[i] === q.ans).length; const full = n >= sess.ids.length;
  if (!missionDone(t) || full) t.quiz = { n, of: sess.ids.length, ok, secs: Math.round(((sess.end || Date.now()) - sess.start) / 1000), ls: sess.lessonSecs || 0, t: Date.now(), partial: full ? 0 : 1 };
  if (m.topics.every(missionDone) && !m.bonus) { m.bonus = 1; const up = addXP(50); if (up) sess.levelUp = up; sess.missionBonus = 50; sess.score = (sess.score || 0) + 50; }
  save(); markDirty('logs'); }
const fmtMin = s => s < 60 ? `${s} วินาที` : `${Math.round(s / 60)} นาที`;
const thDate = d => { const [y, mo, da] = d.split('-').map(Number); return new Date(y, mo - 1, da).toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
function refName(r){ const [g, s2, c] = r.split('-'); const sb = SUBJ.find(x => x.id === s2); const ch = QB.chapters(+g, s2)[+c]; return { sb, g, ch: ch ? ch.name : '' }; }
function dayReport(d, maxW = 5){ const L = S.logs.filter(l => l.d === d); const m = S.missions[d]; const tot = L.reduce((a, l) => a + l.secs + l.ls, 0), n = L.reduce((a, l) => a + l.n, 0), ok = L.reduce((a, l) => a + l.ok, 0);
  const lines = [`📋 รายงานการเรียนของ${NAME} (${FULL})`, thDate(d), `⏱ เวลาเรียนรวม ${fmtMin(tot)} · ✏️ ทำ ${n} ข้อ · ✅ ถูก ${ok} ข้อ (${pct(ok, n)}%)`];
  if (m) lines.push(`🗺️ ภารกิจวันนี้ (ป.${m.grade}): สำเร็จ ${m.topics.filter(missionDone).length}/${m.topics.length} หัวข้อ`);
  L.forEach((l, i) => { const names = l.refs.slice(0, 3).map(r => { const x = refName(r); return `${x.sb ? x.sb.full : ''} ป.${x.g} — ${x.ch}`; }).join(', ');
    lines.push(`${i + 1}) ${l.ms ? '🗺️ ' : ''}${names}${l.refs.length > 3 ? ' และบทอื่น ๆ' : ''}`);
    lines.push(`   ${l.vid ? 'ดูคลิปสอน · ' : ''}${l.ls ? `อ่านสรุป ${fmtMin(l.ls)} · ` : ''}ทำ ${l.n}${l.of > l.n ? '/' + l.of : ''} ข้อ ถูก ${l.ok} (${pct(l.ok, l.n)}%) · ใช้เวลา ${fmtMin(l.secs)}${l.mode === 'exam' ? ' · โหมดสอบ' : ''}`);
    if (l.wrong.length) { const ws = l.wrong.slice(0, maxW).map(id => { const q = byId(id); return q ? '• ' + plain(q.q).replace(/\s+/g, ' ').trim().slice(0, 60) : ''; }).filter(Boolean); lines.push(`   ข้อที่ผิด ${l.wrong.length} ข้อ:`); ws.forEach(w => lines.push('   ' + w)); } });
  if (!L.length) lines.push('วันนี้ยังไม่ได้ฝึก'); return lines.join('\n'); }
let copyBox = null;
function clipFor(g, s2, c){ const key = `${g}-${s2}-${c}`; const own = S.clips[key]; const sb = SUBJ.find(x => x.id === s2); const ch = QB.chapters(g, s2)[c];
  if (own) return { url: own, own: true, key };
  const df = QB.CLIPS && QB.CLIPS[key]; if (df) return { url: 'https://www.youtube.com/watch?v=' + df[0], own: true, def: true, key, label: df[1], len: df[2], ch: df[3] || 'NockAcademy' };
  const q = `${ch.name} ${sb.full} ป.${g} สอน`; return { url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q), own: false, key, q }; }
const ytOK = u => /^https:\/\/(www\.|m\.)?(youtube\.com\/(watch\?v=|shorts\/|embed\/)|youtu\.be\/)[\w-]{6,}/.test(u);
function ytId(u){ const m = String(u || '').match(/^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/); return m ? m[1] : ''; }
function ytStart(u){ const m = String(u || '').match(/[?&#](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(\d+)s?/); return m ? (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+m[3]) : 0; }
function ytEmbed(u){ const id = ytId(u); if (!id) return ''; const st = ytStart(u); return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&hl=th${st ? '&start=' + st : ''}`; }
function clipSeen(){ const p = pending; if (!p || p.clip) return; p.clip = 1; if (p.mission) { const m = S.missions[p.mission.d]; const t = m && m.topics[p.mission.k]; if (t && !t.clip) { t.clip = 1; save(); markDirty('logs'); } } }
/* tapping into an embedded player moves focus into the iframe -> counts as watching the clip */
window.addEventListener('blur', () => setTimeout(() => { const a = document.activeElement; if (a && a.tagName === 'IFRAME' && a.closest('.vidwrap') && view === 'lesson') { clipSeen(); const s = a.closest('.clipcardx'); if (s && !s.querySelector('.seen')) s.querySelector('.vhead').insertAdjacentHTML('beforeend', '<span class="seen">ดูแล้ว ✓</span>'); } }, 0));
function lineHref(d){ let txt = dayReport(d, 3) + '\n— ส่งจากแอปฐานลับน้องภูมิ 🧒'; if (txt.length > 1500) txt = dayReport(d, 0).slice(0, 1500) + '…'; return 'https://line.me/R/share?text=' + encodeURIComponent(txt); }
function lineBtn(d, big){ const m = S.missions[d]; const sent = m && m.sent; return `<a class="linebtn ${big ? 'big' : ''}" href="${lineHref(d)}" target="_blank" rel="noopener" data-act="lineSent" data-v="${d}"><span class="lg">LINE</span>${sent ? 'ส่งรายงานทางไลน์อีกครั้ง' : 'ส่งรายงานให้ผู้ปกครองทางไลน์'}</a>${sent ? `<p class="sub sentnote">📤 กดส่งไลน์แล้วเมื่อ ${new Date(sent).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</p>` : ''}`; }
async function copyReport(d){ const txt = dayReport(d); try { await navigator.clipboard.writeText(txt); toast('คัดลอกรายงานแล้ว วางในไลน์ได้เลย'); copyBox = null; } catch (e) { copyBox = { d, txt }; render(); } }
/* ---------- recording ---------- */
function record(q, correct){ const a = S.ans[q.id] || [0, 0, 0]; S.ans[q.id] = [correct ? 1 : 0, a[1] + 1, Date.now()]; const t = today(); S.dayDev[t] = S.dayDev[t] || {}; S.dayDev[t][DEV] = (S.dayDev[t][DEV] || 0) + 1; recomputeDays(); save(); markDirty(groupKey(q.id)); markDirty('meta'); }

/* ---------- speech ---------- */
function plain(html){ const d = document.createElement('div'); d.innerHTML = html; d.querySelectorAll('.mx,.fr').forEach(el => { if (el.isConnected) el.replaceWith(el.dataset.t || el.textContent); }); return d.textContent.replace(/___/g, ' เว้นว่าง ').replace(/□/g, ' ช่องว่าง '); }
function stopSpeak(){ speaking = false; try { speechSynthesis.cancel(); } catch (e) {} }
function speak(){ if (!('speechSynthesis' in window)) { toast('อุปกรณ์นี้ยังอ่านออกเสียงไม่ได้'); return; }
  if (speaking) { stopSpeak(); render(); return; }
  const q = sess.items[sess.i]; const qt = plain(q.q); const parts = [qt].concat(q.choices.map((c, i) => `ตัวเลือกที่ ${i + 1} คือ ${plain(c)}`));
  speechSynthesis.cancel(); speaking = true;
  const us = parts.flatMap(p => utterances(p)); us.forEach((u, i) => { if (i === us.length - 1) u.onend = u.onerror = () => { speaking = false; const b = document.querySelector('.speak'); if (b) { b.classList.remove('on'); b.textContent = '🔈 ฟังโจทย์'; } }; speechSynthesis.speak(u); });
  render(); }
/* ---------- Thai text-to-speech helpers ---------- */
const UNIT_TH = { 'ตร.ซม.': 'ตารางเซนติเมตร', 'ตร.ม.': 'ตารางเมตร', 'ลบ.ซม.': 'ลูกบาศก์เซนติเมตร', 'ลบ.ม.': 'ลูกบาศก์เมตร', 'ซม.': 'เซนติเมตร', 'มม.': 'มิลลิเมตร', 'กม.': 'กิโลเมตร', 'กก.': 'กิโลกรัม', 'มล.': 'มิลลิลิตร', 'ม.': 'เมตร', 'ก.': 'กรัม', 'ล.': 'ลิตร', 'ชม.': 'ชั่วโมง', 'นาที': 'นาที' };
function thaiSay(t){ let x = String(t);
  x = x.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, ' ');
  x = x.replace(/(\d),(?=\d{3})/g, '$1');
  x = x.replace(/(\d{1,2})[.:](\d{2})\s*น\./g, (_, h, m) => `${+h} นาฬิกา${+m ? ' ' + (+m) + ' นาที' : ''}`).replace(/(\d)\s*น\./g, '$1 นาฬิกา');
  x = x.replace(/พ\.ศ\./g, 'พุทธศักราช').replace(/ค\.ศ\./g, 'คริสต์ศักราช').replace(/ป\.\s?([1-6])/g, 'ประถมศึกษาปีที่ $1').replace(/ม\.\s?([1-6])(?!\d)/g, 'มัธยมศึกษาปีที่ $1').replace(/ฯลฯ/g, 'และอื่น ๆ').replace(/(\S)ฯ/g, '$1');
  for (const [k, v] of Object.entries(UNIT_TH)) x = x.replace(new RegExp('(\\d)\\s*' + k.replace(/\./g, '\\.'), 'g'), '$1 ' + v + ' ');
  x = x.replace(/(\d)\/(\d)/g, '$1 ส่วน $2').replace(/(\d)\s*:\s*(\d)/g, '$1 ต่อ $2').replace(/(\d)\s*%/g, '$1 เปอร์เซ็นต์').replace(/(\d)\s*°/g, '$1 องศา').replace(/²/g, ' กำลังสอง ').replace(/³/g, ' กำลังสาม ');
  x = x.replace(/×/g, ' คูณ ').replace(/÷/g, ' หาร ').replace(/\+/g, ' บวก ').replace(/(\d|\))\s*[−–-]\s*(?=\d|\()/g, '$1 ลบ ').replace(/−/g, ' ลบ ').replace(/≥/g, ' มากกว่าหรือเท่ากับ ').replace(/≤/g, ' น้อยกว่าหรือเท่ากับ ').replace(/≠/g, ' ไม่เท่ากับ ').replace(/=/g, ' เท่ากับ ').replace(/>/g, ' มากกว่า ').replace(/</g, ' น้อยกว่า ');
  x = x.replace(/[?？]/g, ' ').replace(/…|\.{3}/g, ' ').replace(/[“”"«»()[\]{}·•|_*#~^]/g, ' ').replace(/\s+/g, ' ').trim(); return x; }
function bestThaiVoice(){ const tv = thaiVoices(); if (S.voiceName) { const v = tv.find(x => x.name === S.voiceName); if (v) return v; } return tv.find(v => v.localService) || tv[0] || null; }
function chunks(t, n = 140){ const out = []; let cur = ''; for (const w of t.split(/(?<=[ .,!])/)) { if ((cur + w).length > n && cur) { out.push(cur.trim()); cur = ''; } cur += w; } if (cur.trim()) out.push(cur.trim()); return out; }
function utterances(text, o = {}){ const th = /[\u0E00-\u0E7F]/.test(text); const voices = speechSynthesis.getVoices(); const out = [];
  const t = th ? thaiSay(text) : text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, ' ').trim(); if (!t) return out;
  for (const c of chunks(t)) { const u = new SpeechSynthesisUtterance(c);
    if (th) { u.lang = 'th-TH'; const v = bestThaiVoice(); if (v) { u.voice = v; u.lang = String(v.lang || 'th-TH').replace('_', '-'); } u.rate = o.rate || S.voiceRate || 0.95; }
    else { u.lang = 'en-US'; const v = voices.find(x => /^en[-_]US/i.test(x.lang || '')) || voices.find(x => /^en/i.test(x.lang || '')); if (v) u.voice = v; u.rate = 0.9; }
    if (o.pitch) u.pitch = o.pitch; out.push(u); } return out; }

let voiceInfo = null;
function thaiVoices(){ try { return speechSynthesis.getVoices().filter(v => /^th(a)?([-_]|$)/i.test(v.lang || '') || /thai|ไทย/i.test(v.name || '')); } catch (e) { return []; } }
function testVoice(){ if (!('speechSynthesis' in window)) { voiceInfo = { ok: false, msg: 'เบราว์เซอร์นี้อ่านออกเสียงไม่ได้ ลองเปิดด้วย Chrome' }; render(); return; }
  const go = () => { const th = thaiVoices(); const all = speechSynthesis.getVoices();
    const list = all.slice(0, 40).map(v => `${v.name} (${v.lang})`).join(', '); voiceInfo = th.length ? { ok: true, msg: `พบเสียงภาษาไทย: ${th.map(v => v.name + ' (' + v.lang + ')').join(', ')} — ถ้าได้ยิน "สวัสดีน้องภูมิ" แปลว่าพร้อมใช้` } : { ok: false, msg: `Chrome ยังไม่เห็นเสียงภาษาไทย · เสียงที่ Chrome เห็นตอนนี้ ${all.length} เสียง: ${list || '(ไม่มีเลย)'} · ลองปิด Chrome ให้สนิทแล้วเปิดใหม่` };
    try { speechSynthesis.cancel(); const u = utterances('สวัสดีน้องภูมิ วันนี้มาฝึกกันนะ 12 + 5 = 17 เก่งมากเลย')[0]; u.onerror = e => { voiceInfo = { ok: false, msg: (voiceInfo ? voiceInfo.msg + ' · ' : '') + 'เกิดข้อผิดพลาดตอนพูด: ' + (e.error || 'ไม่ทราบสาเหตุ') }; render(); }; speechSynthesis.speak(u); } catch (e) {} render(); };
  if (speechSynthesis.getVoices().length) go(); else { speechSynthesis.onvoiceschanged = () => { speechSynthesis.onvoiceschanged = null; go(); }; setTimeout(() => { if (!voiceInfo) go(); }, 1500); } }
function voicePickHTML(){ if (!('speechSynthesis' in window)) return ''; const tv = thaiVoices(); const cur = bestThaiVoice();
  const vs = tv.length > 1 ? `<p class="sub" style="margin:10px 0 6px">เลือกเสียงภาษาไทย (ลองฟังแล้วเลือกเสียงที่ชัดที่สุด)</p><div class="vlist">${tv.map((v, i) => `<button class="cnt ${cur && v.name === cur.name ? 'on' : ''}" data-act="pickVoice" data-v="${i}">${esc(v.name.replace(/Microsoft |Google |Android /g, ''))}${v.localService ? '' : ' ☁️'}</button>`).join('')}</div>` : '';
  const rt = S.voiceRate || 0.95; return vs + `<p class="sub" style="margin:10px 0 6px">ความเร็วในการอ่าน</p><div class="counts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[[0.8, '🐢 ช้า'], [0.95, 'ปกติ'], [1.1, '🐇 เร็ว']].map(([v, l]) => `<button class="cnt ${Math.abs(v - rt) < .01 ? 'on' : ''}" data-act="voiceRate" data-v="${v}">${l}</button>`).join('')}</div>`; }
const VOICE_ACT = { pickVoice: v => { const tv = thaiVoices(); const x = tv[+v]; if (!x) return; S.voiceName = x.name; save(); render(); const S0 = S.voice; S.voice = true; sayShort('สวัสดีน้องภูมิ เสียงนี้ชัดไหม'); S.voice = S0; },
  voiceRate: v => { S.voiceRate = +v; save(); render(); const S0 = S.voice; S.voice = true; sayShort('ลองฟังความเร็วนี้นะ 25 คูณ 4 เท่ากับ 100'); S.voice = S0; } };
function sayShort(t){ if (!S.voice || !('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); utterances(t, { rate: Math.min(1.2, (S.voiceRate || 0.95) + 0.05), pitch: 1.1 }).forEach(u => speechSynthesis.speak(u)); } catch (e) {} }
/* ---------- views ---------- */
function heroHTML(){ const [g, em] = greet(); const t = S.days[today()] || 0; const st = streak();
  const line = t === 0 ? `วันนี้มาฝึกกันนะ เป้าหมาย ${S.goal} ข้อ น้องภูมิทำได้แน่นอน!` : t >= S.goal ? `วันนี้ทำครบเป้า ${t} ข้อแล้ว เก่งมาก! 🎉 อยากฝึกต่ออีกก็ได้นะ` : `วันนี้ทำไปแล้ว ${t} ข้อ อีก ${S.goal - t} ข้อจะครบเป้า สู้ ๆ!`;
  const x = xpTotal(), lv = lvl(x);
  return `<section class="hero"><div class="wrap"><svg viewBox="0 0 360 190" class="scene" role="img" aria-label="เด็กนักผจญภัยกำลังเดินส่องแว่นขยายหาอัญมณี">
<defs><linearGradient id="hl1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9be08f"/><stop offset="1" stop-color="#5fbf6a"/></linearGradient></defs>
<circle cx="312" cy="38" r="22" fill="#ffd34d"/><g fill="#ffe27a" opacity=".7"><circle cx="312" cy="38" r="30" opacity=".35"/></g>
<g fill="#fff"><ellipse cx="70" cy="40" rx="30" ry="12"/><ellipse cx="92" cy="33" rx="20" ry="12"/><ellipse cx="240" cy="28" rx="22" ry="9"/><ellipse cx="256" cy="22" rx="14" ry="9"/></g>
<path d="M0,165 Q70,128 150,160 T360,150 V190 H0Z" fill="url(#hl1)"/><path d="M0,178 Q120,150 220,176 T360,170 V190 H0Z" fill="#4fae5c"/>
<g transform="translate(36,112)"><rect x="0" y="40" width="70" height="16" rx="3" fill="#ff6b6b"/><rect x="6" y="24" width="62" height="16" rx="3" fill="#4d96ff"/><rect x="2" y="8" width="66" height="16" rx="3" fill="#ffc93c"/><rect x="10" y="44" width="50" height="3" fill="#fff" opacity=".7"/><rect x="14" y="28" width="46" height="3" fill="#fff" opacity=".7"/><rect x="10" y="12" width="50" height="3" fill="#fff" opacity=".7"/><text x="35" y="4" text-anchor="middle" style="font-size:20px">✏️</text></g>
<g transform="translate(286,70) rotate(18)"><path d="M0,-34 C14,-20 14,14 8,30 H-8 C-14,14 -14,-20 0,-34Z" fill="#fff" stroke="#c9d6ea" stroke-width="2"/><path d="M0,-34 C6,-28 9,-20 10,-14 H-10 C-9,-20 -6,-28 0,-34Z" fill="#ff5a6e"/><circle cx="0" cy="0" r="6" fill="#7fc3ff" stroke="#3d8bff" stroke-width="2"/><path d="M-8,18 L-18,32 L-8,30Z M8,18 L18,32 L8,30Z" fill="#ff5a6e"/><path d="M-6,30 Q0,50 6,30Z" fill="#ffb02e"/></g>
<g fill="#ffcf33"><path d="M24,70 l3,7 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1z"/><path d="M330,110 l2.5,5 5,.8 -3.6,3.5 .9,5 -4.8,-2.4 -4.8,2.4 .9,-5 -3.6,-3.5 5,-.8z"/><path d="M128,30 l2,4.5 4.5,.6 -3.3,3.1 .8,4.6 -4,-2.2 -4,2.2 .8,-4.6 -3.3,-3.1 4.5,-.6z"/></g>
<g transform="translate(168,104)"><ellipse cx="6" cy="68" rx="38" ry="6" fill="#000" opacity=".12"/>
<g fill="#8b5a3c" opacity=".28"><ellipse cx="-58" cy="66" rx="7" ry="3.5"/><ellipse cx="-82" cy="62" rx="7" ry="3.5"/><ellipse cx="-106" cy="66" rx="7" ry="3.5"/></g>
<g transform="translate(76,58)"><path d="M0,-10 L8,-2 L4,8 L-4,8 L-8,-2Z" fill="#7fd3ff" stroke="#2f80ed" stroke-width="2"/><path d="M-8,-2 H8 M0,-10 L-3,-2 L0,8 M0,-10 L3,-2 L0,8" stroke="#2f80ed" stroke-width="1" fill="none"/><path d="M-14,-16 l1.4,4 4,1.4 -4,1.4 -1.4,4 -1.4,-4 -4,-1.4 4,-1.4z M14,-20 l1.2,3.4 3.4,1.2 -3.4,1.2 -1.2,3.4 -1.2,-3.4 -3.4,-1.2 3.4,-1.2z" fill="#ffd23f"/></g>
<g transform="translate(-44,-74)"><path d="M0,0 h30 a8,8 0 0 1 8,8 v14 a8,8 0 0 1 -8,8 h-16 l-8,8 v-8 h-6 a8,8 0 0 1 -8,-8 v-14 a8,8 0 0 1 8,-8z" fill="#fff" stroke="#bfe0ff" stroke-width="2"/><text x="15" y="23" text-anchor="middle" style="font:700 20px Mitr,sans-serif;fill:#ff7a1a">?</text></g>
<g transform="rotate(6 0 40)">
<rect x="-31" y="10" width="18" height="28" rx="8" fill="#55c271"/><rect x="-29" y="20" width="14" height="9" rx="3" fill="#3fa35a"/>
<g transform="rotate(24 -8 44)"><rect x="-13" y="42" width="10" height="16" rx="5" fill="#ffd2ad"/><ellipse cx="-10" cy="61" rx="9" ry="5.5" fill="#8b5a3c"/></g>
<g transform="rotate(-26 8 44)"><rect x="3" y="42" width="10" height="16" rx="5" fill="#ffd2ad"/><ellipse cx="10" cy="61" rx="9" ry="5.5" fill="#8b5a3c"/></g>
<rect x="-19" y="6" width="38" height="40" rx="16" fill="#ffd166"/><rect x="-19" y="34" width="38" height="13" rx="6" fill="#a1887f"/><circle cx="9" cy="20" r="3" fill="#f4a93b"/><path d="M-19,30 h38" stroke="#f4a93b" stroke-width="3"/>
<path d="M-10,6 L10,6 L0,18Z" fill="#ff6b81"/>
<path d="M-18,16 Q-30,24 -34,34" stroke="#ffd2ad" stroke-width="9" fill="none" stroke-linecap="round"/>
<g transform="rotate(-24 -38 38)"><rect x="-52" y="30" width="26" height="20" rx="3" fill="#fffbea" stroke="#f4a93b" stroke-width="2"/><path d="M-48,38 l6,-4 6,5 6,-4" stroke="#ff9f1c" stroke-width="1.6" fill="none"/><path d="M-43,44 l3,-3 m0,3 l-3,-3" stroke="#ff4d6d" stroke-width="1.8"/></g>
<path d="M18,16 Q32,18 42,26" stroke="#ffd2ad" stroke-width="9" fill="none" stroke-linecap="round"/><line x1="43" y1="27" x2="49" y2="33" stroke="#8b5a3c" stroke-width="5" stroke-linecap="round"/><circle cx="57" cy="41" r="12" fill="#d6efff" fill-opacity=".7" stroke="#7a4b31" stroke-width="4"/><path d="M51,37 a7,7 0 0 1 7,-4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<g transform="rotate(8 0 -26)">
<circle cx="-32" cy="-15" r="8" fill="#ffd2ad"/><circle cx="-32" cy="-15" r="4" fill="#f7b59a"/><circle cx="32" cy="-15" r="8" fill="#ffd2ad"/><circle cx="32" cy="-15" r="4" fill="#f7b59a"/>
<circle cx="0" cy="-26" r="33" fill="#ffdcb8"/>
<path d="M-33,-28 Q-34,-54 -8,-58 Q10,-62 26,-52 Q36,-42 33,-28 Q26,-40 16,-40 Q10,-46 2,-42 Q-6,-48 -12,-41 Q-22,-44 -33,-28Z" fill="#5d4037"/>
<path d="M-33,-30 q-4,10 2,16 q0,-8 2,-12z M33,-30 q4,10 -2,16 q0,-8 -2,-12z" fill="#5d4037"/>
<ellipse cx="-9" cy="-20" rx="6.5" ry="8.5" fill="#2d2a32"/><ellipse cx="15" cy="-20" rx="6.5" ry="8.5" fill="#2d2a32"/>
<circle cx="-6.5" cy="-23.5" r="2.8" fill="#fff"/><circle cx="17.5" cy="-23.5" r="2.8" fill="#fff"/><circle cx="-11" cy="-16" r="1.3" fill="#fff"/><circle cx="13" cy="-16" r="1.3" fill="#fff"/>
<path d="M-15,-35 q5,-4 10,-1 M9,-35 q5,-4 10,-1" stroke="#5d4037" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="-20" cy="-9" rx="6.5" ry="4" fill="#ff8fa3" opacity=".6"/><ellipse cx="22" cy="-9" rx="6.5" ry="4" fill="#ff8fa3" opacity=".6"/>
<ellipse cx="5" cy="-6" rx="3.6" ry="4.2" fill="#e0565b" stroke="#a63a3f" stroke-width="1.4"/>
<ellipse cx="0" cy="-54" rx="42" ry="9" fill="#d9a865"/><path d="M-24,-55 Q-24,-82 0,-82 Q24,-82 24,-55Z" fill="#e8c088"/><path d="M-24,-60 Q0,-55 24,-60 L24,-55 Q0,-50 -24,-55Z" fill="#c0392b"/>
<path d="M12,-63 l2,4.2 4.6,.6 -3.4,3.2 .9,4.6 -4.1,-2.3 -4.1,2.3 .9,-4.6 -3.4,-3.2 4.6,-.6z" fill="#ffd23f" stroke="#e0a500" stroke-width=".8"/></g></g>
<path d="M58,-30 l2,6 6,2 -6,2 -2,6 -2,-6 -6,-2 6,-2z" fill="#fff"/></g></svg>
    <h1 class="logo"><span class="w1">ฐานลับ</span><span class="w2">น้องภูมิ</span></h1><div class="quest">⭐ ภารกิจผจญความรู้ของ${FULL} ⭐</div>
    <p class="hi">${g} ${NAME} ${em} ${line}</p>
    <div class="player"><div class="avatar"><span>🧒</span><b>Lv.${lv.L}</b></div><div class="pinfo"><div class="ptitle">${titleOf(lv.L)}</div><div class="xpbar"><i style="width:${pct(lv.into, lv.need)}%"></i><span>${lv.into} / ${lv.need} ⭐</span></div><div class="pstats"><span>⭐ ${x.toLocaleString()} แต้ม</span><span>🔥 ${st} วัน</span><span>🎯 ${t}/${S.goal}</span></div></div></div></div></section>`; }
function homeHTML(){ const chs = QB.chapters(S.grade, S.subj); const sb = SUBJ.find(s => s.id === S.subj); const all = QB.build(S.grade, S.subj); const st = subjStat(S.grade, S.subj);
  const grades = QB.GRADES.map(g => `<button class="pill ${g === S.grade ? 'on' : ''}" data-act="grade" data-v="${g}">🎓 ป.${g}</button>`).join('');
  const subjs = SUBJ.map(s => `<button class="subj sj-${s.id} ${s.id === S.subj ? 'on' : ''}" data-act="subj" data-v="${s.id}" aria-pressed="${s.id === S.subj}"><span class="em">${s.icon}</span>${s.name}</button>`).join('');
  const tabs = [['ch', 'ฝึกรายบท'], ['mid', 'กลางภาค'], ['fin', 'ปลายภาค']].map(([k, l]) => `<button class="tab ${S.tab === k ? 'on' : ''}" data-act="tab" data-v="${k}">${l}</button>`).join('');
  const cnts = (arr, cur, act) => `<div class="counts">${arr.map(n => `<button class="cnt ${n === cur ? 'on' : ''}" data-act="${act}" data-v="${n}">${n} ข้อ</button>`).join('')}</div>`;
  let body = '';
  if (S.tab === 'ch' && S.mode === 'auto') { const ac = autoChapters();
    body = `<div class="today"><h3>📚 ฝึกวันนี้ — ระบบเลือกบทให้แล้ว</h3><p class="sub" style="margin:0">เลือกบทที่น้องภูมิยังฝึกน้อยที่สุดก่อน ข้อที่ยังไม่เคยทำมาก่อนเสมอ</p>
      <div class="rowlist">${ac.map((ci, k) => { const s = chStat(S.grade, S.subj, ci); return `<div class="rl"><span class="num">${k + 1}</span><span class="nm">${esc(chs[ci].name)}</span><span class="st">${s.done ? `ทำแล้ว ${s.done}/${s.total} · ถูก ${pct(s.ok, s.done)}%` : 'ยังไม่เคยฝึก'}</span></div>`; }).join('')}</div>
      ${cnts([10, 20, 40], S.count, 'count')}<button class="cta" data-act="startAuto">เริ่มฝึก ${S.count} ข้อ</button></div>
      <button class="ghost" data-act="mode" data-v="manual">เลือกบทเอง ▾</button>`; }
  else if (S.tab === 'ch') { const sel = S.pick[K()] || [];
    body = `<button class="link" data-act="mode" data-v="auto">← ให้ระบบเลือกบทให้</button>
      <div class="step"><span class="num">1</span>ติ๊กบทที่อยากซ้อม</div>
      <div class="chbox"><div class="chhead">📚 บทในชุดเรียนในห้อง ${sel.length ? `<span class="ct">✓${sel.length}</span>` : ''}<span class="meta">${chs.length} บท</span></div>
      ${chs.map((c, i) => { const s = chStat(S.grade, S.subj, i); const on = sel.includes(i); return `<button class="chrow ${on ? 'on' : ''}" data-act="toggleCh" data-v="${i}" aria-pressed="${on}"><span class="box">${on ? '✓' : ''}</span><span class="nm">${esc(c.name)}${s.done ? `<span class="mini"><i style="width:${pct(s.done, s.total)}%"></i></span>` : ''}</span><span class="n">${s.total}</span></button>`; }).join('')}</div>
      <div class="step" style="margin-top:16px"><span class="num">2</span>เลือกจำนวนข้อ</div>${cnts([10, 20, 40], S.count, 'count')}
      <button class="cta" data-act="startManual" ${sel.length ? '' : 'disabled'}>${sel.length ? `เริ่มฝึก ${S.count} ข้อ จาก ${sel.length} บท` : 'ติ๊กอย่างน้อย 1 บท'}</button>`; }
  else { const sem = S.tab === 'mid' ? 1 : 2; const half = Math.ceil(chs.length / 2); const list = sem === 1 ? chs.slice(0, half) : chs.slice(half);
    body = `<div class="today"><h3>📝 สอบ${sem === 1 ? 'กลางภาค' : 'ปลายภาค'} — บทที่ ${sem === 1 ? 1 : half + 1}–${sem === 1 ? half : chs.length}</h3><p class="sub" style="margin:0">สุ่มข้อจากทุกบทให้กระจายเท่า ๆ กัน เรียงจากง่ายไปยาก ดูเฉลยตอนส่งคำตอบ</p>
      <div class="examlist">${list.map(c => `<span>${esc(c.name)}</span>`).join('')}</div>${cnts([20, 30, 40], S.examN, 'examN')}
      <button class="cta" data-act="startExam" data-v="${sem}">เริ่มสอบ ${S.examN} ข้อ</button></div>`; }
  const nextNo = (all.find(q => !S.ans[q.id]) || all[0]).no;
  return heroHTML() + `<div class="wrap">${missionHTML()}${typeof giftCardHTML === 'function' ? giftCardHTML() : ''}${typeof tdCardHTML === 'function' ? tdCardHTML() : ''}<section class="card lift">
    <h2>🎯 วันนี้น้องภูมิอยากฝึกบทไหน</h2><p class="sub">เลือกวิชา เลือกบท แล้วกดจำนวนข้อ — ได้ชุดฝึกทันที</p>
    <div class="pills">${grades}</div>
    <div class="tintbox"><p class="key">🔑 วันนี้ฝึกวิชาอะไร</p><span class="chip">📚 ชุดเรียนในห้อง ${SUBJ.length} วิชา</span><p class="desc">${SUBJ_DESC[S.subj]}</p><div class="subjs">${subjs}</div></div>
    <div class="inner"><div class="tabs">${tabs}</div>${body}</div></section>
    ${mockCardHTML()}
    <div class="note">📈 ทุกชุดเรียงข้อจากง่าย → ปานกลาง → ระดับแข่ง — เริ่มอุ่นเครื่องก่อน แล้วค่อยเจอข้อท้าทาย</div>
    
    <section class="card setcard"><div class="tags"><span class="tag y">🏆 ห้องเรียน</span><span class="tag">✓ ทำแล้ว ${st.done} ข้อ</span></div>
      <h3>${sb.full} ป.${S.grade} — ชุดที่ 1</h3><div class="bar"><i style="width:${pct(st.done, st.total)}%"></i></div>
      <div class="stats"><span><b>${chs.length}</b> บท</span><span>ถูก <b>${pct(st.ok, st.done)}%</b> ของข้อที่ทำ</span><span>ข้อถัดไป <b>ข้อ ${nextNo}</b></span></div>
      <button class="cta alt" data-act="seq">${st.done ? `ทำต่อจากข้อ ${nextNo}` : 'เริ่มทำตั้งแต่ข้อ 1'} (${S.count} ข้อ)</button></section>
    <p class="foot">คณิตศาสตร์และวิทยาศาสตร์เรียงบทตามหนังสือเรียน สสวท. ฉบับปรับปรุง 2560 · ไทย สังคม อังกฤษ ตามตัวชี้วัดหลักสูตรแกนกลาง · ป.1–ป.6 · โจทย์ทุกข้อรวมถึงโจทย์ท้าทายและข้อสอบจำลองแต่งขึ้นใหม่ทั้งหมด</p></div>`; }
function quizHTML(){ const q = sess.items[sess.i]; const n = sess.items.length; const exam = sess.mode === 'exam'; const pick = sess.picks[sess.i]; const revealed = !exam && pick >= 0;
  const sb = subjOf(q.id); const g = q.id.split('-')[0]; const chName = QB.chapters(+g, sb.id)[q.ch].name;
  const choices = q.choices.map((c, i) => { let cls = '', mark = ''; if (revealed) { if (i === q.ans) { cls = 'ok'; mark = '✓'; } else if (i === pick) { cls = 'no'; mark = '✕'; } } else if ((exam ? pick : sess.tmp) === i) { cls = 'sel'; mark = '●'; }
    if (revealed && i !== q.ans && i !== pick) cls = 'fade'; return `<button class="ch c${i} ${cls}" data-act="answer" data-v="${i}" ${revealed ? 'disabled' : ''}><span class="shape" aria-hidden="true">${['▲', '◆', '●', '■'][i]}</span><span class="t">${c}</span><span class="mk">${mark}</span></button>`; }).join('');
  const ok = pick === q.ans; const last = sess.i === n - 1;
  const m = sess.msgs[sess.i] || {}; const exp = revealed ? `<div class="explain ${ok ? 'ok pop' : 'no'}" role="status">${ok ? '<div class="burst" aria-hidden="true"><span>⭐</span><span>🎉</span><span>✨</span><span>🌟</span><span>🎊</span></div>' : ''}<span class="ptsfly">+${sess.pts[sess.i] || 0} ⭐</span><b>${ok ? '🎉 ' + esc(m.t || 'เก่งมาก!') : '💪 ' + esc(m.t || 'สู้ต่อนะ!')}</b>${m.lu ? `<span class="lvup">🆙 เลเวลอัป! Lv.${m.lu} — ${titleOf(m.lu)}</span>` : ''}${m.gift ? `<span class="lvup gift">${isJack(m.gift) ? '💎 ได้กล่องแจ็กพอต!' : '🎁 ได้กล่องสุ่มรางวัล!'} ทำชุดนี้จบแล้วไปเปิดกัน</span>` : ''}${ok ? '' : '<span class="tryxp">ได้ +2 ⭐ ความพยายาม</span>'}${m.c ? `<span class="combo">${m.c}</span>` : ''}${ok ? '' : `คำตอบที่ถูก: <strong>${q.choices[q.ans]}</strong><br>`}${q.ex ? esc(q.ex) : ''}${ok ? '' : `<div class="peek">${lessonCard(+g, sb.id, q.ch, false).replace('<summary>', '<summary>📖 ทบทวนสรุปบท: ')}</div>`}</div>` : '';
  const nextBtn = exam ? `<button class="cta" data-act="next" ${pick < 0 ? 'disabled' : ''}>${last ? 'ส่งคำตอบ ดูคะแนน' : 'ข้อถัดไป →'}</button>` : revealed ? `<button class="cta" data-act="next">${last ? 'ดูผลคะแนน' : 'ข้อถัดไป →'}</button>` : sess.tmp >= 0 ? `<button class="cta" data-act="confirm">✓ ยืนยันคำตอบ</button>` : `<button class="cta" disabled>เลือกคำตอบ แล้วกดยืนยันนะ</button>`;
  const dots = sess.items.map((x, k) => { const pk = sess.picks[k]; const st = k === sess.i ? 'cur' : exam ? (pk >= 0 ? 'done' : '') : pk < 0 ? '' : pk === x.ans ? 'ok' : 'no'; return `<i class="${st}"></i>`; }).join('');
  return `<div class="wrap"><div class="hud"><button class="qx" data-act="quit" aria-label="ออก">✕</button><div class="hudmid"><div class="dots">${dots}</div><span class="prog">ข้อ ${sess.i + 1}/${n}</span></div><div class="scorepill">⭐ <b>${sess.score}</b></div></div>
    <div class="hud2"><div class="timer" id="timer">⏱ 0:00</div>${sess.run >= 2 && !exam ? `<div class="combopill">🔥 x${sess.run}</div>` : ''}<span class="sp"></span><button class="qx sm" data-act="voice" aria-label="เปิดปิดเสียงชม">${S.voice ? '🔊' : '🔇'}</button><button class="qx sm" data-act="peekLesson" aria-expanded="${!!sess.showL}">📖 สรุป</button></div>
    ${sess.showL ? `<div class="qsum">${lessonCard(+g, sb.id, q.ch, true)}</div>` : ''}<article class="qcard"><div class="qhead"><span class="qno">ข้อ ${q.no}</span><button class="speak ${speaking ? 'on' : ''}" data-act="speak">${speaking ? '⏹ หยุดอ่าน' : '🔈 ฟังโจทย์'}</button></div>
    <div class="qmeta"><span>${sb.icon} ${sb.name} ป.${g}</span><span>${esc(chName)}</span><span class="${q.level === 3 ? 'l3' : ''}">${LV[q.level]}</span></div>
    <div class="qtext">${q.q}</div>${q.fig ? `<div class="figbox">${q.fig}</div>` : ''}<div class="choices">${choices}</div>${exp}</article>
    <div class="qnav">${sess.i > 0 && exam ? `<button class="ghost" data-act="prev">← ก่อนหน้า</button>` : '<span></span>'}${nextBtn}</div></div>`; }
function resultHTML(){ const n = sess.items.length; const ok = sess.items.filter((q, i) => sess.picks[i] === q.ans).length; const p = pct(ok, n); const secs = Math.round((sess.end - sess.start) / 1000);
  const msg = p === 100 ? `สุดยอดเลย ${NAME}! ถูกทุกข้อ 🏆` : p >= 80 ? `เก่งมาก ${NAME}! เกือบเต็มแล้ว 🌟` : p >= 50 ? `ดีมากแล้ว ${NAME} ฝึกอีกนิดจะเก่งขึ้นอีก 💪` : `ไม่เป็นไรนะ ${NAME} ทบทวนข้อผิดแล้วลองใหม่ ครั้งหน้าดีขึ้นแน่นอน 🌱`;
  const sub2 = p === 100 ? `${FULL}ตั้งใจมากจริง ๆ ภูมิใจในตัวน้องภูมิที่สุด` : sess.best >= 3 ? `ทำถูกติดกันสูงสุด ${sess.best} ข้อ เยี่ยมมาก!` : 'ทุกข้อที่ฝึกทำให้น้องภูมิเก่งขึ้นอีกก้าว';
  const wrong = sess.items.map((q, i) => [q, i]).filter(([q, i]) => sess.picks[i] !== q.ans);
  const rv = sess.items.map((q, i) => { const good = sess.picks[i] === q.ans; return `<details class="rv"><summary><span class="mk ${good ? 'ok' : 'no'}">${good ? '✓' : '✕'}</span><span>ข้อ ${q.no} · ${plainShort(q.q)}</span></summary><div class="body">${q.fig ? `<div class="figbox">${q.fig}</div>` : ''}<p>น้องภูมิตอบ: ${sess.picks[i] >= 0 ? q.choices[sess.picks[i]] : '—'}</p><p>คำตอบที่ถูก: <strong>${q.choices[q.ans]}</strong></p>${q.ex ? `<p>${esc(q.ex)}</p>` : ''}</div></details>`; }).join('');
  const stars = p === 100 ? 3 : p >= 80 ? 2 : p >= 50 ? 1 : 0; const lv = lvl(xpTotal());
  return `<div class="wrap" style="padding-top:16px"><section class="card score win"><div class="stars">${[1, 2, 3].map(k => `<span class="${k <= stars ? 'on' : ''}" style="animation-delay:${k * .18}s">★</span>`).join('')}</div><div class="ring" style="--p:${p}"><div>${ok}<small>จาก ${n} ข้อ</small></div></div><div class="earn">+${sess.score} ⭐ แต้ม</div>${sess.levelUp ? `<div class="lvup big">🆙 เลเวลอัป! ตอนนี้ Lv.${sess.levelUp} — ${titleOf(sess.levelUp)}</div>` : ''}${typeof readyGifts === 'function' && readyGifts().length ? `<button class="giftready inres" data-act="openGift" data-v="${readyGifts()[0]}"><span class="gbox">${isJack(readyGifts()[0]) ? '💎' : '🎁'}</span><span class="gtx"><b>มีกล่องรางวัลกล่องที่ ${readyGifts()[0]} รอเปิด!</b><small>แตะเพื่อเปิดเลย</small></span></button>` : ''}<h2>${msg}</h2><p class="sub" style="margin:0 0 4px">${sub2}</p><p class="sub" style="margin:0">${esc(sess.title)} · ใช้เวลา ${Math.floor(secs / 60)} นาที ${secs % 60} วินาที</p><div class="lvbar"><span>Lv.${lv.L} ${titleOf(lv.L)}</span><div class="bar"><i style="width:${pct(lv.into, lv.need)}%"></i></div><span>อีก ${lv.need - lv.into} ⭐ ถึง Lv.${lv.L + 1}</span></div></section>
    ${sess.mission ? missionResultHTML() : ''}<div style="display:grid;gap:10px;margin-top:14px">${wrong.length ? `<button class="cta" data-act="retryWrong">สู้ใหม่! ฝึกข้อที่ผิดอีกครั้ง (${wrong.length} ข้อ)</button>` : ''}<button class="ghost" style="margin:0" data-act="nav" data-v="home">กลับหน้าหลัก</button></div>
    <p class="sec">เฉลยทุกข้อ</p>${rv}</div>`; }
function missionResultHTML(){ const m = S.missions[sess.mission.d]; if (!m) return ''; const next = m.topics.findIndex(t => !missionDone(t)); const all = next < 0;
  return `<section class="card mdone ${all ? 'all' : ''}">${all ? `<div class="mbig">🏆</div><h2>ภารกิจวันนี้สำเร็จ!${sess.missionBonus ? ' +50 ⭐ โบนัส' : ''}</h2><p class="sub" style="margin:0 0 10px">บันทึกการเรียนและผลสอบขึ้นที่หน้า 👪 ผู้ปกครองแล้ว · กดปุ่มด้านล่างแล้วเลือกแชตของผู้ปกครองเพื่อส่งรายงาน</p>${lineBtn(sess.mission.d, true)}` : `<h2>✅ ภารกิจที่ ${sess.mission.k + 1} เสร็จแล้ว</h2><p class="sub">เหลืออีก ${m.topics.filter(t => !missionDone(t)).length} หัวข้อ สู้ต่อเลย!</p><button class="cta alt" data-act="startMission" data-v="${next}">ไปภารกิจที่ ${next + 1} ▶</button>`}</section>`; }
function missionHTML(){ const m = missionToday(); const done = m.topics.filter(missionDone).length; const all = done === m.topics.length; const est = m.topics.length * (5 + (m.n || S.missionN) * 1.2);
  return `<section class="card mission ${all ? 'all' : ''}"><div class="mhead"><h2>🗺️ ภารกิจวันนี้</h2><span class="tag y">ป.${m.grade} · ~${Math.round(est)} นาที</span></div>
    <p class="sub">${all ? `สำเร็จครบ ${done}/${m.topics.length} หัวข้อแล้ว เก่งมาก${NAME}! 🎉 ส่งรายงานให้ผู้ปกครองได้เลย` : `อ่านสรุปแล้วทำข้อสอบหัวข้อละ ${m.n || S.missionN} ข้อ · ทำครบรับโบนัส +50 ⭐`}</p>
    ${m.topics.map((t, k) => { const sb = SUBJ.find(x => x.id === t.s); const ch = QB.chapters(t.g, t.s)[t.c]; const dn = missionDone(t);
      return `<div class="mtopic sj-${t.s} ${dn ? 'done' : ''}"><span class="mno">${dn ? '✓' : k + 1}</span><div class="mtx"><b>${esc(ch.name)}</b><span>${sb.icon} ${sb.full} ป.${t.g}</span><div class="steps"><span class="${t.clip ? 'ok' : ''}">🎬 คลิป</span><span class="${t.read ? 'ok' : ''}">📖 อ่านสรุป</span><span class="${dn ? 'ok' : ''}">✏️ ${dn ? `ถูก ${t.quiz.ok}/${t.quiz.n}` : `${m.n || S.missionN} ข้อ`}</span></div></div><button class="mgo" data-act="startMission" data-v="${k}">${dn ? 'อีกรอบ' : 'เริ่ม ▶'}</button></div>`; }).join('')}${all ? lineBtn(today(), false) : ''}</section>`; }
function parentHTML(){ const days = [...new Set(S.logs.map(l => l.d).concat(Object.keys(S.missions)))].sort().reverse().slice(0, 14);
  const opt = (arr, cur, act, lab) => `<div class="counts" style="grid-template-columns:repeat(${arr.length},minmax(0,1fr))">${arr.map(n => `<button class="cnt ${n === cur ? 'on' : ''}" data-act="${act}" data-v="${n}">${lab(n)}</button>`).join('')}</div>`;
  const week = S.logs.filter(l => (Date.now() - l.t) < 7 * 864e5); const wt = week.reduce((a, l) => a + l.secs + l.ls, 0), wn = week.reduce((a, l) => a + l.n, 0), wo = week.reduce((a, l) => a + l.ok, 0);
  const tm = S.missions[today()]; const canReroll = !tm || !tm.topics.some(t => t.read || t.quiz);
  return `<div class="wrap" style="padding-top:18px"><h2 class="kn" style="font-size:26px;margin:0 0 4px">👪 บันทึกสำหรับผู้ปกครอง</h2><p class="sub">บันทึกการเรียนและการทำข้อสอบของ${NAME} ทุกครั้งที่ทำเสร็จ ซิงก์ทุกเครื่องที่ล็อกอินบัญชีเดียวกัน</p>
    <div class="kpis"><div class="kpi"><b>${fmtMin(wt)}</b><span>เวลาเรียน 7 วัน</span></div><div class="kpi"><b>${wn}</b><span>ข้อที่ทำ 7 วัน</span></div><div class="kpi"><b>${pct(wo, wn)}%</b><span>ตอบถูก</span></div></div>
    ${days.length ? days.map(d => { const L = S.logs.filter(l => l.d === d); const m = S.missions[d]; const tot = L.reduce((a, l) => a + l.secs + l.ls, 0), n = L.reduce((a, l) => a + l.n, 0), ok = L.reduce((a, l) => a + l.ok, 0);
      return `<section class="card plog"><div class="phead"><b>${thDate(d)}</b>${m ? `<span class="tag ${m.topics.every(missionDone) ? '' : 'y'}">🗺️ ภารกิจ ${m.topics.filter(missionDone).length}/${m.topics.length}</span>` : ''}</div>
        <div class="pst"><span>⏱ ${fmtMin(tot)}</span><span>✏️ ${n} ข้อ</span><span>✅ ${pct(ok, n)}%</span></div>
        ${L.map(l => `<details class="rv"><summary><span class="mk ${pct(l.ok, l.n) >= 70 ? 'ok' : 'no'}">${pct(l.ok, l.n)}%</span><span>${l.ms ? '🗺️ ' : ''}${esc(l.refs.slice(0, 2).map(r => { const x = refName(r); return (x.sb ? x.sb.icon + ' ' : '') + x.ch; }).join(' · '))}${l.refs.length > 2 ? ' …' : ''}</span></summary><div class="body"><p>${l.vid ? '🎬 ดูคลิปสอน · ' : ''}${l.ls ? `📖 อ่านสรุป ${fmtMin(l.ls)} · ` : ''}✏️ ทำ ${l.n}${l.of > l.n ? '/' + l.of : ''} ข้อ ถูก ${l.ok} · ⏱ ${fmtMin(l.secs)} · ⭐ +${l.pts}</p>${l.wrong.length ? `<p><b>ข้อที่ผิด ${l.wrong.length} ข้อ</b></p>${l.wrong.slice(0, 8).map(id => { const q = byId(id); return q ? `<p>• ${plainShort(q.q)} → <strong>${q.choices[q.ans]}</strong></p>` : ''; }).join('')}` : '<p>ถูกทุกข้อ 🎉</p>'}</div></details>`).join('') || '<p class="sub">ยังไม่ได้ทำแบบฝึกหัด</p>'}
        ${lineBtn(d, false)}<button class="ghost" style="margin-top:8px" data-act="copyReport" data-v="${d}">📋 คัดลอกรายงาน</button>${copyBox && copyBox.d === d ? `<textarea class="copybox" readonly>${esc(copyBox.txt)}</textarea><p class="sub">คัดลอกอัตโนมัติไม่ได้ กดค้างที่ข้อความด้านบนเพื่อคัดลอกเอง</p>` : ''}</section>`; }).join('') : `<div class="card empty"><div class="em">📭</div><p>ยังไม่มีบันทึก เมื่อ${NAME}ทำแบบฝึกหัดเสร็จ บันทึกจะมาแสดงที่นี่</p></div>`}
    ${typeof parentGiftHTML === 'function' ? parentGiftHTML() : ''}<p class="sec">🎬 เลือกคลิปสอนเอง (ไม่บังคับ)</p><section class="card" style="padding:16px"><p class="sub" style="margin-top:0">ปกติปุ่มคลิปจะเปิดหน้าค้นหาใน YouTube ให้ ถ้าผู้ปกครองเจอคลิปที่ดี วางลิงก์ไว้ได้ แล้วครั้งต่อไปที่บทนี้ขึ้นมา ปุ่มจะเปิดคลิปนั้นทันที</p>
      <form id="clipform" data-act-form="saveClips">${(S.missions[today()] ? S.missions[today()].topics : []).map(t => { const sb = SUBJ.find(x => x.id === t.s); const ch = QB.chapters(t.g, t.s)[t.c]; const k = `${t.g}-${t.s}-${t.c}`; const cl = clipFor(t.g, t.s, t.c);
        return `<label class="cliplab" for="clip-${k}">${sb.icon} ${esc(ch.name)} (ป.${t.g})</label><input class="clipin" id="clip-${k}" data-k="${k}" type="url" inputmode="url" placeholder="https://www.youtube.com/watch?v=…" value="${esc(S.clips[k] || '')}"><a class="sub ytsearch" href="${esc('https://www.youtube.com/results?search_query=' + encodeURIComponent(`${ch.name} ${sb.full} ป.${t.g} สอน`))}" target="_blank" rel="noopener">ค้นหาคลิปบทนี้ใน YouTube ↗</a>`; }).join('') || '<p class="sub">ภารกิจวันนี้ยังไม่ถูกสร้าง เปิดหน้าหลักก่อน</p>'}
      <button class="cta alt" type="submit" style="margin-top:12px">บันทึกคลิป</button></form></section>
    <p class="sec">ตั้งค่าภารกิจรายวัน</p><section class="card" style="padding:16px">
      <p class="key">ระดับชั้นของหัวข้อที่สุ่ม</p>${opt(QB.GRADES, S.missionGrade, 'mGrade', n => 'ป.' + n)}
      <p class="key">จำนวนหัวข้อต่อวัน</p>${opt([1, 2], S.missionTopics, 'mTopics', n => n + ' หัวข้อ')}
      <p class="key">จำนวนข้อสอบต่อหัวข้อ</p>${opt([10, 12, 15], S.missionN, 'mN', n => n + ' ข้อ')}
      <p class="sub" style="margin:0">2 หัวข้อ × 12 ข้อ ใช้เวลาประมาณ 35–40 นาที (อ่านสรุปหัวข้อละ ~5 นาที) · การตั้งค่าใหม่มีผลกับภารกิจของวันถัดไป</p>
      ${canReroll ? `<button class="ghost" data-act="reroll">🎲 สุ่มหัวข้อของวันนี้ใหม่</button>` : ''}</section></div>`; }
const plainShort = h => esc(plain(h).replace(/\s+/g, ' ').trim().slice(0, 70)) + (plain(h).length > 70 ? '…' : '');
function reportHTML(){ let tDone = 0, tOk = 0; QB.GRADES.forEach(g => SUBJ.forEach(s => { const st = subjStat(g, s.id); tDone += st.done; tOk += st.ok; }));
  const grades = QB.GRADES.map(g => `<button class="pill ${g === S.grade ? 'on' : ''}" data-act="grade" data-v="${g}">ป.${g}</button>`).join('');
  const rows = SUBJ.map(s => { const st = subjStat(S.grade, s.id); const open = openSubj === s.id; const acc = pct(st.ok, st.done);
    const chs = open ? QB.chapters(S.grade, s.id).map((c, i) => { const c2 = chStat(S.grade, s.id, i); const a = pct(c2.ok, c2.done); return `<div class="crow"><span>${esc(c.name)}</span><span class="v">${c2.done}/${c2.total}${c2.done ? ` · ถูก ${a}%` : ''}</span><div class="bar"><i style="width:${pct(c2.done, c2.total)}%;background:${!c2.done ? 'var(--teal)' : a >= 80 ? 'var(--good)' : a >= 50 ? 'var(--teal)' : 'var(--coral)'}"></i></div></div>`; }).join('') : '';
    return `<button class="srow" data-act="openSubj" data-v="${s.id}" aria-expanded="${open}"><span class="em">${s.icon}</span><span class="mid"><span class="nm">${s.full}</span><div class="bar" style="margin-top:6px"><i style="width:${pct(st.done, st.total)}%"></i></div><span class="sub" style="font-size:13.5px">ทำแล้ว ${st.done} ข้อ</span></span><span class="pc" style="color:${!st.done ? 'var(--muted)' : acc >= 80 ? 'var(--good)' : acc >= 50 ? 'var(--tealD)' : 'var(--coral)'}">${st.done ? acc + '%' : '—'}</span></button>${open ? `<div class="card" style="padding:8px 14px;margin:-4px 0 12px">${chs}</div>` : ''}`; }).join('');
  return `<div class="wrap" style="padding-top:18px"><h2 class="kn" style="font-size:26px;margin:0 0 12px">📊 ความก้าวหน้าของ${NAME}</h2>
    <div class="kpis"><div class="kpi"><b>${tDone.toLocaleString()}</b><span>ข้อที่ทำแล้ว</span></div><div class="kpi"><b>${pct(tOk, tDone)}%</b><span>ตอบถูก</span></div><div class="kpi"><b>${streak()}</b><span>วันติดต่อกัน</span></div></div>
    <div class="pills">${grades}</div>${rows}<p class="sub">แตะที่วิชาเพื่อดูรายบท · บทที่ถูกน้อยกว่า 50% เป็นสีส้ม ควรฝึกซ้ำ</p></div>`; }
function reviewHTML(){ const w = wrongList(); const by = {}; w.forEach(q => { const k = q.id.split('-').slice(0, 2).join('-'); (by[k] = by[k] || []).push(q); });
  if (!w.length) return `<div class="wrap" style="padding-top:18px"><h2 class="kn" style="font-size:26px;margin:0 0 12px">🔁 ทบทวนข้อผิด</h2><div class="card empty"><div class="em">🌟</div><p>เยี่ยมมาก น้องภูมิไม่มีข้อผิดค้างอยู่เลย!<br>ข้อไหนที่ตอบผิด จะมารวมไว้ที่นี่ให้สู้ใหม่</p><button class="cta" data-act="nav" data-v="home">ไปฝึกโจทย์</button></div></div>`;
  return `<div class="wrap" style="padding-top:18px"><h2 class="kn" style="font-size:26px;margin:0 0 6px">🔁 ทบทวนข้อผิด</h2><p class="sub">ข้อที่ตอบผิดครั้งล่าสุด ${w.length} ข้อ — ตอบถูกเมื่อไรจะหายไปจากรายการเอง สู้ ๆ นะน้องภูมิ!</p>
    <button class="cta" data-act="reviewAll">สู้ใหม่! ฝึกข้อผิดล่าสุด ${Math.min(20, w.length)} ข้อ</button>
    ${Object.entries(by).map(([k, list]) => { const [g, s] = k.split('-'); const sb = SUBJ.find(x => x.id === s); return `<p class="sec">${sb.icon} ${sb.full} ป.${g} · ${list.length} ข้อ</p>${list.slice(0, 15).map(q => `<details class="rv"><summary><span class="mk no">✕</span><span>ข้อ ${q.no} · ${plainShort(q.q)}</span></summary><div class="body"><p>คำตอบที่ถูก: <strong>${q.choices[q.ans]}</strong></p>${q.ex ? `<p>${esc(q.ex)}</p>` : ''}</div></details>`).join('')}`; }).join('')}</div>`; }
function goalHTML(){ const t = S.days[today()] || 0; const p = Math.min(100, pct(t, S.goal)); const cells = []; const d = new Date(); d.setDate(d.getDate() - 27);
  for (let i = 0; i < 28; i++) { const k = dstr(d); const v = S.days[k] || 0; const l = !v ? '' : v >= S.goal ? 'l3' : v >= S.goal / 2 ? 'l2' : 'l1'; cells.push(`<div class="day ${l} ${k === today() ? 't' : ''}" title="${k}: ${v} ข้อ">${d.getDate()}</div>`); d.setDate(d.getDate() + 1); }
  return `<div class="wrap" style="padding-top:18px"><h2 class="kn" style="font-size:26px;margin:0 0 12px">🎯 เป้าหมายรายวัน</h2>
    <section class="card score"><div class="ring" style="--p:${p}"><div>${t}<small>จาก ${S.goal} ข้อวันนี้</small></div></div><h2>${t >= S.goal ? `ครบเป้าวันนี้แล้ว เก่งมาก${NAME}! 🎉` : t ? `อีก ${S.goal - t} ข้อจะครบเป้า สู้ ๆ นะ!` : `วันนี้ยังไม่ได้เริ่ม มาฝึกกันเถอะ${NAME}!`}</h2><p class="sub" style="margin:0">ฝึกต่อเนื่อง 🔥 ${streak()} วัน</p></section>
    <p class="sec">ตั้งเป้าจำนวนข้อต่อวัน</p><div class="counts" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[10, 20, 30, 50].map(n => `<button class="cnt ${n === S.goal ? 'on' : ''}" data-act="goal" data-v="${n}">${n}</button>`).join('')}</div>
    <p class="sec">28 วันที่ผ่านมา</p><div class="card" style="padding:14px"><div class="days">${cells.join('')}</div><p class="sub" style="margin:10px 0 0;font-size:14px">สีเข้มขึ้นเมื่อทำได้ใกล้หรือเกินเป้า · กรอบสีส้มคือวันนี้</p></div>
    <p class="sec">เสียงพูดชมและอ่านโจทย์</p><button class="ghost" style="margin-top:0" data-act="testVoice">🔊 ทดสอบเสียงภาษาไทย</button>${voicePickHTML()}${voiceInfo ? `<div class="explain ${voiceInfo.ok ? 'ok' : 'no'}" style="margin-top:10px">${esc(voiceInfo.msg)}</div>` : ''}
    <p class="sec">ข้อมูลการฝึก</p><p class="sub" id="synctext">${esc(syncText())}</p>${famHTML()}
    ${confirmReset ? `<div class="confirm"><b>ล้างประวัติการฝึกทั้งหมด?</b><br>คะแนน ข้อผิด และสถิติรายวันจะหายไป ย้อนกลับไม่ได้<div class="btns"><button class="ghost" style="margin:0" data-act="resetNo">ยกเลิก</button><button class="cta" style="background:var(--bad)" data-act="resetYes">ล้างข้อมูล</button></div></div>` : `<button class="ghost danger" data-act="reset">ล้างประวัติการฝึก</button>`}</div>`; }

let famBox = null;
function famHTML(){ const fb = fbReady(); const code = famCode(); let h = '';
  if (fb) { h += `<div class="card famcard"><h3>👨‍👩‍👦 ซิงก์ข้ามเครื่องด้วยรหัสครอบครัว</h3>`;
    if (code) h += `<p class="sub">รหัสของเครื่องนี้</p><div class="famcode">${esc(code)}</div><p class="sub">ใส่รหัสเดียวกันนี้ในคอม แท็บเล็ต และมือถือของน้องภูมิ ทุกเครื่องจะเห็นคะแนน สถิติ กล่องรางวัล และป้อมในเกมชุดเดียวกัน · เก็บรหัสไว้เป็นความลับ</p><button class="ghost" data-act="famCopy">📋 คัดลอกรหัส</button><button class="ghost" data-act="famLeave">ออกจากรหัสนี้ (เครื่องนี้ไม่ซิงก์)</button>`;
    else h += `<p class="sub">เครื่องแรก: กด "สร้างรหัสใหม่" · เครื่องถัดไป: พิมพ์รหัสเดิมแล้วกด "ใช้รหัสนี้" ข้อมูลที่ทำไว้ในเครื่องจะรวมกันอัตโนมัติ</p><button class="cta" data-act="famNew">✨ สร้างรหัสครอบครัวใหม่</button><form data-act-form="famJoin" style="margin-top:10px"><input id="famin" class="faminput" placeholder="PHUM-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters"><button class="ghost" type="submit">ใช้รหัสนี้</button></form>`;
    h += `</div>`; }
  h += `<details class="card famcard"><summary>📦 ย้ายหรือสำรองข้อมูล${fb ? ' (ย้ายจากลิงก์ claude.ai มาเว็บนี้)' : ' (ย้ายไปเว็บ GitHub)'}</summary>
    <p class="sub">1) ในแอปเครื่องเดิมกด "คัดลอกข้อมูล" 2) มาที่แอปอีกที่ วางในช่องด้านล่างแล้วกด "นำเข้า" — ข้อมูลจะรวมกัน ไม่ลบของเดิม</p>
    <button class="ghost" data-act="dataCopy">📋 คัดลอกข้อมูลของเครื่องนี้</button>${famBox ? `<textarea class="copybox" readonly>${esc(famBox)}</textarea><p class="sub">คัดลอกข้อความในกล่องด้วยตัวเอง</p>` : ''}
    <form data-act-form="dataImport"><textarea id="impin" class="copybox" placeholder="วางข้อมูลที่ขึ้นต้นด้วย NPHUM1: ที่นี่"></textarea><button class="cta" type="submit">📥 นำเข้าข้อมูล</button></form></details>`;
  return h; }
const FAM_ACT = {
  famNew: () => { setFamily(newFamCode()); toast('สร้างรหัสครอบครัวแล้ว'); render(); },
  famJoin: () => { const el = document.getElementById('famin'); const v = (el && el.value || '').toUpperCase().replace(/\s+/g, ''); if (!/^PHUM-[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(v)) { toast('รหัสไม่ถูกต้อง ตัวอย่าง PHUM-AB2CD-EF3GH'); return; } setFamily(v); toast('เชื่อมรหัสครอบครัวแล้ว กำลังรวมข้อมูล…'); render(); },
  famLeave: () => { setFamily(''); toast('เครื่องนี้หยุดซิงก์แล้ว ข้อมูลยังอยู่ในเครื่อง'); render(); },
  famCopy: async () => { try { await navigator.clipboard.writeText(famCode()); toast('คัดลอกรหัสแล้ว'); } catch (e) { toast(famCode()); } },
  dataCopy: async () => { const t = exportData(); try { await navigator.clipboard.writeText(t); famBox = null; toast('คัดลอกข้อมูลแล้ว ไปวางในแอปอีกที่ได้เลย'); } catch (e) { famBox = t; } render(); },
  dataImport: () => { const el = document.getElementById('impin'); if (importData(el && el.value)) { toast('นำเข้าข้อมูลเรียบร้อย 🎉'); render(); } else toast('ข้อมูลไม่ถูกต้อง ต้องขึ้นต้นด้วย NPHUM1:'); }
};
/* ---------- must review (read summary or watch clip) at least 5 minutes before exercises ---------- */
const STUDY_SECS = 300;
const studyKey = ([g, s2, c]) => `${g}-${s2}-${c}`;
function studiedToday(p){ const d = (S.studied || {})[today()] || {}; return p.refs.every(r => d[studyKey(r)]); }
function studySecs(p){ const now = Date.now(); let away = p.away || 0; if (p.hidAt && !p.clip) away += now - p.hidAt; return Math.max(0, Math.round((now - p.t0 - away) / 1000)); }
function studyLeft(p){ return studiedToday(p) ? 0 : Math.max(0, STUDY_SECS - studySecs(p)); }
function markStudied(p){ const t = today(); S.studied = S.studied || {}; for (const d of Object.keys(S.studied)) if (d !== t) delete S.studied[d]; const o = S.studied[t] = S.studied[t] || {}; p.refs.forEach(r => o[studyKey(r)] = 1); save(); }
const mmss = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
document.addEventListener('visibilitychange', () => { const p = pending; if (!p || view !== 'lesson') return; if (document.hidden) p.hidAt = Date.now(); else if (p.hidAt) { if (!p.clip) p.away += Date.now() - p.hidAt; p.hidAt = 0; studyTick(); } });
function studyGateHTML(p){ const left = studyLeft(p); const done = STUDY_SECS - left; const pc = Math.round(done / STUDY_SECS * 100);
  if (!left) return `<div class="studygate ok" id="studygate"><b>✅ ทบทวนครบแล้ว เก่งมาก${NAME}!</b><span>พร้อมลุยแบบฝึกหัดแล้ว</span></div>`;
  return `<div class="studygate ${p.warn ? 'warn' : ''}" id="studygate">${p.warn ? `<b>⚠️ ${NAME} ทบทวนความรู้ก่อนทำแบบฝึกหัดนะ</b><span>อ่านสรุปหรือดูคลิปให้ครบ 5 นาทีก่อน แล้วจะทำได้ดีขึ้นแน่นอน 💪</span>` : `<b>⏳ ทบทวนความรู้ก่อน 5 นาที</b><span>อ่านสรุปด้านบน หรือดูคลิปสอนใน YouTube</span>`}
    <div class="sgbar"><i style="width:${pc}%"></i></div><span class="sgleft">ทบทวนแล้ว ${mmss(done)} · อีก <b>${mmss(left)}</b> นาที จึงเริ่มทำแบบฝึกหัดได้</span></div>`; }
function studyTick(){ const p = pending; if (!p || view !== 'lesson') return; const left = studyLeft(p); const g = document.getElementById('studygate'); if (!left && !studiedToday(p)) markStudied(p);
  if (g) g.outerHTML = studyGateHTML(p); const btn = document.getElementById('beginbtn'); if (btn) { btn.classList.toggle('locked', !!left); btn.textContent = left ? `🔒 เริ่มทำแบบฝึกหัดได้ในอีก ${mmss(left)}` : `เข้าใจแล้ว เริ่มทำแบบฝึกหัด ${p.items.length} ข้อ 🚀`; } }
let clipEdit = null;
function clipFormHTML(k){ return `<form class="clipform1" novalidate data-act-form="saveClip1" data-k="${k}"><input class="clipin1" type="url" inputmode="url" placeholder="วางลิงก์ YouTube เช่น https://youtu.be/…" value="${esc(S.clips[k] || '')}" aria-label="ลิงก์คลิป YouTube"><button class="cta sm" type="submit">บันทึกคลิป</button></form>`; }
function lessonViewHTML(){ const p = pending; const sb = SUBJ.find(x => x.id === p.refs[0][1]); const many = p.refs.length > 3;
  const clips = p.refs.slice(0, 3).map(([g, s2, c]) => { const cl = clipFor(g, s2, c); const ch = QB.chapters(g, s2)[c]; const emb = cl.own && ytEmbed(cl.url);
    if (emb) return `<div class="clipcardx"><div class="vhead"><span class="play sm">▶</span><span class="vt"><b>${esc(ch.name)}</b>${cl.def ? `<small>${esc(cl.ch)} · ${esc(cl.label)} · ${esc(cl.len)} นาที</small>` : ''}</span>${p.clip ? '<span class="seen">ดูแล้ว ✓</span>' : ''}</div>
      <div class="vidwrap"><iframe id="yt-${cl.key}" src="${esc(emb)}" title="${esc(ch.name)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
      <div class="vfoot"><a class="sub" href="${esc(cl.url)}" target="_blank" rel="noopener" data-act="clipOpened">คลิปไม่ขึ้น? เปิดใน YouTube ↗</a><button class="link" data-act="clipChange" data-v="${cl.key}">เปลี่ยนคลิป</button></div>
      ${clipEdit === cl.key ? clipFormHTML(cl.key) : ''}</div>`;
    return `<a class="clipcard" href="${esc(cl.url)}" target="_blank" rel="noopener" data-act="clipOpened"><span class="play">▶</span><span class="ctx"><b>${esc(ch.name)}</b><span>${cl.own ? 'คลิปที่ผู้ปกครองเลือกไว้' : 'เปิด YouTube ค้นหาคลิปสอนบทนี้ · เลือกคลิปที่ยาวไม่เกิน 10 นาที'}</span></span>${p.clip ? '<span class="seen">ดูแล้ว ✓</span>' : ''}</a>
      ${cl.own ? '' : `<details class="clippaste" ${clipEdit === cl.key ? 'open' : ''}><summary>📌 เจอคลิปที่ใช่แล้ว? วางลิงก์ไว้ดูในแอปครั้งต่อไป</summary>${clipFormHTML(cl.key)}</details>`}`; }).join('');
  return `<div class="wrap" style="padding-top:16px"><section class="card clipbox"><div class="stepn">ขั้นที่ 1</div><h2>🎬 ดูคลิปสอนก่อน (ไม่เกิน 10 นาที)</h2>${clips}<p class="sub" style="margin:8px 0 0">${p.refs.slice(0, 3).every(([g, s2, c]) => ytEmbed(clipFor(g, s2, c).url)) ? 'ดูคลิปได้ในแอปเลย ดูจบแล้วเลื่อนลงไปอ่านสรุปต่อนะ' : 'ดูจบแล้วกลับมาที่แอปนี้ เพื่ออ่านสรุปและทำแบบฝึกหัดต่อ'}</p></section>
    <section class="card lhero" style="margin-top:14px"><div class="stepn">ขั้นที่ 2</div><div class="lbig">📖</div><h2>อ่านสรุปก่อนนะ ${NAME}</h2><p class="sub" style="margin:0">${sb.icon} ${esc(p.title)} · ${p.refs.length} บท · ${p.items.length} ข้อ<br>${studyLeft(p) ? 'ทบทวนอย่างน้อย 5 นาที (อ่านสรุปหรือดูคลิป) แล้วไปลุยโจทย์กัน!' : 'วันนี้ทบทวนบทนี้ครบแล้ว อ่านซ้ำอีกนิดก็ได้นะ'}</p></section>
    <div style="margin-top:14px">${p.refs.map(([g, s2, c], k) => lessonCard(g, s2, c, !many || k === 0)).join('')}</div>
    ${many ? '<p class="sub" style="text-align:center">แตะชื่อบทเพื่อเปิดอ่านสรุปบทอื่น ๆ</p>' : ''}
    <div style="display:grid;gap:10px;margin:16px 0 8px"><div class="stepn" style="text-align:center">ขั้นที่ 3</div>${studyGateHTML(p)}<button class="cta ${studyLeft(p) ? 'locked' : ''}" id="beginbtn" data-act="beginPending">${studyLeft(p) ? `🔒 เริ่มทำแบบฝึกหัดได้ในอีก ${mmss(studyLeft(p))}` : `เข้าใจแล้ว เริ่มทำแบบฝึกหัด ${p.items.length} ข้อ 🚀`}</button><button class="link" data-act="nav" data-v="home">← กลับไปเลือกบท</button></div></div>`; }
/* ---------- render ---------- */
function render(){ clearInterval(timerId); setTimeout(renderSync, 0); if (view === 'td' && document.getElementById('tdcv')) { tdUI(); return; }
  document.querySelectorAll('nav.bot button').forEach(b => b.classList.toggle('on', b.dataset.v === (['quiz', 'result', 'lesson', 'gift', 'td'].includes(view) ? 'home' : view)));
  
  app.innerHTML = view === 'lesson' && pending ? lessonViewHTML() : view === 'home' ? homeHTML() : view === 'quiz' ? quizHTML() : view === 'result' ? resultHTML() : view === 'report' ? reportHTML() : view === 'review' ? reviewHTML() : view === 'parent' ? parentHTML() : view === 'gift' ? giftHTML() : view === 'td' ? tdHTML() : goalHTML();
  if (view === 'td') tdInit();
  if (view === 'lesson' && pending) timerId = setInterval(studyTick, 1000);
  if (view === 'quiz') { const tick = () => { const el = document.getElementById('timer'); if (!el) return; const s = Math.floor((Date.now() - sess.start) / 1000); el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }; tick(); timerId = setInterval(tick, 1000); } }
let toastT; function toast(m){ let el = document.querySelector('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = m; clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 2600); }

/* ---------- actions ---------- */
const ACT = {
  nav: v => { stopSpeak(); if (view === 'quiz' && v !== 'home') sess = null; view = v; confirmReset = false; render(); window.scrollTo(0, 0); },
  grade: v => { S.grade = +v; save(); render(); },
  subj: v => { S.subj = v; save(); render(); },
  tab: v => { S.tab = v; save(); render(); },
  mode: v => { S.mode = v; save(); render(); },
  count: v => { S.count = +v; save(); render(); },
  examN: v => { S.examN = +v; save(); render(); },
  toggleCh: v => { const k = K(); const a = S.pick[k] || []; const i = +v; S.pick[k] = a.includes(i) ? a.filter(x => x !== i) : a.concat(i).sort((x, y) => x - y); save(); render(); },
  startAuto: () => practice(autoChapters()),
  startManual: () => practice(S.pick[K()] || []),
  startExam: v => exam(+v),
  mock: v => mockExam(v),
  mockN: v => { S.mockN = +v; save(); render(); },
  seq: () => sequential(),
  answer: v => { const i = +v; const q = sess.items[sess.i]; if (sess.mode === 'exam') { sess.picks[sess.i] = i; render(); return; } if (sess.picks[sess.i] >= 0) return; sess.tmp = i; render(); },
  confirm: () => { const i = sess.tmp; const q = sess.items[sess.i]; if (!(i >= 0) || sess.picks[sess.i] >= 0) return; sess.tmp = -1; sess.picks[sess.i] = i; const good = i === q.ans; record(q, good); stopSpeak();
    if (good) { sess.run++; sess.best = Math.max(sess.best, sess.run); sess.msgs[sess.i] = { t: pickMsg(PRAISE), c: COMBO[sess.run] || '' }; } else { sess.run = 0; sess.msgs[sess.i] = { t: pickMsg(CHEER) }; }
    const pts = good ? ptsFor(q, sess.run) : 2; sess.pts[sess.i] = pts; sess.score += pts; const gb0 = boxesEarned(); const up = addXP(pts); if (boxesEarned() > gb0) sess.msgs[sess.i].gift = boxesEarned(); if (up) { sess.levelUp = up; sess.msgs[sess.i].lu = up; }
    render(); sayShort(sess.msgs[sess.i].t); const e = document.querySelector('.explain'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); },
  next: () => { stopSpeak(); sess.tmp = -1; if (sess.i < sess.items.length - 1) { sess.i++; render(); window.scrollTo(0, 0); return; }
    if (sess.mode === 'exam') { let run = 0, tot = 0; sess.items.forEach((q, i) => { const g2 = sess.picks[i] === q.ans; record(q, g2); run = g2 ? run + 1 : 0; sess.best = Math.max(sess.best, run); const p2 = g2 ? ptsFor(q, run) : 2; sess.pts[i] = p2; tot += p2; }); sess.score = tot; const up = addXP(tot); if (up) sess.levelUp = up; } sess.end = Date.now(); sess.done = true; finishMissionPart(); logSession(); view = 'result'; render(); window.scrollTo(0, 0); const sc = sess.items.filter((q, i) => sess.picks[i] === q.ans).length; sayShort(sc === sess.items.length ? `สุดยอดเลย ${NAME} ถูกทุกข้อ` : `เก่งมาก ${NAME} ได้ ${sc} คะแนน จาก ${sess.items.length} ข้อ`); },
  prev: () => { sess.tmp = -1; if (sess.i > 0) { sess.i--; render(); } },
  quit: () => { stopSpeak(); const answered = sess.picks.filter(p => p >= 0).length; if (answered && sess.mode !== 'exam') { sess.end = Date.now(); sess.items = sess.items.slice(0, answered); sess.picks = sess.picks.slice(0, answered); finishMissionPart(); logSession(); view = 'result'; } else if (answered) { sess.end = Date.now(); logSession(); sess = null; view = 'home'; } else { sess = null; view = 'home'; } render(); window.scrollTo(0, 0); },
  speak: () => speak(),
  startMission: v => startMission(+v),
  copyReport: v => copyReport(v),
  clipOpened: () => { if (!pending) return; pending.clip = 1; if (pending.mission) { const m = S.missions[pending.mission.d]; const t = m && m.topics[pending.mission.k]; if (t && !t.clip) { t.clip = 1; save(); markDirty('logs'); } } setTimeout(render, 500); },
  saveClip1: (k, f) => { const v = (f.querySelector('input').value || '').trim(); if (!k) return;
    if (!v) { delete S.clips[k]; } else if (!ytId(v)) { toast('ลิงก์นี้ยังไม่ใช่ลิงก์คลิป YouTube ลองกด "แชร์" ใต้คลิป แล้ว "คัดลอกลิงก์" นะ'); return; } else S.clips[k] = v;
    clipEdit = null; save(); markDirty('logs'); toast(v ? '🎬 บันทึกคลิปแล้ว ดูในแอปได้เลย (ทุกเครื่อง)' : 'ลบคลิปของบทนี้แล้ว'); render(); },
  clipChange: k => { clipEdit = clipEdit === k ? null : k; render(); },
  saveClips: () => { let bad = 0; document.querySelectorAll('input.clipin').forEach(inp => { const v = inp.value.trim(); if (!v) { delete S.clips[inp.dataset.k]; return; } if (ytOK(v)) S.clips[inp.dataset.k] = v; else bad++; }); save(); markDirty('logs'); toast(bad ? `บันทึกแล้ว แต่มี ${bad} ลิงก์ที่ไม่ใช่ลิงก์ YouTube` : 'บันทึกคลิปแล้ว'); render(); },
  lineSent: v => { const m = S.missions[v]; if (m) { m.sent = Date.now(); save(); markDirty('logs'); setTimeout(render, 400); } },
  mGrade: v => { S.missionGrade = +v; save(); markDirty('logs'); render(); },
  mTopics: v => { S.missionTopics = +v; save(); markDirty('logs'); render(); },
  mN: v => { S.missionN = +v; save(); markDirty('logs'); render(); },
  reroll: () => { const d = today(); const m = S.missions[d]; if (m && m.topics.some(t => t.read || t.quiz)) return; delete S.missions[d]; const nm = makeMission(d + '#' + Date.now()); nm.created = Date.now(); S.missions[d] = nm; save(); markDirty('logs'); toast('สุ่มหัวข้อใหม่แล้ว'); render(); },
  testVoice: () => testVoice(),
  peekLesson: () => { sess.showL = !sess.showL; render(); if (sess.showL) window.scrollTo(0, 0); },
  beginPending: v => { const p0 = pending; if (p0 && studyLeft(p0)) { p0.warn = 1; studyTick(); toast(`ทบทวนความรู้ก่อนทำแบบฝึกหัดนะ อีก ${mmss(studyLeft(p0))} นาที`); sayShort(`${NAME} ทบทวนความรู้ก่อนทำแบบฝึกหัดนะ อ่านสรุปหรือดูคลิปให้ครบห้านาทีก่อน`); const g = document.getElementById('studygate'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const p = pending; pending = null; if (!p) return; startSession(p.mode, p.items, p.title); if (sess) { sess.clip = p.clip ? 1 : 0; sess.lessonSecs = v === 'skip' ? 0 : Math.min(3600, Math.round((Date.now() - p.t0) / 1000)); if (p.mission) { sess.mission = p.mission; const m = S.missions[p.mission.d]; if (m && m.topics[p.mission.k] && v !== 'skip') { m.topics[p.mission.k].read = 1; save(); markDirty('logs'); } } } },
  voice: () => { S.voice = !S.voice; save(); if (!S.voice) stopSpeak(); render(); },
  retryWrong: () => { const w = sess.items.filter((q, i) => sess.picks[i] !== q.ans); goLesson({ mode: 'practice', items: w, title: 'ฝึกข้อที่ผิดอีกครั้ง' }); },
  reviewAll: () => goLesson({ mode: 'practice', items: wrongList().slice(0, 20), title: 'ทบทวนข้อผิด' }),
  openSubj: v => { openSubj = openSubj === v ? null : v; render(); },
  goal: v => { S.goal = +v; save(); markDirty('meta'); render(); },
  reset: () => { confirmReset = true; render(); },
  resetNo: () => { confirmReset = false; render(); },
  resetYes: () => { const groups = new Set(Object.keys(S.ans).map(groupKey)); S.ans = {}; S.dayDev = {}; S.xpDev = {}; S.logs = []; S.missions = {}; S.gifts = {}; S.spentDev = {}; S.td = { tw: [], wave: 1, best: 0, t: Date.now() }; markDirty('td'); recomputeDays(); S.pick = {}; S.resetAt = Date.now(); save(); QB.GRADES.forEach(g => SUBJ.forEach(x => groups.add('a-' + g + '-' + x.id))); groups.forEach(markDirty); markDirty('meta'); markDirty('logs'); confirmReset = false; toast('ล้างประวัติเรียบร้อยแล้ว'); render(); }
};
document.addEventListener('submit', e => { const f = e.target.closest('[data-act-form]'); if (!f) return; e.preventDefault(); const fn = ACT[f.dataset.actForm]; if (fn) fn(f.dataset.k, f); });
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const f = ACT[b.dataset.act]; if (f) f(b.dataset.v, b); });

/* ---------- boot (keeps an open quiz across live updates) ---------- */
Object.assign(ACT, FAM_ACT, VOICE_ACT);
startSync();
window.claude?.hot?.snapshot?.(() => ({ view, sess: sess ? { mode: sess.mode, title: sess.title, ids: sess.ids, i: sess.i, picks: sess.picks, msgs: sess.msgs, pts: sess.pts, score: sess.score, levelUp: sess.levelUp, run: sess.run, best: sess.best, start: sess.start, end: sess.end || 0 } : null }));
/* ---------- กล่องสุ่มรางวัล: ทุก 2,000 แต้ม · กล่องที่ 6, 12, 18 … เป็นแจ็กพอต ---------- */
/* [id, อีโมจิ, ชื่อ, ราคาประมาณไม่เกิน (บาท), ระดับ 1=ธรรมดา 2=หายาก 3=สุดพิเศษ] — ของที่มีขายในเซเว่น */
const PRIZES = [
  ['kitkat', '🍫', 'ช็อกโกแลตคิทแคท 1 แท่ง', 25, 1],
  ['pocky', '🥢', 'ป๊อกกี้ 1 กล่อง', 25, 1],
  ['lays', '🥔', 'มันฝรั่งเลย์ 1 ห่อใหญ่', 35, 1],
  ['icecream', '🍦', 'ไอศกรีมแท่ง เลือกรสเองได้ 1 แท่ง', 40, 1],
  ['gummy', '🍬', 'เยลลี่กัมมี่ 1 ห่อ', 30, 1],
  ['milkbun', '🥛', 'นมช็อกโกแลต + ขนมปังไส้ครีม', 40, 1],
  ['kinder', '🥚', 'ไข่ช็อกโกแลตคินเดอร์จอย (มีของเล่นข้างใน)', 50, 1],
  ['oreo', '🍪', 'โอรีโอ 1 แพ็ก + นมกล่อง', 45, 1],
  ['slurpee', '🧊', 'สเลอปี้แก้วใหญ่ + ขนม 1 ชิ้น', 50, 1],
  ['car', '🚗', 'รถเหล็กของเล่น 1 คัน', 89, 2],
  ['watergun', '🔫', 'ปืนฉีดน้ำ', 79, 2],
  ['slime', '🟢', 'สไลม์ 1 กระปุก', 69, 2],
  ['cards', '🃏', 'การ์ดสะสม 2 ซอง', 90, 2],
  ['snack100', '🛒', 'เลือกขนมเองไม่เกิน 100 บาท', 100, 2],
  ['party', '🍿', 'ขนมชุดปาร์ตี้ 3 อย่าง', 90, 2],
  ['keychain', '🧸', 'ตุ๊กตาพวงกุญแจ', 99, 2],
  ['blocks', '🧱', 'ตัวต่อมินิ 1 กล่อง', 159, 3],
  ['snack150', '🛍️', 'ช้อปขนมเลือกเองไม่เกิน 150 บาท', 150, 3],
  ['toy200', '🎁', 'เลือกของเล่นในเซเว่นเองไม่เกิน 200 บาท', 200, 3],
  ['feast', '🍱', 'ชุดอิ่มอร่อย ข้าว + ขนม + เครื่องดื่ม', 150, 3],
];
const JACKPOT = { id: 'roblox', e: '🎮', n: 'บัตรเติมเกม Roblox', p: 300, tier: 4 };
const TIERN = { 1: 'ธรรมดา', 2: 'หายาก', 3: 'สุดพิเศษ', 4: '💎 แจ็กพอต!' };
const TIERP = { 1: 60, 2: 30, 3: 10 };
const GIFT_XP = 2000, JACK_EVERY = 6;
const isJack = n => n % JACK_EVERY === 0;
const boxesEarned = () => Math.floor(xpTotal() / GIFT_XP);
const boxList = () => { const a = []; for (let n = 1; n <= boxesEarned(); n++) a.push(n); return a; };
if (!S.gifts) S.gifts = {};
/* สุ่มแบบมีเมล็ด: ทุกเครื่องได้ของชิ้นเดียวกัน และไม่ซ้ำกับ 2 กล่องก่อนหน้า */
function prizeFor(N){ if (isJack(N)) return JACKPOT; let prev = [], pick = null;
  for (let n = 1; n <= N; n++) { if (isJack(n)) continue; const r = QB.rng(QB.hash('box:' + n + ':' + S.resetAt)); const roll = r(); const tier = roll < .6 ? 1 : roll < .9 ? 2 : 3;
    const pool = PRIZES.filter(p => p[4] === tier && !prev.includes(p[0])); pick = pool[Math.floor(r() * pool.length)]; prev = prev.concat(pick[0]).slice(-2); }
  return { id: pick[0], e: pick[1], n: pick[2], p: pick[3], tier: pick[4] }; }
const readyGifts = () => boxList().filter(n => !(S.gifts[n] && S.gifts[n].o));
const priceTxt = pz => pz.tier === 4 ? `มูลค่า ${pz.p} บาท` : `มูลค่าไม่เกิน ${pz.p} บาท`;
const fmtN = n => n.toLocaleString('th-TH');
/* ซิงก์: เก็บเวลาที่เปิดกล่อง (o) และเวลาที่ผู้ปกครองมอบของ (g) ของแต่ละกล่อง รวมจากทุกเครื่อง */
function mergeRewards(rr){ let changed = false, more = false; rr = rr || {};
  for (const [N, v] of Object.entries(rr)) { const l = S.gifts[N] || (S.gifts[N] = {}); for (const f of ['o', 'g']) if (v[f] && (!l[f] || v[f] < l[f])) { l[f] = v[f]; changed = true; } }
  for (const [N, v] of Object.entries(S.gifts)) { const r = rr[N] || {}; for (const f of ['o', 'g']) if (v[f] && r[f] !== v[f]) more = true; }
  return { changed, more }; }
function giftLineHref(N){ const pz = prizeFor(N); const txt = `🎁 ${NAME}สะสมแต้มครบ ${fmtN(N * GIFT_XP)} แต้มแล้ว! เปิดกล่องสุ่มรางวัลกล่องที่ ${N} ได้:\n${pz.e} ${pz.n} (${priceTxt(pz)})${pz.tier === 4 ? '\n💎 แจ็กพอต!' : ''}\nขอรับรางวัลด้วยนะครับ 🙏\n— ส่งจากแอปฐานลับน้องภูมิ 🧒`; return 'https://line.me/R/share?text=' + encodeURIComponent(txt); }

/* การ์ดหน้าหลัก */
function giftCardHTML(){ const x = xpTotal(), ready = readyGifts(), next = boxesEarned() + 1; let nextJ = next; while (!isJack(nextJ)) nextJ++;
  const to = next * GIFT_XP, pr = Math.max(0, Math.min(100, Math.round((x - (next - 1) * GIFT_XP) / GIFT_XP * 100)));
  const got = boxList().filter(n => S.gifts[n] && S.gifts[n].o);
  return `<section class="card giftcard"><div class="mhead"><h2>🎁 กล่องสุ่มรางวัล</h2><span class="tag y">ทุก ${fmtN(GIFT_XP)} แต้ม</span></div>
    ${ready.length ? `<button class="giftready" data-act="openGift" data-v="${ready[0]}"><span class="gbox">${isJack(ready[0]) ? '💎' : '🎁'}</span><span class="gtx"><b>กล่องที่ ${ready[0]} รอเปิดอยู่!</b><small>${ready.length > 1 ? `มีทั้งหมด ${ready.length} กล่อง · ` : ''}แตะเพื่อเปิดเลย</small></span></button>` : ''}
    <div class="gnext"><span>${isJack(next) ? '💎 แจ็กพอต' : '🎁 กล่องถัดไป'} <b>กล่องที่ ${next}</b></span><span>อีก <b>${fmtN(to - x)}</b> ⭐</span></div><div class="gbar"><i style="width:${pr}%"></i></div>
    <div class="jp"><span class="jpi">🎮</span><span><b>แจ็กพอตทุก ${JACK_EVERY} กล่อง (${fmtN(GIFT_XP * JACK_EVERY)} แต้ม)</b><small>บัตรเติมเกม Roblox 300 บาท · ${nextJ === next ? 'กล่องถัดไปเลย!' : `อีก ${fmtN(nextJ * GIFT_XP - x)} แต้ม`}</small></span></div>
    ${got.length ? `<p class="sub" style="margin:10px 0 6px">ของรางวัลที่ได้แล้ว</p><div class="gotlist">${got.map(n => { const pz = prizeFor(n), r = S.gifts[n]; return `<button class="gotchip ${r.g ? 'given' : ''}" data-act="openGift" data-v="${n}"><span>${pz.e}</span><small>กล่อง ${n}</small>${r.g ? '<i>✓</i>' : ''}</button>`; }).join('')}</div>` : ''}
    <details class="prizelist"><summary>ในกล่องมีอะไรบ้าง?</summary>${prizeTableHTML()}</details></section>`; }
function prizeTableHTML(){ return [3, 2, 1].map(t => `<p class="ptier t${t}"><b>${TIERN[t]}</b> <span>โอกาส ${TIERP[t]}%</span></p><ul class="plist">${PRIZES.filter(p => p[4] === t).map(p => `<li><span>${p[1]}</span>${esc(p[2])}<small>≤${p[3]}฿</small></li>`).join('')}</ul>`).join('') + `<p class="ptier t4"><b>${TIERN[4]}</b> <span>กล่องที่ 6, 12, 18 …</span></p><ul class="plist"><li><span>🎮</span>บัตรเติมเกม Roblox<small>300฿</small></li></ul><p class="sub" style="font-size:12px">ราคาโดยประมาณของสินค้าในเซเว่น ผู้ปกครองเปลี่ยนเป็นของที่ใกล้เคียงได้</p>`; }

/* หน้าเปิดกล่อง */
let giftL = 0, giftAnim = false;
function giftHTML(){ const N = giftL, r = S.gifts[N] || {}, pz = prizeFor(N), jp = pz.tier === 4; const more = readyGifts().filter(m => m !== N);
  if (!r.o) return `<div class="wrap giftwrap"><p class="glv">⭐ สะสมครบ ${fmtN(N * GIFT_XP)} แต้ม</p><h2 class="kn">${jp ? 'กล่องแจ็กพอต!' : `กล่องสุ่มรางวัลกล่องที่ ${N}`}</h2><p class="sub">${NAME}เก่งมาก แตะกล่องเพื่อเปิดเลย!</p>
    <button class="bigbox ${jp ? 'jp' : ''} ${giftAnim ? 'shake' : ''}" data-act="tapGift" aria-label="เปิดกล่อง"><span>${jp ? '💎' : '🎁'}</span></button><p class="tapme">${giftAnim ? 'กำลังเปิด…' : '👆 แตะกล่อง'}</p></div>`;
  return `<div class="wrap giftwrap"><div class="burst big" aria-hidden="true"><span>🎉</span><span>⭐</span><span>🎊</span><span>✨</span><span>🌟</span><span>🎉</span></div>
    <section class="card prize t${pz.tier}"><span class="ptag">${TIERN[pz.tier]}</span><div class="pe">${pz.e}</div><h2>${esc(pz.n)}</h2><p class="pv">${priceTxt(pz)}</p><p class="sub">รางวัลกล่องที่ ${N} ของ${NAME} 🏅</p>
      ${r.g ? `<p class="gv">✅ ได้รับรางวัลแล้วเมื่อ ${thDate(new Date(r.g).toISOString().slice(0, 10))}</p>` : `<p class="sub">ส่งไลน์บอกผู้ปกครองเพื่อรับรางวัลได้เลย</p><a class="linebtn big" href="${giftLineHref(N)}" target="_blank" rel="noopener"><span class="lg">LINE</span>ส่งไลน์ขอรับรางวัล</a>`}</section>
    <div style="display:grid;gap:10px;margin-top:14px">${more.length ? `<button class="cta" data-act="openGift" data-v="${more[0]}">🎁 เปิดกล่องถัดไป (กล่องที่ ${more[0]})</button>` : ''}<button class="ghost" style="margin:0" data-act="nav" data-v="home">กลับหน้าหลัก</button></div></div>`; }

/* ส่วนของผู้ปกครอง */
function parentGiftHTML(){ const x = xpTotal(), ms = boxList(), next = boxesEarned() + 1;
  return `<p class="sec">🎁 ของรางวัลสะสมแต้ม</p><section class="card" style="padding:16px"><p class="sub" style="margin-top:0">ได้กล่องสุ่มทุก ${fmtN(GIFT_XP)} แต้ม · ตอนนี้ ${NAME} มี ${fmtN(x)} แต้ม · กล่องที่ ${next}${isJack(next) ? ' (แจ็กพอต Roblox 300 บาท)' : ''} อีก ${fmtN(next * GIFT_XP - x)} แต้ม · ตอบถูกได้ข้อละประมาณ 10–25 แต้ม · ซิงก์ทุกเครื่องที่ใช้ลิงก์นี้</p>
    ${ms.length ? ms.slice().reverse().map(n => { const r = S.gifts[n] || {}; const pz = r.o ? prizeFor(n) : null;
      return `<div class="pgift"><span class="pgl">กล่อง ${n}</span><span class="pgn">${pz ? `${pz.e} ${esc(pz.n)}<small>${priceTxt(pz)}</small>` : `${isJack(n) ? '💎' : '🎁'} ยังไม่เปิดกล่อง<small>ให้น้องเปิดเองที่หน้าหลัก</small>`}</span>${!pz ? '' : r.g ? `<span class="tag">✅ มอบแล้ว</span>` : `<button class="mgo" data-act="giftGiven" data-v="${n}">มอบให้แล้ว</button>`}</div>`; }).join('') : `<p class="sub">ยังไม่ถึงกล่องแรก (${fmtN(GIFT_XP)} แต้ม)</p>`}
    <details class="prizelist"><summary>รายการของในกล่องสุ่ม</summary>${prizeTableHTML()}</details></section>`; }

Object.assign(ACT, {
  openGift: v => { giftL = +v; giftAnim = false; view = 'gift'; stopSpeak(); render(); window.scrollTo(0, 0); },
  tapGift: () => { if (giftAnim) return; giftAnim = true; render(); setTimeout(() => { giftAnim = false; S.gifts[giftL] = Object.assign(S.gifts[giftL] || {}, { o: Date.now() }); save(); markDirty('logs'); render(); }, 1400); },
  giftGiven: v => { S.gifts[v] = Object.assign(S.gifts[v] || {}, { g: Date.now() }); save(); markDirty('logs'); toast('บันทึกว่ามอบรางวัลแล้ว'); render(); },
});
/* ---------- มินิเกม ป้อมปราการน้องภูมิ (Tower Defense) ---------- */
/* เหรียญ = แต้มทั้งหมดที่ได้จากการตอบคำถาม − เหรียญที่ใช้ไป (ใช้เหรียญไม่ทำให้แต้ม เลเวล หรือกล่องรางวัลลดลง) */
if (!S.spentDev) S.spentDev = {};
if (!S.td) S.td = { tw: [], wave: 1, best: 0, t: 0 };
const coins = () => Math.max(0, xpTotal() - Object.values(S.spentDev).reduce((a, b) => a + b, 0));
function spend(n){ S.spentDev[DEV] = (S.spentDev[DEV] || 0) + n; save(); markDirty('meta'); }
function tdSave(){ S.td.t = Date.now(); save(); markDirty('td'); }
const TW = {
  bow: { e: '🏹', n: 'นักธนู', cost: 40, rng: 2.3, dmg: 9, rate: .55, col: '#c98a4b', d: 'ยิงเร็ว' },
  ice: { e: '❄️', n: 'ป้อมน้ำแข็ง', cost: 60, rng: 2.0, dmg: 4, rate: .9, slow: 1.6, col: '#5cc8ff', d: 'ทำให้ช้าลง' },
  bomb: { e: '💣', n: 'ปืนใหญ่', cost: 80, rng: 2.0, dmg: 22, rate: 1.5, splash: .95, col: '#6b6f80', d: 'ระเบิดหลายตัว' },
  zap: { e: '⚡', n: 'หอสายฟ้า', cost: 120, rng: 2.6, dmg: 16, rate: 1.2, chain: 3, col: '#ffc83d', d: 'ฟ้าผ่า 3 ตัว' },
};
const TD_MAXLV = 5;
const upCost = (t, l) => Math.round(TW[t].cost * .8 * l);
const tStat = (t, l) => { const b = TW[t]; return { rng: b.rng + .3 * (l - 1), dmg: b.dmg * (1 + .6 * (l - 1)), rate: b.rate * (1 - .08 * (l - 1)) }; };
const EN = { slime: { e: '👾', hp: 45, spd: 1.0, sz: .62 }, bat: { e: '🦇', hp: 18, spd: 1.8, sz: .58 }, turtle: { e: '🐢', hp: 85, spd: .6, sz: .7 }, boss: { e: '👹', hp: 420, spd: .5, sz: .95 } };
const TD_COLS = 9, TD_ROWS = 13;
const TD_PATH = [[-1, 1], [7, 1], [7, 4], [1, 4], [1, 7], [7, 7], [7, 10], [4, 10], [4, 12]];
const TD_CELLS = (() => { const s = new Set(); for (let i = 1; i < TD_PATH.length; i++) { const [x0, y0] = TD_PATH[i - 1], [x1, y1] = TD_PATH[i]; const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0); let x = x0, y = y0; for (;;) { s.add(x + ',' + y); if (x === x1 && y === y1) break; x += dx; y += dy; } } return s; })();
const TD_SEG = TD_PATH.slice(1).map((p, i) => Math.hypot(p[0] - TD_PATH[i][0], p[1] - TD_PATH[i][1]));
const TD_LEN = TD_SEG.reduce((a, b) => a + b, 0);
function tdPos(d){ for (let i = 0; i < TD_SEG.length; i++) { if (d <= TD_SEG[i]) { const [x0, y0] = TD_PATH[i], [x1, y1] = TD_PATH[i + 1], f = d / TD_SEG[i]; return [x0 + (x1 - x0) * f + .5, y0 + (y1 - y0) * f + .5]; } d -= TD_SEG[i]; } const l = TD_PATH[TD_PATH.length - 1]; return [l[0] + .5, l[1] + .5]; }
function waveList(w){ const L = []; const n = Math.round(8 + w * 2); for (let i = 0; i < n; i++) { let k = 'slime'; if (w >= 3 && i % 3 === 1) k = 'bat'; if (w >= 4 && i % 4 === 3) k = 'turtle'; L.push(k); } if (w % 5 === 0) L.push('boss'); return L; }
const hpScale = w => 1 + .45 * (w - 1) + .06 * (w - 1) * (w - 1);
let G = { en: [], shots: [], fx: [], queue: [], spawnT: 0, lives: 10, running: false, speed: 1, sel: null, pick: -1, towers: [], raf: 0, last: 0, tile: 40, cv: null, ctx: null, quiz: null, msg: null, paused: false };
function tdLoadTowers(){ G.towers = S.td.tw.map(t => ({ c: t.c, r: t.r, t: t.t, l: t.l, cd: 0 })); if (G.pick >= G.towers.length) G.pick = -1; }
function tdReset(){ G.en = []; G.shots = []; G.fx = []; G.queue = []; G.lives = 10; G.running = false; }
function tdHud(){ const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; }; set('tdl', Math.max(0, G.lives)); set('tdw', S.td.wave); set('tdc', coins().toLocaleString('th-TH')); }
function tdUI(){ if (!document.getElementById('tdcv')) return; tdHud(); const c = coins();
  const go = document.getElementById('tdgo'); if (go) { go.disabled = G.running; go.textContent = G.running ? '⚔️ กำลังสู้…' : `▶ เริ่มคลื่น ${S.td.wave}`; }
  const sp = document.getElementById('tdsp'); if (sp) sp.textContent = `⏩ x${G.speed}`;
  const m = document.getElementById('tdmsg'); if (m) m.innerHTML = G.msg ? `<div class="tdbanner ${G.msg.k}">${G.msg.t}</div>` : '';
  const p = document.getElementById('tdpanel'); if (p) { const tw = G.towers[G.pick];
    p.innerHTML = tw ? (() => { const b = TW[tw.t], s = tStat(tw.t, tw.l), uc = upCost(tw.t, tw.l); return `<div class="tdinfo"><span class="tdie">${b.e}</span><div><b>${b.n} Lv.${tw.l}</b><small>พลัง ${Math.round(s.dmg)} · ระยะ ${s.rng.toFixed(1)} ช่อง</small></div>${tw.l < TD_MAXLV ? `<button class="tdbuy" data-act="tdUp" ${c < uc ? 'disabled' : ''}>⬆️ อัปเกรด<small>🪙 ${uc}</small></button>` : '<span class="tag">เลเวลสูงสุด</span>'}<button class="tdx" data-act="tdClose" aria-label="ปิด">✕</button></div>`; })()
      : `<div class="tdshop">${Object.entries(TW).map(([k, b]) => `<button class="tdbuy ${G.sel === k ? 'on' : ''}" data-act="tdSel" data-v="${k}" ${c < b.cost ? 'disabled' : ''}><span class="tde">${b.e}</span><b>${b.n}</b><small>🪙 ${b.cost}</small><i>${b.d}</i></button>`).join('')}</div><p class="sub tdhint">${G.sel ? `แตะช่องหญ้าเพื่อวาง${TW[G.sel].n} 👆` : c < 40 ? 'เหรียญไม่พอ กด ❓ ตอบคำถามเพื่อหาเหรียญเพิ่ม!' : 'เลือกป้อม แล้วแตะช่องหญ้าเพื่อวาง · แตะป้อมเพื่ออัปเกรด'}</p>`; }
  const q = document.getElementById('tdq'); if (q) q.innerHTML = G.quiz ? tdQuizHTML() : ''; }
function tdQuizHTML(){ const z = G.quiz, q = z.q, rv = z.done;
  const ch = q.choices.map((c, i) => { let cls = '', mk = ''; if (rv) { if (i === q.ans) { cls = 'ok'; mk = '✓'; } else if (i === z.pick) { cls = 'no'; mk = '✕'; } } else if (z.tmp === i) { cls = 'sel'; mk = '●'; } return `<button class="ch c${i} ${cls}" data-act="tdAns" data-v="${i}" ${rv ? 'disabled' : ''}><span class="shape" aria-hidden="true">${['▲', '◆', '●', '■'][i]}</span><span class="t">${c}</span><span class="mk">${mk}</span></button>`; }).join('');
  return `<div class="tdmodal"><div class="tdqcard"><div class="qhead"><span class="qno">❓ หาเหรียญ</span><span class="tag y">${z.sb.icon} ${z.sb.full} ป.${z.g}</span></div><div class="qtext">${q.q}</div>${q.fig ? `<div class="figbox">${q.fig}</div>` : ''}<div class="choices">${ch}</div>
    ${rv ? `<div class="explain ${z.ok ? 'ok' : 'no'}"><b>${z.ok ? `🎉 ถูกต้อง! +${z.pts} 🪙` : `💪 ไม่เป็นไร +2 🪙 ความพยายาม`}</b>${z.ok ? '' : `คำตอบที่ถูก: <strong>${q.choices[q.ans]}</strong><br>`}${q.ex ? esc(q.ex) : ''}</div><div class="tdqbtn"><button class="cta" data-act="tdQ">ข้อต่อไป ▶</button><button class="ghost" data-act="tdQClose">🏰 กลับไปเล่น</button></div>`
      : `<div class="tdqbtn"><button class="cta" data-act="tdConf" ${z.tmp < 0 ? 'disabled' : ''}>✓ ยืนยันคำตอบ</button><button class="ghost" data-act="tdQClose">ปิด</button></div>`}</div></div>`; }
function tdQuizNew(){ const g = S.missionGrade || 5; const sb = SUBJ[Math.floor(Math.random() * SUBJ.length)]; const all = QB.build(g, sb.id);
  const fresh = all.filter(q => !S.ans[q.id] || !S.ans[q.id][0]); const pool = fresh.length ? fresh : all; G.quiz = { q: pool[Math.floor(Math.random() * pool.length)], tmp: -1, done: false, g, sb }; G.paused = true; }
function tdHTML(){ return `<div class="wrap tdwrap"><div class="tdtop"><h2 class="kn">🏰 ป้อมปราการน้องภูมิ</h2><span class="tag y">สถิติ คลื่น ${S.td.best}</span></div>
  <div class="tdhud"><span>❤️ <b id="tdl">${G.lives}</b></span><span>🌊 คลื่น <b id="tdw">${S.td.wave}</b></span><span class="coin">🪙 <b id="tdc">${coins().toLocaleString('th-TH')}</b></span></div>
  <div class="tdbox"><canvas id="tdcv" aria-label="แผนที่เกมป้องกันปราสาท"></canvas><div id="tdmsg"></div></div>
  <div class="tdctl"><button id="tdgo" class="cta" data-act="tdGo">▶ เริ่มคลื่น ${S.td.wave}</button><button id="tdsp" class="ghost" data-act="tdSpd">⏩ x${G.speed}</button><button class="ghost tdqb" data-act="tdQ">❓ หาเหรียญ</button></div>
  <div id="tdpanel"></div><div id="tdq"></div>
  <details class="prizelist"><summary>วิธีเล่น</summary><p class="sub">เหรียญ 🪙 ได้จากการตอบคำถามในแอป (แต้ม ⭐ เท่าไหร่ได้เหรียญเท่านั้น) · ใช้เหรียญซื้อป้อมวางข้างทาง แล้วกด “เริ่มคลื่น” ศัตรูจะเดินตามทางไปหาปราสาท 🏰 ถ้าหลุดเข้าปราสาทครบ 10 ตัว ต้องเริ่มคลื่นนั้นใหม่ · ทุก 5 คลื่นมีบอส 👹 · ป้อมที่ซื้อแล้วอยู่ถาวรและซิงก์ทุกเครื่อง · ใช้เหรียญแล้วแต้ม เลเวล และกล่องรางวัลไม่ลดลง</p></details></div>`; }
function tdInit(){ const cv = document.getElementById('tdcv'); if (!cv) return; const w = Math.min(cv.parentElement.clientWidth, 460); const tile = Math.floor(w / TD_COLS); const dpr = window.devicePixelRatio || 1;
  G.tile = tile; cv.width = tile * TD_COLS * dpr; cv.height = tile * TD_ROWS * dpr; cv.style.width = tile * TD_COLS + 'px'; cv.style.height = tile * TD_ROWS + 'px'; G.cv = cv; G.ctx = cv.getContext('2d'); G.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!G.running) tdReset(); G.quiz = null; G.paused = false; tdLoadTowers(); cv.addEventListener('click', tdTap); tdUI(); tdDraw(); if (!G.raf) { G.last = performance.now(); G.raf = requestAnimationFrame(tdLoop); } }
function tdTap(e){ const r = G.cv.getBoundingClientRect(); const c = Math.floor((e.clientX - r.left) / G.tile), rr = Math.floor((e.clientY - r.top) / G.tile); if (c < 0 || c >= TD_COLS || rr < 0 || rr >= TD_ROWS) return;
  const i = G.towers.findIndex(t => t.c === c && t.r === rr); if (i >= 0) { G.pick = G.pick === i ? -1 : i; G.sel = null; tdUI(); return; }
  if (TD_CELLS.has(c + ',' + rr)) { if (G.sel) toast('วางบนทางเดินไม่ได้ เลือกช่องหญ้านะ'); G.pick = -1; tdUI(); return; }
  if (!G.sel) { G.pick = -1; tdUI(); return; } const b = TW[G.sel]; if (coins() < b.cost) { toast('เหรียญไม่พอ ไปตอบคำถามหาเหรียญกัน!'); G.sel = null; tdUI(); return; }
  spend(b.cost); S.td.tw.push({ c, r: rr, t: G.sel, l: 1 }); tdSave(); G.towers.push({ c, r: rr, t: G.sel, l: 1, cd: 0 }); G.fx.push({ k: 'ring', x: c + .5, y: rr + .5, t: .5, col: b.col }); if (coins() < b.cost) G.sel = null; tdUI(); }
function tdLoop(ts){ if (view !== 'td' || !document.getElementById('tdcv')) { G.raf = 0; return; } const dt = Math.min(.05, (ts - G.last) / 1000); G.last = ts;
  if (!G.paused) for (let k = 0; k < G.speed; k++) tdStep(dt); tdDraw(); G.raf = requestAnimationFrame(tdLoop); }
function tdHit(e, dmg){ e.hp -= dmg; if (e.hp <= 0 && !e.dead) { e.dead = true; const [x, y] = tdPos(e.d); G.fx.push({ k: 'pop', x, y, t: .35 }); } }
function tdStep(dt){ if (G.running && G.queue.length) { G.spawnT -= dt; if (G.spawnT <= 0) { const k = G.queue.shift(), b = EN[k], hp = Math.round(b.hp * hpScale(S.td.wave)); G.en.push({ k, hp, max: hp, d: 0, slow: 0 }); G.spawnT = k === 'bat' ? .5 : k === 'boss' ? 1.4 : .85; } }
  for (const e of G.en) { if (e.dead) continue; e.slow = Math.max(0, e.slow - dt); e.d += EN[e.k].spd * (e.slow > 0 ? .5 : 1) * dt; if (e.d >= TD_LEN) { e.dead = true; e.leak = true; G.lives -= e.k === 'boss' ? 3 : 1; G.fx.push({ k: 'hurt', t: .4 }); tdHud(); } }
  for (const t of G.towers) { t.cd -= dt; if (t.cd > 0) continue; const s = tStat(t.t, t.l), b = TW[t.t], tx = t.c + .5, ty = t.r + .5; let best = null;
    for (const e of G.en) { if (e.dead) continue; const [x, y] = tdPos(e.d); if (Math.hypot(x - tx, y - ty) <= s.rng && (!best || e.d > best.d)) best = e; }
    if (!best) continue; t.cd = s.rate;
    if (t.t === 'zap') { let cur = best, hit = [], px = tx, py = ty; for (let n = 0; n < b.chain && cur; n++) { const [x, y] = tdPos(cur.d); G.fx.push({ k: 'zap', x0: px, y0: py, x1: x, y1: y, t: .15 }); tdHit(cur, s.dmg); hit.push(cur); px = x; py = y; let nx = null, nd = 1.6; for (const e of G.en) { if (e.dead || hit.includes(e)) continue; const [ex, ey] = tdPos(e.d); const dd = Math.hypot(ex - x, ey - y); if (dd < nd) { nd = dd; nx = e; } } cur = nx; } }
    else G.shots.push({ x: tx, y: ty, tg: best, t: t.t, dmg: s.dmg, spd: t.t === 'bomb' ? 6 : 9, lx: 0, ly: 0 }); }
  for (const sh of G.shots) { let tx = sh.lx, ty = sh.ly; if (!sh.tg.dead) [tx, ty] = tdPos(sh.tg.d); sh.lx = tx; sh.ly = ty; const dx = tx - sh.x, dy = ty - sh.y, dd = Math.hypot(dx, dy), mv = sh.spd * dt;
    if (dd <= mv + .05) { sh.done = true; if (sh.t === 'bomb') { G.fx.push({ k: 'boom', x: tx, y: ty, t: .3 }); for (const e of G.en) { if (e.dead) continue; const [x, y] = tdPos(e.d); if (Math.hypot(x - tx, y - ty) <= TW.bomb.splash) tdHit(e, sh.dmg); } } else if (!sh.tg.dead) { tdHit(sh.tg, sh.dmg); if (sh.t === 'ice') sh.tg.slow = TW.ice.slow; } }
    else { sh.x += dx / dd * mv; sh.y += dy / dd * mv; } }
  G.shots = G.shots.filter(s => !s.done); G.en = G.en.filter(e => !e.dead); for (const f of G.fx) f.t -= dt; G.fx = G.fx.filter(f => f.t > 0);
  if (!G.running) return;
  if (G.lives <= 0) { G.running = false; G.queue = []; G.en = []; G.shots = []; G.lives = 10; G.msg = { k: 'lose', t: `😵 ปราสาทโดนบุก! คลื่น ${S.td.wave} ยังไม่ผ่าน<br><small>เพิ่มป้อมหรืออัปเกรดแล้วลองใหม่นะ ตอบคำถามหาเหรียญได้ที่ปุ่ม ❓</small>` }; tdUI(); return; }
  if (!G.queue.length && !G.en.length) { G.running = false; const w = S.td.wave; S.td.wave = w + 1; S.td.best = Math.max(S.td.best, w); tdSave(); G.lives = 10; G.msg = { k: 'win', t: `🎉 ผ่านคลื่น ${w} แล้ว! เก่งมาก${NAME}<br><small>คลื่นต่อไปศัตรูแข็งแรงขึ้น${(w + 1) % 5 === 0 ? ' และมีบอส 👹 มาด้วย!' : ''}</small>` }; tdUI(); } }
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function tdDraw(){ const x = G.ctx, T = G.tile; if (!x) return; const W = T * TD_COLS, H = T * TD_ROWS;
  for (let r = 0; r < TD_ROWS; r++) for (let c = 0; c < TD_COLS; c++) { x.fillStyle = (r + c) % 2 ? '#8fd17a' : '#9bd986'; x.fillRect(c * T, r * T, T, T); }
  const pts = TD_PATH.map(p => [(p[0] + .5) * T, (p[1] + .5) * T]); x.lineJoin = 'round'; x.lineCap = 'round';
  x.strokeStyle = '#c9a063'; x.lineWidth = T * .92; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke();
  x.strokeStyle = '#f1d49b'; x.lineWidth = T * .74; x.stroke();
  x.setLineDash([T * .12, T * .3]); x.strokeStyle = 'rgba(180,130,60,.45)'; x.lineWidth = 2; x.stroke(); x.setLineDash([]);
  x.textAlign = 'center'; x.textBaseline = 'middle';
  const castle = TD_PATH[TD_PATH.length - 1]; x.font = `${T * .95}px ${EMOJI_FONT}`; x.fillText('🏰', (castle[0] + .5) * T, (castle[1] + .45) * T);
  x.font = `${T * .45}px ${EMOJI_FONT}`; for (const [c, r] of [[0, 3], [8, 0], [3, 2], [5, 5], [8, 5], [0, 8], [4, 8], [8, 11], [0, 11], [2, 12], [6, 12], [3, 6], [8, 8]]) if (!G.towers.some(t => t.c === c && t.r === r)) x.fillText(['🌼', '🌳', '🍄', '🌷'][(c * 3 + r) % 4], (c + .5) * T, (r + .5) * T);
  const pk = G.towers[G.pick]; if (pk) { const s = tStat(pk.t, pk.l); x.fillStyle = 'rgba(61,139,255,.16)'; x.strokeStyle = 'rgba(61,139,255,.7)'; x.lineWidth = 2; x.beginPath(); x.arc((pk.c + .5) * T, (pk.r + .5) * T, s.rng * T, 0, 7); x.fill(); x.stroke(); }
  for (const t of G.towers) { const b = TW[t.t], cx = (t.c + .5) * T, cy = (t.r + .5) * T; x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(cx, cy + T * .3, T * .38, T * .12, 0, 0, 7); x.fill();
    x.fillStyle = b.col; x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, T * .4, 0, 7); x.fill(); x.stroke(); x.font = `${T * .5}px ${EMOJI_FONT}`; x.fillText(b.e, cx, cy + 1);
    if (t.l > 1) { x.font = `700 ${T * .26}px sans-serif`; x.fillStyle = '#ffd400'; x.strokeStyle = '#7a4a00'; x.lineWidth = 3; const st = '★'.repeat(t.l - 1); x.strokeText(st, cx, cy - T * .44); x.fillText(st, cx, cy - T * .44); } }
  for (const e of G.en) { const [ex, ey] = tdPos(e.d), b = EN[e.k], sz = b.sz * T; x.font = `${sz}px ${EMOJI_FONT}`; x.fillText(b.e, ex * T, ey * T + Math.sin(e.d * 9) * 2);
    if (e.slow > 0) { x.fillStyle = 'rgba(120,210,255,.45)'; x.beginPath(); x.arc(ex * T, ey * T, sz * .55, 0, 7); x.fill(); }
    const bw = sz * .9; x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(ex * T - bw / 2, ey * T - sz * .7, bw, 4); x.fillStyle = e.hp / e.max > .5 ? '#3fd66b' : e.hp / e.max > .25 ? '#ffc83d' : '#ff5a5a'; x.fillRect(ex * T - bw / 2, ey * T - sz * .7, bw * Math.max(0, e.hp / e.max), 4); }
  for (const s of G.shots) { x.fillStyle = s.t === 'bomb' ? '#33343d' : s.t === 'ice' ? '#7fd8ff' : '#8a5a2b'; x.beginPath(); x.arc(s.x * T, s.y * T, s.t === 'bomb' ? T * .13 : T * .08, 0, 7); x.fill(); }
  for (const f of G.fx) { if (f.k === 'zap') { x.strokeStyle = '#fff36b'; x.lineWidth = 3; x.beginPath(); x.moveTo(f.x0 * T, f.y0 * T); const mx = (f.x0 + f.x1) / 2 * T + (Math.random() - .5) * T * .4, my = (f.y0 + f.y1) / 2 * T + (Math.random() - .5) * T * .4; x.lineTo(mx, my); x.lineTo(f.x1 * T, f.y1 * T); x.stroke(); }
    else if (f.k === 'boom') { x.fillStyle = `rgba(255,140,40,${f.t * 2})`; x.beginPath(); x.arc(f.x * T, f.y * T, TW.bomb.splash * T * (1.2 - f.t * 2), 0, 7); x.fill(); }
    else if (f.k === 'pop') { x.font = `${T * .5}px ${EMOJI_FONT}`; x.globalAlpha = Math.min(1, f.t * 3); x.fillText('💥', f.x * T, f.y * T - (.35 - f.t) * T); x.globalAlpha = 1; }
    else if (f.k === 'ring') { x.strokeStyle = f.col; x.lineWidth = 3; x.beginPath(); x.arc(f.x * T, f.y * T, T * (.9 - f.t), 0, 7); x.stroke(); }
    else if (f.k === 'hurt') { x.fillStyle = `rgba(255,60,60,${f.t * .5})`; x.fillRect(0, 0, W, H); } } }
function tdCardHTML(){ const tw = S.td.tw.length; return `<section class="card tdcard"><div class="mhead"><h2>🏰 ป้อมปราการน้องภูมิ</h2><span class="tag y">มินิเกม</span></div><p class="sub">ใช้เหรียญจากการตอบคำถามซื้อป้อม ยิงศัตรูที่เดินมาตามทางคดเคี้ยว ปกป้องปราสาทไว้ให้ได้!</p>
  <div class="tdstat"><span>🪙 <b>${coins().toLocaleString('th-TH')}</b> เหรียญ</span><span>🌊 คลื่น <b>${S.td.wave}</b></span><span>🗼 ป้อม <b>${tw}</b></span></div><button class="cta" data-act="nav" data-v="td">🎮 ไปเล่นเลย</button></section>`; }
function tdMerge(qs){ const tdoc = qs.docs.find(d => d.id === 'td'); let changed = false;
  if (tdoc) { const r = tdoc.data() || {}; if ((r.t || 0) > (S.td.t || 0) && r.t > S.resetAt) { S.td = { tw: Array.isArray(r.tw) ? r.tw : [], wave: r.wave || 1, best: r.best || 0, t: r.t }; tdLoadTowers(); changed = true; } else if ((S.td.t || 0) > (r.t || 0)) markDirty('td'); }
  else if (S.td.t) markDirty('td'); return changed; }
Object.assign(ACT, {
  tdGo: () => { if (G.running) return; if (!G.towers.length) { toast('วางป้อมก่อนอย่างน้อย 1 ป้อมนะ'); return; } G.msg = null; G.queue = waveList(S.td.wave); G.spawnT = 0; G.lives = 10; G.running = true; G.pick = -1; tdUI(); },
  tdSpd: () => { G.speed = G.speed === 1 ? 2 : 1; tdUI(); },
  tdSel: v => { G.sel = G.sel === v ? null : v; G.pick = -1; tdUI(); },
  tdClose: () => { G.pick = -1; tdUI(); },
  tdUp: () => { const t = G.towers[G.pick]; if (!t || t.l >= TD_MAXLV) return; const c = upCost(t.t, t.l); if (coins() < c) { toast('เหรียญไม่พอ'); return; } spend(c); t.l++; const st = S.td.tw.find(s => s.c === t.c && s.r === t.r); if (st) st.l = t.l; tdSave(); G.fx.push({ k: 'ring', x: t.c + .5, y: t.r + .5, t: .5, col: '#ffd400' }); tdUI(); },
  tdQ: () => { tdQuizNew(); tdUI(); },
  tdAns: v => { if (G.quiz && !G.quiz.done) { G.quiz.tmp = +v; tdUI(); } },
  tdConf: () => { const z = G.quiz; if (!z || z.done || z.tmp < 0) return; z.pick = z.tmp; z.ok = z.pick === z.q.ans; z.done = true; z.pts = z.ok ? ptsFor(z.q, 0) : 2; const gb0 = boxesEarned(); addXP(z.pts); record(z.q, z.ok); if (boxesEarned() > gb0) toast('🎁 ได้กล่องสุ่มรางวัล! ไปเปิดที่หน้าหลักนะ'); renderSync(); tdUI(); },
  tdQClose: () => { G.quiz = null; G.paused = false; tdUI(); },
});
const start = d => { try { if (d && d.sess && d.sess.ids) { const items = d.sess.ids.map(byId).filter(Boolean); if (items.length === d.sess.ids.length) { sess = Object.assign({ msgs: [], pts: [], score: 0, levelUp: 0, run: 0, best: 0 }, d.sess, { items }); view = d.view || 'home'; } } else if (d && d.view && !['quiz', 'result', 'lesson', 'gift'].includes(d.view)) view = d.view; } catch (e) { sess = null; view = 'home'; } render(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
