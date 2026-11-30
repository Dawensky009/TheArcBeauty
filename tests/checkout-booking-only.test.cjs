const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
test('booking-only treatment is rejected without calling Square, including mixed carts', async () => {
 const file = path.join(__dirname, '../app/api/checkout/route.ts');
 const mod = {exports:{}};
 let calls = 0;
 const treatments = { consultation: {name:{en:'Consultation'},price:null,bookingOnly:true}, variable: {name:{en:'Back'},price:350,priceFrom:true}, package: {name:{en:'Package'},price:620,bookingOnly:true} };
 const context = {exports:mod.exports,module:mod,process:{env:{SQUARE_ACCESS_TOKEN:'test-only',SQUARE_LOCATION_ID:'test-only'}},crypto:{randomUUID:()=> 'test'},URL,fetch:async()=>{calls++;return {json:async()=>({payment_link:{url:'https://example.invalid'}})}},require:(id)=>{
  if(id==='next/server') return {NextResponse:{json:(body,options)=>({body,status:options?.status??200})}};
  if(id==='@/lib/data') return {getTreatment:id=>treatments[id],getProduct:()=>({name:{en:'Product'},price:40})};
  if(id==='@/lib/utils') return {loc:x=>x.en};
  throw Error(id);
 }};
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,context);
 for(const id of Object.keys(treatments)) {
  const result = await mod.exports.POST({json:async()=>({items:[{kind:'product',id:'product',qty:1},{kind:'treatment',id,qty:1}],locale:'en'}),headers:{get:()=>null},url:'http://localhost/api/checkout'});
  assert.equal(result.status,400);
 }
 assert.equal(calls,0);
});
