// الأسماء بالإنجليزي، والنقط والرتب، والتحديات.
// الملف ده بيتحمّل قبل app.js: هنا بيانات ودوال بس، وبتستخدم أدوات app.js وقت التشغيل
'use strict';

// ---------- القطع والكلمات ----------
// w: الاسم | ar: بالعربي | s: النطق | l: حرفها في كتابة النقلات | v: قيمتها | mv: حركتها | x: معلومة تثبّت الاسم
const EN = [0,
  { w: 'Pawn', ar: 'العسكري', s: 'بون', l: '', v: 1, mv: 'بيمشي لقدام وبياكل بالورب', x: 'أولها <bdi>P</bdi> مش <bdi>B</bdi>. وهو القطعة الوحيدة اللي مالهاش حرف: <bdi>e4</bdi> لوحدها يعني عسكري راح <bdi>e4</bdi>.' },
  { w: 'Knight', ar: 'الحصان', s: 'نايت', l: 'N', v: 3, mv: 'بينط حرف <bdi>L</bdi>', x: 'معناها فارس. حرف <bdi>K</bdi> في الأول مابيتنطقش، وعشان كده حرفها <bdi>N</bdi>.' },
  { w: 'Bishop', ar: 'الفيل', s: 'بيشَب', l: 'B', v: 3, mv: 'بيمشي بالورب', x: 'معناها أسقف. بص على راسه: شبه عمامة الأسقف بالشق اللي فيها.' },
  { w: 'Rook', ar: 'الطابية', s: 'رُوك', l: 'R', v: 5, mv: 'بتمشي في خط مستقيم', x: 'ناس كتير بتقول <bdi>Castle</bdi>، بس اسمها الصح في الشطرنج <bdi>Rook</bdi>.' },
  { w: 'Queen', ar: 'الوزير', s: 'كوين', l: 'Q', v: 9, mv: 'بيمشي في كل الاتجاهات', x: 'معناها ملكة. إحنا بنقول وزير، وهما بيقولوا ملكة، وهي هي نفس القطعة.' },
  { w: 'King', ar: 'الملك', s: 'كينج', l: 'K', v: 0, mv: 'بيمشي مربع واحد في أي اتجاه', x: 'زي العربي بالظبط: ملك. وحرفها <bdi>K</bdi>.' }];
const ROW = [4, 2, 3, 5, 6, 1]; // ترتيبها على الرقعة
const WORDS = [
  ['Board', 'بورد', 'الرقعة'], ['Square', 'سكوير', 'مربع'], ['Move', 'موف', 'نقلة'], ['Your move', 'يور موف', 'دورك'], ['Capture', 'كابتشر', 'أكل قطعة'],
  ['Check', 'تشيك', 'كش'], ['Checkmate', 'تشيكميت', 'كش مات'], ['Stalemate', 'ستيلميت', 'خنق'], ['Draw', 'درو', 'تعادل'], ['Castling', 'كاسلينج', 'تبييت'],
  ['Promotion', 'بروموشن', 'ترقية العسكري'], ['En passant', 'أون باسون', 'الأكل في المرور'], ['Fork', 'فورك', 'شوكة'], ['Pin', 'بِن', 'تثبيت'], ['Skewer', 'سكيوَر', 'سيخ'],
  ['Discovered check', 'ديسكَفَرد تشيك', 'كش مكشوف'], ['Piece value', 'بيس ڤاليو', 'قيمة القطعة'], ['Opening', 'أوبنينج', 'بداية الدور'], ['Endgame', 'إندجيم', 'نهاية الدور'],
  ['Ladder mate', 'لادر ميت', 'كش مات بطابيتين'], ['Blunder', 'بلاندر', 'غلطة كبيرة'], ['Good game', 'جود جيم', 'دور حلو']
].map(([w, s, ar]) => ({ w, s, ar }));
const LEN = { board: 'Board', rook: 4, bishop: 3, queen: 5, king: 6, knight: 2, pawn: 1, promo: 'Promotion', value: 'Piece value', check: 'Check', mate: 'Checkmate', castle: 'Castling', enpassant: 'En passant', draw: 'Stalemate', fork: 'Fork', pin: 'Pin', discover: 'Discovered check', opening: 'Opening', endrooks: 'Ladder mate', endqueen: 'Endgame' };
const wordOf = id => typeof LEN[id] === 'number' ? EN[LEN[id]] : WORDS.find(x => x.w === LEN[id]);
const enx = h => { // أول مرة يتذكر اسم القطعة بالعربي، حط الإنجليزي جنبه
  if (!st.tag || !h) return h; const seen = new Set();
  return h.replace(/(العسكري|الحصان|الفيل|الطابية|الوزير|الملك)(?![\u0621-\u0652])/g, a => { if (seen.has(a)) return a; seen.add(a); return `${a} <bdi class="e">${EN.find(q => q.ar === a).w}</bdi>`; });
};

