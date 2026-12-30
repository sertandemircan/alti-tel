const {pitch,banks,hzOf,toMidi,nearest}=require('./pitch.js');
const assert=require('node:assert/strict');
let count=0,worst=0;
for(const rate of [44100,48000,96000]){
 const length=rate>48000?16384:8192;
 assert.equal(pitch(new Float32Array(length),rate),0);
 for(const bank of banks)for(const [label,...notes] of bank){
 for(const m of notes.length?notes:[24,48,69,81,84])for(const cents of [-35,0,35]){
 const f=hzOf(m+cents/100,440);
 const buf=Float32Array.from({length},(_,i)=>{
 const p=2*Math.PI*i*f/rate;
 return .4*Math.exp(-i/rate*2)*(Math.sin(p)+.45*Math.sin(2*p)+.16*Math.sin(3*p))
 });
 const hz=pitch(buf,rate),error=Math.abs(1200*Math.log2(hz/f));
 assert.ok(error<1,[label,m,rate,error].join(' '));
 assert.equal(nearest(toMidi(hz,440),notes),m);
 worst=Math.max(error,worst);count++;
 }}
}
console.log({count,worst});
