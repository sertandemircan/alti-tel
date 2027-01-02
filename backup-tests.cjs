const assert = require('node:assert/strict');
const fs = require('node:fs');
const html=fs.readFileSync('settings.html','utf8');
const start=html.indexOf("const KEY=");
const end=html.indexOf("const $=id=>",start);
assert.ok(start>=0 && end>start);
const {restoreBackup,BACKUP_KEYS,makeBackup}=new Function(html.slice(start,end)+';return {restoreBackup,BACKUP_KEYS,makeBackup}')();
assert.equal(BACKUP_KEYS.length,7);
const payload={app:'tonel',version:'4.7.0',data:Object.fromEntries(BACKUP_KEYS.map((k,i)=>[k,[
 {inst:1,preset:2,a:440,bpm:220,meter:'7/8'}, {ex1:{count:2,done:true,bestBpm:220}},
 {g:23,k:11,t:5,chSolo:{},chMute:{},studio:{}},
 {routine:[{min:15,name:'Test'}],logs:[{min:5,name:'Test',date:'2026-12-31'}]},
 {ok:1,total:2,streak:0,best:1}, [], 'folder_1234567890'
][i]]))};
const mem=new Map([[BACKUP_KEYS[0],'{"en":true}'],[BACKUP_KEYS[3],'{"routine":[],"logs":[]}'],['unrelated','protected']]);
const before=new Map(mem);
let calls=0,failure=0;
const store={getItem:k=>mem.get(k)??null,removeItem:k=>mem.delete(k),setItem(k,v){
 if(++calls===failure)throw Object.assign(new Error('quota'),{name:'QuotaExceededError'});
 mem.set(k,v);
}};
for(const key of BACKUP_KEYS){
 const bad=structuredClone(payload);bad.data[key]=null;
 assert.throws(()=>restoreBackup(bad,store));assert.equal(calls,0);
 assert.deepEqual(mem,before);
}
for(let i=1;i<=7;i++){
 calls=0;failure=i;
 assert.throws(()=>restoreBackup(payload,store),{name:'QuotaExceededError'});
 assert.deepEqual(mem,before);
}
failure=0;
assert.equal(restoreBackup(payload,store),7);
assert.equal(mem.get('unrelated'),'protected');
for(const key of BACKUP_KEYS)assert.deepEqual(key==='altiFolder'?mem.get(key):JSON.parse(mem.get(key)),payload.data[key]);
console.log('PASS backup: all 7 sections, preflight validation, rollback on 7 simulated quota failures, unrelated values unchanged');
const exported=makeBackup(store);
assert.equal(exported.version,'4.7.2');
assert.deepEqual(exported.data,payload.data);
assert.ok(!Object.hasOwn(exported.data,'unrelated'));
assert.ok(!isNaN(Date.parse(exported.exportedAt)));
const restored=structuredClone(mem);
for(const key of BACKUP_KEYS)mem.delete(key);
assert.equal(restoreBackup(JSON.parse(JSON.stringify(exported)),store),7);
assert.deepEqual(mem,restored);
for(const app of ['tonel','altitel','alti-tel',undefined]){
 const partial={app,version:'4.7.1',data:{[BACKUP_KEYS[3]]:payload.data[BACKUP_KEYS[3]],unknown:'ignored'}};
 assert.equal(restoreBackup(partial,store),1);
 assert.deepEqual(mem,restored);
}
calls=0;
for(const bad of [
 null, [], {data:{}}, {app:'other',data:payload.data}, {data:{__test__:true}},
 {data:{[BACKUP_KEYS[3]]:{routine:[{name:'bad',min:-1}],logs:[]}}},
 {data:{[BACKUP_KEYS[3]]:{routine:[],logs:[{name:'bad',min:15,date:'foo'}]}}},
 {data:{[BACKUP_KEYS[1]]:JSON.parse('{"__proto__":{"count":1}}')}},
 {data:{[BACKUP_KEYS[0]]:{inst:0,preset:10}}}
]){
 assert.throws(()=>restoreBackup(bad,store));
 assert.equal(calls,0);
 assert.deepEqual(mem,restored);
}
console.log('PASS backup: export round trip, compatible 4.7.1/legacy imports, partial restore and malformed files');
