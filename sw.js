// Siempre pide la versión nueva; usa la copia guardada solo sin internet
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.add('/'))));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('/')));
});
