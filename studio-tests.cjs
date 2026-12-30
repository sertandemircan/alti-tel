// Altı Tel v4.4.0 • no external sample files, network calls or audio-device access.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const sample=require('./sample-loader.js');
const engine=Function(fs.readFileSync('band.js','utf8')+';return {styles,renderBandStems,_renderCore,renderBand}')();
const {renderBandStems:stems,_renderCore:core,renderBand,styles}=engine;
const unit=(n=7000)=>new Float32Array(n);
const peak=(a,stride=1,offset=0)=>{let v=0;for(let i=offset;i<a.length;i+=stride){assert.ok(Number.isFinite(a[i]));v=Math.max(v,Math.abs(a[i]))}return v};
const energy=(a,b)=>{let v=0;for(let i=0;i<a.length;i++)v+=Math.abs(a[i]-b[i]);return v};
const right=unit(),left=unit();right.set([.81,.74,.59,.23,-.1],720);
for(const hz of [24000,44100,48000,96000]){
 const pair=sample.resampleChannels([left,right],hz);
 assert.equal(pair.left.length,Math.round(left.length*48000/hz));
 assert.equal(peak(pair.left),0);assert.ok(peak(pair.right)>.18);
}
const opposite=sample.resampleChannels([right,right.map(x=>-x*.25)],48000);
assert.ok(peak(opposite.left)>.8);
opposite.left.forEach((x,i)=>assert.ok(Math.abs(x*.25+opposite.right[i])<1e-6));
assert.equal(sample.matchSlot('HH_Tight.wav'),'hat');
assert.throws(()=>sample.resampleChannels([left,unit(9)],48000));
assert.throws(()=>sample.resampleChannels([Float32Array.of(0,NaN)],48000));
const pair=sample.resampleChannels([left,right],48000);
assert.ok(sample.assignSlot('kick',pair,'asym.wav',true));
assert.ok(sample.assignSlot('bass',pair,'bass.wav',true));
const packed=sample.clonePackForWorker();
assert.notEqual(packed.kick.right.buffer,pair.right.buffer);
assert.deepEqual(sample.getStatus().stereo.sort(),['bass','kick']);
const copy=structuredClone(packed);
sample.clear();
for(const rate of [24000,44100,48000]){
 const x=stems(0,9,true,120,'clean',1,null,copy,rate,{bassTouch:'finger'});
 assert.equal(x.rate,rate);
 for(const stem of ['drum','bass']){
  assert.notEqual(x[stem+'L'],x[stem+'R']);
  assert.ok(energy(x[stem+'L'],x[stem+'R'])>.01);
 }
 const std=stems(0,9,true,120,'clean',1,null,null,rate);
 assert.equal(std.drumL,std.drumR);
 assert.equal(std.bassL,std.bassR);
}
const probe={sampleRate:48000,kick:pair};
const muted={sampleRate:48000,kick:{left,right:left}};
const makeWav=(pack,opt={})=>core(0,0,false,120,'clean',0,0,1,0,false,1,null,pack,48000,{glue:0,master:.5,...opt});
const direct=new Int16Array(makeWav(probe),44),base=new Int16Array(makeWav(muted),44);
let diffL=0,diffR=0;
for(let i=0;i<direct.length;i+=2){
 diffL+=Math.abs(direct[i]-base[i]);diffR+=Math.abs(direct[i+1]-base[i+1]);
}
assert.equal(diffL,0);assert.ok(diffR>1000);
console.log('Stereo WAV: right-only kick, L delta =',diffL,', R delta =',diffR);
assert.equal(peak(new Int16Array(makeWav(probe,{master:0}),44)),0);
assert.notDeepEqual(new Int16Array(makeWav(probe,{high:-6}),44),direct);
const chord={pc:2,tones:[0,7],name:'D5'};
const a=stems(3,5,true,120,'clean',1,[chord],null,24000,{width:0,bassTouch:'finger'});
const b=stems(3,5,true,120,'od',1,[chord],null,24000,{width:142,bassTouch:'pick'});
assert.deepEqual(a.rows,[chord.name]);assert.equal(energy(a.padL,a.padR),0);
assert.ok(energy(b.padL,b.padR)>1);assert.ok(energy(a.bassL,b.bassL)>.05);
assert.ok(energy(a.guitarL,b.guitarL)>1);
const data=core(3,5,true,120,'od',1,1,1,1,false,3,[chord],null,48000,{master:1.4,low:6,mid:6,high:6,glue:98,width:150});
assert.equal(data.byteLength,44+3*48000*2*4);
assert.ok(peak(new Int16Array(data,44))<=30802);
for(let i=0;i<styles.length;i++){
 const x=stems(i,i%12,i%2===0,140,i%3?'auto':'od',2,null,null,[24000,44100,48000][i%3]);
 for(const name of ['drumL','drumR','bassL','bassR','guitarL','guitarR','padL','padR']){
  const y=x[name];
  assert.ok(y.every(Number.isFinite),i+' '+name);
  assert.equal(y[0]+0,0);assert.equal(y.at(-1)+0,0);
  assert.ok(y.some(v=>Math.abs(v)>.00001),i+' '+name+' silent');
 }
}
console.log('PASS • stereo import, copy, channel isolation, EQ, bass attack, pad width, limiter, custom chord, all '+styles.length+' styles');
