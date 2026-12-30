'use strict';
const $ = i => document.getElementById(i), C = Core(), X = Core();
const x88 = i => (i >> 3) * 16 + (i & 7), i64 = s => (s >> 4) * 8 + (s & 7), sqi = n => n.charCodeAt(0) - 97 + (n[1] - 1) * 8, nmi = i => 'abcdefgh'[i & 7] + ((i >> 3) + 1);
const mF = m => i64(m & 127), mT = m => i64(m >> 7 & 127), uci = (K, m) => K.uci(m).trim(), find = (K, u) => K.legal().find(m => uci(K, m) === u);

// ---------- الحفظ ----------
const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem('cs-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('cs-' + k, JSON.stringify(v)); } catch { /* التخزين مقفول */ } } };
const st = Object.assign({ lvl: 0, col: 'w', tc: 0, coach: true, snd: true, tab: 'learn', inst: false, tag: true, say: true }, mem.get('st', null) ? {} : { lvl: 5 }, mem.get('st', {}));
const learned = mem.get('learn', {}), solved = mem.get('puz', {}); let games = mem.get('games', []), G = mem.get('game', null);
const keep = () => mem.set('st', st);

// ---------- رسم القطع والأيقونات ----------
const base = '<path d="M21 90v-4q0-8 9-9h40q9 1 9 9v4q0 2-2 2H23q-2 0-2-2z"/>', stem = (t, w) => `<path d="M${50 - w} ${t}q1 16-13 29h${26 + 2 * w}q-14-13-13-29z"/>`, collar = (y, w) => `<rect x="${50 - w}" y="${y}" width="${2 * w}" height="7" rx="3.5"/>`;
const ART = {
  P: stem(50, 8) + base + '<circle cx="50" cy="32" r="14"/>' + collar(45, 15),
  R: '<path d="M35 42h30l4 36H31z"/>' + base + '<path d="M27 17q0-2 2-2h8q2 0 2 2v6h6v-6q0-2 2-2h6q2 0 2 2v6h6v-6q0-2 2-2h8q2 0 2 2v17l-8 9H35l-8-9z"/><path class="l" d="M36 34h28"/>',
  N: '<path d="M31 78c0-15 13-20 17-32-6 4-11 4-15 9-4 4-11 3-13-3-1-5 3-8 5-13 3-8 6-14 13-19l-2-11q0-2 2-1l10 7c19 2 29 19 28 41-1 9-3 16-5 22z"/>' + base + '<path class="l" d="M53 21c13 8 18 24 13 48"/><path class="l" d="M37 45q9-1 14-8"/><circle class="k" cx="38" cy="31" r="3"/><circle class="k" cx="25" cy="50" r="1.8"/>',
  B: stem(56, 8) + base + '<path d="M50 17c15 10 21 24 11 37H39c-10-13-4-27 11-37z"/><circle cx="50" cy="14" r="5.5"/>' + collar(52, 16) + '<path class="l" d="M57 26L48 41"/>',
  Q: stem(58, 10) + base + '<path d="M35 57L22 27l16 13 4-22 8 20 8-20 4 22 16-13-13 30z"/><circle cx="21" cy="25" r="5"/><circle cx="41.5" cy="15" r="5"/><circle cx="58.5" cy="15" r="5"/><circle cx="79" cy="25" r="5"/>' + collar(54, 18),
  K: stem(58, 10) + base + '<path d="M46.5 26v-7h-6v-7h6V6h7v6h6v7h-6v7z"/><path d="M50 27c8-5 26-3 24 9-1 9-9 13-10 21H36c-1-8-9-12-10-21-2-12 16-14 24-9z"/><path class="l" d="M50 32v19"/>' + collar(54, 18)
};
const INKS = { w: ['#fffdf5', '#cfc6ad', '#33291d'], b: ['#5d5853', '#23201e', '#0b0a09'] };
$('defs').innerHTML = '<style>.l{fill:none;stroke-linecap:round}.wl .l{stroke:#8b7e66}.bl .l{stroke:#b9b1a5}.wl .k{fill:#33291d;stroke:none}.bl .k{fill:#e9e3d6;stroke:none}</style>' + ['w', 'b'].map(c => `<linearGradient id="g${c}" gradientUnits="userSpaceOnUse" x1="28" y1="10" x2="74" y2="30"><stop offset=".25" stop-color="${INKS[c][0]}"/><stop offset="1" stop-color="${INKS[c][1]}"/></linearGradient>` + Object.keys(ART).map(k => `<symbol id="${c + k}" viewBox="0 0 100 100"><ellipse cx="53" cy="91" rx="33" ry="5" fill="#000" opacity=".28"/><g class="${c}l" fill="url(#g${c})" stroke="${INKS[c][2]}" stroke-width="3" stroke-linejoin="round">${ART[k]}</g></symbol>`).join('')).join('') + '<symbol id="star" viewBox="0 0 100 100"><path d="M50 14l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#f0c93e" stroke="#7a5a08" stroke-width="4" stroke-linejoin="round"/></symbol>';
const cd = p => (p & 8 ? 'b' : 'w') + ' PNBRQK'[p & 7], pic = k => `<svg class="p" viewBox="0 0 100 100" aria-hidden="true"><use href="#${k}"/></svg>`;
const IC = { back: 'M9 5l7 7-7 7', learn: 'M4 5q5-2 8 1v14q-3-3-8-1zM20 5q-5-2-8 1v14q3-3 8-1z', watch: 'M2 12q10-14 20 0-10 14-20 0M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', puz: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M17 4v3h3', play: 'M8 21h8M9 21q3-6 0-10h6q-3 4 0 10M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7', ok: 'M5 13l5 5L19 7', hint: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c1 1 1 1.500 1 2.500h6c0-1 0-1.500 1-2.500A6 6 0 0 0 12 3', undo: 'M9 7L4 12l5 5M4 12h10a5 5 0 0 1 5 5v1', eye: 'M2 12q10-14 20 0-10 14-20 0M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6', more: 'M5 12h.01M12 12h.01M19 12h.01', on: 'M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11', off: 'M4 9v6h4l5 4V5L8 9zM17 10l4 4M21 10l-4 4', flip: 'M7 4v15M7 4L3 8M7 4l4 4M17 20V5M17 20l-4-4M17 20l4-4', share: 'M12 15V3M12 3L8 7M12 3l4 4M6 11H5v10h14V11h-1', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', fun: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4q0 5 4 5M17 6h3q0 5-4 5M12 14v4M8 20.500q4-4 8 0z' };
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

// ---------- الصوت ----------
let ac = null;
function snd(k) {
  if (!st.snd) return; try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    const hit = (t, f, v, l, y = 'triangle') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = y; o.frequency.setValueAtTime(f * (y === 'sine' ? 1 : 1.8), t); o.frequency.exponentialRampToValueAtTime(f, t + .03); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + l); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + l); }, t = ac.currentTime;
    if (k === 'x') { hit(t, 150, .5, .09); hit(t + .055, 230, .4, .08); } else if (k === '+') { hit(t, 190, .45, .08); hit(t + .09, 620, .16, .18); } else if (k === 'ok') { hit(t, 660, .16, .16, 'sine'); hit(t + .1, 880, .16, .25, 'sine'); } else if (k === 'no') hit(t, 120, .3, .22); else if (k === 'win') [523, 659, 784, 1046].forEach((f, i) => hit(t + i * .12, f, .16, .4, 'sine')); else hit(t, 190, .45, .08);
  } catch { /* مفيش صوت */ }
}
const sndOf = (m, K) => snd(K.chk() ? '+' : m >> 17 & 1 ? 'x' : 'm');

// ---------- الكمبيوتر في Worker ----------
const Eng = { w: null, id: 0, wait: new Map(), slow: null,
  ask(t, o) { const id = ++this.id; return new Promise(ok => { if (!this.w && !this.slow) try { this.w = new Worker('engine.js'); this.w.onmessage = e => { const f = this.wait.get(e.data.id); this.wait.delete(e.data.id); f && f.ok(e.data.r); }; this.w.onerror = () => { this.w = null; this.slow = Core(); for (const [k, f] of this.wait) { this.wait.delete(k); this.here(f.t, f.o).then(f.ok); } }; } catch { this.slow = Core(); }
    if (this.slow) return this.here(t, o).then(ok); this.wait.set(id, { ok, t, o }); this.w.postMessage({ id, t, ...o }); }); },
  here(t, o) { return new Promise(ok => setTimeout(() => ok(Core.run(this.slow, t, { ...o, cap: Math.min(o.cap || 600, 600) })), 30)); },
  stop() { if (this.wait.size && this.w) { this.w.terminate(); this.w = null; } this.wait.clear(); } };

