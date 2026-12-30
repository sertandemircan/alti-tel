// Alti Tel 4.5.1: channel isolation on the original projects, no downloaded sounds.
'use strict';
const fs=require('fs'),a=require('node:assert/strict');
const {renderBandStems:S,_renderCore:C}=Function(fs.readFileSync('band.js','utf8')+';return {renderBandStems,_renderCore}')();
const scenarios=[1,3,12,14,20];
let checks=0;
for(const style of scenarios){
 const render=(tone)=>S(style,9,false,140,tone,3,null,null,24000,{kit:'punch',bassTouch:'edge',pad:'air'});
 const ref=render('glass');
 for(const t of ['crunch','stack','auto','od']){
  const other=render(t);
  for(const k of ['drumL','drumR','padL','padR','bassL','bassR']){
   a.ok(Buffer.from(ref[k].buffer).equals(Buffer.from(other[k].buffer)),style+' '+t+' '+k);
   checks++;
  }
  a.ok(!Buffer.from(ref.guitarL.buffer).equals(Buffer.from(other.guitarL.buffer)),style+' '+t+' gtr');
 }
 console.log('PASS',style,checks);
}
const wav=(t)=>Buffer.from(C(3,9,false,140,t,0,1,1,1,false,9,null,null,24000,{kit:'punch',bassTouch:'edge',pad:'air'}));
a.ok(wav('stack').equals(wav('glass')));
console.log('PASS: guitar mute WAV');

const normal=S(0,9,true,120,'glass',1,null,null,24000);
for(const [bus,controls] of Object.entries({bass:[{bassTouch:'edge'},{bassTouch:'round'}],drum:[{kit:'dry'},{kit:'room'},{kit:'punch'}],pad:[{pad:'air'},{pad:'velvet'},{width:0}]})){
 for(const opts of controls){
  const out=S(0,9,true,120,'glass',1,null,null,24000,opts);
  for(const other of ['drum','bass','guitar','pad'])for(const ch of ['L','R']){
   const x=out[other+ch],y=normal[other+ch];
   a.ok(x.every(Number.isFinite));
   a.equal(Buffer.from(x.buffer).equals(Buffer.from(y.buffer)),other!==bus,other+' '+ch+JSON.stringify(opts));
  }
 }
}
const solo=(tone,width,pad=0,rate=24000)=>Buffer.from(C(3,9,false,120,tone,1,pad,0,0,false,3,null,null,rate,{width}));
for(const hz of [24000,44100,48000]){
 const g=solo('stack',0,0,hz);
 a.equal(g.readUInt32LE(24),hz);a.equal(g.length,44+hz*4*6);
 a.ok(g.equals(solo('stack',150,0,hz)),'pad width must not affect guitars');
 a.ok(!g.equals(solo('crunch',0,0,hz)),'amp not applied in WAV');
 a.ok(!solo('glass',0,1,hz).equals(solo('glass',150,1,hz)),'no pad width response');
}
console.log('PASS 3 WAV rates, pad width and instrument separation');
const samples=new Float32Array(12345),silent=new Float32Array(12345);
samples[739]=.85;
const zones=(root,pcm)=>({root,pcm});
const check=(slot,name='bass',tone='glass')=>{
 const make=(pcm,root)=>S(3,9,false,140,tone,1,null,{sampleRate:24000,[slot]:{layers:[zones(122,silent),zones(root,pcm)]}},24000);
 const signal=make(samples,slot==='bass'?33:slot==='pad'?55:45);
 const muted=make(silent,slot==='bass'?33:slot==='pad'?55:45);
 
 for(const field of ['guitar','bass','drum','pad']){
  const key=field+'L';
  for(const arr of [signal[key],muted[key]])a.ok(arr.every(Number.isFinite));
  const eq=Buffer.from(signal[key].buffer).equals(Buffer.from(muted[key].buffer));
  a.ok(eq===(field!==name),slot+' '+name+' '+field);
 }
 console.log('PASS nearest',slot);
}
check('bass');check('gtr','guitar');check('pad','pad');check('power','guitar','stack');

