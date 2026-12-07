// Guarda la app en el móvil para que abra sin cobertura. Cambia VERSION al publicar cambios.
const VERSION='cuadrante-v14';
const FILES=['./','./index.html','./manifest.json','./icon-180.png','./icon-512.png','./pdfjs/pdf.min.js','./pdfjs/pdf.worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Primero intenta la red (para recibir mejoras); si no hay conexión, usa la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
