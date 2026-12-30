const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const c=vm.createContext({atob});vm.runInContext(fs.readFileSync('band.js','utf8')+'\nglobalThis.render=renderBandStems;',c);
for(const rate of [24000,44100,48000]){const s=c.render(0,0,false,120,'clean',1,null,null,rate);assert.equal(s.rate,rate);assert.equal(s.N,rate*2);for(const k of ['drumL','bassL','guitarL','guitarR','padL','padR']){assert.equal(s[k].length,s.N);assert(s[k].every(Number.isFinite));assert(s[k].some(x=>Math.abs(x)>0.0001));}console.log('Stem render passed:',rate);}
const sl=require('./sample-loader.js');assert.equal(sl.TARGET_RATE,48000);console.log('Sample target passed');
