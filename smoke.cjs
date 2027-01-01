const assert=require('node:assert/strict');
const html=require('fs').readFileSync('index.html','utf8');
const nodes={};
global.Option=class{};
global.window=global;
if(typeof global.navigator==='undefined')global.navigator={mediaDevices:{},userAgent:''};
global.document={documentElement:{},querySelectorAll:()=>[],getElementById:id=>nodes[id]??=document.createElement(),createElement:()=>({style:{},classList:{toggle(){}},children:[],append(){},setAttribute(){},add(){},querySelector(){return {}},replaceChildren(...arr){this.children=arr}})};
eval(require('fs').readFileSync('pitch.js','utf8')+'\n'+html.split('<script>')[1].split('</script>')[0]+`
assert.equal($('strings').children.length,6);
$('preset').onchange({target:{value:1}});
$('strings').children[0].onclick();
assert.match($('tone').textContent,/D2.*73.4/);
measure(hzOf(38,440));assert.match($('hint').textContent,/Akort tamam/);
$('instrument').onchange({target:{value:4}});measure(440);
assert.equal(target,69);assert.equal($('manual').hidden,true);
$('metroTab').onclick();$('plus').onclick();assert.equal(bpm,101);
$('lang').onclick();assert.equal($('play').textContent,'▶  Start');
assert.equal(voices.length,13);
assert.equal(metroVolume,55);
for(const value of [0,55,100]){
 $('volume').value=value;$('volume').oninput();
 assert.equal($('volumePct').textContent,value+'%');
 assert.equal(clickGain(0),0);
 assert.ok(Math.abs(clickGain(3)-value*.0098)<1e-10);
 if(value)assert.ok(clickGain(3)>clickGain(2)&&clickGain(2)>clickGain(1));
 const ordinary=clickGain(3),sub=subClickGain();
 $('stageClick').checked=true;$('stageClick').onchange();
 assert.ok(Math.abs(clickGain(3)-ordinary*10**.2)<1e-9);
 assert.ok(Math.abs(subClickGain()-sub*10**.2)<1e-9);
 assert.equal(clickGain(0),0);
 $('stageClick').checked=false;$('stageClick').onchange();
 assert.equal(clickGain(3),ordinary);

}
for(let i=0;i<voices.length;i++)for(let accent of [true,false]){
 const frames=clickFrames(i,accent,44100);
 assert.ok(frames.every(Number.isFinite));assert.ok(Math.max(...frames)>.05&&frames.every(x=>Math.abs(x)<=.931));
 assert.ok(Math.sqrt(frames.reduce((s,x)=>s+x*x,0)/frames.length)>.1);
}
for(let expected of [2,1,0,3]){$('dots').children[0].onclick();assert.equal(levels[0],expected)}
$('meter').onchange({target:{value:'9/8'}});assert.equal($('dots').children.length,9);
console.log('UI and metronome tests passed');
`);
