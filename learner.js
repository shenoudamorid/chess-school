// ذاكرة اللاعب المتعلم: مهاراته، أسلوبه، والأوضاع اللي غلط فيها. كل حاجة بتتغير بعد كل دور
const Learner = {
  fresh() {
    const r = () => +(Math.random() * .5 - .25).toFixed(2), s = [r(), r(), r(), r()];
    return { v: 1, n: 0, w: 0, d: 0, l: 0, see: .46, calc: .13, focus: .36, form: 0, style: s, born: s.slice(), base: [.05, .02, .03, .06], exp: .3, mem: {}, op: {}, hist: [], notes: [], lvl: 0, at: 0 };
  },
  // قوة عامة من 0 لـ 100
  power: b => Math.round(100 * (.42 * b.see + .36 * b.calc + .22 * b.focus)),
  newForm(b) { b.form = +((Math.random() + Math.random() - 1) * .07).toFixed(3); }, // يوم حلو ويوم وحش
  after(b, res, mv) { // res: 1 كسب، .5 تعادل، 0 خسر
    const up = (k, r) => { b[k] = Math.min(.97, b[k] + r * (1 - b[k])); }, out = { notes: [], up: 0 };
    b.n++; b[res === 1 ? 'w' : res ? 'd' : 'l']++;
    const bad = mv.filter(m => m.kind).sort((x, y) => y.loss - x.loss), q = mv.length ? mv.reduce((n, m) => n + Math.min(400, m.loss), 0) / mv.length : 0;
    // كل غلطة بتعلّم المهارة بتاعتها، وكل دور بيزود خبرة بسيطة
    for (const m of bad.slice(0, 5)) { if (m.kind === 'hang') up('see', .009); else if (m.kind === 'miss') { up('see', .005); up('calc', .004); } else up('calc', .007); }
    up('see', .005); up('calc', .005); up('focus', .008);
    // بيحفظ الأوضاع اللي غلط فيها والرد الأحسن
    for (const m of bad.slice(0, 6)) { const e = b.mem[m.k] || { g: m.g, b: [] }; e.g = m.g; if (!e.b.includes(m.u) && m.u !== m.g) e.b.push(m.u); delete b.mem[m.k]; b.mem[m.k] = e; }
    let ks = Object.keys(b.mem); for (const k of ks.slice(0, Math.max(0, ks.length - 350))) delete b.mem[k];
    // البدايات اللي بتنجح معاه بتبقى عادة
    for (const m of mv.slice(0, 7)) { const e = b.op[m.k] || (b.op[m.k] = {}), z = e[m.u] || (e[m.u] = [0, 0]); z[0] = +(z[0] + res - (m.loss > 140 ? .5 : 0)).toFixed(2); z[1]++; }
    ks = Object.keys(b.op); if (ks.length > 450) for (const k of ks.filter(k => Object.values(b.op[k]).every(z => z[1] < 2)).slice(0, ks.length - 450)) delete b.op[k];
    // الأسلوب بيميل للي كسّبه ويبعد عن اللي خسّره
    if (mv.length > 7) for (let i = 0; i < 4; i++) { const x = mv.reduce((n, m) => n + m.ft[i], 0) / mv.length; b.style[i] = +Math.max(-1, Math.min(1, b.style[i] * .985 + Math.max(-.09, Math.min(.09, 1.2 * (res - b.exp) * (x - b.base[i]))))).toFixed(3); b.base[i] += .1 * (x - b.base[i]); }
    b.exp += .1 * (res - b.exp);
    const seen = new Set(); for (const m of bad) { const id = m.kind + m.pc; if (seen.has(m.kind) || out.notes.length > 2) continue; seen.add(m.kind); out.notes.push({ k: m.kind, p: m.pc, g: b.n }); }
    b.notes = [...out.notes, ...b.notes].slice(0, 12);
    b.hist.push({ q: Math.round(100 * Math.exp(-q / 85)), r: res, l: b.lvl }); if (b.hist.length > 400) b.hist.shift(); b.at++;
    // المنافس بيزيد لما يكسبه كتير
    const z = b.hist.slice(-Math.min(b.at, 8)), avg = z.reduce((n, h) => n + h.r, 0) / z.length;
    if (b.at >= 6 && avg >= .7 && b.lvl < 4) { b.lvl++; b.at = 0; out.up = 1; } else if (b.at >= 10 && avg <= .08 && b.lvl > 0) { b.lvl--; b.at = 0; out.up = -1; }
    return out;
  }
};
if (typeof module !== 'undefined') module.exports = Learner;
