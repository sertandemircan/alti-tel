const html=require('fs').readFileSync('index.html','utf8');
const nodes={};
global.Option=class{};
global.document={getElementById:id=>nodes[id]??=document.createElement(),createElement:()=>({style:{},classList:{toggle(){}},children:[],setAttribute(){},add(){},append(el){this.children.push(el)},replaceChildren(){this.children=[]}})};
document.getElementById('preset').value='Drop D';
document.getElementById('ref').value=440;
eval([...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')+`
$('strings').children[0].onclick();
require('assert').match($('tone').textContent,/D2.*73.4/);
ctx={sampleRate:48000};
const wave=Float32Array.from({length:4096},(_,i)=>.5*Math.sin(2*Math.PI*freq(0)*i/48000));
listen({getFloatTimeDomainData(){}},wave);
setTimeout(()=>{
require('assert').match($('hint').textContent,/Akort tamam/);
stop();console.log('Drop D OK')
},250);`);
