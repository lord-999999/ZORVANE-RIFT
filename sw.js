/* Zorvane Rift service worker: fresh when online, still opens offline */
const C='zorvane-v1';
const FB='https://www.gstatic.com/firebasejs/10.12.2/';
const FILES=['./','index.html','manifest.json','zorvane-rift-complete-player-guide.html','icon-192.png','icon-512.png','icon-maskable-512.png',
  FB+'firebase-app-compat.js',FB+'firebase-database-compat.js',FB+'firebase-auth-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('zorvane-')&&n!==C).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||(u.origin!==location.origin&&!r.url.startsWith(FB)))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
