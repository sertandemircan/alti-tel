const {bundle,publicItem,validShop}=require('./tonlar.js'),assert=require('node:assert/strict');
const FileCtor=globalThis.File||require('node:buffer').File;
const p={id:'test',title:'Test',model:'Core',style:'Lead',device:'HeadRush',desc:'Test',price:100,url:'https://www.shopier.com/test',demo:'data:audio/mpeg;base64,AAAA',privateFile:'SECRET'};
assert(!JSON.stringify(publicItem(p)).includes('SECRET'));
assert.equal(publicItem({...p,demo:'data:application/zip;base64,AAAA'}),null);
for(const u of ['http://www.shopier.com/a','https://shopier.com.fakesite.com/x','https://shopier.com@foo.org/path','javascript:alert(1)'])assert(!validShop(u));
(async()=>{
 const files=[new FileCtor(['private test'],'Tınla.hlx'),new FileCtor(['private 2'],'Lead.rig')];
 const b=await bundle(files);
 await assert.rejects(bundle([files[0],files[0]]));
 const bytes=Buffer.from(await b.arrayBuffer());
 assert(bytes.includes(Buffer.from('Tınla.hlx')));
 if(process.argv[2])require('node:fs').writeFileSync(process.argv[2],bytes);
 console.log('Private files excluded, Shopier URLs checked, ZIP ready')
})()
