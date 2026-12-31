const C='vecteur-zero',L=['./','index.html','lib/three.min.js','lib/saira-600.woff2','lib/saira-700.woff2','lib/stencil.woff2','modeles.js','vaisseaux.js','capitaux.js','planete.js','arsenal.js','son.js','jeu.js','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* réseau d'abord (toujours la dernière version), cache si pas de connexion */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
