/* Schach-Training: Offline-Cache. HTML zuerst aus dem Netz (damit Updates sofort ankommen), alles andere aus dem Cache. */
const V='schach-1639307553ad';
const CORE=['./','./index.html','./chess-0.10.3.js','./stockfish-19-lite-single.js','./stockfish-19-lite-single.wasm','./openings.json','./puzzles.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('schach-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin){if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(V).then(c=>c.match(q).then(h=>{const n=fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r}).catch(()=>h);return h||n})));return}
 const html=q.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
 if(html){e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./index.html',c))}return r}).catch(()=>caches.match('./index.html').then(h=>h||caches.match(q,{ignoreSearch:true}))));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r})))});
