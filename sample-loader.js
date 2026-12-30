// Altı Tel External WAV / SFZ Sample Pack Loader (v4.5.1)
// Pure client-side: decodes WAV/MP3/M4A/OGG/FLAC + parses SFZ regions and resamples to 48 kHz mono or paired stereo Float32Array for band.js.
(function(root){
 'use strict';
 const TARGET_RATE=48000;
 const SLOTS=['kick','snare','snareAlt','hat','perc','pick','bass','gtr','power','pad'];
 const SLOT_LABELS={
  kick:'Kick|Kick',
  snare:'Snare|Snare',
  snareAlt:'Snare Alt|Snare Alt',
  hat:'Hi-Hat|Hi-Hat',
  perc:'Perküsyon|Percussion',
  pick:'Pena / Rake|Pick / Rake',
  bass:'Bas|Bass',
  gtr:'Gitar|Guitar',
  pad:'Pad|Pad',
  power:'Power Chord|Power Chord'
 };

 const state={pack:{},names:{},sfzCount:0};

 function normalizeKey(str){
  return String(str||'').trim().replace(/\\/g,'/').split('/').pop().toLowerCase();
 }

 function parseMidiNote(tok){
  if(tok==null||tok==='')return null;
  if(/^\d+$/.test(String(tok).trim()))return +tok<=127?+tok:null;
  const m=/^([a-g])([#b]?)(-?\d)$/i.exec(String(tok).trim());
  if(!m)return null;
  const base={c:0,d:2,e:4,f:5,g:7,a:9,b:11}[m[1].toLowerCase()];
  const acc=m[2]==='#'?1:m[2].toLowerCase()==='b'?-1:0;
  const n=(parseInt(m[3],10)+1)*12+base+acc;
  return n>=0&&n<=127?n:null;
 }

 // Prefer named notes and explicit MIDI numbers over take / velocity tags.
 // E2 = MIDI 40, C4 = MIDI 60. Plain 01–09 are take indices, not notes.
 const pitched=k=>['gtr','bass','power','pad'].includes(k);
 function filenameRoot(name){
  const file=normalizeKey(name).replace(/\.[^.]*$/,'').replace(/♯/g,'#').replace(/♭/g,'b');
  const note=/(?:^|[_. -])([a-g][#b]?-?\d|midi\d{1,3})(?=$|[_. -])/.exec(file);
  if(note)return parseMidiNote(note[1].replace(/^midi/,''));
  const num=/(?:^|[_. -])([1-9]\d{1,2})(?=$|[_. -])/.exec(file);
  return num?parseMidiNote(num[1]):null;
 }
 function parseSFZ(text){
  const regions=[];
  let section=null,group={},global={};
  const lines=String(text||'').replace(/\r/g,'').split('\n');
  for(let raw of lines){
   const line=raw.replace(/\/\/.*$/,'').trim();
   if(!line)continue;
   const tokens=line.match(/<[a-z_]+>|[a-z0-9_]+\s*=\s*(?:"[^"]*"|.*?(?=\s+[a-z0-9_]+\s*=|<[a-z_]+>|$))/gi)||[];
   for(const tok of tokens){
    if(tok[0]==='<'){
     const tag=tok.slice(1,-1).toLowerCase();
     if(tag==='region'){
      section={...global,...group};
      regions.push(section);
     }else if(tag==='group'){
      group={};section=group;
     }else if(tag==='global'||tag==='control'){
      group={};section=global;
     }else{
      section={};
     }
     continue;
    }
    const eq=tok.indexOf('=');
    if(eq<0||!section)continue;
    const k=tok.slice(0,eq).trim().toLowerCase();
    let v=tok.slice(eq+1).trim();
    if(v.startsWith('"')&&v.endsWith('"'))v=v.slice(1,-1);
    section[k]=v;
   }
  }
  return regions.filter(r=>r.sample).map(r=>{
   const key=r.key!=null?parseMidiNote(r.key):null;
   const lokey=r.lokey!=null?parseMidiNote(r.lokey):key;
   const hikey=r.hikey!=null?parseMidiNote(r.hikey):key;
   const pitchCenter=r.pitch_keycenter!=null?parseMidiNote(r.pitch_keycenter):key;
   return {
    sample:r.sample,
    sampleKey:normalizeKey(r.sample),
    lokey,hikey,pitchCenter,
    invalidPitch:(r.pitch_keycenter!=null||r.key!=null)&&pitchCenter===null,
    lovel:r.lovel!=null?parseInt(r.lovel,10):0,
    hivel:r.hivel!=null?parseInt(r.hivel,10):127,
    volume:r.volume!=null?parseFloat(r.volume):0
   };
  });
 }

 function matchSlot(filename){
  const n=normalizeKey(filename).replace(/_/g,' ');
  if(/snare.?alt|snare.?2|sd.?2|rim/.test(n))return 'snareAlt';
  if(/kick|bass.?drum|\bbd\b/.test(n))return 'kick';
  if(/snare|\bsd\b|trampet/.test(n))return 'snare';
  if(/hi.?hat|hihat|\bhh\b|hat/.test(n))return 'hat';
  if(/\bpad\b|synth.?pad/.test(n))return 'pad';
  if(/bass|\bbas\b/.test(n))return 'bass';
  if(/power|dist|overdrive|chug/.test(n))return 'power';
  if(/perc|clap|shaker|slap|tom|perkusyon/.test(n))return 'perc';
  if(/gtr|guitar|gitar|clean|chord|akor/.test(n))return 'gtr';
  if(/pick|rake|strum|pena/.test(n))return 'pick';
  return null;
 }

 function slotFromSFZRegion(region,sfzName=''){
  const byName=matchSlot(region.sample)||matchSlot(sfzName);
  if(byName)return byName;
  const k=region.pitchCenter??region.lokey;
  if(k!=null){
   if(k===35||k===36)return 'kick';
   if(k===38||k===40)return 'snare';
   if(k===37||k===39)return 'snareAlt';
   if(k===42||k===44||k===46)return 'hat';
   if(k>=24&&k<=47)return 'bass';
   if(k>47)return 'gtr';
  }
  return null;
 }

 // 2-pole Butterworth low-pass anti-aliasing filter before downsampling (44.1 / 48 / 96 kHz -> targetRate)
 function lowpassFilter(data,sampleRate,cutoffHz){
  const wc=Math.tan(Math.PI*Math.min(cutoffHz,sampleRate*0.45)/sampleRate);
  const k1=Math.SQRT2*wc,k2=wc*wc,norm=1/(1+k1+k2);
  const b0=k2*norm,b1=2*b0,b2=b0,a1=2*(k2-1)*norm,a2=(1-k1+k2)*norm;
  const out=new Float32Array(data.length);
  let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<data.length;i++){
   const x=data[i];
   const y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;
   x2=x1;x1=x;y2=y1;y1=y;
   out[i]=y;
  }
  return out;
 }
 function hermite(xm1,x0,x1,x2,t){
  const c=(x1-xm1)*0.5;
  const v=x0-x1;
  const w=c+v;
  const a=w+v+(x2-x0)*0.5;
  const b=w+a;
  return (((a*t)-b)*t+c)*t+x0;
 }
 // Common peak scaling preserves L/R balance. Never sum stereo before measuring peaks.
 function resampleChannels(channels,inRate,targetRate=TARGET_RATE,maxSec=4.5){
  if(!channels?.length||!channels[0]?.length||channels.some(x=>x.length!==channels[0].length)
     ||![inRate,targetRate,maxSec].every(x=>Number.isFinite(x)&&x>0))throw Error('Invalid sample');
  const count=Math.min(2,channels.length);
  const n=Math.min(channels[0].length,Math.ceil(inRate*maxSec)+4);
  const size=Math.max(1,Math.min(Math.round(targetRate*maxSec),Math.round(n*targetRate/inRate)));
  const step=inRate/targetRate,dcRate=1-Math.exp(-2*Math.PI*7/targetRate);
  let peak=0;
  const pair=[];
  for(let c=0;c<count;c++){
   let x=channels[c].subarray(0,n);
   if(inRate>targetRate){
    // Cascaded low-pass sections ahead of the interpolator.
    for(let k=0;k<3;k++)x=lowpassFilter(x,inRate,targetRate*.4375);
   }
   const y=new Float32Array(size);
   let dc=0;
   for(let i=0;i<size;i++){
    const pos=i*step,j=Math.min(n-1,pos|0),u=pos-j;
    const a=x[j],b=j+1<n?x[j+1]:a;
    let v=hermite(j?x[j-1]:a,a,b,j+2<n?x[j+2]:b,u);
    if(!Number.isFinite(v))throw Error('Non-finite PCM');
    dc+=dcRate*(v-dc);
    y[i]=v-dc;if(!Number.isFinite(y[i]))throw Error('Invalid PCM');peak=Math.max(peak,Math.abs(y[i]));
   }
   pair.push(y);
  }
  const gain=peak>.98?.95/peak:1, fade=Math.min(Math.round(targetRate*.002),size>>2);
  for(const y of pair){
   if(gain!==1)for(let i=0;i<size;i++)y[i]*=gain;
   for(let i=0;i<fade;i++)y[size-1-i]*=i/fade;
  }
  return count===2?{left:pair[0],right:pair[1]}:pair[0];
 }
 // Retain the old, explicit downmix API for callers that really want mono.
 function resampleMono(channels,inRate,targetRate=TARGET_RATE,maxSec=4.5){
  if(channels.length===1)return resampleChannels(channels,inRate,targetRate,maxSec);
  const out=new Float32Array(Math.min(channels[0].length,Math.ceil(maxSec*inRate)+4));
  for(const ch of channels)for(let i=0;i<out.length;i++)out[i]+=ch[i]/channels.length;
  return resampleChannels([out],inRate,targetRate,maxSec);
 }
 const stereo=x=>x?.left instanceof Float32Array&&x.right instanceof Float32Array&&x.left.length===x.right.length;
 const bytes=x=>x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength);
 function record(x,name){
  if(x.layers)return {name,layers:x.layers.map(z=>({root:z.root,pcm:record(z.pcm,z.name)}))};
  const l=stereo(x)?x.left:x;
  return {data:bytes(l),right:stereo(x)?bytes(x.right):null,sampleRate:TARGET_RATE,name};
 }
 const isRoot=n=>Number.isInteger(n)&&n>=0&&n<=127;
 const validPCM=x=>x instanceof Float32Array&&x.length&&x.every(Number.isFinite);
 function unpack(val,bank=false){
  if(bank&&Array.isArray(val.layers)){
   const layers=[];
   for(const z of val.layers.slice(0,12)){
    if(!isRoot(z?.root)||layers.some(x=>x.root===z.root))continue;
    try{layers.push({root:z.root,pcm:unpack(z.pcm),name:z.pcm.name})}catch{}
   }
   if(!layers.length)throw Error('Empty bank');
   layers.sort((a,b)=>a.root-b.root);
   return {layers};
  }
  const left=new Float32Array(val.data),right=val.right?new Float32Array(val.right):null;
  if(!validPCM(left)||right&&(!validPCM(right)||right.length!==left.length))throw Error('Invalid PCM');
  if(val.sampleRate===TARGET_RATE)return right?{left,right}:left;
  return resampleChannels(right?[left,right]:[left],val.sampleRate||24000,TARGET_RATE);
 }

 async function decodeSample(arrayBuffer,audioCtx){
  const ownCtx=!audioCtx;
  const Offline=root.OfflineAudioContext||root.webkitOfflineAudioContext;
  const ctx=audioCtx||(Offline?new Offline(2,1,TARGET_RATE):new (root.AudioContext||root.webkitAudioContext)());
  try{
   const buf=await ctx.decodeAudioData(arrayBuffer.slice(0));
   const chs=[];
   for(let c=0;c<Math.min(2,buf.numberOfChannels);c++)chs.push(buf.getChannelData(c));
   return resampleChannels(chs,buf.sampleRate,TARGET_RATE);
  }finally{
   if(ownCtx&&ctx.close)try{await ctx.close()}catch{}
  }
 }

 const DB_NAME='altitel-samples-db',DB_STORE='slots';
 function openDB(){
  return new Promise((resolve,reject)=>{
   if(typeof indexedDB==='undefined'){reject(new Error('no-idb'));return;}
   const req=indexedDB.open(DB_NAME,1);
   req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(DB_STORE))req.result.createObjectStore(DB_STORE);};
   let blocked=false;
   req.onblocked=()=>{blocked=true;reject(Error('idb-blocked'))};
   req.onsuccess=()=>{if(blocked)req.result.close();else resolve(req.result)};
   req.onerror=()=>reject(req.error);
  });
 }
 const sessionOnly=new Set();
 let epoch=0;
 async function transact(mode,action){
  const db=await openDB();
  try{
   return await new Promise((resolve,reject)=>{
    const tx=db.transaction(DB_STORE,mode);
    tx.onerror=tx.onabort=()=>reject(tx.error);
    const result=action(tx.objectStore(DB_STORE));
    tx.oncomplete=()=>resolve(result);
   });
  }finally{db.close()}
 }
 async function persistSlot(slot,data,label){
  let saved=false;
  try{await transact('readwrite',store=>store.put(record(data,label||slot),slot));saved=true}catch{}
  if(state.pack[slot]===data){
   if(saved)sessionOnly.delete(slot);
   else sessionOnly.add(slot);
  }
  return saved;
 }
 async function restoreFromDB(){
  const generation=epoch;
  let count=0;
  try{
   const entries=await transact('readonly',store=>{
    const out=[],cur=store.openCursor();
    cur.onsuccess=()=>{
     const c=cur.result;
     if(c){out.push([c.key,c.value]);c.continue()}
    };
    return out;
   });
   for(const [slot,val] of entries){
    if(!SLOTS.includes(slot)||!val||state.pack[slot]||generation!==epoch)continue;
    try{
     state.pack[slot]=unpack(val,pitched(slot));
     state.names[slot]=val.name||slot;
     count++;
    }catch{} // A corrupt bank must not prevent other slots from being restored.
   }
  }catch{}
  return {count,status:getStatus()};
 }

 function assignSlot(slot,float32Data,label='',skipSave=false,midi=null,afterSave=null){
  const l=stereo(float32Data)?float32Data.left:float32Data;
  if(!SLOTS.includes(slot)||!validPCM(l)||(stereo(float32Data)&&!validPCM(float32Data.right)))return false;
  const rootNote=midi??filenameRoot(label);
  if(midi!=null&&!isRoot(midi))return false;
  if(pitched(slot)&&isRoot(rootNote))
   float32Data={layers:[{root:rootNote,pcm:float32Data,name:label}]};
  state.pack[slot]=float32Data;
  state.names[slot]=label||slot;
  if(!skipSave)persistSlot(slot,float32Data,state.names[slot]).then(ok=>{
   if(state.pack[slot]===float32Data&&typeof afterSave==='function')afterSave(ok);
  });else sessionOnly.delete(slot);
  return true;
 }

 function clear(){
  epoch++;
  state.pack={};
  state.names={};
  state.sfzCount=0;
  sessionOnly.clear();
  return transact('readwrite',store=>store.clear()).then(()=>true,()=>false);
 }

 function getPack(){
  const keys=Object.keys(state.pack);
  if(!keys.length)return null;
  const out={sampleRate:TARGET_RATE};
  for(const k of keys)out[k]=state.pack[k];
  return out;
 }

 function clonePackForWorker(){
  const keys=Object.keys(state.pack);
  if(!keys.length)return null;
  const out={sampleRate:TARGET_RATE};
  for(const k of keys){
   const x=state.pack[k];
   const copy=a=>stereo(a)?{left:a.left.slice(),right:a.right.slice()}:a.slice();
   out[k]=x.layers?{layers:x.layers.map(z=>({root:z.root,pcm:copy(z.pcm)}))}:copy(x);
  }
  return out;
 }

 function getStatus(){
  const slots=Object.keys(state.pack);
  const roots={};
  for(const slot of slots)if(state.pack[slot].layers)roots[slot]=state.pack[slot].layers.map(z=>z.root);
  return {count:slots.length,slots,roots,sessionOnly:[...sessionOnly],stereo:slots.filter(k=>stereo(state.pack[k])||state.pack[k].layers?.some(z=>stereo(z.pcm))),names:{...state.names},sfzCount:state.sfzCount};
 }

 async function loadFiles(fileList,audioCtx){
  const generation=epoch,audioMap=new Map(),sfzFiles=[],used=new Set();
  const matched=[],warnings=[],candidates=[],banks={};
  let sfzRegions=0;
  for(const f of Array.from(fileList||[])){
   if(!f?.name){warnings.push('Geçersiz dosya / Invalid file');continue;}
   if(/\.sfz$/i.test(f.name)){sfzFiles.push(f);continue;}
   const key=normalizeKey(f.name);
   // File choosers do not reliably carry paths. Refuse ambiguous SFZ basenames.
   if(audioMap.has(key)){
    warnings.push('Aynı dosya adı / Duplicate filename: '+f.name);
    audioMap.set(key,null);
   }else audioMap.set(key,f);
  }
  function queue(slot,file,source,center){
   const root=pitched(slot)?center??filenameRoot(file.name):null;
   candidates.push({slot,file,source,root});
  }
  for(const sfz of sfzFiles){
   let regions;
   try{regions=parseSFZ(await sfz.text())}
   catch{warnings.push('Okunamadı / Unreadable: '+sfz.name);continue}
   if(generation!==epoch)break;
   if(!regions.length)warnings.push('Boş SFZ / Empty SFZ: '+sfz.name);
   sfzRegions+=regions.length;
   for(const r of regions){
    const file=audioMap.get(r.sampleKey);
    if(!file){warnings.push('SFZ kaydı bulunamadı / Missing sample: '+r.sample);continue;}
    used.add(r.sampleKey);
    const slot=slotFromSFZRegion(r,sfz.name);
    if(!slot){warnings.push('Eşleşmedi / Unmatched: '+r.sample);continue;}
    if(r.invalidPitch){warnings.push('Geçersiz nota / Invalid note: '+r.sample);continue;}
    queue(slot,file,'sfz',r.pitchCenter);
   }
  }
  for(const [key,file] of audioMap){
   if(!file||used.has(key))continue;
   const slot=matchSlot(file.name);
   if(!slot){warnings.push('Eşleşmedi / Unmatched: '+file.name);continue;}
   queue(slot,file,'auto',null);
  }
  // Prefer valid SFZ mappings, then rooted files, then an unpitched single take.
  // Do not combine two different instruments merely because they share a slot.
  const priority=x=>(x.source==='sfz'?0:2)+(x.root===null?1:0);
  candidates.sort((a,b)=>priority(a)-priority(b));
  for(const {slot,file,source,root} of candidates){
   if(generation!==epoch)break;
   const bank=banks[slot]??=[],first=bank[0];
   if(first){
    if(first.source!==source){warnings.push('SFZ öncelikli / SFZ takes priority: '+file.name);continue;}
    if(root===null||first.root===null){warnings.push('Yuva dolu / Slot taken: '+file.name);continue;}
    if(bank.length>=12){warnings.push('12 kayıt sınırı / Limit 12: '+file.name);continue;}
    if(bank.some(z=>z.root===root)){warnings.push('Aynı kök nota / Duplicate root: '+file.name);continue;}
   }
   try{
    const pcm=await decodeSample(await file.arrayBuffer(),audioCtx);
    if(generation!==epoch)break;
    bank.push({root,pcm,name:file.name,source});
    matched.push({slot,file:file.name,source,root});
   }catch{warnings.push('Okunamadı / Decode failed: '+file.name)}
  }
  // Publish all successful banks synchronously. A failed import preserves old slots.
  const writes=[];
  if(generation===epoch){
   state.sfzCount+=sfzRegions;
   for(const [slot,bank] of Object.entries(banks)){
    if(!bank.length)continue;
    bank.sort((a,b)=>a.root-b.root);
    const data=bank[0].root===null?bank[0].pcm:{layers:bank.map(({root,pcm,name})=>({root,pcm,name}))};
    const label=bank.map(z=>z.name).join(' / ');
    state.pack[slot]=data;
    state.names[slot]=label;
    writes.push(persistSlot(slot,data,label).then(ok=>{
     if(!ok)warnings.push('Oturumluk / Session only: '+slot);
    }));
   }
   await Promise.all(writes);
  }
  if(generation!==epoch){matched.length=0;warnings.push('İptal edildi / Cancelled');}
  return {loaded:matched.length,matched,sfzRegions,warnings,status:getStatus()};
 }

 const api={
  TARGET_RATE,SLOTS,SLOT_LABELS,
  parseSFZ,matchSlot,slotFromSFZRegion,filenameRoot,resampleMono,resampleChannels,
  decodeSample,loadFiles,assignSlot,clear,restoreFromDB,getPack,clonePackForWorker,getStatus
 };
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 if(root)root.AltiTelSamples=api;
})(typeof globalThis!=='undefined'?globalThis:this);