// ---------- الرقعة ----------
const B = (() => {
  const el = document.createElement('div'); el.className = 'frame';
  el.innerHTML = `<div class="bd"><div class="sqs">${Array.from({ length: 64 }, (_, i) => `<button data-i="${i}" tabindex="${i === 52 ? 0 : -1}" class="${(i >> 3) + (i & 7) & 1 ? 'd' : ''}"></button>`).join('')}</div><div class="pcs" aria-hidden="true"></div><svg class="arr" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="promo" hidden></div><div class="tag" aria-hidden="true" hidden></div></div>`;
  const bd = el.firstChild, sqs = bd.children[0], pcs = bd.children[1], arr = bd.children[2], pro = bd.children[3], lab = bd.children[4], cells = [...sqs.children];
  const o = { P: Array(64).fill(0), flip: false, last: [], chk: -1, marks: {}, stars: [], arrow: null, moves: null, onMove: null, onTap: null }; let sel = -1, live = new Map(), drag = null;
  const sqOf = i => o.flip ? (i >> 3) * 8 + 7 - (i & 7) : (7 - (i >> 3)) * 8 + (i & 7), xy = s => o.flip ? [7 - (s & 7), s >> 3] : [s & 7, 7 - (s >> 3)], at = s => { const [c, r] = xy(s); return `translate(${c * 100}%,${r * 100}%)`; };
  const from = s => o.moves ? o.moves.filter(m => mF(m) === s) : [];
  function draw() {
    const tg = sel >= 0 ? from(sel).map(mT) : [];
    cells.forEach((e, i) => {
      const s = sqOf(i), p = o.P[s], k = o.marks[s], star = o.stars.includes(s);
      e.className = ((i >> 3) + (i & 7) & 1 ? 'd' : '') + (o.last.includes(s) ? ' last' : '') + (k ? ' ' + k : '') + (s === sel ? ' sel' : '') + (s === o.chk ? ' chk' : '') + (tg.includes(s) ? p || star ? ' to cp' : ' to' : '');
      e.innerHTML = ((i & 7) ? '' : `<i class="r">${(s >> 3) + 1}</i>`) + (i >> 3 < 7 ? '' : `<i class="f">${nmi(s)[0]}</i>`);
      e.setAttribute('aria-label', nmi(s) + (p ? `، ${AR[p & 7][0]} ${p & 8 ? 'أسود' : 'أبيض'}` : star ? '، نجمة' : ''));
    });
    const want = o.P.slice(); for (const s of o.stars) if (!want[s]) want[s] = 99;
    const nx = new Map(), old = new Map(live), need = [];
    want.forEach((p, s) => { if (!p) return; const q = old.get(s); if (q && q.p === p) { nx.set(s, q); old.delete(s); } else need.push(s); });
    for (const s of need) { const p = want[s]; let e; if (p !== 99) for (const [k, q] of old) if (q.p === p) { e = q; old.delete(k); break; } if (!e) { const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('viewBox', '0 0 100 100'); if (p === 99) v.classList.add('star'); v.innerHTML = `<use href="#${p === 99 ? 'star' : cd(p)}"/>`; v.style.transform = at(s); pcs.append(v); e = { p, el: v }; } nx.set(s, e); }
    for (const q of old.values()) q.el.remove(); for (const [s, q] of nx) if (!drag || drag.el !== q.el) q.el.style.transform = at(s); live = nx;
    arr.innerHTML = !o.arrow ? '' : [o.arrow].map(([a, b, col = '#2f8f1d']) => { const [p, q] = [a, b].map(s => xy(s).map(v => v + .5)), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), u = dx / l, v = dy / l, x = q[0] - u * .42, y = q[1] - v * .42; return `<g opacity=".88" fill="${col}" stroke="${col}"><path d="M${p[0] + u * .2} ${p[1] + v * .2}L${x} ${y}" stroke-width=".17" stroke-linecap="round"/><path stroke="none" d="M${q[0]} ${q[1]}L${x - v * .27} ${y + u * .27}L${x + v * .27} ${y - u * .27}z"/></g>`; }).join('');
  }
  function tag(s) { // اسم القطعة بالإنجليزي لما تلمسها
    const q = EN[o.P[s] & 7]; if (!q) return; if (st.tag) { const [x, y] = xy(s); lab.hidden = true; void lab.offsetWidth; lab.textContent = q.w; lab.style.left = Math.max(13, Math.min(87, x * 12.5 + 6.25)) + '%'; lab.style.top = (y < 1 ? 13.5 : y * 12.5 - 1) + '%'; lab.className = y < 1 ? 'tag dn' : 'tag'; lab.hidden = false; } if (st.say) Voice.touch(q.w);
  }
  lab.onanimationend = () => { lab.hidden = true; };
  function commit(L, t) { sel = -1; if (L.length === 1) return o.onMove(L[0]); const [x, y] = xy(t), us = o.P[mF(L[0])] & 8; pro.innerHTML = `<div style="${x > 5 ? 'right:0' : `left:${x * 12.5}%`};${y < 4 ? 'top' : 'bottom'}:0">${[5, 2, 4, 3].map(p => `<button data-m="${L.find(m => (m >> 14 & 7) === p)}" aria-label="${AR[p][0]}">${pic(cd(p | us))}</button>`).join('')}</div>`; pro.hidden = false; }
  function attempt(f, t) { const L = from(f).filter(m => mT(m) === t); if (!L.length) return false; commit(L, t); return true; }
  function choose(s) { if (o.onTap) return o.onTap(s); if (sel >= 0 && s !== sel && attempt(sel, s)) return; sel = s !== sel && from(s).length ? s : -1; if (sel >= 0) tag(s); draw(); }
  pro.onclick = e => { const k = e.target.closest('button'); pro.hidden = true; if (k) o.onMove(+k.dataset.m); else draw(); }; pro.onpointerdown = e => e.stopPropagation();
  const hit = e => { const r = bd.getBoundingClientRect(), c = Math.floor((e.clientX - r.left) / r.width * 8), w = Math.floor((e.clientY - r.top) / r.height * 8); return c < 0 || c > 7 || w < 0 || w > 7 ? -1 : w * 8 + c; };
  bd.onpointerdown = e => { if (e.button || drag) return; const i = hit(e); if (i < 0) return; const s = sqOf(i); if (o.onTap || !from(s).length || sel >= 0 && from(sel).some(m => mT(m) === s)) return choose(s); drag = { s, was: sel === s, el: live.get(s).el, x: e.clientX, y: e.clientY, on: false }; sel = s; tag(s); try { bd.setPointerCapture(e.pointerId); } catch { /* مش مهم */ } draw(); };
  bd.onpointermove = e => { if (!drag) return; if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return; drag.on = true; const r = bd.getBoundingClientRect(), q = r.width / 8, up = e.pointerType === 'touch' ? q * .55 : 0; drag.el.classList.add('drag'); drag.el.style.transform = `translate(${e.clientX - r.left - q / 2}px,${e.clientY - r.top - q / 2 - up}px)`; const i = hit(e); cells.forEach((c, k) => c.classList.toggle('hov', k === i && c.classList.contains('to'))); };
  const drop = e => { if (!drag) return; const d = drag; drag = null; d.el.classList.remove('drag'); const i = e.type === 'pointerup' ? hit(e) : -1, t = i < 0 ? -1 : sqOf(i); if (d.on) { if (t >= 0 && t !== d.s && attempt(d.s, t)) { if (!pro.hidden) draw(); return; } } else if (d.was) sel = -1; draw(); };
  bd.onpointerup = drop; bd.onpointercancel = drop;
  sqs.onclick = e => { if (e.detail === 0) { const k = e.target.closest('button'); if (k) choose(sqOf(+k.dataset.i)); } };
  sqs.onkeydown = e => { const i = cells.indexOf(document.activeElement), d = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (i < 0 || !d) return; e.preventDefault(); const n = i + d; if (n < 0 || n > 63 || Math.abs(d) === 1 && n >> 3 !== i >> 3) return; cells[i].tabIndex = -1; cells[n].tabIndex = 0; cells[n].focus(); };
  return { el, o, set(n) { Object.assign(o, n); sel = -1; pro.hidden = true; if (n.P && !n.moves) lab.hidden = true; draw(); }, clean() { Object.assign(o, { flip: false, last: [], chk: -1, marks: {}, stars: [], arrow: null, moves: null, onMove: null, onTap: null }); } };
})();
const king = K => K.chk() ? i64(K.king()) : -1, lastOf = m => m ? [mF(m), mT(m)] : [];

// ---------- شرح النقلات بالكلام ----------
const AR = [0, ['العسكري', 0], ['الحصان', 0], ['الفيل', 0], ['الطابية', 1], ['الوزير', 0], ['الملك', 0]], VAL = [0, 1, 3, 3, 5, 9, 0];
const sN = s => `<bdi>${C.nm(s)}</bdi>`, pN = p => AR[p & 7][0], fem = p => AR[p & 7][1];
function forks(K, t) { // قطع مهمة بتهاجمها القطعة اللي على المربع t
  const p = K.b[t], us = p & 8, f = K.fen().split(' '), chk = K.chk(), o = []; if (!p) return o; if (chk) o.push(K.king()); f[1] = us ? 'b' : 'w'; f[3] = '-'; X.from(f.join(' '));
  for (const m of X.legal()) { if ((m & 127) !== t || !(m >> 17 & 1)) continue; const s = m >> 7 & 127, q = X.b[s] & 7; if (q < 2) continue; X.mk(m); const back = X.legal().some(r => (r >> 7 & 127) === s); X.un(); if (VAL[q] > VAL[p & 7] || !back) o.push(s); }
  return [...new Set(o)];
}
const list2 = (K, L) => L.slice(0, 2).map(s => `${pN(K.b[s])} على ${sN(s)}`).join(' و');
const K1 = Core();
function whyGood(fen, m, s) { // ليه النقلة دي كويسة
  K1.from(fen); const f = m & 127, t = m >> 7 & 127, p = K1.b[f], cap = K1.b[t], us = K1.turn(), r0 = K1.risk(us), e0 = K1.risk(us ^ 8).length; K1.mk(m);
  if (K1.state() === 'mate') return 'كش مات.'; if (s > 29000) return `بتوصل لكش مات في ${Math.ceil((30000 - s) / 2)} نقلات.`;
  if (m >> 14 & 7) return 'العسكري وصل لآخر الرقعة واترقّى.';
  if (m >> 17 & 1) { const net = (VAL[cap & 7] || 1) - K1.see(t); if (net > 0) return `بتاكل ${pN(cap || 1)} على ${sN(t)} وبتكسب.`; const k = forks(K1, t); if (k.length < 2) return `بتبدّل ${pN(p)} بـ${pN(cap || 1).replace('ال', '')}.`; }
  if (K1.see(t) === 0) { const k = forks(K1, t); if (k.length > 1) return `شوكة: ${pN(p)} ${fem(p) ? 'بتهاجم' : 'بيهاجم'} ${list2(K1, k)} في نفس الوقت.`; }
  if (m >> 17 & 4) return 'التبييت بيأمّن الملك ويطلّع الطابية للعب.';
  if (K1.chk()) return 'كش، ولازم يترد عليه فورًا.';
  const me = r0.find(x => x.s === f); if (me && !K1.risk(us).some(x => x.s === t)) return `بتنقذ ${pN(p)} من الأكل.`;
  const sv = r0.find(x => x.s !== f && !K1.risk(us).some(y => y.s === x.s)); if (sv) return `بتحمي ${pN(K1.b[sv.s])} على ${sN(sv.s)}.`;
  const th = K1.risk(us ^ 8); if (th.length > e0) return `بتهدد تاكل ${pN(K1.b[th[th.length - 1].s])} على ${sN(th[th.length - 1].s)}.`;
  const home = us ? 7 : 0; if (((p & 7) === 2 || (p & 7) === 3) && f >> 4 === home) return `بتطلّع ${pN(p)} للعب، وده مهم في البداية.`;
  if ((p & 7) === 1 && [3, 4].includes(t & 7) && [3, 4].includes(t >> 4)) return 'بتمسك نص الرقعة.';
  return `بتحسّن مكان ${pN(p)}.`;
}
function whyBad(fen, m, after, best, before) { // ليه النقلة دي غلط
  K1.from(fen); const us = K1.turn(); K1.mk(m); const r = after.pv[0];
  if (after.s > 29000) { const n = Math.ceil((30000 - after.s + 1) / 2); return `كده الخصم يقدر يعمل كش مات ${n < 2 ? 'في النقلة الجاية' : `في ${n} نقلات`}.`; }
  if (before.s > 29000 && best !== m) return 'كان عندك كش مات وضاع.';
  if (r) { const t = r >> 7 & 127, f = r & 127, q = K1.b[t], a = K1.b[f];
    if (r >> 17 & 1) { const v = VAL[q & 7] || 1; K1.mk(r); const net = v - K1.see(t); K1.un(); if (net > 0) return `${pN(q || 1)} على ${sN(t)} ${fem(q) ? 'بقت' : 'بقى'} في خطر: ${pN(a)} ${fem(a) ? 'بتاعة الخصم تقدر تاكل' : 'بتاع الخصم يقدر ياكل'}${fem(q) ? 'ها' : 'ه'}${net < v ? ' ويكسب في التبديل' : ''}.`; }
    K1.mk(r); const k = K1.see(t) ? [] : forks(K1, t); const tx = k.length > 1 ? `كده الخصم يعمل شوكة بـ${pN(a)} على ${sN(t)}: على ${list2(K1, k)}.` : ''; K1.un(); if (tx) return tx; }
  if (r) { const f2 = K1.fen(), w = whyGood(f2, r, after.s); return `أقوى رد للخصم ${sanOf(f2, r)}: ${w}`; }
  return 'النقلة دي بتضعف موقفك، وكان فيه أقوى منها.';
}
const wp = s => 1 / (1 + Math.pow(10, -Math.max(-2000, Math.min(2000, s)) / 400));
const gradeOf = (b, a, m) => { const d = wp(b.s) - wp(-a.s); return m === b.m || d < .06 ? 0 : d < .14 ? 1 : d < .28 ? 2 : 3; };
const GR = ['نقلة كويسة', 'فيه أحسن', 'غلطة', 'غلطة كبيرة'];
const sanOf = (fen, m) => { K1.from(fen); return `<bdi>${K1.san(m)}</bdi>`; };

