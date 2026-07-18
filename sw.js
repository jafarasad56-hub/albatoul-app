const CACHE_NAME = 'albatoul-v1';
const ASSETS = [
  'index.html',
  'logo.jpeg',
  'manifest.json'
];

// تثبيت وحفظ الملفات في ذاكرة الهاتف
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// تشغيل الموقع من الذاكرة المحلية عند عدم وجود إنترنت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});