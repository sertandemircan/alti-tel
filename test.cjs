const html=require('fs').readFileSync('index.html','utf8');
const pitch=Function(html.split('<script id="pitch">')[1].split('</script>')[0]+';return pitch')();
const tunings=Function('return '+html.match(/const tunings=(.*);/)[1])();
let count=0,worst=0;
for(const sr of [44100,48000]){
 if(pitch(new Float32Array(4096),sr))throw Error('silence');
 for(const set of Object.values(tunings))for(const note of set)for(const cents of [-35,0,35]){
 const f=440*2**((note-69+cents/100)/12);
 const buf=Float32Array.from({length:4096},(_,i)=>{
 const p=2*Math.PI*i*f/sr;
 return .4*Math.exp(-i/sr*2)*(Math.sin(p)+.45*Math.sin(2*p)+.16*Math.sin(3*p))
 });
 const error=Math.abs(1200*Math.log2(pitch(buf,sr)/f));
 if(!(error<2))throw Error([note,sr,error]);
 worst=Math.max(error,worst);count++;
 }}
console.log({count,worst});
