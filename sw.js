const C="rafiq-v1",HOSTS=["fonts.googleapis.com","fonts.gstatic.com","cdnjs.cloudflare.com"];
const FONT="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@300;400;600&display=swap";
const QR="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(C);
 await Promise.all(["./","./index.html","./manifest.webmanifest","./icon.svg"].map(u=>c.add(u).catch(()=>{})));
 try{await c.add(new Request(QR,{mode:"cors"}))}catch(x){}
 try{const r=await fetch(FONT,{mode:"cors"});const t=await r.clone().text();await c.put(FONT,r);
  const urls=[...new Set([...t.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1].replace(/["']/g,"")))];
  await Promise.all(urls.map(u=>fetch(u,{mode:"cors"}).then(x=>c.put(u,x)).catch(()=>{})))}catch(x){}})())});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),same=u.origin===location.origin;if(!same&&!HOSTS.includes(u.hostname))return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put("./index.html",k));return x}).catch(()=>caches.match("./index.html").then(m=>m||caches.match("./"))));return}
 e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(x=>{if(x&&(x.ok||x.type==="opaque")){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>m);return m||n}))});
