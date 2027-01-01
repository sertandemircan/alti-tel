const {pitch,banks,hzOf,toMidi,nearest}=require('./pitch.js');
const assert=require('node:assert/strict');
let count=0,worst=0,incorrect=0,miss=0,n=0,seed=9266;
for(const rate of [44100,48000,96000]){
 const length=rate>48000?16384:8192;
 for(const ref of [432,446])for(const bank of banks)for(const [label,...notes] of bank){
 for(const m of notes.length?notes:[24,48,69,81,84])for(const cents of [-35,0,35]){
 const f=hzOf(m+cents/100,ref);
 // Same user's calibration fixture, mild deterministic noise, not musical playback.
 const buf=Float32Array.from({length},(_,i)=>{
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 const p=2*Math.PI*i*f/rate;
 return .4*Math.exp(-i/rate*2)*(Math.sin(p)+.45*Math.sin(2*p)+.16*Math.sin(3*p)) + .004*(seed/2147483648-1)
 });
 const hz=pitch(buf,rate),error=Math.abs(1200*Math.log2(hz/f));
 if(hz===0)miss++;
 if(!(error<1)){incorrect++;console.log({ref,m,rate,cents,hz,f,error});}
 if(nearest(toMidi(hz,ref),notes)!==m)n++;
 worst=Math.max(error,worst);count++;
 }}
}
console.log({count,worst,incorrect,miss,n});
assert.equal(count,1746);assert.equal(incorrect+miss+n,0);
