const CACHE="kornela-mix-v11";
const CORE=["./","./index.html","./app.js","./drive-mix-kornela.js","./drive-animation.js","./mp3-worker.js","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(x=>x.startsWith("kornela-mix-")&&x!==CACHE).map(x=>caches.delete(x)));await self.clients.claim()})()));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 const isAppShell=e.request.mode==="navigate"||u.pathname.endsWith("/index.html");
 if(isAppShell){
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put("./index.html",cp))}return r}).catch(()=>caches.match("./index.html")));
  return;
 }
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match("./index.html"))));
});