// ---------- التنقل ----------
let run = 0; // رقم الشاشة الحالية، عشان أي رد متأخر يتجاهل
const TABS = [['learn', 'اتعلم'], ['fun', 'تحديات'], ['puz', 'تمارين'], ['play', 'العب'], ['watch', 'اتفرج']];
$('tabs').innerHTML = TABS.map(([k, n]) => `<button data-t="${k}">${ic(k)}${n}</button>`).join(''); $('back').innerHTML = ic('back');
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) home(b.dataset.t); };
function screen(title, html, back, tools = '') { run++; Eng.stop(); clock.stop(); clearTimeout(tmr); closeSheet(); noParty(); B.clean(); tell('idle'); document.body.classList.toggle('full', !!back); $('title').textContent = title; $('back').hidden = !back; $('back').onclick = back || null; $('tools').innerHTML = tools || (back ? '' : pill()); on('rk', ladder); $('view').innerHTML = html; scrollTo(0, 0); const h = document.querySelector('.here'); if (h) h.replaceWith(B.el); for (const b of $('tabs').children) { b.className = b.dataset.t === st.tab ? 'on' : ''; b.toggleAttribute('aria-current', b.dataset.t === st.tab); } return run; }
function home(t) { st.tab = t; keep(); ({ learn: learnHome, fun: funHome, puz: puzHome, play: playHome, watch: watchHome })[t](); }
let tmr = 0; const later = (f, t) => { const r = run; clearTimeout(tmr); tmr = setTimeout(() => { if (r === run) f(); }, t); };
function sheet(html, acts) { const s = $('sheet'); s.innerHTML = `<div role="dialog" aria-modal="true">${html}${acts.map(([n, , c], i) => `<button class="btn ${c || ''}" data-a="${i}">${n}</button>`).join('')}</div>`; s.hidden = false; s.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { closeSheet(); acts[+b.dataset.a][1](); } else if (e.target === s && acts.cancel) { closeSheet(); acts.cancel(); } }; s.querySelector('button').focus({ preventScroll: true }); }
function closeSheet() { $('sheet').hidden = true; $('sheet').innerHTML = ''; }
const on = (id, f) => { const e = $(id); if (e) e.onclick = f; };
function talk(t, x, c = '') { const e = $('talk'); if (e) { e.className = 'talk ' + c; e.innerHTML = (t ? `<b class="t">${t}</b>` : '') + enx(x || ''); } }

// ---------- اتعلم ----------
let instEv = null; const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true, isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instEv = e; if (st.tab === 'learn' && $('tiles0')) learnHome(); });
function installCard() { if (st.inst || standalone() || !location.protocol.startsWith('http') || !(isIOS || instEv)) return ''; return `<div class="inst"><img src="icon-180.png" alt=""><div><b>حطه على شاشة الموبايل</b>${isIOS ? `اضغط ${ic('share')} مشاركة، وبعدها «إضافة إلى الشاشة الرئيسية». هيفتح زي أي تطبيق ومن غير نت.` : '<button class="btn" id="inst">ثبّت التطبيق</button>'}</div><button id="noinst" aria-label="اخفي">×</button></div>`; }
function learnHome() {
  const next = LESSONS.find(l => !learned[l.id]), n = LESSONS.filter(l => learned[l.id]).length;
  screen('مدرسة الشطرنج', installCard() + `<div class="hello"><h2>${!n ? 'ابدأ من أول درس' : next ? `خلصت ${n} من ${LESSONS.length} درس` : 'خلصت كل الدروس'}</h2><p>${next ? `الدرس الجاي: ${next.t}` : 'راجع أي درس، أو روح للتمارين.'}</p>${next ? `<button class="btn go" id="go">${n ? 'كمّل' : 'ابدأ'}</button>` : ''}</div><div class="grp"><span>القطع بالإنجليزي</span><span>${mastered()}/6</span></div>${strip6()}<div class="bar" style="margin-top:8px"><button class="btn" id="nq">اختبر نفسك</button><button class="btn" id="nw">كل الكلمات</button></div>` + GROUPS.map((g, i) => { const L = LESSONS.filter(l => l.g === i); return `<div class="grp"><span>${g}</span><span>${L.filter(l => learned[l.id]).length}/${L.length}</span></div><div class="tiles" id="tiles${i}" style="--n:${L.length}">${L.map(l => `<button data-l="${l.id}" class="${l === next ? 'next' : ''}">${pic(l.ic)}${l.t}<bdi>${wordOf(l.id).w}</bdi>${learned[l.id] ? `<span class="ok" role="img" aria-label="خلص">${ic('ok')}</span>` : ''}</button>`).join('')}</div>`; }).join(''));
  $('view').onclick = e => { const b = e.target.closest('[data-l]'); if (b) return lesson(LESSONS.find(l => l.id === b.dataset.l)); const p = e.target.closest('[data-p]'); if (p) nameCard(+p.dataset.p); };
  on('nq', () => quiz('p')); on('nw', wordsPage);
  on('go', () => lesson(next)); on('noinst', () => { st.inst = true; keep(); learnHome(); }); on('inst', async () => { instEv.prompt(); await instEv.userChoice; instEv = null; learnHome(); });
}
function lesson(L, n = 0) {
  const r = screen(L.t, `<div class="duo"><div class="here"></div><div class="side"><div class="dots">${L.s.map((_, i) => `<i class="${i < n ? 'on' : i === n ? 'cur' : ''}"></i>`).join('')}</div><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div></div></div>`, () => home('learn'), sayBtn(wordOf(L.id).w)); $('view').onclick = null; if (!n) Voice.say(wordOf(L.id).w);
  const s = L.s[n], full = s.f.includes(' ') ? s.f : s.f + ' w - - 0 1', last = n === L.s.length - 1;
  const next = () => last ? finish() : lesson(L, n + 1), nextBtn = () => { $('bar').innerHTML = `${s.k === 'info' ? '' : '<button class="btn" id="redo">عيدها</button>'}<button class="btn go" id="nx">${last ? 'خلّص الدرس' : 'اللي بعده'}</button>`; on('nx', next); on('redo', () => lesson(L, n)); };
  const helpBtn = f => { $('bar').innerHTML = `<button class="btn" id="hp">${ic('hint')} وريني</button>`; on('hp', f); };
  const good = x => { snd('ok'); B.set({ moves: null, arrow: null }); talk('برافو', x, 'good'); const d = document.querySelector('.dots .cur'); if (d) d.className = 'on'; nextBtn(); };
  function finish() { const first = !learned[L.id], W0 = wordOf(L.id); learned[L.id] = 1; mem.set('learn', learned); snd('win'); const nx = LESSONS[LESSONS.indexOf(L) + 1]; screen(L.t, `<div class="done">${pic(L.ic)}<h2>خلصت درس «${L.t}»</h2><p>${nx ? `اللي بعده: ${nx.t}` : 'دي كانت آخر حاجة. جرّب اللي اتعلمته في التمارين وقدام الكمبيوتر.'}</p></div><div class="ask1"><p>${W0.p || W0.v !== undefined ? 'وفاكر اسمها بالإنجليزي؟' : `و«${W0.ar}» بالإنجليزي؟`}</p><div class="bar" id="q1"></div></div><div class="bar" style="max-width:420px;margin:14px auto"><button class="btn" id="hm">كل الدروس</button><button class="btn go" id="nl">${nx ? 'الدرس الجاي' : 'روح للتمارين'}</button></div>`, () => home('learn')); if (first) party(); gain(first ? 20 : 3); const O = mix([W0, ...mix((W0.v !== undefined ? EN.slice(1) : WORDS).filter(q => q !== W0)).slice(0, 2)]); $('q1').innerHTML = O.map((q, i) => `<button class="btn w" data-o="${i}"><bdi>${q.w}</bdi></button>`).join(''); $('q1').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; const ok = O[+b.dataset.o] === W0; for (const c of $('q1').children) { c.disabled = true; if (O[+c.dataset.o] === W0) c.classList.add('yes'); } if (!ok) b.classList.add('not'); const k = know(); k[W0.w] = ok ? (k[W0.w] || 0) + 1 : 0; mem.set('names', k); snd(ok ? 'ok' : 'no'); Voice.say(W0.w); if (ok) gain(5); };
    on('hm', () => home('learn')); on('nl', () => nx ? lesson(nx) : home('puz')); }
  C.from(full); const view = (m, e = {}) => B.set({ P: C.place(), last: lastOf(m), chk: king(C), arrow: null, marks: {}, ...e }), marks = Object.fromEntries((s.hl || []).map(q => [sqi(q), 'hl']));
  B.set({ flip: s.me ? s.me === 'b' : s.k !== 'info' && full.includes(' b ') });

  if (s.k === 'info') { if (s.mv) for (const m of C.legal()) marks[mT(m)] = 'good'; view(0, { marks }); talk('', s.x); nextBtn(); }
  if (s.k === 'tap') { let i = 0, miss = 0; const say = c => talk(`اضغط على <bdi>${s.sq[i]}</bdi>`, c || `${i} من ${s.sq.length}`), tap = q => { if (q === sqi(s.sq[i])) { snd('ok'); i++; miss = 0; view(0, { marks: { [q]: 'good' } }); if (i === s.sq.length) { B.set({ onTap: null }); return good('بقيت تعرف أي مربع من اسمه.'); } say(); } else { snd('no'); miss++; view(0, { marks: { [q]: 'bad', ...(miss > 1 ? { [sqi(s.sq[i])]: 'hl' } : {}) } }); say(`ده <bdi>${nmi(q)}</bdi>. الحرف من تحت والرقم من الجنب.`); } }; view(0, { onTap: tap }); say(); helpBtn(() => view(0, { marks: { [sqi(s.sq[i])]: 'hl' } })); }
  if (s.k === 'star') {
    let left = s.st.map(sqi), n0 = 0; const mvs = () => C.legal().filter(m => (C.b[m & 127] & 7) !== 1);
    const act = m => { C.mk(m); n0++; sndOf(m, C); const q = mT(m), hit = left.includes(q); left = left.filter(z => z !== q); C.from(C.fen().replace(' b ', ' w ')); if (hit) snd('ok'); view(m, { stars: left, moves: left.length ? mvs() : null }); if (!left.length) good(n0 <= s.n ? `جمعتهم في ${n0} ${n0 < 11 && n0 > 2 ? 'نقلات' : 'نقلة'}، وده أقل عدد ممكن.` : `جمعتهم في ${n0} نقلات. ممكن في ${s.n} بس، تحب تعيدها؟`); else talk('', s.x + `<br>النقلات: ${n0}`); };
    view(0, { stars: left, moves: mvs(), onMove: act }); talk('', s.x); helpBtn(() => { const p = path(C.fen(), left); if (p) B.set({ arrow: [mF(p), mT(p)] }); });
  }
  if (s.k === 'mv' || s.k === 'line') {
    let i = 0, miss = 0; const me = s.me ? (s.me === 'b' ? 8 : 0) : C.turn(), sols = () => { if (s.k === 'line') return [find(C, s.l[i])]; const A = C.legal(); if (Array.isArray(s.ok)) return s.ok.map(u => find(C, u)); if (s.ok === 'any') return A; return A.filter(m => { C.mk(m); const y = s.ok === 'mate' ? C.state() === 'mate' : C.chk(); C.un(); return y; }); };
    const open = m => { view(m, { moves: C.legal(), onMove: act }); talk('', s.tx && s.tx[i] || s.x); helpBtn(() => { const a = sols()[0]; B.set({ arrow: [mF(a), mT(a)] }); }); };
    const auto = () => { B.set({ moves: null }); later(() => { const m = find(C, s.l[i]); C.mk(m); i++; sndOf(m, C); open(m); }, 650); };
    const act = m => { const u = uci(C, m), yes = sols().includes(m); C.mk(m); sndOf(m, C); view(m, { moves: null }); if (yes) { i++; if (s.k === 'mv' || i >= s.l.length) return good(s.yes); return auto(); } snd('no'); miss++; B.set({ marks: { [mT(m)]: 'bad' } }); talk('جرّب تاني', s.nm && s.nm[u] || s.no || '', 'bad'); later(() => { C.un(); const keepT = $('talk').innerHTML; view(0, { moves: C.legal(), onMove: act }); $('talk').innerHTML = keepT; if (miss > 1) { const a = sols()[0]; B.set({ marks: { [mF(a)]: 'hl' } }); } }, 1100); };
    if (C.turn() === me) open(0); else { view(0); talk('', s.x); $('bar').innerHTML = ''; auto(); }
  }
  if (s.k === 'win') {
    const ms = []; const open = m => { view(m, { moves: C.legal(), onMove: act }); helpBtn(async () => { talk('', 'بفكر…'); const a = await Eng.ask('study', { ms, cap: 700, f: full }); if (r !== run) return; talk('', s.x); B.set({ arrow: [mF(a.m), mT(a.m)] }); }); };
    const over = () => { const e = C.state(); if (!e) return false; if (e === 'mate') good(`كش مات في ${Math.ceil(ms.length / 2)} نقلة. دي مهارة هتكسبك أدوار كتير.`); else { snd('no'); B.set({ moves: null }); talk('تعادل', e === 'stale' ? 'خنقت الملك: مش في كش ومالوش نقلة. عيدها وسيبله مربع.' : e === 'dead' ? 'القطع اللي فاضلة ماتكفيش لكش مات. احمي قطعتك من الملك.' : 'النقلات طالت أو الوضع اتكرر. عيدها وضيّق عليه خطوة خطوة.', 'bad'); $('bar').innerHTML = '<button class="btn go" id="redo">عيد من الأول</button>'; on('redo', () => lesson(L, n)); } return true; };
    const act = async m => { C.mk(m); ms.push(m); sndOf(m, C); view(m, { moves: null }); if (over()) return; const a = await Eng.ask('study', { ms, cap: 250, f: full }); if (r !== run) return; later(() => { C.mk(a.m); ms.push(a.m); sndOf(a.m, C); if (!over()) open(a.m); else view(a.m); }, 300); };
    open(0); talk('', s.x);
  }
}
function path(f, left) { // أول نقلة في أقصر طريق للنجوم
  const goal = left.length, q = [[f, left, 0]], seen = new Set(); while (q.length) { const [g, l, a] = q.shift(); if (l.length < goal && !l.length) return a; X.from(g); for (const m of X.legal()) { if ((X.b[m & 127] & 7) === 1) continue; X.mk(m); const k = l.filter(z => z !== mT(m)), F = X.fen().replace(' b ', ' w '); X.un(); const id = F.split(' ')[0] + k; if (seen.has(id)) continue; seen.add(id); if (!k.length) return a || m; q.push([F, k, a || m]); } if (seen.size > 9000) break; } return 0;
}

