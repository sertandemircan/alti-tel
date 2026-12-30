const version='alti-tel-1.4.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','pitch.js','tabs.html','band.js','pdf.min.mjs','pdf.worker.min.mjs','PDFJS-LICENSE.txt','logo.svg','icon.png','small.png','app.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('alti-tel-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(/\/tonlar\.(html|json)$/.test(new URL(e.request.url).pathname))return;
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
