self.addEventListener('install', (e) => {
  console.log('Service Worker Instalado!');
});

self.addEventListener('fetch', (e) => {
  // Isso aqui permite que o app funcione offline no futuro
  e.respondWith(fetch(e.request));
});