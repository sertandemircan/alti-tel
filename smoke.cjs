const assert=require('node:assert/strict');
const html=require('fs').readFileSync('index.html','utf8');
const nodes={};
global.Option=class{};
global.window=global;
global.document={documentElement:{},querySelectorAll:()=>[],getElementById:id=>nodes[id]??=document.createElement(),createElement:()=>({style:{},classList:{toggle(){}},children:[],setAttribute(){},add(){},querySelector(){return {}},replaceChildren(...arr){this.children=arr}})};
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
console.log('UI smoke tests passed');
`);
