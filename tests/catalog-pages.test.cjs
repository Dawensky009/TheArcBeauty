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
  if(name==='@/components/visual/placeholder') return {Placeholder:(props)=>React.createElement('img',{src:props.src,alt:props.alt})};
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
test('the home treatments area shows one photo per category, not one per treatment', () => {
 const {TreatmentCategories}=load(path.join(root,'components/sections/treatment-categories.tsx'));
 const {treatmentImage}=load(path.join(root,'lib/images.ts'));
 const {treatmentCategoryLabels}=load(path.join(root,'lib/data.ts'));
 const rows={signature:'platinum-facial',advanced:'luxury-dermaplaning-treatment',hydrafacial:'signature-hydrafacial'};
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(React.createElement(TreatmentCategories,{locale,dict}));
  for(const [key,slug] of Object.entries(rows)) {
   assert.ok(html.includes(`href="/${locale}/treatments#${key}"`), `missing ${key} category link in ${locale}`);
   assert.ok(html.includes(treatmentCategoryLabels[key][locale].replaceAll('&','&amp;')), `missing ${key} label in ${locale}`);
   const src=treatmentImage(slug);
   assert.ok(src && fs.existsSync(path.join(root,'public',src.slice(1))), `missing photo for ${key}`);
   assert.ok(html.includes(`src="${src}"`), `missing ${key} photo in ${locale}`);
  }
  assert.equal((html.match(/src="\/media\/treatments\//g)||[]).length, 3, `expected one photo per category in ${locale}`);
  for(const slug of ['gold-facial','diamond-facial','custom-hydrafacial','pdrn-skin-regeneration']) {
   assert.ok(!html.includes(`/treatments/${slug}`), `home must not feature treatment ${slug} in ${locale}`);
  }
 }
});
test('the home treatments area uses the alternating image and text layout', () => {
 const code=fs.readFileSync(path.join(root,'components/sections/treatment-categories.tsx'),'utf8');
 assert.match(code, /md:order-2/, 'every other row must flip the image to the right');
 assert.match(code, /dict\.nav\.treatments/, 'the section eyebrow comes from the dictionary');
});
test('the mobile menu has no brown, maroon or near-black surface', () => {
 const code=fs.readFileSync(path.join(root,'components/layout/nav.tsx'),'utf8');
 const menu=code.slice(code.indexOf('{/* mobile menu */}'));
 assert.match(menu, /fixed inset-0 z-\[60\][^"]*bg-cream\b/, 'the mobile panel must be warm ivory');
 assert.ok(!/bg-(obsidian|stone|cream-deep)/.test(menu), 'the mobile menu must not use a dark or beige panel');
 assert.ok(!/from-obsidian|to-obsidian/.test(menu), 'the mobile menu must not use a dark gradient');
});
test('the before and after pairs use real photos', () => {
 const {BEFORE_AFTER}=load(path.join(root,'lib/images.ts'));
 assert.equal(BEFORE_AFTER.length,3,'expected three matched pairs');
 for(const pair of BEFORE_AFTER){
  for(const src of [pair.before,pair.after]){
   assert.ok(src.startsWith('/media/ba/'),`${src} must be a supplied studio photo`);
   assert.ok(fs.existsSync(path.join(root,'public',src.slice(1))),`missing ${src}`);
  }
 }
 // The section renders the proof band with light labels only.
 const code=fs.readFileSync(path.join(root,'components/sections/before-after.tsx'),'utf8');
 assert.ok(!/bg-obsidian/.test(code),'the before label must not use a dark chip');
 assert.match(code,/aria-roledescription="carousel"/,'the pair gallery must expose its role');
});
test('the happy clients section links to the verified Google listing', () => {
 const {HappyCustomers}=load(path.join(root,'components/sections/happy-customers.tsx'));
 const {getSettings}=load(path.join(root,'lib/data.ts'));
 const {HAPPY_TESTIMONIAL}=load(path.join(root,'lib/images.ts'));
 const code=fs.readFileSync(path.join(root,'components/sections/happy-customers.tsx'),'utf8');
 assert.ok(!/<video/.test(code),'the testimonial video must be replaced by the session still');
 assert.match(code,/HAPPY_TESTIMONIAL/,'the section must use the session still');
 assert.ok(fs.existsSync(path.join(root,'public',HAPPY_TESTIMONIAL.slice(1))),'the session still must exist on disk');
 const mapsUrl=getSettings().mapsUrl;
 assert.ok(mapsUrl.includes('cid='), 'the Google link must be the studio listing, not a search');
 for (const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(React.createElement(HappyCustomers,{locale,dict}));
  assert.ok(html.includes(`href="${mapsUrl}"`), `missing Google listing link in ${locale}`);
  assert.ok(html.includes('target="_blank"'), `Google link must open in a new tab in ${locale}`);
  assert.ok(html.includes(dict.happy.googleCta), `missing Google button label in ${locale}`);
 }
});
test('the booking page puts the Square hand-off before the full policy', () => {
 const code=fs.readFileSync(path.join(root,'app/[locale]/book/page.tsx'),'utf8');
 const embed=code.indexOf('<BookingEmbed');
 const policy=code.indexOf('<BookingPolicy');
 assert.ok(embed!==-1 && policy!==-1);
 assert.ok(embed<policy, 'the booking hand-off must come before the full policy');
});
test('the booking panel hands off to Square instead of embedding it', () => {
 const {BookingEmbed}=load(path.join(root,'components/commerce/booking-embed.tsx'));
 const code=fs.readFileSync(path.join(root,'components/commerce/booking-embed.tsx'),'utf8');
 const catalog=fs.readFileSync(path.join(root,'lib/square-catalog.ts'),'utf8');
 assert.ok(!/<iframe/.test(code), 'Square must not be embedded in an iframe');
 assert.match(code,/squareBookingUrl\(\)/);
 assert.match(catalog,/NEXT_PUBLIC_SQUARE_BOOKING_URL/);
 assert.match(code,/rel="noopener noreferrer"/);
 const url='https://book.squareup.com/appointments/test/location/test/services';
 process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL=url;
 try {
  for(const locale of ['en','es']) {
   const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
   for(const key of ['bookOnSquare','bookOnSquareBody','continueToSquare','secureNote','phoneOnlyTitle','phoneOnlyBody']) {
    assert.ok(dict.booking[key], `missing booking.${key} in ${locale}`);
   }
   const html=renderToStaticMarkup(React.createElement(BookingEmbed,{dict}));
   assert.ok(html.includes(url), `missing Square booking URL in ${locale}`);
   assert.ok(html.includes('target="_blank"'), `Square must open in a new tab in ${locale}`);
   assert.ok(html.includes('rel="noopener noreferrer"'), `missing rel guard in ${locale}`);
   assert.ok(html.includes(dict.booking.continueToSquare), `missing button label in ${locale}`);
  }
 } finally {
  delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
 }
});
test('only Square-mapped treatments link to Square; the rest offer the phone', () => {
 const {BookingEmbed}=load(path.join(root,'components/commerce/booking-embed.tsx'));
 const {getTreatments,getSettings}=load(path.join(root,'lib/data.ts'));
 const {squareServiceFor}=load(path.join(root,'lib/square-catalog.ts'));
 const url='https://book.squareup.com/appointments/test/location/test/services';
 process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL=url;
 try {
  for(const locale of ['en','es']) {
   const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
   for(const treatment of getTreatments()) {
    const html=renderToStaticMarkup(React.createElement(BookingEmbed,{dict,treatmentSlug:treatment.slug}));
    const service=squareServiceFor(treatment.slug);
    if(service) {
     assert.ok(html.includes(`${url}/${service.id}`), `${treatment.slug} must open its Square service in ${locale}`);
    } else {
     assert.ok(!html.includes(url), `${treatment.slug} must not link to Square in ${locale}`);
     assert.ok(html.includes(dict.booking.phoneOnlyTitle), `${treatment.slug} must offer the phone in ${locale}`);
     assert.ok(html.includes(dict.booking.phoneOnlyBody), `${treatment.slug} must explain the phone booking in ${locale}`);
     assert.ok(html.includes(getSettings().phone), `${treatment.slug} must show the phone number in ${locale}`);
    }
   }
  }
 } finally {
  delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
 }
});
test('unmapped treatment pages do not promise Square above the phone fallback', async () => {
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 const dict=JSON.parse(fs.readFileSync(path.join(root,'lib/dictionaries/en.json'),'utf8'));
 process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL='https://book.squareup.com/appointments/test/location/test/services';
 try {
  const mapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug:'gold-facial'})}));
  assert.ok(mapped.includes(dict.treatment.bookSubtitle),'mapped treatment must keep the Square subtitle when the URL is set');
  const unmapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug:'platinum-facial'})}));
  assert.ok(!unmapped.includes(dict.treatment.bookSubtitle),'unmapped treatment must not promise Square');
  assert.ok(unmapped.includes(dict.booking.phoneOnlyTitle),'unmapped treatment must offer the phone');
 } finally {
  delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
 }
 const withoutUrl=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug:'gold-facial'})}));
 assert.ok(withoutUrl.includes(dict.treatment.bookSubtitle),'mapped treatment must keep the Square subtitle with the default URL');
 assert.ok(withoutUrl.includes('https://book.squareup.com/appointments/ezfrmsggmr9a1z/location/LDWWEDG3VRVH3/services'),'mapped treatment must link to the public Square page by default');
});
test('the treatment hero button opens Square directly for mapped services', async () => {
 delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 const {squareServiceBookingUrl}=load(path.join(root,'lib/square-catalog.ts'));
 const url=squareServiceBookingUrl('gold-facial');
 assert.ok(url,'gold-facial must have a Square deep link');
 const mapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug:'gold-facial'})}));
 assert.ok(mapped.includes(`href="${url}"`),'the hero button must open the Gold Facial Square service');
 assert.ok(mapped.includes('target="_blank"'),'the Square deep link must open in a new tab');
 const unmapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en',slug:'waxing-vaginal'})}));
 assert.ok(unmapped.includes('href="#book"'),'a treatment outside Square must keep the on-page booking section');
 assert.ok(!unmapped.includes('squareup.com'),'a treatment outside Square must not link to Square');
});
test('the booking page uses the public Square link when the environment variable is missing', async () => {
 delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
 const Page=load(path.join(root,'app/[locale]/book/page.tsx')).default;
 const dict=JSON.parse(fs.readFileSync(path.join(root,'lib/dictionaries/en.json'),'utf8'));
 const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale:'en'})}));
 assert.ok(html.includes(dict.treatment.bookSubtitle),'the booking page must offer Square with the default URL');
 assert.ok(html.includes('https://book.squareup.com/appointments/ezfrmsggmr9a1z/location/LDWWEDG3VRVH3/services'),'the booking page must link to the public Square page by default');
 assert.ok(!html.includes(dict.booking.unavailableTitle),'the booking page must not say booking is being prepared');
});
test('the Maison route is a contact page with the client copy, not a story page', async () => {
 const Page=load(path.join(root,'app/[locale]/maison/page.tsx')).default;
 const code=fs.readFileSync(path.join(root,'app/[locale]/maison/page.tsx'),'utf8');
 assert.ok(!code.includes('m.about'), 'the story paragraph must not render');
 assert.ok(!code.includes('PageHero'), 'the story hero must not render');
 assert.ok(!code.includes('MAISON_IMAGE'), 'the story image must not render');
 for (const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  assert.ok(!('about' in dict.maison), `story copy must be removed in ${locale}`);
  assert.ok(!('title' in dict.maison), `story headline must be removed in ${locale}`);
  assert.ok(!('subtitle' in dict.maison), `story subtitle must be removed in ${locale}`);
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  assert.ok(html.includes(`id="contact"`), `missing contact anchor in ${locale}`);
  assert.ok(html.includes(dict.maison.visitTitle), `missing contact heading in ${locale}`);
  assert.ok(html.includes(dict.maison.visitBody), `missing client contact copy in ${locale}`);
  assert.ok(html.includes(dict.maison.formTitle), `missing contact form in ${locale}`);
  assert.ok(!html.includes(dict.hero.title), `the story hero must be gone in ${locale}`);
 }
 const en=JSON.parse(fs.readFileSync(path.join(root,'lib/dictionaries/en.json'),'utf8'));
 const es=JSON.parse(fs.readFileSync(path.join(root,'lib/dictionaries/es.json'),'utf8'));
 assert.equal(en.nav.maison, 'Contact');
 assert.equal(es.nav.maison, 'Contacto');
 assert.equal(en.hero.cardMaison, 'Contact');
 assert.equal(es.hero.cardMaison, 'Contacto');
 assert.ok(en.maison.visitBody.includes('see us in person'));
 assert.ok(es.maison.visitBody.includes('visítanos en persona'));
 const images=fs.readFileSync(path.join(root,'lib/images.ts'),'utf8');
 assert.match(images,/MAISON_IMAGE = "\/media\/hero-poster\.jpg"/, 'the contact card must use a real studio image');
});
test('every supplied treatment photo is mapped and exists on disk', () => {
 const {getTreatments}=load(path.join(root,'lib/data.ts'));
 const {treatmentImage}=load(path.join(root,'lib/images.ts'));
 const broken=[];
 for(const t of getTreatments()){
  const src=treatmentImage(t.slug);
  if(src && src.startsWith('/')){
   if(!fs.existsSync(path.join(root,'public',src.slice(1)))) broken.push(`${t.slug}: ${src}`);
  }
 }
 assert.deepEqual(broken,[]);
 for(const slug of ['gold-facial','luxury-microdermabrasion-facial','waxing-brazilian','brightening-bikini','body-wrapping','body-sculpting-one-area','butt-hip-lifting-cupping','teeth-whitening','clear-confidence-acne-bootcamp','virtual-consultation']){
  const src=treatmentImage(slug);
  assert.ok(src && src.startsWith('/media/treatments/'), `${slug} must use a local treatment photo`);
 }
 const files=fs.readdirSync(path.join(root,'public/media/treatments')).filter((f)=>f.endsWith('.webp'));
 assert.equal(files.length,50,'expected all 50 supplied treatment photos');
});
test('the treatments menu groups every treatment under its category', () => {
 const {getTreatmentGroups,getTreatments}=load(path.join(root,'lib/data.ts'));
 const expected=getTreatments().map((t)=>t.slug).sort();
 for(const locale of ['en','es']){
  const groups=getTreatmentGroups(locale);
  assert.equal(groups.length,12,`expected 12 categories in ${locale}`);
  assert.deepEqual(groups.flatMap((g)=>g.treatments.map((t)=>t.slug)).sort(),expected,`menu must list every treatment in ${locale}`);
  for(const group of groups){
   assert.ok(group.label.length>0,`missing category label in ${locale}`);
   assert.ok(group.treatments.every((t)=>t.name.length>0),`missing treatment name in ${locale}`);
  }
 }
});
test('the treatments listing exposes every catalog entry and category',async()=>{
 const {getTreatments,treatmentCategoryLabels}=load(path.join(root,'lib/data.ts'));
 const Page=load(path.join(root,'app/[locale]/treatments/page.tsx')).default;
 for(const locale of ['en','es']) {
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  for(const t of getTreatments()) assert.ok(html.includes(`/${locale}/treatments/${t.slug}`),`missing ${t.slug} in ${locale}`);
  for(const label of Object.values(treatmentCategoryLabels)) assert.ok(html.includes(label[locale].replaceAll('&','&amp;')),`missing category ${label[locale]}`);
 }
});
test('the treatments listing offers search and category filters',async()=>{
 const {getTreatments,treatmentCategoryLabels}=load(path.join(root,'lib/data.ts'));
 const {TreatmentsBrowser}=load(path.join(root,'components/commerce/treatments-browser.tsx'));
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const groups=Object.entries(treatmentCategoryLabels).map(([key,label])=>({key,label:label[locale],intro:null}));
  const html=renderToStaticMarkup(React.createElement(TreatmentsBrowser,{treatments:getTreatments(),groups,locale,dict}));
  assert.match(html,/type="search"/,'the catalog must expose a search field');
  assert.ok(html.includes(dict.catalog.searchPlaceholder),`missing search placeholder in ${locale}`);
  assert.ok(html.includes(dict.catalog.filterLabel),`missing filter label in ${locale}`);
  assert.ok(html.includes(dict.catalog.all),`missing all-treatments chip in ${locale}`);
  for(const [key,label] of Object.entries(treatmentCategoryLabels)) {
   assert.ok(html.includes(`aria-pressed="false"`),'the chips must expose their pressed state');
   assert.ok(html.includes(label[locale].replaceAll('&','&amp;')),`missing ${key} chip in ${locale}`);
  }
  for(const t of getTreatments()) assert.ok(html.includes(`/${locale}/treatments/${t.slug}`),`missing ${t.slug} in ${locale}`);
 }
});
test('catalog search ignores accents and matches categories',()=>{
 const {getTreatments}=load(path.join(root,'lib/data.ts'));
 const {filterTreatments,normalizeSearch}=load(path.join(root,'lib/treatment-search.ts'));
 const treatments=getTreatments();
 assert.equal(normalizeSearch('  Microdermabrasión  '),'microdermabrasion');
 const es=filterTreatments(treatments,'microdermabrasion','es');
 assert.ok(es.some((t)=>t.slug==='luxury-microdermabrasion-facial'),'accent-insensitive search must find the Spanish name');
 const en=filterTreatments(treatments,'hydra','en');
 assert.ok(en.length>0,'searching hydra must return the HydraFacial treatments');
 const byLabel=filterTreatments(treatments,'programs','en',(cat)=>cat==='packages'?'Packages & Programs':'');
 assert.ok(byLabel.length>0,'searching a category label must return its treatments');
 assert.ok(byLabel.every((t)=>t.category==='packages'),'category matches must stay inside that category');
 assert.deepEqual(filterTreatments(treatments,'zzzx','en'),[],'an unknown word must return no treatment');
});
test('the memberships page exposes both tiers and prices in both languages',async()=>{
 const Page=load(path.join(root,'app/[locale]/memberships/page.tsx')).default;
 for(const locale of ['en','es']) {
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  for(const value of ['Essential Glow','Prestige VIP','$99','$199']) assert.ok(html.includes(value),`missing ${value} in ${locale}`);
  assert.ok(html.includes(`href="/${locale}/maison#contact"`),'membership enquiry must target the contact form');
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
