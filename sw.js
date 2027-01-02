const version='alti-tel-4.7.2-tonel';
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','ios-audio.js','pitch.js','tabs.html','sample-loader.js','band.js','exercises.html','exercises-data.js','theory.html','theory-data.js','practice.html','practice.js','settings.html','navigation.css','navigation.js','ear.html','tonlar.html','tonlar.js','privacy.html','pdf.min.mjs','pdf.worker.min.mjs','PDFJS-LICENSE.txt','logo.svg','icon.png','small.png','app.webmanifest'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^alti-tel-\d+\.\d+(?:\.\d+)?(?:-|$)/.test(k)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(/\/tonlar\.json$/.test(url.pathname))return;
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'||url.pathname.endsWith('.html')){
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r}).catch(()=>caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(await c.match('index.html')))));
  return;
 }
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
