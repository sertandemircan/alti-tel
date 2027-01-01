'use strict';
// Deterministic Web Audio scheduler regression; no real audio, clocks or devices.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function harness(file){
 const html=fs.readFileSync(file,'utf8'), code=html.split('<script>')[1].split('</script>')[0];
 const elements={},events=[],timers=new Set(),intervals=new Set(),buttons=[];
 function node(){return {value:'0',style:{},classList:{toggle(){},remove(){}},children:[],append(){},add(){},replaceChildren(...a){this.children=a},querySelector(){return {}},setAttribute(){},querySelectorAll(){return buttons}}}
 const el=id=>elements[id]??=node();
 const ctx={sampleRate:44100,currentTime:0,destination:{},resume:async()=>{},
  createBuffer:(n,size)=>({getChannelData:()=>new Float32Array(size)}),
  createBufferSource:makeSource,createOscillator:makeSource,
  createGain(){return {connect(){return this},disconnect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}}}}
 };
 function makeSource(){let obj={frequency:{},connect(){return this},disconnect(){},start(t){this.when=t;events.push(this)},stop(t=ctx.currentTime){this.end=t}};return obj}
 const window={addEventListener(){},AudioContext:function(){return ctx}};
 const document={documentElement:{},getElementById:el,createElement:node,querySelectorAll:()=>[],addEventListener(){}};
 const sandbox={window,document,navigator:{},Option:class{},localStorage:{getItem:()=>null,setItem(){}},setTimeout(f){timers.add(f);return f},clearTimeout(f){timers.delete(f)},setInterval(f){intervals.add(f);return f},clearInterval(f){intervals.delete(f)}};
 const run=s=>vm.runInNewContext(s,sandbox,{filename:file,timeout:12000});
 if(file==='index.html'){
  buttons.push({dataset:{p:'120,4/4,1,0'}});
  run(fs.readFileSync('pitch.js','utf8')+'\n'+code);
 } else {
  run(code.slice(0,code.indexOf('function ',code.indexOf('let activeEx=')))+
      code.slice(code.includes('const clickSources=')?code.indexOf('const clickSources='):code.indexOf('function stopClick()'),code.indexOf('function setBpm(')));
  run('activeEx={id:"dummy",subdiv:4,beats:4}; bpm=40; function updateStats(){} function updateProgNote(){}');
 }
 return {el,ctx,events,timers,intervals,run,buttons};
}
async function main(){
 let failures=0, n=0;
 async function check(title,fn){try{await fn();n++;console.log('PASS',title)}catch(e){failures++;console.error('FAIL',title,e.message)}}
 await check('Exercise 40 BPM: no queued sixteenth-note clicks after stop',async()=>{
  const {el,ctx,events,timers,intervals,run}=harness('exercises.html');
  await el('playBtn').onclick();assert.equal(events.length,4);
  assert.ok(Math.abs(events.at(-1).when-1.155)<1e-9);
  ctx.currentTime=.10;run('stopClick()');
  assert.deepEqual(events.filter(e=>e.end>ctx.currentTime).map(e=>e.when),[]);
  assert.equal(timers.size+intervals.size,0);
 });
 await check('Exercises: stop during AudioContext resume cancels delayed start',async()=>{
  const {el,ctx,events,run,intervals}=harness('exercises.html');
  let release;ctx.resume=()=>new Promise(resolve=>{release=resolve});
  const start=el('playBtn').onclick();run('stopClick()');release();await start;
  assert.equal(events.length+intervals.size,0);
 });
 await check('Metronome: muted beats remain silent with quintuplets',async()=>{
  const {events,run}=harness('index.html');
  run("ctx=new window.AudioContext();levels[0]=0;subdiv='5';tick()");
  assert.equal(events.length,0);
 });
 await check('Metronome: preset and meter changes cancel old queued clicks; stop cancels the replacement',async()=>{
  const {el,ctx,events,run,buttons,timers,intervals}=harness('index.html');
  run("bpm=30;subdiv='5';");await el('play').onclick();assert.equal(events.length,5);
  ctx.currentTime=.10;buttons[0].onclick();
  assert.equal(events.filter(e=>e.end>ctx.currentTime||e.end===undefined).length,1);
  assert.ok(Math.abs(events.at(-1).when-.13)<1e-9);
  ctx.currentTime=.15;el('meter').onchange({target:{value:'7/8'}});
  assert.ok(Math.abs(events.at(-1).when-.18)<1e-9);
  assert.equal(el('dots').children.length,7,'new meter indicators must remain visible');
  assert.equal(intervals.size,1);
  await el('play').onclick();assert.equal(intervals.size+timers.size,0);
  assert.ok(events.every(e=>e.end<=ctx.currentTime));
 });
 await check('Audio-clock schedule: 11 meters x 6 subdivisions x 3 tempos, 8 bars each',()=>{
  const {events,ctx,run}=harness('index.html');
  run('ctx=new window.AudioContext()');
  const meters=['2/4','3/4','4/4','5/4','5/8','6/8','7/8','7/4','9/8','11/8','12/8'];
  const kinds={'1':[0],'2':[0,.5],'3':[0,1/3,2/3],'4':[0,.25,.5,.75],swing:[0,2/3],'5':[0,.2,.4,.6,.8]};
  let count=0,err=0;
  for(const m of meters)for(const [k,offs] of Object.entries(kinds))for(const b of [30,137,250]){
   const per=parseInt(m)*8, duration=per*60/b;
   ctx.currentTime=0;events.length=0;
   run("stopMetro();meter='"+m+"';bpm="+b+";subdiv='"+k+"';beat=bar=0;nextTime=.03;for(;ctx.currentTime<"+(duration-.09)+";ctx.currentTime+=.02)tick()");
   assert.equal(events.length,per*offs.length);
   events.forEach((o,i)=>{let target=.03+(Math.floor(i/offs.length)+offs[i%offs.length])*60/b;err=Math.max(err,Math.abs(o.when-target));count++});
  }
  console.log('scheduled events:',count,'max simulated clock error seconds:',err);assert.ok(err<1e-9);
 });
 await check('Metronome: one count-in bar, 2:2 Gap Trainer, speed limit',()=>{
  const {el,events,run}=harness('index.html');
  el('countIn').value='1';el('gapMode').value='2:2';el('incBars').value='2';el('incStep').value='10';el('incMax').value='125';
  run("ctx=new window.AudioContext();bpm=120;subdiv='3';nextTime=.03;for(;bar<6;ctx.currentTime+=.02)tick()");
  assert.equal(events.length,4+12*3);assert.equal(run('bpm'),125);
  assert.ok(Math.abs(events[28].when-(.03+6+8*60/125))<1e-9);
 });
 if(failures)process.exitCode=1;console.log(n+' passed, '+failures+' failed');
}
main().catch(e=>{console.error(e);process.exitCode=1});
