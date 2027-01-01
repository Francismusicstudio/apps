// 깃허브가 오류 화면을 보내면 그것 대신 기기에 담아 둔 것으로 켠다 (2027-01-02)
const C='travel-4',F=['./','frame.webmanifest','frame-180.png','frame-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('travel-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}else if(x.status>=400)return caches.match(r,{ignoreSearch:true}).then(c=>c||(r.mode==='navigate'?caches.match('./'):0)||x);return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))))});