// ---------- تمارين ----------
const PT = { m1: ['كش مات في نقلة', 'bK'], m2: ['كش مات في نقلتين', 'wQ'], w: ['اكسب قطعة', 'wN'] };
function puzHome() {
  screen('تمارين', `<div class="rows">${Object.keys(PT).map(k => { const L = PUZZLES.filter(p => p.t === k), n = L.filter(p => solved[p.id]).length; return `<button class="row" data-k="${k}">${pic(PT[k][1])}<span><b style="color:var(--ink)">${PT[k][0]}</b>${n} من ${L.length}<span class="pb"><i style="width:${n / L.length * 100}%"></i></span></span>${ic('prev')}</button>`; }).join('')}</div><p class="h2">مستواك</p><div class="stats"><div><b>${Object.keys(solved).length}</b><span>اتحل</span></div><div><b>${Object.values(solved).filter(v => v > 1).length}</b><span>من أول مرة</span></div><div><b>${mem.get('streak', 0)}</b><span>ورا بعض</span></div><div><b>${mem.get('top', 0)}</b><span>أحسن سلسلة</span></div></div>`);
  $('view').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { const L = PUZZLES.filter(p => p.t === b.dataset.k); puzzle(L.find(p => !solved[p.id]) || L[0]); } };
}
function puzzle(p) {
  const L = PUZZLES.filter(q => q.t === p.t), n = L.indexOf(p); C.from(p.f); const me = C.turn(); let i = 0, clean = true, hint = 0;
  screen(PT[p.t][0], `<div class="duo"><div class="here"></div><div class="side"><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div><p style="text-align:center;color:var(--soft);font-size:14px">تمرين ${n + 1} من ${L.length}</p></div></div>`, () => home('puz')); $('view').onclick = null;
  const who = me ? 'الأسود' : 'الأبيض', ask = { m1: 'كش مات في نقلة واحدة.', m2: 'كش مات في نقلتين، مهما رد الخصم.', w: 'فيه نقلة بتكسب قطعة. دور عليها.' }[p.t];
  const view = (m, e = {}) => B.set({ P: C.place(), last: lastOf(m), chk: king(C), arrow: null, marks: {}, ...e }), right = m => { if (p.t !== 'w') { C.mk(m); const y = C.state() === 'mate'; C.un(); if (y) return true; } return uci(C, m) === p.l[i]; };
  const sol = () => C.legal().find(m => right(m)) || find(C, p.l[i]);
  const open = m => { view(m, { moves: C.legal(), onMove: act }); $('bar').innerHTML = `<button class="btn" id="sk">عدّيه</button><button class="btn" id="hp">${ic('hint')} تلميح</button>`; on('sk', () => { mem.set('streak', 0); puzzle(L[(n + 1) % L.length]); }); on('hp', () => { clean = false; hint++; const a = sol(); B.set(hint > 1 ? { arrow: [mF(a), mT(a)] } : { marks: { [mF(a)]: 'hl' } }); talk('', hint > 1 ? 'دي النقلة. العبها وشوف ليه.' : `القطعة المهمة هنا هي ${pN(C.b[a & 127])}.`); }); };
  const act = m => {
    if (!right(m)) { clean = false; mem.set('streak', 0); C.mk(m); sndOf(m, C); view(m, { marks: { [mT(m)]: 'bad' }, moves: null }); snd('no'); const e = C.state(); talk('مش دي', e === 'stale' ? 'كده خنق وتعادل.' : p.t === 'w' ? 'فيه نقلة بتكسب أكتر.' : i ? 'الملك لسه يقدر يهرب.' : C.chk() ? 'كش، بس الخصم عنده رد.' : 'الخصم عنده رد. فكّر في كش.', 'bad'); return later(() => { C.un(); const t = $('talk').innerHTML; open(0); $('talk').innerHTML = t; }, 1000); }
    const fen = C.fen(); C.mk(m); i++; sndOf(m, C); view(m, { moves: null }); if (C.state() === 'mate' || i >= p.l.length) return win(m, fen);
    talk('صح، كمّل', 'الخصم بيرد…', 'good'); later(() => { const a = find(C, p.l[i]) || C.legal()[0]; C.mk(a); i++; sndOf(a, C); open(a); talk('صح، كمّل', p.t === 'w' ? 'اكسب القطعة.' : 'دلوقتي خلّصها.', 'good'); }, 700);
  };
  function win(m, fen) { snd('ok'); gain(!solved[p.id] ? clean ? 10 : 5 : clean ? 2 : 0); if (clean) { const s = mem.get('streak', 0) + 1; mem.set('streak', s); mem.set('top', Math.max(s, mem.get('top', 0))); } if (!solved[p.id] || clean) solved[p.id] = clean ? 2 : solved[p.id] || 1; mem.set('puz', solved);
    talk(p.t === 'w' ? 'برافو' : 'كش مات', p.t !== 'w' ? 'الملك مش عارف يهرب ولا يسد ولا ياكل.' : p.th === 'fork' ? 'دي شوكة: قطعة واحدة هاجمت هدفين، والخصم لحق ينقذ واحد بس.' : p.th === 'hang' ? 'القطعة كانت من غير حماية كفاية. قبل كل نقلة، دور على القطع السايبة عند الخصم.' : 'كسبت قطعة بسلسلة نقلات. احسب رد الخصم قبل ما تلعب.', 'good');
    $('bar').innerHTML = `<button class="btn" id="redo">عيده</button><button class="btn go" id="nx">اللي بعده</button>`; on('redo', () => puzzle(p)); on('nx', () => puzzle(L.slice(n + 1).concat(L).find(q => !solved[q.id]) || L[(n + 1) % L.length])); }
  open(0); talk(`دور ${who}`, ask);
}

