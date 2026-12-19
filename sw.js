// L'application DMC fait désormais partie de https://sentinelhub26.github.io/uni-pharma-dm/ (catégorie DMC).
// Ce service worker nettoie l'ancienne copie et se désinscrit.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^unipharma-dmc-/.test(k)).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()).then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate('https://sentinelhub26.github.io/uni-pharma-dm/?cat=dmc'))));
});
