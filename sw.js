// Guarda el juego para jugar sin conexión. Versión 5.8.
const CACHE='asedio-5.8',LISTA=["./","index.html","atlas.js","atlas.png","manifest.webmanifest","icono-192.png","icono-512.png","skins/artico.png","skins/carmesi.png","skins/imperial.png","skins/naval.png","skins/oro.png","skins/sombra.png","skins/tormenta.png","skins/urbano.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LISTA)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // La página se pide primero a la red (para recibir versiones nuevas); si no hay conexión, se usa la guardada.
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