// ---------- العب ----------
const LV = ['مبتدئ', 'سهل', 'متوسط', 'صعب', 'محترف', 'أول مرة'], LVO = [5, 0, 1, 2, 3, 4], TC = [[0, 'من غير'], [300, '5 د'], [600, '10 د'], [1800, '30 د']];
const clock = { t: 0, last: 0, start() { this.stop(); if (!G || !G.tc || G.over) return; this.last = performance.now(); this.t = setInterval(() => this.tick(), 200); }, tick() { const n = performance.now(), s = C.turn() >> 3; G.clk[s] = Math.max(0, G.clk[s] - (n - this.last)); this.last = n; paintClk(); if (!G.clk[s]) { this.stop(); endGame(C.bare(s ? 0 : 8) ? 'draw' : s === G.me >> 3 ? 'lose' : 'win', 'time'); } }, stop() { if (this.t) { clearInterval(this.t); this.t = 0; } } };
const saveG = () => mem.set('game', G);
function playHome() {
  const live = G && !G.over && G.ms.length > 0;
  screen('العب ضد الكمبيوتر', `<div class="setup">${live ? `<button class="btn go" id="res" style="width:100%;margin-bottom:18px">كمّل الدور الحالي</button>` : ''}
<fieldset><legend>المستوى</legend><div class="seg six" data-s="lvl">${LVO.map(i => `<button data-v="${i}">${LV[i]}</button>`).join('')}</div></fieldset>
<fieldset><legend>هتلعب بـ</legend><div class="seg" data-s="col"><button data-v="w">${pic('wK')}أبيض</button><button data-v="r">${pic('wN')}عشوائي</button><button data-v="b">${pic('bK')}أسود</button></div></fieldset>
<fieldset><legend>الوقت</legend><div class="seg" data-s="tc">${TC.map(([v, n]) => `<button data-v="${v}">${n}</button>`).join('')}</div></fieldset>
<button class="sw" id="co" role="switch"><span>المدرب<small>يوقفك قبل الغلطات الكبيرة ويشرحلك ليه</small></span><i></i></button>
<button class="btn ${live ? '' : 'go'}" id="st" style="width:100%">${live ? 'ابدأ دور جديد' : 'ابدأ الدور'}</button>
${games.length ? `<p class="h2">أدوارك</p><div class="rows" style="grid-template-columns:1fr">${games.map((g, i) => `<button class="row" data-g="${i}" style="grid-template-columns:44px 1fr auto">${pic(g.me ? 'bK' : 'wK').replace('class="p"', 'class="p" style="width:44px;height:44px"')}<span><b style="color:var(--ink)">${{ win: 'كسبت', lose: 'خسرت', draw: 'تعادل' }[g.over.r]}</b>${LV[g.lvl]}، ${Math.ceil(g.ms.length / 2)} نقلة${g.acc ? `، دقة ${g.acc}%` : ''}</span>${ic('prev')}</button>`).join('')}</div>` : ''}</div>`);
  const mark = () => { for (const s of document.querySelectorAll('.seg')) for (const b of s.children) { const y = String(st[s.dataset.s]) === b.dataset.v; b.className = y ? 'on' : ''; b.setAttribute('aria-pressed', y); } $('co').setAttribute('aria-checked', st.coach); }; mark();
  $('view').onclick = e => { const b = e.target.closest('.seg button'), g = e.target.closest('[data-g]'); if (b) { const k = b.parentElement.dataset.s; st[k] = k === 'col' ? b.dataset.v : +b.dataset.v; keep(); mark(); } if (g) review(games[+g.dataset.g]); };
  on('co', () => { st.coach = !st.coach; keep(); mark(); }); on('res', game); on('st', newGame);
}
function newGame() { const me = st.col === 'b' || st.col === 'r' && Math.random() < .5 ? 8 : 0; G = { me, lvl: st.lvl, tc: st.tc, clk: [st.tc * 1e3, st.tc * 1e3], ms: [], hist: [], over: null, flip: me === 8, id: Date.now() }; saveG(); game(); }
let pre = null, danger = false, vw = 0; // pre: تحليل الوضع قبل نقلتك
function strip(pos) { K1.from(null); return `<div class="mvs" id="mvs" aria-label="النقلات">${G.ms.map((m, i) => { const s = K1.san(m); K1.mk(m); return `${i & 1 ? '' : `<span>${(i >> 1) + 1}</span>`}<button data-p="${i + 1}" class="${i + 1 === pos ? 'cur' : ''}">${s}</button>`; }).join('') || '<span>النقلات هتظهر هنا</span>'}</div>`; }
const fmt = t => { const s = Math.ceil(t / 1000); return (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'); };
function paintClk() { for (const s of [0, 1]) { const e = $('clk' + s); if (e) { e.textContent = fmt(G.clk[s]); e.className = 'clk' + (!G.over && C.turn() >> 3 === s ? ' on' : '') + (G.clk[s] < 20000 ? ' low' : ''); } } }
function playerBar(c) { const P = B.o.P, full = [0, 8, 2, 2, 2, 1], n = k => [1, 2, 3, 4, 5].map(t => P.filter(p => p === (t | k)).length), mine = n(c), his = n(c ^ 8), sum = a => a.reduce((x, y, i) => x + y * VAL[i + 1], 0), d = sum(mine) - sum(his); let h = ''; for (const t of [5, 4, 3, 2, 1]) for (let k = his[t - 1]; k < full[t]; k++) h += pic(cd(t | c ^ 8)); return `<b>${c === G.me ? 'أنت' : 'الكمبيوتر'}</b><div class="cap">${h}${d > 0 ? `<i>+${d}</i>` : ''}</div>${G.tc ? `<span class="clk" id="clk${c >> 3}"></span>` : ''}`; }
function game() {
  st.tab = 'play'; const r = screen(`ضد الكمبيوتر، ${LV[G.lvl]}`, `<div class="duo"><div><div class="pl" id="pt"></div><div class="here"></div><div class="pl" id="pb" style="margin-top:4px"></div></div><div class="side"><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div><div id="ms"></div></div></div>`, () => home('play'), `<button id="fl" aria-label="اقلب الرقعة">${ic('flip')}</button><button id="sd" aria-label="الصوت"></button>`); $('view').onclick = null;
  C.load(G.ms); vw = G.ms.length; pre = null; danger = false;
  on('fl', () => { G.flip = !G.flip; saveG(); show(); }); const sd = () => { $('sd').innerHTML = ic(st.snd ? 'on' : 'off'); }; sd(); on('sd', () => { st.snd = !st.snd; keep(); sd(); snd('m'); });
  show(); if (G.over) { talk(OV[G.over.r], WHY[G.over.why]); return bars(); } bars(); if (C.turn() === G.me) myTurn(r); else { talk('', 'الكمبيوتر بيفكر…'); reply(r); }
}
const OV = { win: 'مبروك، كسبت', lose: 'الكمبيوتر كسب', draw: 'تعادل' }, WHY = { mate: 'كش مات.', stale: 'خنق: الملك مش في كش ومالوش نقلة.', fifty: '50 نقلة من غير أكل ولا تحريك عسكري.', rep: 'نفس الوضع اتكرر 3 مرات.', dead: 'القطع اللي فاضلة ماتكفيش لكش مات.', time: 'الوقت خلص.', res: 'استسلمت.' };
function show(e = {}) {
  const now = vw === G.ms.length; if (now) C.load(G.ms); else X.load(G.ms.slice(0, vw)); const K = now ? C : X, marks = {};
  if (danger && !G.over) { for (const x of K.risk(G.me)) marks[i64(x.s)] = 'bad'; for (const x of K.risk(G.me ^ 8)) marks[i64(x.s)] = 'good'; }
  B.set({ P: K.place(), flip: G.flip, last: lastOf(G.ms[vw - 1]), chk: king(K), arrow: null, marks, moves: now && !G.over && C.turn() === G.me && !busy ? C.legal() : null, onMove: mine, ...e });
  $('pt').innerHTML = playerBar(G.flip ? 0 : 8); $('pb').innerHTML = playerBar(G.flip ? 8 : 0); paintClk();
  $('ms').innerHTML = strip(vw); $('mvs').onclick = z => { const b = z.target.closest('button'); if (b) { vw = +b.dataset.p; show(); if (vw < G.ms.length) talk('', 'بتتفرج على نقلة قديمة. اضغط على آخر نقلة عشان ترجع للدور.'); } }; const c = $('mvs').querySelector('.cur'); if (c) $('mvs').scrollLeft = c.offsetLeft - $('mvs').clientWidth + 90;
}
let busy = false;
function bars() {
  if (G.over) { $('bar').innerHTML = `<button class="btn" id="ng">دور جديد</button><button class="btn go" id="rv">راجع الدور</button>`; on('ng', () => home('play')); return on('rv', () => review(G)); }
  $('bar').innerHTML = [['hint', 'hint', 'تلميح'], ['undo', 'undo', 'رجّع'], ['dg', 'eye', danger ? 'اخفي الخطر' : 'الخطر'], ['mo', 'more', 'المزيد']].map(([i, c, n]) => `<button class="btn v" id="${i}">${ic(c)}${n}</button>`).join('');
  on('undo', undo); on('dg', () => { danger = !danger; bars(); show(); if (danger) talk('', 'الأحمر: قطعك اللي ممكن تتاكل. الأخضر: قطع الخصم اللي تقدر تكسبها.'); });
  on('mo', () => { const a = [['استسلم', () => endGame('lose', 'res'), 'warn'], ['دور جديد', () => home('play')], ['كمّل اللعب', () => {}, 'go']]; a.cancel = () => {}; sheet('<h2>الدور الحالي</h2>', a); });
  let lv = 0, at = -1; on('hint', async () => { if (busy || C.turn() !== G.me || G.over) return; const r = run; if (vw !== G.ms.length) { vw = G.ms.length; show(); } if (at !== G.ms.length) { at = G.ms.length; lv = 0; } if (!pre) talk('', 'بفكر معاك…'); const p = await think(), n = G.ms.length; if (r !== run || n !== at) return; lv++;
    if (lv === 1) { show({ marks: { [mF(p.m)]: 'hl' } }); talk('تلميح', `بص على ${pN(C.b[p.m & 127])} على ${sN(p.m & 127)}. ممكن يعمل إيه؟ لو عايز النقلة، اضغط تلميح تاني.`); } else { show({ arrow: [mF(p.m), mT(p.m)] }); talk(`النقلة: ${sanOf(C.fen(), p.m)}`, whyGood(C.fen(), p.m, p.s)); } });
}
function think() { if (!pre) { const n = G.ms.length; pre = Eng.ask('study', { ms: G.ms.slice(), cap: 700 }).then(a => { a.n = n; return a; }); } return pre; }
function myTurn(r, m) { busy = false; pre = null; show(); clock.start(); think(); if (r !== run) return; const k = C.risk(G.me); if (C.chk()) talk('كش!', 'ملكك في خطر: اهرب، أو سد الطريق، أو كُل القطعة اللي بتكش.'); else if (st.coach && k.length) { const x = k.sort((a, b) => b.v - a.v)[0]; talk('خلي بالك', `${pN(C.b[x.s])} على ${sN(x.s)} في خطر.`); } else talk('دورك', m ? '' : G.ms.length < 2 ? 'امسك نص الرقعة بعسكري الملك أو الوزير.' : ''); }
async function mine(m) {
  const r = run, before = pre, fen = C.fen(); clock.stop(); busy = true; G.hist.push(G.clk.slice()); G.ms.push(m); C.mk(m); vw = G.ms.length; sndOf(m, C); show(); saveG(); const e = C.state(); if (e) return endGame(e === 'mate' ? 'win' : 'draw', e);
  let note = null;
  if (st.coach && before) { talk('', 'المدرب بيبص على نقلتك…'); const b = await before; if (r !== run) return; const a = b.m === m ? null : await Eng.ask('study', { ms: G.ms.slice(), cap: 380 }); if (r !== run) return;
    const g = a ? gradeOf(b, a, m) : 0; if (g > 1) { snd('no'); return sheet(`<h2>${GR[g]}؟ استنى لحظة</h2><p>${enx(whyBad(fen, m, a, b.m, b))}</p>`, [['رجّعها وفكّر تاني', () => { G.ms.pop(); G.clk = G.hist.pop(); vw = G.ms.length; C.load(G.ms); saveG(); myTurn(r); talk('فكّر تاني', 'قبل كل نقلة اسأل: الخصم هيرد بإيه؟ وفيه قطعة من غير حماية؟'); }, 'go'], ['وريني الأحسن', () => { G.ms.pop(); G.clk = G.hist.pop(); vw = G.ms.length; C.load(G.ms); saveG(); myTurn(r); pre = Promise.resolve(b); show({ arrow: [mF(b.m), mT(b.m)] }); talk(`الأحسن: ${sanOf(fen, b.m)}`, whyGood(fen, b.m, b.s)); }], ['كمّل بيها', () => reply(r)]]); }
    note = b.m === m ? ['نقلة ممتازة', whyGood(fen, m, b.s)] : g ? ['فيه أحسن', `كان ممكن ${sanOf(fen, b.m)}: ${whyGood(fen, b.m, b.s)}`] : ['نقلة كويسة', '']; }
  if (note) talk(...note); else talk('', 'الكمبيوتر بيفكر…'); reply(r, note);
}
async function reply(r, note) {
  busy = true; clock.start(); const t0 = performance.now(), a = await Eng.ask('best', { ms: G.ms.slice(), lvl: G.lvl, cap: G.tc ? G.clk[C.turn() >> 3] / 25 + 100 : 1500 }); if (r !== run || G.over) return;
  await new Promise(k => setTimeout(k, Math.max(0, (note ? 1300 : 600) - (performance.now() - t0)))); if (r !== run || G.over) return; clock.stop();
  G.hist.push(G.clk.slice()); G.ms.push(a.m); C.mk(a.m); vw = G.ms.length; sndOf(a.m, C); saveG(); const e = C.state(); if (e) { busy = false; return endGame(e === 'mate' ? 'lose' : 'draw', e); } myTurn(r, a.m);
}
function undo() { if (!G.ms.length || G.over) return; const k = C.turn() === G.me ? 2 : 1, n = Math.max(G.me ? 1 : 0, G.ms.length - k); if (n >= G.ms.length) return; Eng.stop(); G.clk = (G.hist[n] || G.clk).slice(); G.ms.length = n; G.hist.length = n; saveG(); game(); }
function endGame(r, why) { clock.stop(); Eng.stop(); busy = false; G.over = { r, why }; vw = G.ms.length; saveG(); if (G.ms.length > 3) { games = [G, ...games.filter(g => g.id !== G.id)].slice(0, 8); mem.set('games', games); } snd(r === 'win' ? 'win' : 'no'); if (r === 'win') party(); if (G.ms.length > 9) gain(r === 'win' ? 20 + LVO.indexOf(G.lvl) * 8 : r === 'draw' ? 12 : 6); show(); bars(); talk(OV[r], WHY[why] + (G.ms.length > 3 ? ' راجع الدور عشان تعرف غلطت فين.' : ''), r === 'win' ? 'good' : ''); }

// ---------- مراجعة الدور ----------
async function review(g) {
  G = g; const r = screen('مراجعة الدور', `<div class="duo"><div class="here"></div><div class="side"><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div><div id="ms"></div><svg class="gr" id="gr" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="رسم التفوق طول الدور"></svg><div id="sm"></div></div></div>`, () => home('play')); $('view').onclick = null; st.tab = 'play';
  C.load([]); B.set({ P: C.place(), flip: g.me === 8 }); const N = g.ms.length;
  if (!g.ev || g.ev.length !== N + 1) { const ev = []; for (let i = 0; i <= N; i++) { talk('بحلل الدور…', `<span class="pb"><i style="width:${i / N * 100}%"></i></span>`); const a = await Eng.ask('study', { ms: g.ms.slice(0, i), cap: 170 }); if (r !== run) return; ev.push({ m: a.m, s: a.s, pv: a.pv.slice(0, 3) }); } g.ev = ev; }
  const ev = g.ev, fens = []; K1.from(null); fens.push(K1.fen()); for (const m of g.ms) { K1.mk(m); fens.push(K1.fen()); } const white = i => i & 1 ? -ev[i].s : ev[i].s, gr = g.ms.map((m, i) => gradeOf(ev[i], ev[i + 1], m)), my = i => (i & 1 ? 8 : 0) === g.me;
  let ac0 = 0, c = [0, 0, 0, 0], k = 0; g.ms.forEach((m, i) => { if (!my(i)) return; k++; c[gr[i]]++; ac0 += Math.exp(-Math.max(0, m === ev[i].m ? 0 : Math.min(1500, ev[i].s) - Math.max(-1500, -ev[i + 1].s)) / 250); }); g.acc = k ? Math.round(ac0 / k * 100) : 0; games = games.map(q => q.id === g.id ? g : q); mem.set('games', games);
  $('sm').innerHTML = `<div class="stats"><div><b>${g.acc}%</b><span>الدقة</span></div><div><b>${c[1]}</b><span>فيه أحسن</span></div><div><b>${c[2]}</b><span>غلطة</span></div><div><b>${c[3]}</b><span>كبيرة</span></div></div>`;
  const bad = g.ms.map((_, i) => i).filter(i => my(i) && gr[i] > 1); let pos = bad.length ? bad[0] + 1 : N, tryIt = false;
  const go = p => {
    pos = Math.max(0, Math.min(N, p)); tryIt = false; C.load(g.ms.slice(0, pos)); const i = pos - 1, m = g.ms[i], G0 = i >= 0 ? gr[i] : 0, showBest = i >= 0 && my(i) && G0 > 0;
    B.set({ P: C.place(), flip: g.me === 8, last: lastOf(m), chk: king(C), moves: null, marks: i >= 0 && my(i) && G0 > 1 ? { [mT(m)]: 'bad' } : {}, arrow: null });
    if (i < 0) talk('بداية الدور', 'اتحرك بالأسهم، أو روح لأول غلطة.'); else { const w = sanOf(fens[i], m), who = my(i) ? 'أنت' : 'الكمبيوتر'; if (!my(i)) talk(`${who}: ${w}`, G0 > 1 ? 'الكمبيوتر غلط هنا. شفت الفرصة؟' : ''); else talk(`${w}: ${m === ev[i].m ? 'أحسن نقلة' : GR[G0]}`, (G0 > 1 ? whyBad(fens[i], m, ev[i + 1], ev[i].m, ev[i]) + ' ' : '') + (showBest ? `الأحسن ${sanOf(fens[i], ev[i].m)}: ${whyGood(fens[i], ev[i].m, ev[i].s)}` : ''), G0 > 1 ? 'bad' : ''); }
    const nb = bad.find(x => x + 1 > pos); $('bar').innerHTML = `<button class="btn" id="pv" aria-label="اللي قبلها" ${pos ? '' : 'disabled'}>${ic('prev')}</button><button class="btn" id="nx" aria-label="اللي بعدها" ${pos >= N ? 'disabled' : ''}>${ic('next')}</button>${showBest && G0 > 1 ? '<button class="btn go" id="ty">جرّبها</button>' : ''}<button class="btn" id="nb" ${nb === undefined ? 'disabled' : ''}>الغلطة الجاية</button>`; $('bar').dir = 'ltr';
    on('nx', () => go(pos + 1)); on('pv', () => go(pos - 1)); on('nb', () => go(nb + 1)); on('ty', () => attempt(i));
    $('ms').innerHTML = strip(pos); [...$('mvs').querySelectorAll('button')].forEach((b, j) => { if (my(j) && gr[j] > 1) b.classList.add('m' + gr[j]); }); $('mvs').onclick = z => { const b = z.target.closest('button'); if (b) go(+b.dataset.p); }; const cu = $('mvs').querySelector('.cur'); if (cu) $('mvs').scrollLeft = cu.offsetLeft - 120;
    const y = j => 40 - wp(white(j)) * 40, X0 = j => N ? j / N * 100 : 0; $('gr').innerHTML = `<path d="M0 40${ev.map((_, j) => `L${X0(j)} ${y(j)}`).join('')}L100 40z" fill="#ece6d0"/><path d="M0 20H100" stroke="#5a8757" stroke-width=".5"/>${bad.map(j => `<path d="M${X0(j + 1)} 0V40" stroke="#ea5a42" stroke-width="${gr[j] > 2 ? 1 : .5}"/>`).join('')}<path d="M${X0(pos)} 0V40" stroke="#f0c93e" stroke-width="1.2"/>`;
  };
  $('gr').onclick = e => { const b = $('gr').getBoundingClientRect(); go(Math.round((e.clientX - b.left) / b.width * N)); };
  function attempt(i) { tryIt = true; C.load(g.ms.slice(0, i)); const best = ev[i].m, open = () => B.set({ P: C.place(), last: lastOf(g.ms[i - 1]), chk: king(C), marks: {}, arrow: null, moves: C.legal(), onMove: act }); const act = m => { C.mk(m); sndOf(m, C); B.set({ P: C.place(), last: lastOf(m), chk: king(C), moves: null }); if (m === best) { snd('ok'); return talk('أيوه، هي دي', whyGood(fens[i], best, ev[i].s), 'good'); } snd('no'); talk('مش دي', 'جرّب تاني، أو اضغط «وريني».', 'bad'); later(() => { C.un(); open(); }, 900); }; open(); talk('دورك', 'العب النقلة الأحسن من نفس الوضع.'); $('bar').innerHTML = `<button class="btn" id="bk">رجوع</button><button class="btn" id="sh">${ic('hint')} وريني</button>`; $('bar').dir = 'rtl'; on('bk', () => go(i + 1)); on('sh', () => B.set({ arrow: [mF(best), mT(best)] })); }
  go(pos); if (!bad.length) talk('دور نضيف', 'مفيش غلطات كبيرة. اتفرج على النقلات بالأسهم.', 'good');
}

// ---------- اتفرج: زيزو، اللاعب اللي بيتعلم ----------
const ZN = 'زيزو', ZS = ['بدأ يلعب', 'مبتدئ', 'هاوي', 'لاعب نادي', 'قوي', 'خبير'], DL = ['سهل', 'متوسط', 'صعب', 'صعب جدًا'], dl = D => D < 25 ? 0 : D < 48 ? 1 : D < 70 ? 2 : 3;
let Z = mem.get('brain', null) || Learner.fresh(), W = null; const saveZ = () => mem.set('brain', Z);
const stage = b => { const p = Learner.power(b); return ZS[p < 25 ? 0 : p < 42 ? 1 : p < 60 ? 2 : p < 75 ? 3 : p < 88 ? 4 : 5]; };
const cnt = (n, one, two, few) => n === 1 ? one : n === 2 ? two : n < 11 ? `${n} ${few}` : `${n} ${one}`;
const STY = [['الهجوم', 'هجومي', 'هادي', 'هجومي', 'هادي'], ['أمان الملك', 'حريص على ملكه', 'بيغامر بملكه', 'حريص', 'مغامر'], ['التبديل', 'بيحب يبدّل القطع', 'بيتجنب التبديل', 'بيبدّل', 'بيتجنبه'], ['نص الرقعة', 'بيمسك النص', 'بيلعب من الجناب', 'النص', 'الجناب']];
function styleText(b) { const L = b.style.map((v, i) => [Math.abs(v), v > 0 ? STY[i][1] : STY[i][2]]).filter(x => x[0] > .22).sort((x, y) => y[0] - x[0]).slice(0, 2).map(x => x[1]); return L.length ? L.join('، و') : 'لسه بيدور على أسلوبه'; }
const LRN = { hang: p => `يبص على ${pN(p)} قبل ما يلعب، عشان ${fem(p) ? 'ماتتاكلش' : 'مايتاكلش'}`, miss: p => `ياخد باله لما يقدر ياكل ${pN(p)}`, mate: () => 'يدوّر على كش مات قبل أي نقلة تانية', open: () => 'رد أحسن في بداية الدور', end: () => 'لعب أدق لما القطع تقل', calc: () => 'يحسب رد الخصم قبل ما يلعب' };
const ERR = { hang: p => `ساب ${pN(p)} في خطر.`, miss: p => `فاته ياكل ${pN(p)}.`, mate: () => 'كان عنده كش مات وفاته.', open: () => 'غلطة في البداية.', end: () => 'غلطة في نهاية الدور.', calc: () => 'ماحسبش رد الخصم صح.' };
const DWHY = { one: () => 'فيه نقلة واحدة بس مسموحة.', mate1: () => 'فيه كش مات في نقلة. سهل لو خدت بالك.', recap: () => 'رد واضح: كُل القطعة اللي أكلت.', clear: () => 'نقلة واحدة أحسن من الباقي بكتير، وباينة.', only: h => `نقلة واحدة بس كويسة من ${h.n}، ومش باينة من أول نظرة.`, trap: () => 'فخ: النقلة اللي شكلها حلو بتخسر. لازم تحسب لقدام.', danger: h => `${h.bad}% من النقلات هنا بتخسر حاجة. امشي بحذر.`, choice: h => `${cnt(h.good, 'نقلة واحدة كويسة', 'نقلتين كويسين', 'نقلات كويسة')} من ${h.n}.`, many: h => `${cnt(h.good, 'نقلة كويسة', 'نقلتين كويسين', 'نقلات كويسة')} من ${h.n}، فصعب تغلط.` };
const meter = h => { const d = h ? dl(h.D) : -1; return `<div class="df d${d}"><div class="dfb" role="img" aria-label="الصعوبة ${h ? h.D : 0} من 100">${[0, 1, 2, 3].map(i => `<i class="${i <= d ? 'f' : ''}"></i>`).join('')}</div><b>${h ? DL[d] : '…'}</b><span>${h ? DWHY[h.why](h) : 'بيقيس صعوبة الوضع'}</span></div>`; };
function growth(b) { // جودة اللعب، متوسط كل 8 أدوار
  const h = b.hist, k = 8; if (h.length < 12) return ''; const v = h.map((_, i) => { const s = h.slice(Math.max(0, i - k + 1), i + 1); return s.reduce((n, x) => n + x.q, 0) / s.length; }).slice(3), X0 = i => i / (v.length - 1) * 100, Y = y => 38 - y * .36;
  return `<p class="h2">جودة نقلاته بتتغير إزاي</p><svg class="gr" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="جودة النقلات من ${Math.round(v[0])} لـ ${Math.round(v[v.length - 1])} من 100"><path d="M0 40L${v.map((y, i) => `${X0(i)} ${Y(y)}`).join('L')}L100 40z" fill="#7cc062" opacity=".35"/><path d="M${v.map((y, i) => `${X0(i)} ${Y(y)}`).join('L')}" fill="none" stroke="#7cc062" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><p class="cap2"><span>أول أدواره: ${Math.round(v[0])}%</span><span>دلوقتي: ${Math.round(v[v.length - 1])}%</span></p>`;
}
function watchHome(msg) {
  const b = Z, bar = (n, v) => `<div class="sk"><span>${n}</span><span class="pb"><i style="width:${Math.round(v * 100)}%"></i></span></div>`;
  screen('اتفرج', `<div class="setup">${typeof msg === 'string' ? `<div class="talk good" style="margin-bottom:14px;min-height:0">${msg}</div>` : ''}<div class="ziz">${pic('wN')}<div><h2>${ZN}: ${stage(b)}</h2><p>${b.n ? `لعب ${b.n} ${b.n > 2 && b.n < 11 ? 'أدوار' : 'دور'}: كسب ${b.w}، تعادل ${b.d}، خسر ${b.l}. ${styleText(b)}.` : 'لاعب بيبدأ من الصفر. اتفرج عليه أو درّبه، وهو بيتعلم من كل غلطة.'}</p></div></div>
<div class="bar" style="margin:14px 0"><button class="btn go" id="ws">ابدأ واتفرج</button><button class="btn" id="tr">درّبه 10 أدوار</button></div>
<button class="sw" id="wa" role="switch" aria-checked="${!!st.wauto}"><span>أدوار ورا بعض<small>يبدأ الدور الجاي لوحده لحد ما توقفه</small></span><i></i></button>
<p class="note">منافسه: الكمبيوتر، مستوى ${LV[b.lvl]}. لما يكسبه كتير، المستوى بيزيد لوحده.</p>
<p class="h2">مهاراته</p>${bar('بيشوف الخطر', b.see)}${bar('بيحسب لقدام', b.calc)}${bar('التركيز', b.focus)}
<p class="h2">أسلوبه</p>${b.style.map((v, i) => `<div class="sk s3"><span>${STY[i][0]}</span><span class="dv" role="img" aria-label="${v > .05 ? STY[i][1] : v < -.05 ? STY[i][2] : 'متعادل'}"><i style="${v > 0 ? `right:50%;width:${v * 50}%` : `left:50%;width:${-v * 50}%`}"></i></span><small>${Math.abs(v) < .1 ? 'متوازن' : v > 0 ? STY[i][3] : STY[i][4]}</small></div>`).join('')}
${growth(b)}${b.notes.length ? `<p class="h2">آخر حاجات اتعلمها</p><ul class="ln">${b.notes.slice(0, 5).map(x => `<li>${LRN[x.k](x.p)} <span>دور ${x.g}</span></li>`).join('')}</ul>` : ''}
${b.n ? '<button class="btn" id="rz" style="width:100%;margin-top:20px">ابدأ لاعب جديد من الصفر</button>' : ''}</div>`); $('view').onclick = null;
  on('ws', watchNew); on('tr', train); on('wa', () => { st.wauto = !st.wauto; keep(); $('wa').setAttribute('aria-checked', st.wauto); }); on('rz', () => sheet(`<h2>تمسح اللي ${ZN} اتعلمه؟</h2><p>هيبدأ من الأول بأسلوب جديد، والأدوار القديمة هتضيع.</p>`, [['لأ، سيبه', () => {}, 'go'], ['امسح وابدأ من جديد', () => { Z = Learner.fresh(); saveZ(); watchHome(); }, 'warn']]));
}
async function train() {
  const N = 10, p0 = Learner.power(Z), t = [0, 0, 0]; let up = 0; const r = screen(`${ZN} بيتمرن`, `<div class="done">${pic('wN')}<h2 id="tn">دور 1 من ${N}</h2><p id="tx">بيلعب بسرعة ضد مستوى ${LV[Z.lvl]}.</p></div><div style="max-width:420px;margin:14px auto"><span class="pb" style="height:12px"><i id="tb" style="width:0"></i></span><button class="btn" id="sp" style="width:100%;margin-top:18px">وقّف التمرين</button></div>`, watchHome); let stop = false; on('sp', () => { stop = true; $('sp').disabled = true; });
  let i = 0; for (; i < N && !stop; i++) { $('tn').textContent = `دور ${i + 1} من ${N}`; Learner.newForm(Z); const q = await Eng.ask('spar', { brain: Z, lvl: Z.lvl, me: Z.n & 1 ? 8 : 0 }); if (r !== run) return; const o = Learner.after(Z, q.res, q.mv); up += o.up; t[q.res === 1 ? 0 : q.res ? 1 : 2]++; saveZ(); $('tb').style.width = (i + 1) / N * 100 + '%'; $('tx').textContent = `كسب ${t[0]}، تعادل ${t[1]}، خسر ${t[2]}.${o.notes[0] ? ` اتعلم: ${LRN[o.notes[0].k](o.notes[0].p)}.` : ''}`; }
  const p1 = Learner.power(Z); watchHome(`<b class="t">خلص التمرين</b>كسب ${t[0]}، تعادل ${t[1]}، خسر ${t[2]} من ${i}. قوته ${p1 > p0 ? `زادت من ${p0} لـ ${p1}` : `ثابتة على ${p1}`} من 100.${up > 0 ? ` واتنقل يلعب ضد مستوى ${LV[Z.lvl]}.` : ''}`);
}
// زرار الإضافة: الصفحة بتقول حالتها، والإضافة بتبعت شغّل أو وقّف
const tell = (s, n = '') => { const d = document.documentElement.dataset; d.learner = s; d.learnerNote = n; };
document.addEventListener('learner-cmd', () => { const c = document.documentElement.dataset.learnerCmd; if (c === 'start') { if (W && !W.over) { W.pause = false; watch(); } else watchNew(); } else if (W && !W.over && !W.pause && $('ps')) $('ps').click(); });
const SP = [['سرعة عادية', 1], ['أسرع', .35], ['أقصى سرعة', .02]];
function watchNew() { Learner.newForm(Z); W = { me: Z.n & 1 ? 8 : 0, lvl: Z.lvl, ms: [], hd: [], mv: [], over: null, pause: false }; watch(); }
function watch() {
  const r = screen(`${ZN} ضد الكمبيوتر`, `<div class="duo"><div><div class="pl" id="pt"></div><div class="here"></div><div class="pl" id="pb" style="margin-top:4px"></div></div><div class="side"><div id="mt">${meter()}</div><div class="talk" id="talk" role="status"></div><div class="bar" id="bar"></div><div id="ms"></div></div></div>`, () => watchHome(), `<button id="sd" aria-label="الصوت"></button>`); $('view').onclick = null; st.tab = 'watch'; tell('play');
  const sd = () => { $('sd').innerHTML = ic(st.snd ? 'on' : 'off'); }; sd(); on('sd', () => { st.snd = !st.snd; keep(); sd(); snd('m'); });
  C.load(W.ms); vw = W.ms.length; wShow(); wBar(); talk('', `${ZN} بيلعب بالـ${W.me ? 'أسود' : 'أبيض'}. ${Z.form > .03 ? 'النهارده مركز.' : Z.form < -.03 ? 'النهارده مش في يومه.' : ''}`); wLoop(r);
}
function wShow() {
  const now = vw === W.ms.length; if (now) C.load(W.ms); else X.load(W.ms.slice(0, vw)); const K = now ? C : X; B.set({ P: K.place(), flip: W.me === 8, last: lastOf(W.ms[vw - 1]), chk: king(K), arrow: null, marks: {}, moves: null });
  const nm = c => { const P = B.o.P, v = k => P.reduce((n, p) => n + (p && (p & 8) === k ? VAL[p & 7] : 0), 0), d = v(c) - v(c ^ 8); return `<b>${c === W.me ? `${ZN}، ${stage(Z)}` : `الكمبيوتر، ${LV[W.lvl]}`}</b><div class="cap">${d > 0 ? `<i>+${d}</i>` : ''}</div>`; }; $('pt').innerHTML = nm(W.me ^ 8); $('pb').innerHTML = nm(W.me);
  K1.from(null); $('ms').innerHTML = `<div class="mvs" id="mvs" aria-label="النقلات">${W.ms.map((m, i) => { const s = K1.san(m); K1.mk(m); return `${i & 1 ? '' : `<span>${(i >> 1) + 1}</span>`}<button data-p="${i + 1}" class="${i + 1 === vw ? 'cur' : ''} h${W.hd[i] ? dl(W.hd[i].D) : 0}">${s}</button>`; }).join('') || '<span>النقلات هتظهر هنا، ولونها على قد صعوبتها</span>'}</div>`;
  $('mvs').onclick = z => { const b = z.target.closest('button'); if (b) wGo(+b.dataset.p); }; const c = $('mvs').querySelector('.cur'); if (c) $('mvs').scrollLeft = c.offsetLeft - $('mvs').clientWidth + 90;
}
function wGo(p) { // شوف نقلة قديمة: الوضع قبلها وصعوبته، والنقلة نفسها
  if (!W.over && !W.pause) { W.pause = true; Eng.stop(); run++; wBar(); tell('idle'); } vw = p; wShow(); const i = p - 1, h = W.hd[i], z = W.mv.find(q => q.i === i); if (h) $('mt').innerHTML = meter(h); if (z) wSay(z); else talk(`الكمبيوتر: ${sanAt(i)}`, '');
}
const sanAt = i => { K1.load(W.ms.slice(0, i)); return `<bdi>${K1.san(W.ms[i])}</bdi>`; };
function wSay(z) { const g = z.kind ? wp(z.s) - wp(z.s - z.loss) : 0, by = z.by === 'memory' ? 'فاكر الوضع ده، وغلط فيه قبل كده.' : z.by === 'habit' ? 'بيلعبها من عادته، لأنها نفعت معاه.' : ''; let best = ''; if (g >= .06) { K1.load(W.ms.slice(0, z.i)); best = ` الأحسن <bdi>${K1.san(z.bm)}</bdi>.`; } talk(`${ZN}: ${sanAt(z.i)}`, g >= .06 ? `${g >= .28 ? 'غلطة كبيرة' : g >= .14 ? 'غلطة' : 'مش أحسن حاجة'}: ${ERR[z.kind](z.pc)}${best}` : by || (z.D >= 48 && z.loss < 60 ? 'لقى النقلة الصح في وضع صعب.' : ''), g >= .14 ? 'bad' : z.D >= 48 && z.loss < 60 ? 'good' : ''); }
function wBar() {
  if (W.over) return; st.wsp = st.wsp || 0; $('bar').innerHTML = `<button class="btn ${W.pause ? 'go' : ''}" id="ps">${W.pause ? 'كمّل' : 'وقّف'}</button><button class="btn" id="sx">${SP[st.wsp][0]}</button>`;
  on('ps', () => { W.pause = !W.pause; Eng.stop(); clearTimeout(tmr); const r = ++run; wBar(); tell(W.pause ? 'idle' : 'play'); if (!W.pause) { vw = W.ms.length; wShow(); wLoop(r); } }); on('sx', () => { st.wsp = (st.wsp + 1) % 3; keep(); wBar(); });
}
async function wLoop(r) {
  const nap = t => new Promise(k => setTimeout(k, t)), sp = () => SP[st.wsp || 0][1];
  while (r === run && !W.pause && !W.over) {
    const e = C.state(), long = W.ms.length > 260; if (e || long) return wEnd(e || 'long');
    const zz = C.turn() === W.me; if (zz) {
      const h = await Eng.ask('human', { ms: W.ms, brain: Z }); if (r !== run) return; h.i = W.ms.length; W.hd[h.i] = h; $('mt').innerHTML = meter(h); tell('play', `${ZN} بيفكر. ${DL[dl(h.D)]}: ${DWHY[h.why](h)}`); talk(`${ZN} بيفكر…`, h.by !== 'think' ? 'الوضع ده مش غريب عليه.' : dl(h.D) > 1 ? 'بياخد وقته، الوضع محتاج حساب.' : '');
      await nap((h.by !== 'think' ? 700 : 600 + Math.pow(h.D / 100, 1.4) * 6500) * sp()); if (r !== run) return; W.mv.push(h); wPut(h.m); wSay(h); await nap((h.kind ? 1500 : 500) * sp());
    } else {
      const h = await Eng.ask('hard', { ms: W.ms, cap: 260 }); if (r !== run) return; W.hd[W.ms.length] = h; $('mt').innerHTML = meter(h); const a = await Eng.ask('best', { ms: W.ms, lvl: W.lvl, cap: 900 }); if (r !== run) return; await nap(900 * sp()); if (r !== run) return; wPut(a.m); await nap(250 * sp());
    }
  }
}
function wPut(m) { C.mk(m); W.ms.push(m); vw = W.ms.length; sndOf(m, C); wShow(); }
function wEnd(why) {
  const res = why === 'mate' ? (C.turn() === W.me ? 0 : 1) : .5, p0 = Learner.power(Z), o = Learner.after(Z, res, W.mv), p1 = Learner.power(Z); W.over = { res, why }; saveZ(); snd(res === 1 ? 'win' : 'no'); wShow();
  const top = W.hd.map((h, i) => ({ h, i })).filter(x => x.h && W.ms[x.i]).sort((x, y) => y.h.D - x.h.D).slice(0, 3).sort((x, y) => x.i - y.i);
  $('mt').innerHTML = `<div class="hot"><b>أصعب لحظات الدور</b>${top.map(x => `<button class="btn" data-p="${x.i + 1}">${sanAt(x.i)}<small>${DL[dl(x.h.D)]}</small></button>`).join('')}</div>`; $('mt').onclick = e => { const b = e.target.closest('[data-p]'); if (b) { vw = +b.dataset.p; wShow(); const h = W.hd[vw - 1], z = W.mv.find(q => q.i === vw - 1); if (z) wSay(z); else talk(`الكمبيوتر: ${sanAt(vw - 1)}`, ''); $('talk').innerHTML += `<br>${DL[dl(h.D)]}: ${DWHY[h.why](h)}`; } };
  talk(res === 1 ? `${ZN} كسب` : res ? 'تعادل' : 'الكمبيوتر كسب', `${why === 'long' ? 'الدور طول، فاتحسب تعادل.' : WHY[why]} ${o.notes.length ? `اتعلم: ${o.notes.map(x => LRN[x.k](x.p)).join('، و')}.` : 'لعب من غير غلطات كبيرة.'}${p1 > p0 ? ` قوته بقت ${p1}.` : ''}${o.up > 0 ? ` واتنقل لمستوى ${LV[Z.lvl]}!` : ''}`, res === 1 ? 'good' : '');
  $('bar').innerHTML = `<button class="btn" id="zh">شوف تطوره</button><button class="btn go" id="zn">الدور الجاي</button>`; on('zh', () => watchHome()); on('zn', watchNew);
  if (st.wauto) { tell('play', 'الدور الجاي هيبدأ لوحده.'); later(watchNew, 7000 * Math.max(.3, SP[st.wsp || 0][1])); } else tell('idle', res === 1 ? `${ZN} كسب.` : res ? 'تعادل.' : 'الكمبيوتر كسب.');
}

// ---------- التشغيل ----------
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (clock.t) { clock.tick(); clock.stop(); clock.held = true; } if (G) saveG(); } else if (clock.held) { clock.held = false; clock.start(); } });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (location.hash === '#zizo') { home('watch'); watchNew(); } else home(st.tab); // #zizo: ابدأ الفرجة على طول
