/* عيادة مِرقاة — service worker: تخزين الغلاف للعمل بدون إنترنت */
const VERSION = 'v9';
const CACHE = 'jazzar-clinic-' + VERSION;
const SHELL = ['./', './index.html', './patients.html', './patient.html', './appointments.html',
  './services.html', './service.html', './earnings.html', './doctors.html', './contact.html',
  './style.css', './app.js', './dict.js', './data.js', './store.js', './nav.js', './manifest.webmanifest', './icon.svg'];

/* عند التثبيت بنجيب الغلاف بسؤال جديد لكل ملف (v=v5) عشان كاش الـ CDN
   ما يدّيش نسخة قديمة، وكده التحديث بيوصل من أول فتحة. */
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map(async u => {
      const res = await fetch(u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + VERSION, { cache: 'reload' });
      if (!res || !res.ok) throw new Error('precache failed: ' + u);
      await c.put(u, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // الخطوط وغيرها تروح للشبكة

  // الشبكة الأول دايماً، والكاش بس لما النت يقطع.
  // كده مفيش خلط بين غلاف قديم وملفات جديدة، وأي تحديث بيوصل من أول فتحة.
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html') || caches.match('./')))
  );
});
