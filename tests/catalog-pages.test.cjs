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
  en: ['Where Advanced Skincare Meets Timeless Beauty', 'Explore treatments', 'Book your experience'],
  es: ['Donde el cuidado avanzado de la piel se une a la belleza atemporal', 'Explorar tratamientos', 'Reserva tu experiencia'],
 };
 for (const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(React.createElement(Hero,{locale,dict}));
  for (const text of expected[locale]) assert.ok(html.includes(text), `missing source headline/CTA: ${text}`);
  assert.ok(html.includes(dict.hero.values), `missing client values line in ${locale}`);
  assert.ok(!html.includes('THE ARC BEAUTY SERVICES'), 'the hero must not repeat the practice name as a kicker');
  // Both calls to action from the client's panel must be present. The hero now
  // promotes booking first, so this checks the destinations, not their order.
  assert.ok(html.includes(`href="/${locale}/treatments"`), 'missing treatments CTA');
  assert.ok(html.includes(`href="/${locale}/book"`), 'missing booking CTA');
  assert.ok(!html.includes(`href="/${locale}/shop"`), 'hero must not repeat the shop link');
  assert.ok(!html.includes(`href="/${locale}/maison"`), 'hero must not repeat the contact link');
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
test('the shop entry points are hidden from the menu, footer and homepage shelf', () => {
 const nav=fs.readFileSync(path.join(root,'components/layout/nav.tsx'),'utf8');
 const footer=fs.readFileSync(path.join(root,'components/layout/footer.tsx'),'utf8');
 const home=fs.readFileSync(path.join(root,'app/[locale]/page.tsx'),'utf8');
 assert.ok(!/\/shop/.test(nav), 'the menu must not link to the shop');
 assert.ok(!/ShoppingBag|useCart|setCartOpen|dict\.nav\.cart/.test(nav), 'the menu must not expose the cart');
 assert.ok(!/\/shop/.test(footer), 'the footer must not link to the shop');
 assert.ok(!/Bestsellers/.test(home), 'the homepage must not render the bestsellers shelf');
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
test('the booking page puts the Booksy hand-off before the full policy', () => {
 const code=fs.readFileSync(path.join(root,'app/[locale]/book/page.tsx'),'utf8');
 const embed=code.indexOf('<BookingEmbed');
 const policy=code.indexOf('<BookingPolicy');
 assert.ok(embed!==-1 && policy!==-1);
 assert.ok(embed<policy, 'the booking hand-off must come before the full policy');
});
test('the booking panel hands off to Booksy instead of embedding it', () => {
 const {BookingEmbed}=load(path.join(root,'components/commerce/booking-embed.tsx'));
 const code=fs.readFileSync(path.join(root,'components/commerce/booking-embed.tsx'),'utf8');
 const catalog=fs.readFileSync(path.join(root,'lib/booksy-catalog.ts'),'utf8');
 assert.ok(!/<iframe/.test(code), 'Booksy must not be embedded in an iframe');
 assert.match(code,/booksyBookingUrl\(locale\)/);
 assert.match(catalog,/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton/);
 assert.match(catalog,/do=open-widget&variantId=/);
 assert.match(code,/rel="noopener noreferrer"/);
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  for(const key of ['bookOnBooksy','bookOnBooksyBody','accountNote','continueToBooksy','secureNote','preferPhone','phoneOnlyTitle','phoneOnlyBody']) {
   assert.ok(dict.booking[key], `missing booking.${key} in ${locale}`);
  }
  assert.ok(!('bookOnSquare' in dict.booking), `stale Square booking copy in ${locale}`);
  const html=renderToStaticMarkup(React.createElement(BookingEmbed,{dict,locale}));
  assert.ok(html.includes(`https://booksy.com/${locale}-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget`), `missing Booksy booking URL in ${locale}`);
  assert.ok(html.includes('target="_blank"'), `Booksy must open in a new tab in ${locale}`);
  assert.ok(html.includes('rel="noopener noreferrer"'), `missing rel guard in ${locale}`);
  assert.ok(html.includes(dict.booking.continueToBooksy), `missing button label in ${locale}`);
  assert.ok(html.includes(dict.booking.accountNote), `missing Booksy account note in ${locale}`);
  assert.ok(html.includes(dict.booking.preferPhone), `missing phone alternative in ${locale}`);
  assert.ok(html.includes('href="tel:+15615775953"'), `missing phone link in ${locale}`);
  assert.ok(!/deposit|prepay|prepayment|depósito|pago por adelantado/i.test(html), `booking panel must not promise prepayment in ${locale}`);
  assert.ok(!html.includes('squareup.com'), `booking panel must not link to Square in ${locale}`);
 }
});
test('only treatments present in Booksy link to Booksy; the rest offer the phone', () => {
 const {BookingEmbed}=load(path.join(root,'components/commerce/booking-embed.tsx'));
 const {getTreatments,getSettings}=load(path.join(root,'lib/data.ts'));
 const {booksyServiceFor,booksyProfileUrl}=load(path.join(root,'lib/booksy-catalog.ts'));
 const escapeAttr=(url)=>url.replaceAll('&','&amp;');
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  for(const treatment of getTreatments()) {
   const html=renderToStaticMarkup(React.createElement(BookingEmbed,{dict,locale,treatmentSlug:treatment.slug}));
   const service=booksyServiceFor(treatment.slug);
   if(service) {
    const url=`${booksyProfileUrl(locale)}?do=open-widget&variantId=${service.variantId}#ba_s=jld_1`;
    assert.ok(html.includes(escapeAttr(url)), `${treatment.slug} must open its Booksy service in ${locale}`);
    assert.ok(!html.includes(dict.booking.phoneOnlyTitle), `${treatment.slug} must not show the phone fallback in ${locale}`);
   } else {
    assert.ok(!html.includes('booksy.com'), `${treatment.slug} must not link to Booksy in ${locale}`);
    assert.ok(html.includes(dict.booking.phoneOnlyTitle), `${treatment.slug} must offer the phone in ${locale}`);
    assert.ok(html.includes(dict.booking.phoneOnlyBody), `${treatment.slug} must explain the phone booking in ${locale}`);
    assert.ok(html.includes(getSettings().phone), `${treatment.slug} must show the phone number in ${locale}`);
   }
  }
 }
});
test('unmapped treatment pages do not promise Booksy above the phone fallback', async () => {
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 const {booksyServiceBookingUrl}=load(path.join(root,'lib/booksy-catalog.ts'));
 const escapeAttr=(url)=>url.replaceAll('&','&amp;');
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const mapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'gold-facial'})}));
  assert.ok(mapped.includes(dict.treatment.bookSubtitle), `mapped treatment must keep the Booksy subtitle in ${locale}`);
  assert.ok(mapped.includes(escapeAttr(booksyServiceBookingUrl('gold-facial',locale))), `mapped treatment must open its Booksy service in ${locale}`);
  const unmapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'waxing-brazilian'})}));
  assert.ok(!unmapped.includes(dict.treatment.bookSubtitle), `unmapped treatment must not promise Booksy in ${locale}`);
  assert.ok(unmapped.includes(dict.booking.phoneOnlyTitle), `unmapped treatment must offer the phone in ${locale}`);
  assert.ok(!unmapped.includes('booksy.com'), `unmapped treatment must not send the client to Booksy in ${locale}`);
 }
});
test('the treatment hero button opens Booksy directly for mapped services', async () => {
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 const {booksyServiceBookingUrl}=load(path.join(root,'lib/booksy-catalog.ts'));
 const escapeAttr=(url)=>url.replaceAll('&','&amp;');
 for(const locale of ['en','es']) {
  const url=booksyServiceBookingUrl('gold-facial',locale);
  assert.ok(url && url.includes(`https://booksy.com/${locale}-us/`), `gold-facial must have a ${locale} Booksy deep link`);
  const mapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'gold-facial'})}));
  assert.ok(mapped.includes(`href="${escapeAttr(url)}"`), `the hero button must open the Gold Facial Booksy service in ${locale}`);
  assert.ok(mapped.includes('target="_blank"'), `the Booksy deep link must open in a new tab in ${locale}`);
  const unmapped=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'waxing-brazilian'})}));
  assert.ok(unmapped.includes('href="#book"'), `a treatment outside Booksy must keep the on-page booking section in ${locale}`);
  assert.ok(!unmapped.includes('booksy.com'), `a treatment outside Booksy must not link to Booksy in ${locale}`);
 }
});
test('the booking page uses the public Booksy link in both languages', async () => {
 const Page=load(path.join(root,'app/[locale]/book/page.tsx')).default;
 const {booksyBookingUrl}=load(path.join(root,'lib/booksy-catalog.ts'));
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale})}));
  assert.ok(html.includes(dict.treatment.bookSubtitle), `the booking page must offer Booksy in ${locale}`);
  assert.ok(html.includes(booksyBookingUrl(locale)), `the booking page must link to the public Booksy profile in ${locale}`);
  assert.ok(!html.includes(dict.booking.unavailableTitle), `the booking page must not say booking is being prepared in ${locale}`);
  assert.ok(!html.includes('squareup.com'), `the booking page must not send clients to Square in ${locale}`);
 }
});
test('the Booksy snapshot maps the imported services plus Diamond and leaves blocked treatments unlinked', () => {
 const {BOOKSY_SERVICES,booksyServiceFor,booksyServiceBookingUrl}=load(path.join(root,'lib/booksy-catalog.ts'));
 const {getTreatments}=load(path.join(root,'lib/data.ts'));
 const slugs=getTreatments().map((t)=>t.slug);
 assert.equal(BOOKSY_SERVICES.length,48,'39 imported services, the existing Diamond facial, and the 8 foot, package and mens services added 2026-12-25');
 for(const service of BOOKSY_SERVICES) {
  assert.ok(slugs.includes(service.slug), `unknown site slug ${service.slug}`);
  assert.ok(service.serviceId>0 && service.variantId>0, `invalid Booksy ids for ${service.slug}`);
 }
 assert.equal(new Set(BOOKSY_SERVICES.map((s)=>s.slug)).size,48,'duplicate Booksy slug');
 assert.equal(new Set(BOOKSY_SERVICES.map((s)=>s.variantId)).size,48,'duplicate Booksy variant');
 for(const [slug,serviceId,variantId] of [
  ['botanical-foot-revival',13837422,23014453],
  ['arc-signature-foot-revitalization',13837458,23014492],
  ['head-to-toe-reset',13837459,23014493],
  ['sculpt-silky-ritual',13837486,23014522],
  ['beauty-brightness-duo',13837487,23014523],
  ['gentlemans-vip-skin-scalp-reset',13837488,23014524],
  ['beard-revival',13837490,23014526],
  ['crown-experience',13837513,23014549],
 ]) {
  const service=booksyServiceFor(slug);
  assert.ok(service,`${slug} must be mapped to Booksy`);
  assert.deepEqual([service.serviceId,service.variantId],[serviceId,variantId],`${slug} Booksy ids`);
 }
 assert.equal(booksyServiceBookingUrl('gold-facial','en'),'https://booksy.com/en-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget&variantId=22956233#ba_s=jld_1');
 assert.equal(booksyServiceBookingUrl('gold-facial','es'),'https://booksy.com/es-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget&variantId=22956233#ba_s=jld_1');
 assert.equal(booksyServiceBookingUrl('diamond-facial','en'),'https://booksy.com/en-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget&variantId=22895725#ba_s=jld_1');
 assert.equal(booksyServiceBookingUrl('waxing-brazilian','en'),null);
 for(const slug of [
  'body-sculpting-one-area-4','body-sculpting-one-area-8',
  'body-sculpting-multiple-areas-4','body-sculpting-multiple-areas-8',
  'waxing-brazilian','waxing-bikini','ionic-foot-detox-2','body-wrapping',
  'celebration-glow-experience','clear-confidence-acne-bootcamp',
  'radiance-renewal-pigment-program','collagen-renewal-elite-4','collagen-renewal-elite-6',
 ]) {
  assert.equal(booksyServiceFor(slug),undefined,`${slug} is blocked and must keep the phone fallback`);
 }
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
 assert.ok(en.maison.visitBody.includes('see us in person'));
 assert.ok(es.maison.visitBody.includes('visítanos en persona'));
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
  assert.equal(groups.length,14,`expected 14 categories in ${locale}`);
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
  for(const label of Object.values(treatmentCategoryLabels)) assert.ok(html.includes(label[locale].replaceAll('&','&amp;').replaceAll("'",'&#x27;')),`missing category ${label[locale]}`);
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
   assert.ok(html.includes(label[locale].replaceAll('&','&amp;').replaceAll("'",'&#x27;')),`missing ${key} chip in ${locale}`);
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
test('new foot, package and mens treatments render their details and Booksy link in both locales',async()=>{
 const Page=load(path.join(root,'app/[locale]/treatments/[slug]/page.tsx')).default;
 const {booksyServiceFor}=load(path.join(root,'lib/booksy-catalog.ts'));
 const escapeAttr=(url)=>url.replaceAll('&','&amp;');
 for(const locale of ['en','es']) {
  const dict=JSON.parse(fs.readFileSync(path.join(root,`lib/dictionaries/${locale}.json`),'utf8'));
  const beard=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'beard-revival'})}));
  assert.ok(beard.includes('60–75 min'),`Beard Revival range must show in ${locale}`);
  assert.ok(beard.includes('Beard &amp; Ingrown Hair Treatment'),`Beard Revival includes must show in ${locale}`);
  const beardChecksum=escapeAttr(`https://booksy.com/${locale}-us/1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton?do=open-widget&variantId=${booksyServiceFor('beard-revival').variantId}#ba_s=jld_1`);
  assert.ok(beard.includes(`href="${beardChecksum}"`),`Beard Revival must deep-link to Booksy in ${locale}`);
  const crown=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'crown-experience'})}));
  assert.ok(crown.includes(dict.treatment.professionalNote),`Crown must show the professional note heading in ${locale}`);
  assert.ok(crown.includes('This treatment is best for intact, non-inflamed skin.'),`Crown must show the professional note text in ${locale}`);
  assert.ok(crown.includes('Men and women experiencing dry or flaky scalp'),`Crown must show who it is ideal for in ${locale}`);
  assert.ok(crown.includes('Men&#x27;s Scalp Detox')||crown.includes("Men's Scalp Detox"),`Crown must show its inclusions in ${locale}`);
  const pkg=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'head-to-toe-reset'})}));
  assert.ok(pkg.includes(locale==='en'?'Packages &amp; Programs':'Paquetes y programas'),`Package eyebrow must show in ${locale}`);
  assert.ok(pkg.includes('$350'),`Package price must show in ${locale}`);
  assert.ok(pkg.includes('120 min'),`Package duration must show in ${locale}`);
  assert.ok(!pkg.includes('120 min /'),`Bundled packages are not multi-session programs in ${locale}`);
  const gent=renderToStaticMarkup(await Page({params:Promise.resolve({locale,slug:'gentlemans-vip-skin-scalp-reset'})}));
  assert.ok(!gent.includes(locale==='en'?'Packages &amp; Programs':'Paquetes y programas'),`Mens services must not be flagged as packages in ${locale}`);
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
