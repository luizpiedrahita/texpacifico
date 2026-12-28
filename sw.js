const C='tx-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/app.js','/efectos.js','/presentacion','/presenta.js','/qrcode.js','/img/hero.jpg','/img/abanico.jpg','/img/app-192.png','/img/p400.woff2','/img/p500.woff2','/img/p700.woff2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||u.pathname.endsWith('.mp4'))return;
e.respondWith(fetch(r,r.mode==='navigate'||u.pathname.endsWith('.js')?{cache:'no-cache'}:{}).then(s=>{if(s.status===200){const k=s.clone();caches.open(C).then(c=>c.put(u.origin+u.pathname,k))}return s}).catch(()=>caches.match(u.origin+u.pathname).then(m=>m||(r.mode==='navigate'?caches.match('/'):Response.error()))))});
