/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const cache = new Map();
function load(file) {
 file=path.resolve(file);
 if(cache.has(file)) return cache.get(file).exports;
 const mod={exports:{}}; cache.set(file,mod);
 const req=name=>{
  // Next's image optimizer needs its runtime config; images are outside these content assertions.
  if(name==='next/image') return {__esModule:true,default:()=>null};
  if(name==='@/components/ui/reveal') return {Reveal:({children})=>React.createElement('div',null,children)};
  if(name==='@/components/visual/placeholder') return {Placeholder:()=>null};
  if(name.startsWith('@/')||name.startsWith('.')) {
   const base=name.startsWith('@/')?path.join(root,name.slice(2)):path.resolve(path.dirname(file),name);
   const resolved=['','.ts','.tsx','.json'].map(e=>base+e).find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
   if(resolved.endsWith('.json')) return JSON.parse(fs.readFileSync(resolved,'utf8'));
   return load(resolved);
  }
  return require(name);
 };
 const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,target:ts.ScriptTarget.ES2020}}).outputText;
 new Function('require','module','exports',code)(req,mod,mod.exports);
 return mod.exports;
}
test('homepage uses the headline and calls to action in the embedded source image', () => {
 const {Hero}=load(path.join(root,'components/sections/hero.tsx'));
 const expected = {
  en: ['Where Advanced Skincare Meets Timeless Beauty', 'Explore Treatments', 'Book Your Experience'],
  es: ['Donde el cuidado avanzado de la piel se une a la belleza atemporal', 'Explorar tratamientos', 'Reserva tu experiencia'],
 };
 for (const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(React.createElement(Hero,{locale,dict}));
  for (const text of expected[locale]) assert.ok(html.includes(text), `missing source headline/CTA: ${text}`);
  assert.ok(html.includes('THE ARC BEAUTY SERVICES'));
  // Both calls to action from the client's panel must be present. The hero now
  // promotes booking first, so this checks the destinations, not their order.
  assert.ok(html.includes(`href="/${locale}/treatments"`), 'missing treatments CTA');
  assert.ok(html.includes(`href="/${locale}/book"`), 'missing booking CTA');
 }
});
test('Maison page tells the studio story with its own heading', async () => {
 const Page=load(path.join(root,'app/[locale]/maison/page.tsx')).default;
 for (const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  assert.ok(html.includes(dict.story.title), 'Maison must use the story heading');
  assert.ok(html.includes(dict.founder.name), 'Maison must name Patricia');
  assert.ok(html.includes(dict.story.valuesTitle), 'Maison must show the guiding values');
  assert.ok(!/<h1[^>]*>(?:The Maison|La Maison)<\/h1>/.test(html));
 }
});
test('both service listings expose every catalog entry, category and membership',async()=>{
 const {getTreatments,treatmentCategoryLabels}=load(path.join(root,'lib/data.ts'));
 const Page=load(path.join(root,'app/[locale]/treatments/page.tsx')).default;
 for(const locale of ['en','es']) {
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  for(const t of getTreatments()) assert.ok(html.includes(`/${locale}/treatments/${t.slug}`),`missing ${t.slug} in ${locale}`);
  for(const label of Object.values(treatmentCategoryLabels)) assert.ok(html.includes(label[locale].replaceAll('&','&amp;')),`missing category ${label[locale]}`);
  assert.ok(html.includes('Essential Glow')); assert.ok(html.includes('Prestige VIP'));
 }
});
test('program details do not invent a limited-time promotion', async () => {
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 for(const locale of ['en','es']) {
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'clear-confidence-acne-bootcamp'})}));
  assert.doesNotMatch(html, /Limited time only|Tiempo limitado/);
  assert.ok(html.includes(locale === 'en' ? 'Packages &amp; Programs' : 'Paquetes y programas'));
  assert.ok(html.includes(locale === 'en' ? 'Hormonal acne' : 'Acné hormonal'));
 }
});
test('treatment details include policy and preserve unknown/starting prices',async()=>{
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 for(const [slug,expected] of [['virtual-consultation','Price on request'],['brightening-back','From $350']]) {
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug})}));
  assert.ok(html.includes(expected)); assert.ok(html.includes('Booking policy')); assert.ok(html.includes('100%'));
 }
});
