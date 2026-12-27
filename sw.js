const CACHE='stovewell-offline-v5';
const FILES=['./','./index.html','./styles.css','./core.js','./app.js','./portfolio.js','./actions.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope).href,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('stovewell-offline-') && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request, url=new URL(request.url), scope=new URL(self.registration.scope);
  if (request.method!=='GET' || url.origin!==scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path=url.pathname.slice(scope.pathname.length);
  const allowed=['','index.html','styles.css','core.js','app.js','portfolio.js','actions.js','manifest.webmanifest','icon-192.png','icon-512.png'];
  if (!allowed.includes(path)) return;
  const key=path===''?'./index.html':'./'+path;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try {
      const response=await fetch(request);
      if (response.ok) await cache.put(key,response.clone());
      return response;
    } catch (_) {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