// ---------- النطق (صوت الموبايل نفسه، ومن غير نت) ----------
const Voice = {
  list() { try { return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch { return []; } },
  last: '', at: 0, u: null,
  say(t, force) {
    if (!('speechSynthesis' in window) || !force && !st.snd) return false;
    try {
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      const u = this.u = new SpeechSynthesisUtterance(t), L = this.list(), v = L.find(x => /samantha|google us english/i.test(x.name)) || L.find(x => /daniel|aria|jenny|zira/i.test(x.name));
      u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = .82; speechSynthesis.speak(u); this.last = t; this.at = Date.now(); return true;
    } catch { return false; }
  },
  touch(t) { if (t !== this.last || Date.now() - this.at > 5000) this.say(t); } // نفس القطعة ورا بعض ماتتكررش
};
const SPK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>';
const sayBtn = w => `<button class="say" data-say="${w}" aria-label="اسمع ${w}">${SPK}<bdi>${w}</bdi></button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; if (!Voice.say(b.dataset.say, true) || !Voice.list().length) setTimeout(() => { if (!Voice.list().length) toast('مفيش صوت إنجليزي على الجهاز ده'); }, 700); });

// ---------- النقط والرتب ----------
const RANK = [[1, 0], [2, 80], [3, 200], [4, 450], [5, 900], [6, 1600]], GOAL = 40;
let ME = null;
const day = (o = 0) => { const d = new Date(); d.setDate(d.getDate() + o); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function meNow() {
  if (!ME) { ME = mem.get('me', null); if (!ME) { ME = { p: Object.keys(learned).length * 20 + Object.values(solved).reduce((n, v) => n + (v > 1 ? 10 : 5), 0), d: '', t: 0, s: 0 }; mem.set('me', ME); } }
  return ME;
}
const rankAt = p => { let i = 0; while (i < 5 && p >= RANK[i + 1][1]) i++; return i; };
const streakNow = () => { const m = meNow(); return m.d === day() || m.d === day(-1) ? m.s : 0; }, todayPts = () => { const m = meNow(); return m.d === day() ? m.t : 0; };
const pts = n => n === 1 ? 'نقطة' : n === 2 ? 'نقطتين' : n < 11 ? `${n} نقط` : `${n} نقطة`, days = n => n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : n < 11 ? `${n} أيام` : `${n} يوم`;
function gain(n) {
  if (n <= 0) return; const m = meNow(), r0 = rankAt(m.p), t0 = todayPts(); if (m.d !== day()) { m.s = m.d === day(-1) ? m.s + 1 : 1; m.d = day(); m.t = 0; }
  m.p += n; m.t += n; mem.set('me', m); const r1 = rankAt(m.p);
  toast(t0 < GOAL && m.t >= GOAL ? `+${n}، وخلصت هدف النهارده` : n < 3 ? `+${n} نقطة` : `+${pts(n)}`);
  if (r1 > r0) { const id = run; setTimeout(() => { if (id !== run || !$('sheet').hidden) return; const p = EN[RANK[r1][0]]; snd('win'); party(); Voice.say(p.w); sheet(`<div class="rup">${pic('w' + ' PNBRQK'[RANK[r1][0]])}<h2>بقيت <bdi>${p.w}</bdi></h2><p>${p.ar} بالإنجليزي، ودي رتبتك الجديدة.${r1 < 5 ? ` اللي بعدها <bdi>${EN[RANK[r1 + 1][0]].w}</bdi> عند ${RANK[r1 + 1][1]} نقطة.` : ' دي أعلى رتبة.'}</p></div>`, [['كمّل', () => {}, 'go']]); }, 1100); }
}
const pill = () => { const m = meNow(), r = RANK[rankAt(m.p)][0]; return `<button class="rk" id="rk" aria-label="رتبتك ${EN[r].w}، ${pts(m.p)}">${pic('w' + ' PNBRQK'[r])}<span>${m.p}</span></button>`; };
function ladder() {
  const m = meNow(), r = rankAt(m.p);
  sheet(`<h2>الرتب</h2><ul class="lad">${RANK.map(([p, n], i) => `<li class="${i === r ? 'cur' : i > r ? 'far' : ''}">${pic('w' + ' PNBRQK'[p])}<b><bdi>${EN[p].w}</bdi></b><span>${EN[p].ar}</span><i>${i === r ? 'رتبتك' : n ? `${n} نقطة` : ''}</i></li>`).join('')}</ul>`, [['تمام', () => {}, 'go']]);
}
let toT = 0;
function toast(x) { let e = $('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = x; e.className = ''; void e.offsetWidth; e.className = 'on'; clearTimeout(toT); toT = setTimeout(() => { e.className = ''; }, 1900); }
const noParty = () => { for (const d of document.querySelectorAll('.party')) d.remove(); };
function party() { // قطع شطرنج بتنزل زي الورق الملون
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; noParty(); const d = document.createElement('div'); d.className = 'party'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = Array.from({ length: 18 }, (_, i) => `<svg viewBox="0 0 100 100" style="left:${(i * 5.4 + Math.random() * 4).toFixed(1)}%;--r:${Math.round(Math.random() * 500 - 250)}deg;animation-delay:${(Math.random() * .45).toFixed(2)}s;width:${26 + Math.random() * 20 | 0}px"><use href="#${i % 3 ? 'w' + 'PNBRQK'[i % 6] : 'star'}"/></svg>`).join(''); document.body.append(d); setTimeout(() => d.remove(), 2600);
}

// ---------- أدوات مشتركة ----------
const rnd = n => Math.random() * n | 0, mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }, wk = p => 'w' + ' PNBRQK'[p];
const fenOf = A => { let o = ''; for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const p = A[r * 8 + f]; if (!p) { e++; continue; } if (e) { o += e; e = 0; } const l = ' pnbrqk'[p & 7]; o += p & 8 ? l : l.toUpperCase(); } if (e) o += e; if (r) o += '/'; } return o + ' w - - 0 1'; };
const know = () => mem.get('names', {}), mastered = () => { const k = know(); return ROW.filter(p => (k[EN[p].w] || 0) > 2).length; };
const best = (k, v, low) => { const o = mem.get('b-' + k, null), y = o === null || (low ? v < o : v > o); if (y) mem.set('b-' + k, v); return y && o !== null; };
function over(o) { // شاشة نهاية أي تحدي
  snd(o.good ? 'win' : 'ok');
  screen(o.t, `<div class="done">${pic(o.ic)}<h2>${o.h}</h2><p>${o.x}</p></div><div class="bar" style="max-width:420px;margin:14px auto"><button class="btn" id="ov0">${o.b0 || 'كل التحديات'}</button><button class="btn go" id="ov1">${o.b1 || 'العب تاني'}</button></div>`, () => home(st.tab)); $('view').onclick = null;
  on('ov0', o.f0 || (() => home('fun'))); on('ov1', o.f1); if (o.good) party(); gain(o.pts);
}

// ---------- الأسماء بالإنجليزي ----------
const strip6 = () => { const k = know(); return `<div class="strip" dir="ltr">${ROW.map(p => `<button data-p="${p}" aria-label="${EN[p].w}، ${EN[p].ar}">${pic(wk(p))}<bdi>${EN[p].w}</bdi>${(k[EN[p].w] || 0) > 2 ? `<span class="ok" role="img" aria-label="حفظتها">${ic('ok')}</span>` : ''}</button>`).join('')}</div>`; };
function nameCard(p) {
  const i = ROW.indexOf(p), q = EN[p];
  screen('القطع بالإنجليزي', `<div class="duo"><div class="here"></div><div class="side"><div class="nm"><div><h2><bdi>${q.w}</bdi></h2><p>${q.ar}، وتتنطق «${q.s}»</p></div><button class="btn go hear" data-say="${q.w}">${SPK} اسمعها</button></div><div class="talk" id="talk" style="min-height:0"></div><div class="facts"><div><b><bdi>${q.l || 'مالوش'}</bdi></b><span>حرفها</span></div><div><b>${q.v || 'الدور كله'}</b><span>قيمتها</span></div></div><div class="bar" id="bar"><button class="btn" id="pv" ${i ? '' : 'disabled'}>اللي قبلها</button><button class="btn go" id="nx">${i < 5 ? `<bdi>${EN[ROW[i + 1]].w}</bdi>` : 'اختبر نفسك'}</button></div></div></div>`, () => home(st.tab)); $('view').onclick = null;
  const A = Array(64).fill(0), s = p === 1 ? sqi('d2') : sqi('d4'); A[s] = p; C.from(fenOf(A)); const mk = { [s]: 'hl' }; for (const m of C.legal()) mk[mT(m)] = 'good'; B.set({ P: C.place(), marks: mk });
  talkRaw('', `${q.mv}. ${q.x}`); Voice.say(q.w);
  on('pv', () => nameCard(ROW[i - 1])); on('nx', () => i < 5 ? nameCard(ROW[i + 1]) : quiz('p'));
}
function wordsPage() {
  const row = q => `<button class="wd" data-say="${q.w}"><bdi>${q.w}</bdi><span>${q.ar}<small>${q.s}</small></span>${SPK}</button>`, sw = (id, k, t, x) => `<button class="sw" id="${id}" role="switch" aria-checked="${!!st[k]}"><span>${t}<small>${x}</small></span><i></i></button>`;
  screen('كلمات الشطرنج', `<div class="setup"><p class="note" style="margin-bottom:12px">اضغط على أي كلمة تسمعها.</p><button class="btn go" id="wq" style="width:100%;margin-bottom:14px">اختبر نفسك في الكلمات</button><div class="wds">${ROW.map(p => row(EN[p])).join('')}${WORDS.map(row).join('')}</div>
<p class="h2">وانت بتلعب</p>${sw('s1', 'tag', 'الاسم بالإنجليزي', 'يظهر فوق القطعة لما تلمسها، وجنب اسمها في الشرح')}${sw('s2', 'say', 'انطق الاسم', 'تسمع اسم القطعة لما تلمسها')}</div>`, () => home(st.tab)); $('view').onclick = null;
  on('wq', () => quiz('w')); for (const [id, k] of [['s1', 'tag'], ['s2', 'say']]) on(id, () => { st[k] = !st[k]; keep(); $(id).setAttribute('aria-checked', st[k]); });
}

// ---------- تحدي الأسماء ----------
function quiz(mode) {
  const N = 10, pcs = mode === 'p', all = pcs ? ROW.map(p => ({ ...EN[p], p })) : [...WORDS, ...ROW.map(p => ({ ...EN[p], p }))], title = pcs ? 'اسمها إيه؟' : 'كلمات الشطرنج';
  let i = 0, right = 0, last = '', k = know(); const res = [], miss = new Set(), r = screen(title, `<div class="qz"><div class="dots" id="qd"></div><p class="ask" id="ask"></p><div id="qv"></div><div id="op"></div><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div></div>`, () => home(st.tab)); $('view').onclick = null;
  const lead = q => q.p ? pic(wk(q.p)) : '';
  function choose() { // اللي لسه ماحفظهاش بتيجي أكتر
    const L = all.filter(q => q.w !== last).map(q => [q, miss.has(q.w) ? 7 : 4 - Math.min(3, k[q.w] || 0)]); let x = Math.random() * L.reduce((n, y) => n + y[1], 0); for (const [q, w] of L) if ((x -= w) < 0) return q; return L[0][0];
  }
  function next() {
    if (i >= N) return finish(); const q = choose(), lv = k[q.w] || 0; last = q.w; const n = lv < 1 ? 3 : 4, opts = mix([q, ...mix(all.filter(o => o.w !== q.w && o.ar !== q.ar)).slice(0, n - 1)]);
    const kinds = pcs ? (lv < 1 ? ['name', 'pick'] : ['name', 'pick', 'move', ...(q.l ? ['let'] : [])]) : ['en', 'ar']; if (st.snd && Voice.list().length && lv > 0) kinds.push('hear'); const t = kinds[rnd(kinds.length)];
    $('qd').innerHTML = Array.from({ length: N }, (_, j) => `<i class="${j < i ? res[j] ? 'on' : 'off' : j === i ? 'cur' : ''}"></i>`).join(''); B.el.remove(); B.clean();
    const names = opts.map(o => [`<bdi>${o.w}</bdi>`, 'btn w']), pics = opts.map(o => [pic(wk(o.p)), 'sqr']), ars = opts.map(o => [o.ar, 'btn']);
    let ask, view, O = names;
    if (t === 'name') { ask = 'اسمها إيه بالإنجليزي؟'; view = `<div class="big">${lead(q)}</div>`; }
    else if (t === 'pick') { ask = 'فين القطعة دي؟'; view = `<div class="word">${q.w}</div>`; O = pics; Voice.say(q.w); }
    else if (t === 'move') { ask = 'مين اللي بيتحرك كده؟'; view = '<div class="mini here"></div>'; }
    else if (t === 'let') { ask = `النقلة <bdi>${q.l}${['f3', 'c4', 'd5', 'e2'][rnd(4)]}</bdi>، مين اللي اتحرك؟`; view = `<div class="word">${q.l}</div>`; }
    else if (t === 'hear') { ask = pcs ? 'اسمع واختار القطعة' : 'اسمع واختار المعنى'; view = `<button class="big spk" data-say="${q.w}" aria-label="اسمع تاني">${SPK}</button>`; O = pcs ? pics : ars; setTimeout(() => { if (r === run) Voice.say(q.w, true); }, 250); }
    else if (t === 'en') { ask = 'معناها إيه؟'; view = `<div class="word">${q.w}</div>`; O = ars; Voice.say(q.w); }
    else { ask = 'اسمها إيه بالإنجليزي؟'; view = `<div class="word a">${q.ar}</div>`; }
    $('ask').innerHTML = ask; $('qv').innerHTML = view; $('op').className = 'opts' + (O === pics ? ' ps' : '') + (opts.length === 3 ? ' t3' : ''); $('op').innerHTML = opts.map((o, j) => `<button class="${O[j][1]}" data-o="${j}" ${O === pics ? `aria-label="${o.ar}"` : ''}>${O[j][0]}</button>`).join('');
    if (t === 'move') { const h = document.querySelector('.here'); h.append(B.el); const A = Array(64).fill(0), s = sqi(q.p === 1 ? 'd2' : 'd4'); A[s] = q.p; C.from(fenOf(A)); const mk = { [s]: 'hl' }; for (const m of C.legal()) mk[mT(m)] = 'good'; B.set({ P: Array(64).fill(0), marks: mk }); }
    $('talk').className = 'talk ghost'; $('talk').innerHTML = ''; $('bar').innerHTML = '';
    $('op').onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; const o = opts[+b.dataset.o], ok = o === q; for (const c of $('op').children) { c.disabled = true; if (opts[+c.dataset.o] === q) c.classList.add('yes'); } if (t === 'move') B.set({ P: C.place() });
      res[i] = ok; i++; k = know(); const eq = `<bdi>${q.w}</bdi> يعني ${q.ar.replace(/^ال/, '')}، وتتنطق «${q.s}».`;
      if (ok) { right++; miss.delete(q.w); k[q.w] = (k[q.w] || 0) + 1; mem.set('names', k); snd('ok'); if (t !== 'hear') setTimeout(() => { if (r === run) Voice.say(q.w); }, 180); talkRaw('صح', eq, 'good'); later(next, 1500); }
      else { b.classList.add('not'); miss.add(q.w); k[q.w] = 0; mem.set('names', k); snd('no'); Voice.say(q.w); talkRaw(o.p && q.p ? `دي <bdi>${o.w}</bdi>` : 'مش دي', eq + (q.p ? ' ' + q.x : ''), 'bad'); $('bar').innerHTML = '<button class="btn go" id="cn">كمّل</button>'; on('cn', next); }
      $('qd').children[i - 1].className = ok ? 'on' : 'off';
    };
  }
  function finish() { best('quiz' + mode, right); over({ t: title, ic: right > 7 ? 'wQ' : 'wP', good: right > 7, h: right === N ? 'كلها صح' : `${right} من ${N}`, x: miss.size ? `راجع: <bdi>${[...miss].join(', ')}</bdi>. هتيجيلك أكتر المرة الجاية.` : pcs && mastered() === 6 ? 'حفظت أسماء القطع الستة. جرّب بقية الكلمات.' : 'كل ما تكررها، تثبت أكتر.', pts: right * 2 + (right === N ? 5 : 0), f1: () => quiz(mode) }); }
  next();
}
const talkRaw = (t, x, c = '') => { const e = $('talk'); if (e) { e.className = 'talk ' + c; e.innerHTML = (t ? `<b class="t">${t}</b>` : '') + x; } };

// ---------- اقلب ووصّل ----------
function memory() {
  const cards = mix(ROW.flatMap(p => [{ p, k: 'pic' }, { p, k: 'en' }])); let open = [], n = 0, found = 0, lock = false;
  const r = screen('اقلب ووصّل', `<div class="duo m1"><div class="cards" id="cs">${cards.map((_, i) => `<button data-i="${i}" aria-label="كارت ${i + 1} مقلوب"><span></span></button>`).join('')}</div><div class="side"><div class="talk" id="talk" role="status" style="min-height:0"></div></div></div>`, () => home(st.tab)); $('view').onclick = null;
  const tell2 = () => talkRaw('', n ? `المحاولات: ${n}، ووصّلت ${found} من 6.` : 'اقلب كارتين: القطعة واسمها بالإنجليزي.'), el = i => $('cs').children[i];
  const face = (i, up) => { const e = el(i), c = cards[i]; e.classList.toggle('up', up); e.firstChild.innerHTML = up ? c.k === 'pic' ? pic(wk(c.p)) : `<bdi>${EN[c.p].w}</bdi>` : ''; e.setAttribute('aria-label', up ? (c.k === 'pic' ? EN[c.p].ar : EN[c.p].w) : `كارت ${i + 1} مقلوب`); };
  tell2(); $('cs').onclick = e => {
    const b = e.target.closest('button'); if (!b || lock) return; const i = +b.dataset.i; if (b.classList.contains('up')) return; face(i, true); snd('m'); open.push(i); if (cards[i].k === 'en') Voice.say(EN[cards[i].p].w); if (open.length < 2) return;
    n++; const [x, y] = open, ok = cards[x].p === cards[y].p; open = [];
    if (ok) { found++; for (const j of [x, y]) el(j).classList.add('hit'); setTimeout(() => { if (r === run) { snd('ok'); if (cards[i].k === 'pic') Voice.say(EN[cards[i].p].w); } }, 200); tell2(); if (found === 6) { const rec = best('mem', n, true); later(() => over({ t: 'اقلب ووصّل', ic: 'wN', good: true, h: rec ? `رقم جديد: ${n} محاولة` : `خلصتها في ${n} محاولة`, x: `أحسن رقم ليك ${mem.get('b-mem', n)}. أقل عدد ممكن 6.`, pts: n < 10 ? 20 : n < 14 ? 15 : 10, f1: memory }), 900); } }
    else { lock = true; tell2(); later(() => { face(x, false); face(y, false); lock = false; }, 1100); }
  };
}

// ---------- صياد النجوم ----------
function reach(A, s, p) { // أقل عدد نقلات من المربع s لكل مربع
  const D = new Map([[s, 0]]), q = [s]; while (q.length) { const a = q.shift(), F = A.slice(); F[a] = p; X.from(fenOf(F)); for (const m of X.legal()) if (mF(m) === a && !D.has(mT(m))) { D.set(mT(m), D.get(a) + 1); q.push(mT(m)); } } return D;
}
function hunt() {
  let n = 0, left = 60000, on0 = false, p = 0, same = 0, at = sqi('d4'), star = -1, A = Array(64).fill(0);
  const r = screen('صياد النجوم', `<div class="duo"><div class="here"></div><div class="side"><div class="hud"><b id="hn">0</b><span class="pb"><i id="hb" style="width:100%"></i></span><span id="ht">60</span></div><div class="talk" id="talk" role="status" style="min-height:0"></div></div></div>`, () => home(st.tab)); $('view').onclick = null;
  const say2 = () => talkRaw(`<bdi>${EN[p].w}</bdi>`, `${EN[p].ar} ${EN[p].mv}. ${on0 ? 'وصّلها للنجمة.' : 'وصّلها للنجمة. الوقت بيبدأ مع أول نقلة.'}`);
  const view = m => B.set({ P: C.place(), last: lastOf(m), marks: {}, stars: [star], moves: C.legal().filter(x => mF(x) === at), onMove: act });
  function next(m) {
    if (!p || same > 2) { const old = p; do p = [4, 3, 5, 2, 6][n < 3 ? 0 : rnd(5)]; while (p === old); same = 0; A = Array(64).fill(0); if (n > 7) for (let i = 0; i < Math.min(8, n >> 2); i++) { const s = 8 + rnd(48); if (s !== at) A[s] = 1; } if (on0) Voice.say(EN[p].w); m = 0; } same++;
    let D = reach(A, at, p); if (D.size < 4) { A = Array(64).fill(0); D = reach(A, at, p); } const want = n < 4 ? 1 + rnd(2) : p === 2 ? 1 + rnd(3) : 2; let L = [...D].filter(([s, d]) => d === want && s !== star); if (!L.length) L = [...D].filter(([, d]) => d > 0); star = L[rnd(L.length)][0];
    const F = A.slice(); F[at] = p; C.from(fenOf(F)); view(m); if (same === 1) say2();
  }
  const act = m => { if (!on0) { on0 = true; tick(); say2(); } C.mk(m); at = mT(m); C.from(C.fen().replace(' b ', ' w ')); if (at === star) { n++; $('hn').textContent = n; snd('ok'); next(m); } else { snd('m'); view(m); } };
  function tick() { let t0 = performance.now(); const id = setInterval(() => { if (r !== run) return clearInterval(id); const t = performance.now(); left -= Math.min(400, t - t0); t0 = t; $('hb').style.width = Math.max(0, left / 600) + '%'; $('ht').textContent = Math.max(0, Math.ceil(left / 1000)); $('hb').classList.toggle('low', left < 10000); if (left <= 0) { clearInterval(id); const rec = best('hunt', n); over({ t: 'صياد النجوم', ic: 'star', good: n > 7, h: rec ? `رقم جديد: ${n} نجمة` : `جمعت ${n} نجمة`, x: `أحسن رقم ليك ${mem.get('b-hunt', n)}.`, pts: Math.min(30, n), f1: hunt }); } }, 200); }
  next(0);
}

// ---------- مين يقدر ياكل؟ ----------
function eater() {
  let n = 0, life = 3, pos = null; const r = screen('مين يقدر ياكل؟', `<div class="duo"><div class="here"></div><div class="side"><div class="hud"><b id="hn">0</b><span class="lf" id="lf" role="img"></span></div><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div></div></div>`, () => home(st.tab)); $('view').onclick = null;
  function make() { // وضع فيه قطعة واحدة بس تقدر تاكل الهدف
    const cnt = Math.min(6, 3 + (n / 3 | 0)); for (let t = 0; t < 900; t++) {
      const A = Array(64).fill(0), free = () => { let s; do s = rnd(64); while (A[s]); return s; }, tg = free(), k = [1, 2, 3, 4, 5][rnd(5)]; if (k === 1 && (tg < 8 || tg > 55)) continue; A[tg] = k | 8;
      const L = mix([2, 3, 4, 5, 6, 1]).slice(0, cnt); let bad = false; for (const q of L) { const s = free(); if (q === 1 && (s < 8 || s > 47)) bad = true; A[s] = q; } if (bad) continue;
      X.from(fenOf(A)); const c = [...new Set(X.legal().filter(m => mT(m) === tg).map(mF))]; if (c.length !== 1) continue; const w = A[c[0]] & 7; if (w === 5 && Math.random() < .5 || pos && pos.w === w && Math.random() < .7) continue; return { A, tg, k, s: c[0], w }; } return null;
  }
  const hearts = () => { $('lf').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < life ? '' : 'out'}"><path d="M12 20S3.500 14.800 3.500 8.900A4.600 4.600 0 0 1 12 6.500a4.600 4.600 0 0 1 8.500 2.400C20.500 14.800 12 20 12 20z"/></svg>`).join(''); $('lf').setAttribute('aria-label', `فاضل ${life} محاولات`); };
  function next() {
    if (!life) { const rec = best('eat', n); return over({ t: 'مين يقدر ياكل؟', ic: 'wB', good: n > 7, h: rec ? `رقم جديد: ${n}` : `${n} صح`, x: `أحسن رقم ليك ${mem.get('b-eat', n)}. قبل أي نقلة في دورك، دور على مين يقدر ياكل ومين يتاكل.`, pts: Math.min(30, n * 2), f1: eater }); }
    pos = make() || pos; C.from(fenOf(pos.A)); $('bar').innerHTML = ''; B.set({ P: C.place(), last: [], arrow: null, marks: { [pos.tg]: 'hl' }, onTap: tap }); talkRaw(`مين يقدر ياكل <bdi>${EN[pos.k].w}</bdi>؟`, 'اضغط على القطعة البيضا اللي تقدر تاكلها.');
  }
  function tap(s) {
    const p = pos.A[s]; if (!p || p & 8) return; const a = EN[pos.w];
    if (s === pos.s) { n++; $('hn').textContent = n; const m = C.legal().find(x => mF(x) === s && mT(x) === pos.tg); C.mk(m); B.set({ P: C.place(), marks: { [pos.tg]: 'good' }, onTap: null }); snd('ok'); Voice.say(a.w); talkRaw(`<bdi>${a.w}</bdi>، صح`, `${a.ar} ${pos.w === 1 ? 'بياكل بالورب مربع واحد لقدام' : a.mv}.`, 'good'); later(next, 1300); }
    else { life--; hearts(); snd('no'); Voice.say(a.w); const o = EN[p & 7]; B.set({ marks: { [s]: 'bad', [pos.tg]: 'hl' }, arrow: [pos.s, pos.tg], onTap: null }); talkRaw(`<bdi>${o.w}</bdi> ماينفعش من هنا`, `${o.ar} ${o.mv}. اللي يقدر هو ${a.ar} <bdi class="e">${a.w}</bdi>.`, 'bad'); $('bar').innerHTML = `<button class="btn go" id="cn">${life ? 'كمّل' : 'شوف النتيجة'}</button>`; on('cn', next); }
  }
  hearts(); next();
}

