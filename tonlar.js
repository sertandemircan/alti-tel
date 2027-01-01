'use strict';
const $=id=>document.getElementById(id);
const devices=['Kemper','Line 6 HX','HeadRush','Quad Cortex'];
const hints=['Profiler · Player','HX Stomp · Helix','Core · Prime','Neural DSP'];
const colors=['#c4ff64','#ffa582','#79defb','#d4a8ff'];
const tips=['Rig Manager’dan dışa aktardığın dosyaları seç.','HX Edit ile dışa aktarılan .hlx ve gerekli IR’leri ekle.','Cihazdan kopyaladığın rig ve gerekli IR dosyalarını ekle.','Paylaşım Cortex Cloud üzerinden yapılıyorsa özel teslimat talimatını TXT veya PDF olarak ekle. Paylaşım bağlantısını herkese açık açıklamaya koyma.'];
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
function btn(label,action,cls){const b=node('button',label,cls);b.type='button';b.onclick=action;return b}
function notify(msg){$('notice').textContent=msg;clearTimeout(notify.timer);notify.timer=setTimeout(()=>$('notice').textContent='',7500)}
function validShop(link){
 try{const u=new URL(link);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&['shopier.com','www.shopier.com'].includes(u.hostname)&&u.pathname.length>1}catch{return false}
}
const formats={mp3:'audio/mpeg',m4a:'audio/mp4',wav:'audio/wav'};
function publicItem(p){
 const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const item={id:text(p.id,64),title:text(p.title,70),device:text(p.device,32),model:text(p.model,105),style:text(p.style,30),desc:text(p.desc,850),price:Number(p.price),url:text(p.url,1024),demo:p.demo};
 if(!/^[a-z0-9-]+$/i.test(item.id)||!devices.includes(item.device)||!item.title||!item.model||!item.desc||!validShop(item.url)||!(item.price>0&&item.price<=999999)||typeof item.demo!=='string'||item.demo.length>5600000||!/^data:audio\/(mpeg|mp4|wav);base64,[A-Za-z0-9+/]+=*$/.test(item.demo))return null;
 return item;
}
function saveFile(blob,name){
 const link=node('a');link.download=name;link.href=URL.createObjectURL(blob);document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
// Local-only, uncompressed UTF-8 ZIP archives. No upload or network request.
async function bundle(files){
 if(!files.length||files.length>200||files.reduce((s,f)=>s+f.size,0)>100*1024*1024)throw Error('1–200 dosya seç. Toplam boyut 100 MB’ı aşmamalı.');
 const lut=Uint32Array.from({length:256},(_,i)=>{let x=i;for(let j=0;j<8;j++)x=(x>>>1)^((x&1)?0xedb88320:0);return x});
 const names=new Set(),data=[],index=[];let offset=0,central=0;
 function header(length){const a=new Uint8Array(length),v=new DataView(a.buffer);return [a,(i,n)=>v.setUint16(i,n,true),(i,n)=>v.setUint32(i,n,true)]}
 for(const f of files){
  const name=f.name.normalize('NFC');if(!name||/[\\/:\x00-\x1f]/.test(name)||/^\.+$/.test(name)||names.has(name.toLowerCase()))throw Error('Dosya adlarını kontrol et. Aynı adda iki dosya olamaz.');
  names.add(name.toLowerCase());const n=new TextEncoder().encode(name),bytes=new Uint8Array(await f.arrayBuffer());
  let crc=0xffffffff;for(const b of bytes)crc=(crc>>>8)^lut[(crc^b)&255];crc^=0xffffffff;
  const [h,w,d]=header(30);d(0,0x04034b50);w(4,20);w(6,2048);w(12,33);d(14,crc);d(18,bytes.length);d(22,bytes.length);w(26,n.length);
  const [c,cw,cd]=header(46);cd(0,0x02014b50);cw(4,20);c.set(h.subarray(4),6);cd(42,offset);
  data.push(h,n,bytes);index.push(c,n);offset+=30+n.length+bytes.length;central+=46+n.length;
 }
 const [end,w,d]=header(22);d(0,0x06054b50);w(8,files.length);w(10,files.length);d(12,central);d(16,offset);return new Blob([...data,...index,end],{type:'application/zip'})
}
let published=[],drafts=[],current=null,audioData='',db,failed=false,filter='Tümü',loaded=false;
function write(items){
 return new Promise((resolve,reject)=>{
  if(!db)return reject(Error('Yerel depolama kullanılamıyor.'));
  try{
   const t=db.transaction('catalog','readwrite');t.objectStore('catalog').put(items,'items');
   t.oncomplete=()=>{drafts=items;resolve()};t.onabort=t.onerror=()=>reject(Error('Taslak kaydedilemedi. Boş alanı kontrol et.'));
  }catch{reject(Error('Taslak kaydedilemedi. Boş alanı kontrol et.'))}
 })
}
async function load(){
 try{const r=await fetch('tonlar.json',{cache:'no-store'});if(!r.ok)throw Error();const json=await r.json();published=json.map(publicItem);if(published.some(x=>!x))throw Error()}
 catch{failed=true;published=[]}
 try{
 const local=await new Promise((res,rej)=>{
 const req=indexedDB.open('altitel-preset-v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('catalog');
 req.onerror=rej;req.onsuccess=()=>{db=req.result;const read=db.transaction('catalog').objectStore('catalog').get('items');read.onsuccess=()=>res(read.result||[]);read.onerror=rej}
 });
 drafts=local;
 }catch{db=null}
 for(const p of published)if(!drafts.some(d=>d.id===p.id))drafts.push({...p,included:true});
 loaded=true;route()
}
function card(p,privateView){
 const box=node('article');box.style.setProperty('--accent',colors[devices.indexOf(p.device)]);
 box.append(node('strong',p.device+'  ·  '+p.style,'eyebrow'),node('h2',p.title),node('small',p.model),node('p',p.desc));
 if(p.demo){const audio=node('audio');audio.controls=true;audio.preload='none';audio.src=p.demo;audio.setAttribute('aria-label',p.title+' ses demosu');box.append(audio)}
 const line=node('div',null,'line');
 if(p.price)line.append(node('strong',new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(p.price)));
 if(validShop(p.url)){const link=node('a','Shopier’de incele ↗','btn primary');link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';line.append(link)}
 box.append(line);
 if(privateView){
 const ok=publicItem(p);
 box.append(node('p',ok?(p.included?'Vitrin dosyasına dahil':'Yayına seçilmedi'):'Taslak · Fiyat, ses demosu ve ürün bağlantısını tamamla.'));
 const controls=node('div',null,'line');
 controls.append(btn('Düzenle',()=>edit(p)));
 if(ok)controls.append(btn(p.included?'Seçimi kaldır':'Yayına seç',()=>change(drafts.map(x=>x.id===p.id?{...x,included:!x.included}:x))));
 controls.append(btn('Sil',()=>{if(confirm('Bu cihazdaki taslak silinsin mi? Yayımdaki katalog kendiliğinden değişmez.'))change(drafts.filter(x=>x.id!==p.id))},'danger'));
 box.append(controls)
 }
 return box
}
async function change(items){try{await write(items);drawMine();return true}catch(e){notify(e.message);return false}}
function drawMine(){
 $('mine').replaceChildren(...drafts.map(p=>card(p,true)));
 if(!drafts.length)$('mine').append(node('p','Henüz paket eklenmedi.'));
 $('export').disabled=failed||!loaded;
}
function shop(){
 $('filters').replaceChildren(...['Tümü',...devices].map(name=>btn(name,()=>{filter=name;shop()},name===filter?'on':'')));
 const list=$('list');list.replaceChildren();
 if(failed){list.append(node('p','Canlı katalog için internete bağlanıp sayfayı yenile. Bu cihazdaki taslaklarına Ton stüdyosu’ndan ulaşabilirsin.'));return}
 const visible=published.filter(p=>filter==='Tümü'||p.device===filter);
 if(visible.length){list.append(...visible.map(p=>card(p,false)));return}
 list.append(node('p',(filter==='Tümü'?'Henüz':filter+' için henüz')+' satışta paket yok.'));
 if(filter==='Tümü'){
 const grid=node('div',null,'grid');devices.forEach((name,i)=>{
 const b=btn('',()=>{filter=name;shop()},'device');const symbol=node('b','0'+(i+1));symbol.style.color=colors[i];b.append(symbol,node('span',name),node('small',hints[i]));grid.append(b)
 });list.append(grid)}
}
function route(){
 document.querySelectorAll('audio').forEach(a=>a.pause());
 const studio=location.hash==='#studio';$('shop').hidden=studio;$('studio').hidden=!studio;
 $('notice').textContent='';if(!loaded)return;
 if(studio){drawMine();if(!db)notify('Taslaklar için tarayıcı depolamasına izin ver.');if(failed)notify('Katalog yüklenmedi. Vitrin aktarımı devre dışı.')}
 else shop()
}
function preview(data){
 audioData=data;const a=$('preview');a.pause();a.hidden=!data;if(data)a.src=data;else{a.removeAttribute('src');a.load()}
}
function hint(){$('fileHint').textContent=tips[devices.indexOf($('device').value)]}
function edit(item){
 $('editor').reset();current=item.id;
 for(const key of ['title','device','model','style','price','url','desc'])$(key).value=item[key]||'';
 preview(item.demo);hint();$('editTitle').textContent='Paketi düzenle';$('editor').scrollIntoView()
}
function init(){
 for(let i=0;i<52;i++){
 const height=12+Math.abs(Math.sin(i*.45)*Math.cos(i*.14))*125;
 $('wave').insertAdjacentHTML('beforeend','<rect x="'+(i*5)+'" y="'+(80-height/2)+'" width="2.5" rx="1.2" height="'+height+'" fill="#c4ff64"/>')
 }
 devices.forEach(d=>$('device').add(new Option(d,d)));hint();$('device').onchange=hint;
 $('zip').onclick=async()=>{
 const b=$('zip');b.disabled=true;
 try{const zip=await bundle([...$('presetFiles').files]);saveFile(zip,($('title').value.trim()||$('device').value).replace(/[^a-zA-Z0-9-]+/g,'_')+'.zip');$('zipMsg').textContent='ZIP hazır. Yalnızca Shopier’in özel teslimat alanına yükle.'}
 catch(e){$('zipMsg').textContent=e.message}finally{b.disabled=false}
 };
 let sequence=0;
 $('editor').onreset=()=>{sequence++;current=null;preview('');$('zipMsg').textContent='';$('editTitle').textContent='Yeni paket';setTimeout(hint)};
 $('demo').onchange=async()=>{
 const file=$('demo').files[0];if(!file)return;
 const seq=++sequence;preview('');const ext=file.name.split('.').pop().toLowerCase();
 try{
 if(!Object.hasOwn(formats,ext)||file.size>4*1024*1024||!file.size)throw Error();
 const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(new Blob([file],{type:formats[ext]}))});
 const player=new Audio();try{await new Promise((res,rej)=>{player.onloadedmetadata=res;player.onerror=rej;player.preload='metadata';player.src=data})}finally{player.removeAttribute('src');player.load()}
 if(seq===sequence)preview(data)
 }catch{if(seq===sequence){$('demo').value='';notify('Geçerli bir ses dosyası seç (MP3, M4A veya WAV, en fazla 4 MB).')}}
 };
 $('editor').onsubmit=async e=>{
 e.preventDefault();if(!loaded)return notify('Katalog yükleniyor.');
 const uid=()=>window.crypto?.randomUUID?crypto.randomUUID():'t-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
 const p={id:current||uid(),included:false,demo:audioData};
 for(const k of ['title','device','model','style','desc','url'])p[k]=$(k).value.trim();
 p.price=Number($('price').value);
 if(!p.title||!p.desc||!p.model)return notify('Ad, model ve içerik alanlarını doldur.');
 if(p.url&&!validShop(p.url))return notify('https://www.shopier.com/ ile başlayan ürün adresini gir.');
 if($('demo').files.length&&!audioData)return notify('Demo henüz hazır değil.');
 if(await change([p,...drafts.filter(x=>x.id!==p.id)])){$('editor').reset();$('mine').scrollIntoView();notify('Taslak bu cihazda kaydedildi. Yayın için paketi seç.')}
 };
 $('export').onclick=()=>{
 const items=drafts.filter(x=>x.included).map(publicItem);
 if(!items.length&&!published.length)return notify('Önce bir paketi yayına seç.');
 if(items.some(x=>!x))return notify('Eksik paket bilgilerini kontrol et.');
 const json=JSON.stringify(items),file=new Blob([json],{type:'application/json'});
 if(file.size>20*1024*1024)return notify('Katalog 20 MB’ı aşıyor. Daha kısa demolar seç.');
 if(confirm(items.length+' ürünün fiyatı, bilgileri, Shopier bağlantısı ve demosu herkese açık olacak. GitHub’a yüklediğinde önceki katalog değişir. Dosya indirilsin mi?'))saveFile(file,'tonlar.json')
 };
 document.addEventListener('play',ev=>document.querySelectorAll('audio').forEach(el=>{if(el!==ev.target)el.pause()}),true);
 window.onhashchange=route;route();load()
}
if(typeof module!=='undefined')module.exports={publicItem,bundle,validShop};else init();
