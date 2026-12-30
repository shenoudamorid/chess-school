// بيخلي التطبيق يشتغل من غير نت. غيّر الرقم لو عدّلت في قايمة الملفات
const V = 'chess-school-3', FILES = ['./', 'index.html', 'style.css', 'engine.js', 'lessons.js', 'puzzles.js', 'learner.js', 'fun.js', 'app.js', 'manifest.webmanifest', 'font-ar.woff2', 'font-la.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('chess-school-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// الأحدث من النت لو رد بسرعة، وإلا النسخة المحفوظة
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(V), old = () => c.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? c.match('index.html') : undefined));
    const net = fetch(u.href, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const first = await Promise.race([net.catch(() => null), new Promise(k => setTimeout(k, 2500, null))]);
    return first && first.ok ? first : (await old()) || net;
  })());
});