// ---------- أدوار صغيرة: القطع بتزيد مرحلة مرحلة ----------
const MINI = [
  { id: 'p', t: 'حرب العساكر', n: 'العساكر بس', ic: 'wP', l: 6, f: '4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1' },
  { id: 'r', t: 'العساكر والطوابي', n: 'زوّد الطابيتين', ic: 'wR', l: 5, f: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1' },
  { id: 'b', t: 'انزل بالأفيال', n: 'زوّد الفيلين', ic: 'wB', l: 5, f: 'r1b1kb1r/pppppppp/8/8/8/8/PPPPPPPP/R1B1KB1R w KQkq - 0 1' },
  { id: 'n', t: 'كله ماعدا الوزير', n: 'زوّد الحصانين', ic: 'wN', l: 5, f: 'rnb1kbnr/pppppppp/8/8/8/8/PPPPPPPP/RNB1KBNR w KQkq - 0 1' }];
function miniHome() {
  const w = mem.get('mini', {}), nx = MINI.findIndex(m => !w[m.id]);
  screen('أدوار صغيرة', `<div class="setup"><p class="note" style="margin-bottom:14px">دور قصير بقاعدة سهلة: أول واحد يوصّل عسكري لآخر الرقعة يكسب. وكل مرحلة بتزود قطعة جديدة.</p><div class="rows" style="grid-template-columns:1fr">${MINI.map((m, i) => `<button class="row ${i === nx ? 'nxt' : ''}" data-k="${i}">${pic(m.ic)}<span><b style="color:var(--ink)">${m.t}</b>${m.n}</span>${w[m.id] ? `<span class="tick" role="img" aria-label="كسبتها">${ic('ok')}</span>` : ic('prev')}</button>`).join('')}<button class="row" data-k="full">${pic('wQ')}<span><b style="color:var(--ink)">الدور الكامل</b>بالوزير وكل القطع، على مستوى «أول مرة»</span>${ic('prev')}</button></div></div>`, () => home('fun'));
  $('view').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; b.dataset.k === 'full' ? miniFull() : mini(+b.dataset.k); };
}
const miniFull = () => { st.lvl = 5; st.col = 'w'; st.tc = 0; keep(); newGame(); };
function mini(k) {
  const S = MINI[k], ms = []; let end = false; const r = screen(S.t, `<div class="duo"><div class="here"></div><div class="side"><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div></div></div>`, miniHome); $('view').onclick = null; C.from(S.f);
  const view = (m, e = {}) => B.set({ P: C.place(), last: lastOf(m), chk: king(C), arrow: null, marks: {}, moves: null, onMove: act, ...e });
  const done = m => {
    const mine0 = C.turn() === 8, e = C.state(), pr = m >> 14 & 7; if (!pr && !e) return false; end = true; const win = (pr || e === 'mate') && mine0, lose = (pr || e === 'mate') && !mine0; view(m);
    if (win) { const w = mem.get('mini', {}), first = !w[S.id]; w[S.id] = 1; mem.set('mini', w); snd('win'); party(); gain(first ? 25 : 10); } else snd('no');
    talk(win ? 'كسبت' : lose ? 'الكمبيوتر كسب' : 'تعادل', win ? pr ? 'وصّلت عسكري لآخر الرقعة قبله.' : 'كش مات.' : lose ? pr ? 'عسكريه وصل الأول. المرة الجاية وقّف العسكري اللي قدامه فاضي قبل ما يقرب.' : 'كش مات. خلي عينك على ملكك.' : 'مفيش حد وصّل عسكري.', win ? 'good' : 'bad');
    $('bar').innerHTML = `<button class="btn" id="re">${win ? 'العبها تاني' : 'رجوع'}</button><button class="btn go" id="nx">${!win ? 'جرّب تاني' : k < 3 ? 'المرحلة الجاية' : 'الدور الكامل'}</button>`; on('re', () => win ? mini(k) : miniHome()); on('nx', () => !win ? mini(k) : k < 3 ? mini(k + 1) : miniFull()); return true;
  };
  const bar = () => { $('bar').innerHTML = `<button class="btn" id="un" ${ms.length > 1 ? '' : 'disabled'}>${ic('undo')} رجّع</button><button class="btn" id="hp">${ic('hint')} تلميح</button>`; on('un', () => { if (C.turn()) return; C.un(); C.un(); ms.length -= 2; open(ms[ms.length - 1]); });
    on('hp', async () => { if (C.turn()) return; const at = ms.length; talk('', 'بفكر معاك…'); const a = await Eng.ask('study', { ms: ms.slice(), cap: 500, f: S.f }); if (r !== run || at !== ms.length || end) return; B.set({ arrow: [mF(a.m), mT(a.m)] }); talk('جرّب دي', whyGood(C.fen(), a.m, a.s)); }); };
  function open(m) { view(m, { moves: C.legal() }); bar(); const d = C.risk(0).sort((a, b) => b.v - a.v)[0]; if (C.chk()) talk('كش!', 'ملكك في خطر: اهرب، أو سد الطريق، أو كُل اللي بيكش.'); else if (d) { B.set({ marks: { [i64(d.s)]: 'bad' } }); talk('خلي بالك', `${pN(C.b[d.s])} على ${sN(d.s)} في خطر.`); } else talk('دورك', ms.length ? '' : `${k ? `معاك دلوقتي: ${S.n.replace('زوّد ', '')}. ` : ''}وصّل عسكري لآخر الرقعة قبل الكمبيوتر.`); }
  async function act(m) {
    C.mk(m); ms.push(m); sndOf(m, C); view(m); if (done(m)) return; $('bar').innerHTML = ''; talk('', 'الكمبيوتر بيفكر…'); bar(); $('un').disabled = $('hp').disabled = true; const t0 = performance.now(), a = await Eng.ask('best', { ms: ms.slice(), lvl: S.l, cap: 600, f: S.f }); if (r !== run) return;
    later(() => { C.mk(a.m); ms.push(a.m); sndOf(a.m, C); if (!done(a.m)) open(a.m); }, Math.max(60, 650 - (performance.now() - t0)));
  }
  open(0);
}

