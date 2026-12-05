// stale-while-revalidate: open instantly from cache, refresh in the background
const V='mawjood-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(ch=>ch.match(r).then(hit=>{
  const net=fetch(r).then(res=>{if(res&&res.ok)ch.put(r,res.clone());return res}).catch(()=>hit||ch.match('./index.html'));
  return hit||net;
 })))});
