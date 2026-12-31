const version='alti-tel-4.6.1-studio-sound';
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','ios-audio.js','pitch.js','tabs.html','sample-loader.js','band.js','exercises.html','exercises-data.js','theory.html','theory-data.js','practice.html','ear.html','pdf.min.mjs','pdf.worker.min.mjs','PDFJS-LICENSE.txt','logo.svg','icon.png','small.png','app.webmanifest'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('alti-tel-')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(/\/tonlar\.(html|json)$/.test(new URL(e.request.url).pathname))return;
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate' && ['./','index.html'].some(p=>new URL(p,self.registration.scope).pathname===new URL(e.request.url).pathname)){
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.open(version).then(c=>c.match('index.html'))));
  return;
 }
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
