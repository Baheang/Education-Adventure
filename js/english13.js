/* English ป.1–ป.3 */
(function(){
const { reg, H } = QB;
const I = (r, a, b) => r.int(a, b);
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const abcGen = r => { const t = I(r, 0, 3); const i = I(r, 1, 24); const c = AB[i];
  if (t === 0) return { q: `Which letter comes after "${c}"?<br>ตัวอักษรใดอยู่ถัดจาก ${c}`, a: AB[i + 1], w: [AB[i - 1], AB[(i + 2) % 26], AB[(i + 5) % 26]], ex: `${AB[i - 1]} ${c} ${AB[i + 1]}`, lv: 1 };
  if (t === 1) return { q: `Which letter comes before "${c}"?<br>ตัวอักษรใดอยู่หน้า ${c}`, a: AB[i - 1], w: [AB[i + 1], AB[(i + 3) % 26], AB[(i + 7) % 26]], ex: `${AB[i - 1]} ${c} ${AB[i + 1]}`, lv: 1 };
  if (t === 2) return { q: `ตัวพิมพ์เล็กของ "${c}" คือข้อใด`, a: c.toLowerCase(), w: r.sample(AB.filter(x => x !== c), 3).map(x => x.toLowerCase()), ex: `${c} → ${c.toLowerCase()}`, lv: 1 };
  return { q: `What is missing? ${AB[i - 1]} _ ${AB[i + 1]}`, a: c, w: r.sample(AB.filter(x => x !== c), 3), ex: `${AB[i - 1]} ${c} ${AB[i + 1]}`, lv: 1 }; };
const PH = [['A', 'apple'], ['B', 'ball'], ['C', 'cat'], ['D', 'dog'], ['E', 'egg'], ['F', 'fish'], ['G', 'goat'], ['H', 'hat'], ['I', 'ink'], ['J', 'jam'], ['K', 'kite'], ['L', 'lion'], ['M', 'moon'], ['N', 'nose'], ['O', 'orange'], ['P', 'pig'], ['Q', 'queen'], ['R', 'rabbit'], ['S', 'sun'], ['T', 'tiger'], ['U', 'umbrella'], ['V', 'van'], ['W', 'water'], ['X', 'box'], ['Y', 'yellow'], ['Z', 'zebra']];
const phGen = r => { const [l, w] = r.pick(PH.filter(x => x[0] !== 'X')); const oth = PH.filter(x => x[1][0] !== w[0] && x[0] !== 'X');
  if (r() < .5) return { q: `Which word begins with "${l}"?<br>คำใดขึ้นต้นด้วยตัว ${l}`, a: w, w: r.sample(oth, 3).map(x => x[1]), ex: `${w} ขึ้นต้นด้วย ${l.toLowerCase()}`, lv: 1 };
  return { q: `"${w}" begins with which letter?<br>คำว่า ${w} ขึ้นต้นด้วยตัวอักษรใด`, a: l, w: r.sample(oth, 3).map(x => x[0]), ex: `${w} → ${l}`, lv: 1 }; };
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const nw = n => n === 100 ? 'one hundred' : n <= 20 ? NUMW[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + NUMW[n % 10] : '');
const numE = max => r => { const n = I(r, 1, max); const t = I(r, 0, 2); const near = [n + 1, n - 1, n + 10, n - 10, n + 2].filter(x => x >= 0 && x <= 100 && x !== n);
  if (t === 0) return { q: `"${nw(n)}" คือเลขใด`, a: String(n), w: r.sample(near, 3).map(String), ex: `${nw(n)} = ${n}`, lv: n > 20 ? 2 : 1 };
  if (t === 1) return { q: `เลข ${n} ภาษาอังกฤษเขียนว่าอย่างไร`, a: nw(n), w: r.sample(near, 3).map(nw), ex: `${n} = ${nw(n)}`, lv: n > 20 ? 2 : 1 };
  const a = I(r, 1, Math.min(10, max)), b = I(r, 1, Math.min(10, max)); return { q: `${nw(a)} + ${nw(b)} = ?`, a: nw(a + b), w: r.sample([a + b + 1, a + b - 1, a + b + 2, Math.abs(a - b)].filter(x => x !== a + b && x >= 0), 3).map(nw), ex: `${a} + ${b} = ${a + b} (${nw(a + b)})`, lv: 2 }; };
const V = (o) => Object.entries(o);
const COL = V({ red: 'สีแดง', blue: 'สีน้ำเงิน', green: 'สีเขียว', yellow: 'สีเหลือง', black: 'สีดำ', white: 'สีขาว', pink: 'สีชมพู', orange: 'สีส้ม', purple: 'สีม่วง', brown: 'สีน้ำตาล', gray: 'สีเทา' });
const ANI = V({ cat: 'แมว', dog: 'สุนัข', bird: 'นก', fish: 'ปลา', duck: 'เป็ด', hen: 'ไก่', cow: 'วัว', pig: 'หมู', elephant: 'ช้าง', monkey: 'ลิง', rabbit: 'กระต่าย', tiger: 'เสือ', snake: 'งู', frog: 'กบ', horse: 'ม้า', bear: 'หมี', lion: 'สิงโต', giraffe: 'ยีราฟ', ant: 'มด', butterfly: 'ผีเสื้อ' });
const FAMW = V({ father: 'พ่อ', mother: 'แม่', brother: 'พี่ชาย/น้องชาย', sister: 'พี่สาว/น้องสาว', grandfather: 'ปู่/ตา', grandmother: 'ย่า/ยาย', baby: 'ทารก', uncle: 'ลุง/น้า/อา (ผู้ชาย)', aunt: 'ป้า/น้า/อา (ผู้หญิง)', cousin: 'ลูกพี่ลูกน้อง' });
const BODY = V({ head: 'ศีรษะ', eye: 'ตา', ear: 'หู', nose: 'จมูก', mouth: 'ปาก', hand: 'มือ', leg: 'ขา', foot: 'เท้า', hair: 'ผม', arm: 'แขน', finger: 'นิ้วมือ', tooth: 'ฟัน', face: 'ใบหน้า', neck: 'คอ', knee: 'เข่า' });
const SCH = V({ pen: 'ปากกา', pencil: 'ดินสอ', book: 'หนังสือ', ruler: 'ไม้บรรทัด', eraser: 'ยางลบ', bag: 'กระเป๋า', desk: 'โต๊ะเรียน', chair: 'เก้าอี้', board: 'กระดาน', crayon: 'สีเทียน', scissors: 'กรรไกร', notebook: 'สมุด', glue: 'กาว', teacher: 'ครู', classroom: 'ห้องเรียน' });
const FOOD = V({ rice: 'ข้าว', egg: 'ไข่', milk: 'นม', water: 'น้ำ', bread: 'ขนมปัง', banana: 'กล้วย', apple: 'แอปเปิล', mango: 'มะม่วง', orange: 'ส้ม', grapes: 'องุ่น', watermelon: 'แตงโม', noodles: 'ก๋วยเตี๋ยว', chicken: 'ไก่ (อาหาร)', cake: 'เค้ก', 'ice cream': 'ไอศกรีม', juice: 'น้ำผลไม้', papaya: 'มะละกอ', pineapple: 'สับปะรด' });
const SHP = V({ circle: 'วงกลม', square: 'สี่เหลี่ยมจัตุรัส', triangle: 'สามเหลี่ยม', rectangle: 'สี่เหลี่ยมผืนผ้า', star: 'ดาว', heart: 'หัวใจ', oval: 'วงรี' });
const ACT = V({ run: 'วิ่ง', walk: 'เดิน', jump: 'กระโดด', swim: 'ว่ายน้ำ', sing: 'ร้องเพลง', dance: 'เต้นรำ', read: 'อ่าน', write: 'เขียน', eat: 'กิน', drink: 'ดื่ม', sleep: 'นอน', sit: 'นั่ง', stand: 'ยืน', draw: 'วาดภาพ', play: 'เล่น', cook: 'ทำอาหาร', fly: 'บิน', climb: 'ปีน', ride: 'ขี่', listen: 'ฟัง' });
const DAYW = V({ Sunday: 'วันอาทิตย์', Monday: 'วันจันทร์', Tuesday: 'วันอังคาร', Wednesday: 'วันพุธ', Thursday: 'วันพฤหัสบดี', Friday: 'วันศุกร์', Saturday: 'วันเสาร์' });
const MONW = V({ January: 'มกราคม', February: 'กุมภาพันธ์', March: 'มีนาคม', April: 'เมษายน', May: 'พฤษภาคม', June: 'มิถุนายน', July: 'กรกฎาคม', August: 'สิงหาคม', September: 'กันยายน', October: 'ตุลาคม', November: 'พฤศจิกายน', December: 'ธันวาคม' });
const WEA = V({ sunny: 'แดดจ้า', rainy: 'ฝนตก', cloudy: 'มีเมฆมาก', windy: 'ลมแรง', hot: 'ร้อน', cold: 'หนาว', stormy: 'มีพายุ', snowy: 'หิมะตก' });
const CLO = V({ shirt: 'เสื้อเชิ้ต', 'T-shirt': 'เสื้อยืด', skirt: 'กระโปรง', trousers: 'กางเกงขายาว', shorts: 'กางเกงขาสั้น', shoes: 'รองเท้า', socks: 'ถุงเท้า', hat: 'หมวก', dress: 'ชุดกระโปรง', jacket: 'เสื้อแจ็กเก็ต', glasses: 'แว่นตา', uniform: 'เครื่องแบบนักเรียน' });
const PLACE = V({ school: 'โรงเรียน', house: 'บ้าน', hospital: 'โรงพยาบาล', market: 'ตลาด', park: 'สวนสาธารณะ', zoo: 'สวนสัตว์', temple: 'วัด', library: 'ห้องสมุด', bank: 'ธนาคาร', 'post office': 'ที่ทำการไปรษณีย์', kitchen: 'ห้องครัว', bedroom: 'ห้องนอน', bathroom: 'ห้องน้ำ' });
const JOB = V({ doctor: 'หมอ', nurse: 'พยาบาล', teacher: 'ครู', farmer: 'ชาวนา', police: 'ตำรวจ', cook: 'พ่อครัว/แม่ครัว', driver: 'คนขับรถ', soldier: 'ทหาร', dentist: 'หมอฟัน', firefighter: 'นักดับเพลิง', pilot: 'นักบิน', singer: 'นักร้อง' });
const FEEL = V({ happy: 'มีความสุข', sad: 'เศร้า', angry: 'โกรธ', hungry: 'หิว', thirsty: 'กระหายน้ำ', tired: 'เหนื่อย', sleepy: 'ง่วง', sick: 'ป่วย', scared: 'กลัว', excited: 'ตื่นเต้น' });
const ADJ = V({ big: 'ใหญ่', small: 'เล็ก', tall: 'สูง', short: 'เตี้ย/สั้น', long: 'ยาว', fat: 'อ้วน', thin: 'ผอม', old: 'แก่/เก่า', new: 'ใหม่', fast: 'เร็ว', slow: 'ช้า', hot: 'ร้อน', cold: 'เย็น' });
const vocab = (list, lab) => H.pairs(list.map(([e, t]) => [e, t]), { fq: e => `"${e}" แปลว่าอะไร`, rq: t => `"${t}" ภาษาอังกฤษคือคำใด`, ex: (e, t) => `${e} = ${t}` });
const facts = H.facts;
const GREET = [['เมื่อพบเพื่อนตอนเช้า ควรพูดว่าอะไร', 'Good morning.', 'Good night.', 'Goodbye.', 'Thank you.', 'Good morning = สวัสดีตอนเช้า', 1], ['ก่อนเข้านอน พูดกับคุณแม่ว่าอะไร', 'Good night.', 'Good morning.', 'Hello.', 'Sorry.', 'Good night = ราตรีสวัสดิ์', 1], ['เมื่อแยกจากกัน พูดว่าอะไร', 'Goodbye.', 'Hello.', 'Thank you.', 'Excuse me.', 'Goodbye = ลาก่อน', 1], ['"Thank you." ตอบว่าอะไร', "You're welcome.", 'Good morning.', "I'm sorry.", 'Goodbye.', "You're welcome = ด้วยความยินดี", 2], ['"How are you?" ตอบว่าอะไร', "I'm fine, thank you.", "I'm seven.", 'My name is Phum.', "It's a cat.", 'How are you = สบายดีไหม', 1], ['"What is your name?" ตอบว่าอะไร', 'My name is Phum.', "I'm fine.", "I'm eight years old.", "It's red.", 'ถามชื่อ ตอบ My name is ...', 1], ['"How old are you?" ตอบว่าอะไร', "I'm eight years old.", 'My name is Phum.', "I'm fine.", "It's Monday.", 'ถามอายุ ตอบ I am ... years old', 1], ['ทำผิดต่อเพื่อน ควรพูดว่าอะไร', "I'm sorry.", 'Thank you.', 'Good night.', 'Hello.', "I'm sorry = ขอโทษ", 1], ['"Nice to meet you." ตอบว่าอะไร', 'Nice to meet you, too.', 'Goodbye.', "I'm sorry.", 'Good night.', 'ยินดีที่ได้รู้จักเช่นกัน', 2], ['จะขอผ่านทางหรือเรียกความสนใจ พูดว่าอะไร', 'Excuse me.', 'Good night.', "You're welcome.", 'Bye.', 'Excuse me = ขอโทษนะ/ขออนุญาต', 2], ['"Where do you live?" ตอบว่าอะไร', 'I live in Bangkok.', "I'm nine.", 'I like cats.', "It's sunny.", 'ถามที่อยู่ ตอบ I live in ...', 2], ['"What do you like?" ตอบว่าอะไร', 'I like ice cream.', 'I live in Bangkok.', "I'm fine.", 'Yes, it is.', 'ถามสิ่งที่ชอบ ตอบ I like ...', 2], ['คุณครูพูดว่า "Stand up, please." นักเรียนต้องทำอะไร', 'ยืนขึ้น', 'นั่งลง', 'เปิดหนังสือ', 'ปิดประตู', 'Stand up = ยืนขึ้น', 1], ['คุณครูพูดว่า "Open your book." นักเรียนต้องทำอะไร', 'เปิดหนังสือ', 'ปิดหนังสือ', 'ยืนขึ้น', 'ฟังเพลง', 'Open your book = เปิดหนังสือ', 1], ['คุณครูพูดว่า "Be quiet, please." หมายความว่าอะไร', 'กรุณาเงียบ', 'กรุณานั่งลง', 'กรุณาพูดดัง ๆ', 'ไปเล่นได้', 'Be quiet = เงียบ', 2], ['"Sit down, please." หมายความว่าอะไร', 'กรุณานั่งลง', 'กรุณายืนขึ้น', 'กรุณาเงียบ', 'กรุณาฟัง', 'Sit down = นั่งลง', 1]];
const PREP = [['in', 'ข้างใน'], ['on', 'ข้างบน (วางบน)'], ['under', 'ข้างใต้'], ['next to', 'ข้าง ๆ'], ['behind', 'ข้างหลัง'], ['in front of', 'ข้างหน้า'], ['between', 'ระหว่าง']];
const prepGen = r => { const [p, t] = r.pick(PREP); const [o, ot] = r.pick([['cat', 'แมว'], ['ball', 'ลูกบอล'], ['book', 'หนังสือ'], ['dog', 'สุนัข'], ['bag', 'กระเป๋า']]); const [pl, plt] = r.pick([['box', 'กล่อง'], ['table', 'โต๊ะ'], ['chair', 'เก้าอี้'], ['bed', 'เตียง'], ['desk', 'โต๊ะเรียน']]);
  if (p === 'between') return { q: `"The ${o} is between the chair and the ${pl}." ${ot}อยู่ที่ไหน`, a: `อยู่ระหว่างเก้าอี้กับ${plt}`, w: [`อยู่ใต้${plt}`, `อยู่บน${plt}`, `อยู่ใน${plt}`], ex: 'between = ระหว่าง', lv: 3 };
  if (r() < .5) return { q: `"The ${o} is ${p} the ${pl}." ${ot}อยู่ที่ไหน`, a: `${ot}อยู่${t}${plt}`, w: r.sample(PREP.filter(x => x[0] !== p && x[0] !== 'between'), 3).map(x => `${ot}อยู่${x[1]}${plt}`), ex: `${p} = ${t}`, lv: 2 };
  return { q: `${ot}อยู่${t}${plt}: The ${o} is ___ the ${pl}.`, a: p, w: r.sample(PREP.filter(x => x[0] !== p), 3).map(x => x[0]), ex: `${t} = ${p}`, lv: 2 }; };
const IRRP = { child: 'children', man: 'men', woman: 'women', foot: 'feet', tooth: 'teeth', mouse: 'mice', fish: 'fish', sheep: 'sheep' };
const PLW = ['cat', 'dog', 'book', 'pen', 'apple', 'egg', 'bird', 'ball', 'box', 'bus', 'dress', 'watch', 'glass', 'baby', 'lady', 'tomato', 'potato', 'bench', 'brush', 'toy', 'key', 'boy'];
const pl = w => IRRP[w] || (/(s|x|ch|sh)$/.test(w) || /^(tomato|potato)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
const plGen = r => { const w = r() < .3 ? r.pick(Object.keys(IRRP)) : r.pick(PLW); const a = pl(w); const n = I(r, 2, 9);
  const wr = [...new Set([w + 's', w + 'es', w.replace(/y$/, 'ies'), w + 'en', w].filter(x => x !== a))]; while (wr.length < 3) wr.push(w + 'z'.repeat(wr.length));
  if (r() < .5) return { q: `${nw(n)} ___ (${w})`, a: `${nw(n)} ${a}`, w: r.sample(wr, 3).map(x => `${nw(n)} ${x}`), ex: `${w} → ${a}`, lv: IRRP[w] ? 3 : 2 };
  return { q: `พหูพจน์ (มากกว่า 1) ของ "${w}" คือข้อใด`, a, w: r.sample(wr, 3), ex: IRRP[w] ? `${w} → ${a} (เปลี่ยนรูปพิเศษ)` : /es$/.test(a) && !/ies$/.test(a) ? `ลงท้าย s, x, ch, sh, o เติม es` : /ies$/.test(a) ? 'พยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม es' : 'คำทั่วไปเติม s', lv: IRRP[w] ? 3 : 2 }; };
const THIS = [['This is a cat.', 'นี่คือแมว (ใกล้ตัว 1 ตัว)'], ['That is a dog.', 'นั่นคือสุนัข (ไกลตัว 1 ตัว)'], ['These are pens.', 'เหล่านี้คือปากกา (ใกล้ หลายด้าม)'], ['Those are birds.', 'เหล่านั้นคือนก (ไกล หลายตัว)']];
const thisGen = r => { const near = r() < .5, many = r() < .5; const w = r.pick(PLW.filter(x => !/^(tomato|potato)$/.test(x)));
  const a = near ? (many ? 'These are' : 'This is') : (many ? 'Those are' : 'That is'); const obj = many ? pl(w) : (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  return { q: `___ ${obj}. (${near ? 'อยู่ใกล้ตัว' : 'อยู่ไกลตัว'})`, a, w: ['This is', 'That is', 'These are', 'Those are'].filter(x => x !== a), ex: 'ใกล้: this/these ไกล: that/those — 1 สิ่งใช้ is หลายสิ่งใช้ are', lv: 2 }; };
const SUBJS = [['I', 'have', 'am', 'can'], ['You', 'have', 'are', 'can'], ['We', 'have', 'are', 'can'], ['They', 'have', 'are', 'can'], ['He', 'has', 'is', 'can'], ['She', 'has', 'is', 'can'], ['My mother', 'has', 'is', 'can'], ['Phum', 'has', 'is', 'can'], ['It', 'has', 'is', 'can'], ['The cats', 'have', 'are', 'can']];
const grmGen = r => { const [s, h, be] = r.pick(SUBJS); const t = I(r, 0, 2);
  if (t === 0) { const o = r.pick(['a red pen', 'two eyes', 'a big bag', 'a new bike', 'many books', 'a small dog']); return { q: `${s} ___ ${o}.`, a: h, w: [h === 'has' ? 'have' : 'has', 'is', 'are'], ex: 'He/She/It/ชื่อคนเดียว ใช้ has · I/You/We/They ใช้ have', lv: 2 }; }
  if (t === 1) { const o = r.pick(['happy', 'a student', 'tall', 'hungry', 'at school', 'my friend'].filter(x => !(be === 'are' && /^a /.test(x)))); const all = ['am', 'is', 'are']; return { q: `${s} ___ ${o}.`, a: be, w: all.filter(x => x !== be).concat(['be']), ex: 'I am · He/She/It is · You/We/They are', lv: 2 }; }
  const v = r.pick(['swim', 'run fast', 'sing', 'draw a cat', 'ride a bike', 'read']); return { q: `${s} ___ ${v}. (สามารถ)`, a: 'can', w: ['cans', 'is', 'are'], ex: 'can + กริยาช่องที่ 1 ใช้ได้กับทุกประธาน ไม่เติม s', lv: 2 }; };
const TIMEW = r => { const h = I(r, 1, 12), m = r.pick([0, 0, 30]); const s = m ? `half past ${nw(h)}` : `${nw(h)} o'clock`; const wr = [[h % 12 + 1, m], [h, m ? 0 : 30], [(h + 5) % 12 + 1, m]].map(([a, b]) => b ? `half past ${nw(a)}` : `${nw(a)} o'clock`);
  return { q: `What time is it?`, fig: QB.fig.clock(h, m), a: `It's ${s}.`, w: wr.map(x => `It's ${x}.`), ex: m ? `${h}:30 = half past ${nw(h)}` : `${h}:00 = ${nw(h)} o'clock`, lv: 2 }; };
const ORD = [['first', '1st', 'ที่ 1'], ['second', '2nd', 'ที่ 2'], ['third', '3rd', 'ที่ 3'], ['fourth', '4th', 'ที่ 4'], ['fifth', '5th', 'ที่ 5'], ['sixth', '6th', 'ที่ 6'], ['seventh', '7th', 'ที่ 7'], ['eighth', '8th', 'ที่ 8'], ['ninth', '9th', 'ที่ 9'], ['tenth', '10th', 'ที่ 10']];
const dayGen = r => { const i = I(r, 0, 6), k = r.pick([1, -1]); const D = DAYW.map(x => x[0]); const a = D[(i + k + 7) % 7];
  return { q: `${k > 0 ? 'Today' : 'Tomorrow'} is ${D[i]}. ${k > 0 ? 'Tomorrow' : 'Today'} is ___.`, a, w: r.sample(D.filter(x => x !== a), 3), ex: D.join(' → '), lv: 3 }; };
const READE = [{ t: 'I am Phum. I am eight years old. I have a dog. Its name is Lucky. Lucky is brown. I like to play with Lucky in the park.', qs: [['How old is Phum?', 'eight', 'seven', 'nine', 'ten'], ['What is the dog\'s name?', 'Lucky', 'Phum', 'Brownie', 'Tiger'], ['What color is Lucky?', 'brown', 'black', 'white', 'yellow'], ['Where do they play?', 'in the park', 'at school', 'in the kitchen', 'at the zoo']] },
  { t: 'This is my family. My father is a doctor. My mother is a teacher. I have one sister. Her name is Ploy. We live in Chiang Mai.', qs: [['What is father\'s job?', 'a doctor', 'a teacher', 'a farmer', 'a pilot'], ['What is mother\'s job?', 'a teacher', 'a doctor', 'a nurse', 'a cook'], ['Who is Ploy?', 'my sister', 'my mother', 'my brother', 'my aunt'], ['Where do they live?', 'Chiang Mai', 'Bangkok', 'Phuket', 'Khon Kaen']] },
  { t: 'Today is Monday. It is rainy. Tom has a red umbrella. He goes to school by bus. He likes English and Art.', qs: [['What day is it?', 'Monday', 'Sunday', 'Friday', 'Tuesday'], ['How is the weather?', 'rainy', 'sunny', 'windy', 'snowy'], ['What color is the umbrella?', 'red', 'blue', 'green', 'pink'], ['How does Tom go to school?', 'by bus', 'by car', 'on foot', 'by bike']] },
  { t: 'Mali goes to the market with her mother. They buy three mangoes, two fish and some eggs. Mali likes mangoes very much.', qs: [['Where does Mali go?', 'to the market', 'to the zoo', 'to school', 'to the hospital'], ['How many mangoes do they buy?', 'three', 'two', 'four', 'five'], ['What does Mali like?', 'mangoes', 'fish', 'eggs', 'bananas'], ['Who goes with Mali?', 'her mother', 'her father', 'her sister', 'her teacher']] },
  { t: 'There is a big tree in my garden. Two birds live in the tree. A cat sits under the tree. The birds sing every morning.', qs: [['Where is the tree?', 'in my garden', 'at school', 'in the house', 'in the zoo'], ['How many birds are there?', 'two', 'one', 'three', 'four'], ['Where is the cat?', 'under the tree', 'in the tree', 'on the house', 'next to the car'], ['When do the birds sing?', 'every morning', 'every night', 'on Sunday', 'at noon']] }];
const readE = r => { const p = r.pick(READE); const [q, a, ...w] = r.pick(p.qs); return { q: `<blockquote>${p.t}</blockquote>${q}`, a, w, ex: 'อ่านเรื่องแล้วหาคำตอบจากประโยคในเรื่อง', lv: 2 }; };
const ANIQ = [['Which animal can fly?', 'bird', 'fish', 'cow', 'pig', 'นกบินได้', 1], ['Which animal can swim?', 'fish', 'bird', 'cat', 'horse', 'ปลาว่ายน้ำได้', 1], ['Which animal is very big and has a long nose (trunk)?', 'elephant', 'monkey', 'rabbit', 'ant', 'ช้างมีงวง', 2], ['Which animal says "moo"?', 'cow', 'dog', 'cat', 'duck', 'วัวร้องมอ', 1], ['Which animal says "quack"?', 'duck', 'pig', 'cow', 'lion', 'เป็ดร้องก้าบ', 1], ['Which animal has a long neck?', 'giraffe', 'pig', 'frog', 'cat', 'ยีราฟคอยาว', 2], ['Which animal likes bananas?', 'monkey', 'snake', 'fish', 'hen', 'ลิงชอบกล้วย', 1], ['Which animal can hop and has long ears?', 'rabbit', 'snake', 'fish', 'bird', 'กระต่ายหูยาว กระโดด', 2], ['Which animal gives us eggs?', 'hen', 'dog', 'cow', 'cat', 'แม่ไก่ออกไข่', 2], ['Which animal gives us milk?', 'cow', 'hen', 'fish', 'snake', 'วัวให้นม', 2]];
const sent = H.facts([['เลือกประโยคที่ถูกต้อง', 'I like apples.', 'I likes apples.', 'Me like apples.', 'I liking apples.', 'I + กริยาไม่เติม s', 3], ['เลือกประโยคที่ถูกต้อง', 'She is my sister.', 'She are my sister.', 'She am my sister.', 'Her is my sister.', 'She + is', 2], ['เลือกประโยคที่ถูกต้อง', 'They are students.', 'They is students.', 'They am students.', 'Them are students.', 'They + are', 2], ['เลือกประโยคที่ถูกต้อง', 'He has a cat.', 'He have a cat.', 'He haves a cat.', 'He is have a cat.', 'He + has', 2], ['เลือกประโยคที่ถูกต้อง', 'It is an egg.', 'It is a egg.', 'It are an egg.', 'It is egg an.', 'สระ a e i o u นำหน้าใช้ an', 3], ['เลือกประโยคที่ถูกต้อง', 'I can swim.', 'I can swims.', 'I cans swim.', 'I can to swim.', 'can + กริยาช่อง 1', 3], ['"Is this your bag?" ตอบรับว่าอะไร', 'Yes, it is.', 'Yes, I am.', 'Yes, it are.', 'No, I do.', 'Is ... ? ตอบ Yes, it is. / No, it isn\'t.', 2], ['"Can you swim?" ตอบปฏิเสธว่าอะไร', "No, I can't.", 'No, I am not.', "No, it isn't.", 'Yes, I can.', 'Can ... ? ตอบ No, I can\'t.', 2], ['"Do you like milk?" ตอบรับว่าอะไร', 'Yes, I do.', 'Yes, I am.', 'Yes, I can.', 'Yes, it is.', 'Do ... ? ตอบ Yes, I do.', 3], ['___ is your name?', 'What', 'Where', 'Who', 'How', 'ถามชื่อใช้ What', 2], ['___ old are you?', 'How', 'What', 'Where', 'Who', 'ถามอายุ How old', 2], ['___ is your teacher? — Miss Jane.', 'Who', 'What', 'Where', 'How', 'ถามคนใช้ Who', 3], ['___ is the cat? — It is under the table.', 'Where', 'Who', 'What', 'How', 'ถามสถานที่ Where', 3], ['___ many pens do you have? — Five.', 'How', 'What', 'Who', 'Where', 'ถามจำนวน How many', 3], ['I have ___ apple.', 'an', 'a', 'two', 'many', 'apple ขึ้นต้นด้วยสระ ใช้ an', 2], ['I have ___ ball.', 'a', 'an', 'two', 'many', 'ball ขึ้นต้นด้วยพยัญชนะ ใช้ a', 2], ['She ___ to school every day.', 'goes', 'go', 'going', 'is go', 'She + กริยาเติม s/es', 3], ['We ___ football after school.', 'play', 'plays', 'playing', 'is play', 'We + กริยาไม่เติม s', 3]]);
const oppE = H.pairs([['big', 'small'], ['tall', 'short'], ['hot', 'cold'], ['fast', 'slow'], ['old', 'new'], ['happy', 'sad'], ['up', 'down'], ['open', 'close'], ['day', 'night'], ['fat', 'thin'], ['black', 'white'], ['in', 'out'], ['long', 'short (สั้น)'], ['yes', 'no'], ['come', 'go']], { fq: w => `คำตรงข้ามของ "${w}" คือข้อใด`, rq: false, ex: (a, b) => `${a} ↔ ${b}` });
/* ================= ป.1 ================= */
reg(1, 'english', [
  ['Alphabet A–Z', H.mix([abcGen, 2], [phGen, 2])],
  ['Greetings & Classroom Language', facts(GREET)],
  ['Numbers 1–20', numE(20)],
  ['Colors', vocab(COL)],
  ['Animals', H.mix([vocab(ANI), 2], [facts(ANIQ), 1])],
  ['My Family', vocab(FAMW)],
  ['My Body', vocab(BODY)],
  ['School Things', vocab(SCH)],
  ['Fruits & Food', vocab(FOOD)],
  ['Shapes', vocab(SHP)]
]);
/* ================= ป.2 ================= */
reg(2, 'english', [
  ['Phonics & Alphabet', H.mix([phGen, 2], [abcGen, 1])],
  ['Numbers 1–50', numE(50)],
  ['Action Words', vocab(ACT)],
  ['Days of the Week', H.mix([vocab(DAYW), 2], [dayGen, 1])],
  ['Weather', vocab(WEA)],
  ['Clothes', vocab(CLO)],
  ['This / That / These / Those', thisGen],
  ['Prepositions (in, on, under)', prepGen],
  ['Feelings & Adjectives', H.mix([vocab(FEEL), 1], [vocab(ADJ), 1], [oppE, 1])],
  ['Greetings & Questions', facts(GREET)]
]);
/* ================= ป.3 ================= */
reg(3, 'english', [
  ['Numbers 1–100 & Ordinals', H.mix([numE(100), 3], [H.pairs(ORD.map(x => [x[0], `${x[1]} (${x[2]})`]), { fq: w => `"${w}" หมายถึงลำดับใด`, rq: d => `"${d}" ภาษาอังกฤษคือคำใด` }), 1])],
  ['Months of the Year', vocab(MONW)],
  ['Telling Time', TIMEW],
  ['Places & Jobs', H.mix([vocab(PLACE), 1], [vocab(JOB), 1])],
  ['Plurals (s / es / ies)', plGen],
  ['am / is / are · have / has · can', grmGen],
  ['Making Sentences & Questions', sent],
  ['Prepositions of Place', prepGen],
  ['Opposites', H.mix([oppE, 2], [vocab(ADJ), 1])],
  ['Reading Short Stories', readE]
]);
})();
