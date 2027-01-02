// NeuroQuête : la page est toujours prise en ligne quand c'est possible (donc à jour), sinon dans la copie gardée sur l'appareil.
const V='nq-acces-0201l',F=['./','index.html','manifest.webmanifest','icone2-192.png','icone2-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/decouvrir/'))return;
/* la voix, les sons et les images : gardés sur l'appareil après la première écoute, pour ne pas les retélécharger */
if(/\/(voix|sons|a|ad|av|c|e|ev|h)\/[^?]+$/.test(e.request.url))return e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})));
e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{/* page d'erreur de l'hébergeur : on garde et on montre la bonne copie */if(!r.ok){if(r.status>=500||e.request.mode==='navigate')throw 0;return r}const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