const mutedPack={sampleRate:24000,power:{layers:[zones(40,samples)]}};
const run=(tone,pack)=>S(3,9,false,140,tone,1,null,pack,24000);
for(const tone of ['glass','crunch','stack']){
 const pair=[run(tone,null),run(tone,mutedPack)];
 const changed=!Buffer.from(pair[0].guitarL.buffer).equals(Buffer.from(pair[1].guitarL.buffer));
 console.log('power sample modifies',tone,changed);a.equal(changed,tone==='stack');
}

// Minimal PCM fixtures exercise the importer, with no browser database or WAV required.
{
const a=require('node:assert/strict'),s=require('./sample-loader.js')
const f=(name,data=1)=>({name,arrayBuffer:async()=>Uint8Array.of(data).buffer})
const z=(name,text)=>({name,text:async()=>text})
const ctx={decodeAudioData:async data=>{
 const value=new Uint8Array(data)[0]
 if(!value)throw Error('bad')
 return {sampleRate:48000,numberOfChannels:2,getChannelData:i=>Float32Array.of(0,value/100*(i===0?1:-1),0,0,0)}
}}
;(async()=>{
 global.indexedDB=undefined
 for(const [file,expected] of [['gtr_E2.wav',40],['bass_A1.wav',33],['pad_C#4.wav',61],['gtr_Bb3.wav',58],['gtr_G♭4.flac',66],['gtr_midi000.wav',0],['bass_01.wav',null],['gtr_99_E2.wav',40],['power_40.wav',40],['gtr_midi128.wav',null],['gtr_C-1.wav',0]])a.equal(s.filenameRoot(file),expected,file)
 const sfz=z('gitar.sfz','<group> lovel=20 <region> sample=Audio Files/a file.wav key=40 <region> sample="test.wav" pitch_keycenter=C4 key=80 <region> sample=bad.wav key=201')
 let r=await s.loadFiles([sfz,f('a file.wav'),f('test.wav'),f('bad.wav'),f('gtr_D3.wav'),f('bass_A1.wav'),f('pad_C#4.wav'),f('kick_1.wav'),f('kick_2.wav'),f('power_40.wav')],ctx)

 a.equal(r.loaded,6); a.deepEqual(r.status.roots,{gtr:[40,60],bass:[33],pad:[61],power:[40]})
 a.equal(r.status.count,5);a.equal(r.status.sessionOnly.length,5)
 const pack=s.clonePackForWorker()
 a.ok(pack.gtr.layers[0].pcm.left[1]!==0);a.ok(pack.gtr.layers[0].pcm.right[1]<0)
 pack.gtr.layers[0].pcm.left.fill(0);a.notDeepEqual(pack.gtr.layers[0].pcm.left,s.getPack().gtr.layers[0].pcm.left)
 r=await s.loadFiles([f('gtr.wav'),f('gtr_B3.wav'),f('gtr_2_E2.wav'),f('gtr_midi40.wav'),f('gtr_A3.wav',0),f('bass_01.wav'),f('bass_02.wav'),f('pad_1.wav'),f('PAD_1.wav')],ctx)
 a.equal(r.loaded,3);a.deepEqual(r.status.roots.gtr,[40,59]);a.ok(!r.status.roots.bass); a.deepEqual(r.status.roots.pad,[61])
 r=await s.loadFiles(Array.from({length:13},(_,i)=>f('gtr_midi'+(i+40)+'.wav')),ctx)
 a.equal(r.loaded,12);a.equal(r.status.roots.gtr.length,12)
 r=await s.loadFiles([z('bad.sfz',null),{name:'empty.sfz'},{name:'bad.wav'},f('gtr_E2.wav',0),f('kick.wav',0)],ctx)
 a.equal(r.loaded,0);a.equal(s.getStatus().roots.gtr.length,12)
 let late
 const pending=s.loadFiles([{name:'gtr_E4.wav',arrayBuffer:()=>new Promise(res=>late=res)},f('kick.wav')],ctx)
 const cleared=await s.clear()
 late(Uint8Array.of(1).buffer);r=await pending
 a.equal(r.loaded,0);a.equal(s.getStatus().count,0);a.equal(cleared,false)
 a.equal(s.assignSlot('gtr',Float32Array.of(NaN)),false);a.equal(s.assignSlot('bass',Float32Array.of(0),undefined,false,200),false)
 a.deepEqual(await s.restoreFromDB(),{count:0,status:s.getStatus()})
 console.log('Loader tests passed')
})().catch(e=>{console.error(e);process.exitCode=1})

}