// ---------- صفحة التحديات ----------
function funHome() {
  const m = meNow(), r = rankAt(m.p), [p, lo] = RANK[r], nx = RANK[r + 1], t = todayPts(), s = streakNow(), w = Object.keys(mem.get('mini', {})).length, b = k => mem.get('b-' + k, 0);
  const L = [['mini', 'wP', 'أدوار صغيرة', 'العب بالعساكر بس، وزوّد قطعة كل مرحلة', w ? `كسبت ${w} من 4` : ''], ['quiz', 'wN', 'اسمها إيه؟', 'أسماء القطع بالإنجليزي في 10 أسئلة', `حفظت ${mastered()} من 6`], ['mem', 'wQ', 'اقلب ووصّل', 'وصّل كل قطعة باسمها الإنجليزي', b('mem') ? `أحسن رقم: ${b('mem')} محاولة` : ''], ['hunt', 'star', 'صياد النجوم', 'اجمع أكبر عدد نجوم في دقيقة', b('hunt') ? `أحسن رقم: ${b('hunt')} نجمة` : ''], ['eat', 'wB', 'مين يقدر ياكل؟', 'لاقي القطعة الصح، ومعاك 3 محاولات', b('eat') ? `أحسن رقم: ${b('eat')}` : '']];
  screen('تحديات', `<div class="ziz rank">${pic(wk(p))}<div><h2><bdi>${EN[p].w}</bdi></h2><p>${nx ? `فاضل ${pts(nx[1] - m.p)} وتبقى <bdi>${EN[nx[0]].w}</bdi>` : 'دي أعلى رتبة'}</p><span class="pb"><i style="width:${nx ? (m.p - lo) / (nx[1] - lo) * 100 : 100}%"></i></span></div></div>
<p class="today"><span>هدف النهارده: ${t >= GOAL ? 'خلص' : `${t} من ${GOAL} نقطة`}</span>${s ? `<span>${days(s)}${s > 1 ? ' ورا بعض' : ''}</span>` : ''}</p>
<div class="rows">${L.map(([k, i, n, x, y]) => `<button class="row" data-c="${k}">${pic(i)}<span><b style="color:var(--ink)">${n}</b>${x}${y ? `<em>${y}</em>` : ''}</span>${ic('prev')}</button>`).join('')}</div>`);
  $('view').onclick = e => { const c = e.target.closest('[data-c]'); if (c) ({ mini: miniHome, quiz: () => quiz('p'), mem: memory, hunt, eat: eater })[c.dataset.c](); };
}
