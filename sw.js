const CACHE_NAME = 'v407_translit-tablet';
const ASSETS_TO_CACHE = [
  './',
  './index.html?v=20261121_v370_epilog_penghormatan',
  './manifest.json',
  './images/hero-bg.jpg',
  './images/hero-bg-dark.jpg',
  './css/style.css?v=v407_translit',
  './js/app.js?v=v407_translit',
  './data/tanzir_data.js?v=v402_clean',
  './data/tanzir_quiz.js?v=v405_quiz5jenis',
  './data/tanzir_quotes.js?v=20261121_v370_epilog_penghormatan',
  './icons/favicon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/cover_revitalized_vibrant_tanzir.jpg',
  './images/kulit_belakang_tanzir.jpg',
  './images/divider_illustration_tanzir.jpg',
  './Gagasan_Ummah_Fadhilah_Kuasa_Nasional_dan_Tetralogi_Al-Rasyid.pdf',
  './Sumbangan_Tanzir_Al_Taghyir_Dalam_Ummah_Fadhilah_Kuasa_Nasional_dan_PBI.pdf',
  './js/baqarah-player.js?v=1',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.headers.has('range') || /\.mp3(\?|$)/i.test(event.request.url)) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
