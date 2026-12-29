const C="cabine-atr-v11";
const F=["./","./index.html","./manifest.webmanifest","./icon-lagon-180.png","./icon-lagon-192.png","./icon-lagon-512.png","./pdf-6.min.mjs","./pdf-6.worker.min.mjs","./pdf-6-img/openjpeg_nowasm_fallback.js","./pdf-6-img/jbig2_nowasm_fallback.js"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>{if(r.ok)return c.put(u,r);}).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET") return;
  const isPage=req.mode==="navigate"||/\/(index\.html)?(\?.*)?$/.test(new URL(req.url).pathname);
  if(isPage){
    // Avec réseau : toujours la dernière version. Sans réseau : la copie gardée.
    e.respondWith(Promise.race([
      fetch(new Request(req.url,{cache:"no-store"})).then(r=>{ if(r.ok){const cp=r.clone(); caches.open(C).then(c=>c.put("./index.html",cp));} return r; }),
      new Promise((_,ko)=>setTimeout(()=>ko(new Error("timeout")),3500))
    ]).catch(()=>caches.match("./index.html").then(r=>r||caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{ if(res.ok&&new URL(req.url).origin===location.origin){const cp=res.clone(); caches.open(C).then(c=>c.put(req,cp));} return res; })));
});
