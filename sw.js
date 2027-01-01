// Guarda el juego para jugar sin conexión. Versión 7.1.
const CACHE='asedio-7.1',LISTA=["./","index.html","juego/","juego/atlas.js","juego/atlas.png","manifest.webmanifest","icono-192.png","icono-512.png","juego/skins/artico.png","juego/skins/carmesi.png","juego/skins/imperial.png","juego/skins/naval.png","juego/skins/oro.png","juego/skins/sombra.png","juego/skins/tormenta.png","juego/skins/urbano.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LISTA)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('version.json'))return;
  // Las páginas se piden primero a la red (para recibir versiones nuevas); sin conexión se usa la guardada.
  if(e.request.mode==='navigate'){e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match(u.pathname.includes('/juego')?'juego/':'./'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
