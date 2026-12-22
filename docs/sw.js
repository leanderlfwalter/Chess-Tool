/* Schach-Training: Offline-Cache.
   HTML zuerst aus dem Netz (Updates sofort), aber höchstens WAIT ms warten, dann die gespeicherte Seite.
   Dateien liegen unter ihrem Inhalts-Hash: ein Update lädt nur, was sich wirklich geändert hat. */
const V='schach-c308ab916a72',H={"chess-0.10.3.js":"1a6803b787dc","stockfish-19-lite-single.js":"2ecba87750dc","stockfish-19-lite-single.wasm":"ee4f115bdb2d","openings.json":"bf78fed0463a","puzzles.json":"ba9ab2876b84","manifest.webmanifest":"c748e29c3e02","icon-192.png":"ed04fb5eaed6","icon-512.png":"94ce28bf9e72","apple-touch-icon.png":"a2a778d7a793","favicon-32.png":"6fc3cf07c081"},F='fonts-1',WAIT=2500;
const IDX='./index.html',key=n=>'./'+n+'?v='+H[n],SC=new URL('./',location.href).pathname;
const isFont=u=>/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
 await Promise.all(Object.keys(H).map(async n=>{const k=key(n);if(await c.match(k))return;let r=await caches.match(k);if(!r){r=await fetch(k);if(!r.ok)throw new Error(n+' '+r.status)}await c.put(k,r)}));
 const r=await fetch(IDX,{cache:'reload'});if(!r.ok)throw new Error('index '+r.status);await c.put(IDX,r);
 await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const old=(await caches.keys()).filter(k=>k.startsWith('schach-')&&k!==V),f=await caches.open(F);
 for(const k of old){try{const o=await caches.open(k);for(const q of await o.keys())if(isFont(new URL(q.url))&&!await f.match(q)){const r=await o.match(q);if(r)await f.put(q,r)}}catch(_){}await caches.delete(k)}
 await self.clients.claim()})())});
const save=(e,name,k,r)=>{const c=r.clone();e.waitUntil(caches.open(name).then(x=>x.put(k,c)).catch(()=>{}))};
async function page(e){const net=fetch(e.request).then(r=>{if(r.ok)save(e,V,IDX,r);return r});e.waitUntil(net.catch(()=>{}));
 const c=await caches.open(V),hit=await c.match(IDX)||await caches.match(IDX);if(!hit)return net;
 return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),new Promise(r=>setTimeout(r,WAIT,hit))])}
async function asset(e,n){const c=await caches.open(V),k=key(n),h=await c.match(k);if(h)return h;const r=await fetch(e.request);if(r.ok)save(e,V,k,r);return r}
async function font(e,u){const c=await caches.open(F),h=await c.match(e.request),get=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')save(e,F,e.request,r);return r});
 if(!h)return get();if(u.hostname==='fonts.googleapis.com')e.waitUntil(get().catch(()=>{}));return h}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin){if(isFont(u))e.respondWith(font(e,u));return}
 const n=u.pathname.startsWith(SC)?u.pathname.slice(SC.length):null;
 if(n===''||n==='index.html'){e.respondWith(page(e));return}
 if(n&&Object.prototype.hasOwnProperty.call(H,n))e.respondWith(asset(e,n))});
