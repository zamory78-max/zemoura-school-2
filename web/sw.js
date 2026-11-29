/* زمورة سكول 2 — يحفظ الملفات ليعمل دون إنترنت */
const C="zamoura-school2-v7";
const FILES=["./","index.html","app.js","manifest.json","icon-192.png","icon-512.png","data/core.js","data/g0_core.js","data/m1_ar.js","data/m1_lang.js","data/m1_ma.js","data/m1_more.js","data/m1_sci.js","data/m1x_ar.js","data/m1x_lang.js","data/m1x_ma.js","data/m1x_more.js","data/m1x_sci.js","data/m2_ar.js","data/m2_lang.js","data/m2_ma.js","data/m2_more.js","data/m2_sci.js","data/m2x_ar.js","data/m2x_lang.js","data/m2x_ma.js","data/m2x_more.js","data/m2x_sci.js","data/m3_ar.js","data/m3_lang.js","data/m3_ma.js","data/m3_more.js","data/m3_sci.js","data/m3x_ar.js","data/m3x_lang.js","data/m3x_ma.js","data/m3x_more.js","data/m3x_sci.js","data/m4_ar.js","data/m4_lang.js","data/m4_ma.js","data/m4_more.js","data/m4_sci.js","data/m_core.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
