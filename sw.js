const CACHE='duck-ledger-shell-v2.2', BASE=new URL('./',self.location.href), HOME=new URL('index.html',BASE).href;
const ASSETS=['./index.html','./apple-touch-icon.png?v=2','./icon-512.png?v=2','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(x=>new Request(new URL(x,BASE),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith('duck-ledger-shell-')&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')e.waitUntil(self.skipWaiting())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(BASE.href))return;
if(u.pathname===new URL('version.json',BASE).pathname){e.respondWith(fetch(e.request,{cache:'no-store'}));return;}
if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);let timer;try{const ctrl=new AbortController();timer=setTimeout(()=>ctrl.abort(),5000);const r=await fetch(e.request,{cache:'no-store',signal:ctrl.signal});if(r.ok){if(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname)await c.put(HOME,r.clone()).catch(()=>{});return r;}throw Error('network');}catch(err){return await c.match(HOME)||Response.error()}finally{clearTimeout(timer)}})());return;}
e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||fetch(e.request)})());});
