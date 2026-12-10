const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
function load(file) {
  const filename = path.resolve(__dirname, '..', file);
  const module = { exports: {} };
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  vm.runInThisContext(`(function(require,module,exports){${output}\n})`, { filename })(
    (id) => id.startsWith('.') ? load(path.relative(path.resolve(__dirname, '..'), path.resolve(path.dirname(filename), id + '.ts'))) : require(id), module, module.exports);
  return module.exports;
}
const data = load('lib/data.ts');
const expected = [
  ['body-sculpting-one-area',180,60,'body-sculpting',1],
  ['body-sculpting-one-area-4',620,null,'body-sculpting',4],
  ['body-sculpting-one-area-8',1200,null,'body-sculpting',8],
  ['body-sculpting-multiple-areas',250,90,'body-sculpting',1],
  ['body-sculpting-multiple-areas-4',850,90,'body-sculpting',4],
  ['body-sculpting-multiple-areas-8',1500,90,'body-sculpting',8],
  ['butt-hip-lifting-cupping',150,45,'body-sculpting',1],
  ['waxing-arms',40,30,'waxing'], ['waxing-full-back',65,30,'waxing'],
  ['waxing-chest',35,20,'waxing'], ['waxing-underarms',30,20,'waxing'],
  ['waxing-chin',15,15,'waxing'], ['waxing-full-face',60,30,'waxing'],
  ['waxing-eyebrows',20,30,'waxing'], ['waxing-full-legs',75,30,'waxing'],
  ['waxing-upper-lip',15,15,'waxing'], ['waxing-vaginal',150,45,'waxing'],
  ['waxing-brazilian',65,null,'waxing'], ['waxing-bikini',60,null,'waxing'],
  ['brow-lamination-shape-tint',140,60,'waxing'],
  ['brow-lamination-shape',100,45,'waxing'], ['brow-tint',35,30,'waxing'],
  ['brightening-underarms',150,45,'brightening'], ['brightening-knees',160,45,'brightening'],
  ['brightening-neck',150,45,'brightening'], ['brightening-inner-thighs',200,45,'brightening'],
  ['brightening-bikini',185,45,'brightening'], ['brightening-back',350,60,'brightening'],
  ['brightening-buttocks',320,45,'brightening'], ['virtual-consultation',null,30,'consultation'],
  ['ionic-foot-detox',60,45,'foot-detox',1], ['ionic-foot-detox-2',110,45,'foot-detox',2],
  ['teeth-whitening',150,45,'teeth-whitening'], ['ear-candling',50,30,'ear-candling'],
  ['body-wrapping',250,null,'body-wrapping'],
  ['celebration-glow-experience',300,null,'packages'],
  ['clear-confidence-acne-bootcamp',2500,null,'packages',10],
  ['radiance-renewal-pigment-program',2500,null,'packages',10],
  ['collagen-renewal-elite-4',1200,null,'packages',4],
  ['collagen-renewal-elite-6',1700,null,'packages',6],
  ['luxury-back-facial',185,45,'signature'],
];
test('all unambiguous document entries have exact prices, times, categories and sessions', () => {
  for (const [slug, price, durationMin, category, sessions] of expected) {
    const item = data.getTreatment(slug);
    assert.ok(item, `missing ${slug}`);
    assert.deepEqual([item.price,item.durationMin,item.category,item.sessions], [price,durationMin,category,sessions], slug);
    assert.equal(item.bookingOnly, true, slug);
    for (const field of ['name','tagline','description']) {
      assert.ok(item[field].en && item[field].es, `${slug} ${field}`);
      assert.notEqual(item[field].en, item[field].es, `${slug} ${field} must be translated`);
    }
    assert.ok(data.treatmentCategoryLabels[category]);
    if (sessions > 1 || category === 'packages') assert.equal(item.isPackage,true,slug);
  }
  assert.equal(data.treatments.length, 12 + expected.length);
  assert.equal(new Set(data.treatments.map(t => t.slug)).size, data.treatments.length);
  assert.equal(data.getTreatment('brightening-back').priceFrom, true);
  assert.equal(data.treatments.filter(t => /lamination/i.test(t.name.en) && /tint/i.test(t.name.en)).length,1);
  assert.equal(data.getTreatment('waxing-vaginal').price, 150);
  assert.equal(data.getTreatment('waxing-vaginal').durationMin, 45);
  assert.equal(data.getTreatment('ear-candling').price, 50);
  assert.equal(data.getTreatment('ear-candling').durationMin, 30);
  assert.match(data.getTreatment('ear-candling').description.en, /separate/i);
});
test('existing treatments remain byte-for-byte equivalent as data', () => {
  const { execFileSync } = require('node:child_process');
  const original = execFileSync('git',['show','076750f:lib/data.ts'], { cwd: path.resolve(__dirname,'..'), encoding:'utf8' });
  const compiled = ts.transpileModule(original,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
  const module = {exports:{}};
  vm.runInThisContext(`(function(exports){${compiled}\n})`)(module.exports);
  // Em dashes were intentionally replaced site-wide with commas/colons, so the
  // baseline is compared with its dashes normalised. Every other character must
  // still match exactly.
  const stripDash = (value) => {
    if (typeof value === 'string') return value.replace(/\s*\u2014\s*/g, ', ');
    if (Array.isArray(value)) return value.map(stripDash);
    if (value && typeof value === 'object')
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, stripDash(item)]));
    return value;
  };
  // Six pre-existing treatments were intentionally aligned to the prices and
  // durations published in Square on 2026-12-09. Every other field, and every
  // other treatment, must still match the original source.
  const squareAligned = {
    'silver-facial': { price: 125, durationMin: 45 },
    'diamond-facial': { price: 240, durationMin: 75 },
    'luxury-dermaplaning-treatment': { price: 185, durationMin: 60 },
    'pdrn-skin-regeneration': { price: 325, durationMin: 75 },
    'collagen-booster-treatment': { price: 250, durationMin: 75 },
    'signature-hydrafacial': { price: 180, durationMin: 30 },
  };
  for (const old of module.exports.treatments) {
    const expected = stripDash(old);
    if (squareAligned[old.slug]) Object.assign(expected, squareAligned[old.slug]);
    assert.deepEqual(data.getTreatment(old.slug), expected, old.slug);
  }
});
test('every Square-mapped site treatment mirrors the Square catalog snapshot', () => {
  const { SQUARE_SERVICES } = load('lib/square-catalog.ts');
  const mapped = SQUARE_SERVICES.filter((service) => service.siteSlug);
  assert.equal(mapped.length, 10, 'ten site treatments must be mapped to Square');
  for (const service of mapped) {
    const treatment = data.getTreatment(service.siteSlug);
    assert.ok(treatment, `missing site treatment for ${service.name}`);
    assert.deepEqual(
      [treatment.price, treatment.durationMin],
      [service.price, service.durationMin],
      `${service.siteSlug} must match Square ${service.name}`,
    );
  }
});
test('mapped treatments deep-link to their exact Square service', () => {
  delete process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL;
  const {
    SQUARE_SERVICES,
    DEFAULT_SQUARE_BOOKING_URL,
    squareServiceBookingUrl,
  } = load('lib/square-catalog.ts');
  for (const service of SQUARE_SERVICES.filter((item) => item.siteSlug)) {
    assert.equal(
      squareServiceBookingUrl(service.siteSlug),
      `${DEFAULT_SQUARE_BOOKING_URL}/${service.id}`,
      `${service.siteSlug} must open its own Square service`,
    );
  }
  assert.equal(
    squareServiceBookingUrl('waxing-vaginal'),
    null,
    'a treatment that is not in Square must not get a Square link',
  );
});
test('the Square import plan accounts for every site treatment exactly once', () => {
  const plan = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', 'docs/square-services-import.json'), 'utf8'),
  );
  assert.equal(plan.services.length, data.treatments.length);
  assert.deepEqual(
    plan.services.map((service) => service.siteSlug).sort(),
    data.treatments.map((treatment) => treatment.slug).sort(),
  );
  assert.equal(
    plan.counts.mapped + plan.counts.create + plan.counts.needsInfo,
    data.treatments.length,
  );
  for (const service of plan.services) {
    const treatment = data.getTreatment(service.siteSlug);
    assert.ok(treatment, `unknown treatment in import plan: ${service.siteSlug}`);
    assert.equal(service.siteName, treatment.name.en, service.siteSlug);
    assert.equal(service.price, treatment.price, service.siteSlug);
    assert.equal(service.durationMin, treatment.durationMin, service.siteSlug);
    if (service.action === 'create') {
      assert.notEqual(service.price, null, `${service.siteSlug} needs a fixed price`);
      assert.notEqual(service.durationMin, null, `${service.siteSlug} needs a duration`);
      assert.equal(service.isPackage, false, `${service.siteSlug} must not be a package`);
      assert.equal(service.sessions, 1, `${service.siteSlug} must be a single session`);
      assert.equal(service.priceFrom, false, `${service.siteSlug} must not be a starting price`);
    }
    if (service.action === 'mapped') {
      assert.deepEqual(
        [service.price, service.durationMin],
        [service.square.price, service.square.durationMin],
        `${service.siteSlug} must match its Square service`,
      );
    }
  }
});
test('program inclusions are explicitly conditional in both languages', () => {
  for (const slug of ['clear-confidence-acne-bootcamp','radiance-renewal-pigment-program','collagen-renewal-elite-4','collagen-renewal-elite-6']) {
    const item = data.getTreatment(slug);
    assert.ok(item,slug);
    assert.ok(item.includes.length > 0);
    for (const include of item.includes) {
      assert.match(include.en,/^May include:/);
      assert.match(include.es,/^Puede incluir:/);
    }
  }
});
test('program audiences and benefits from PATRICIA-2 are available in both languages', () => {
  for (const [slug, audienceCount, benefitCount] of [
    ['clear-confidence-acne-bootcamp', 6, 6],
    ['radiance-renewal-pigment-program', 5, 6],
    ['collagen-renewal-elite-4', 6, 6],
    ['collagen-renewal-elite-6', 6, 6],
    ['celebration-glow-experience', 1, 5],
    ['luxury-back-facial', 1, 0],
  ]) {
    const item = data.getTreatment(slug);
    assert.equal(item.bestFor?.length, audienceCount, `${slug} audiences`);
    assert.equal(item.benefits?.length ?? 0, benefitCount, `${slug} benefits`);
    for (const text of [...item.bestFor, ...(item.benefits ?? [])]) {
      assert.ok(text.en && text.es);
      assert.notEqual(text.en, text.es);
    }
  }
});
test('consultation preserves unknown price and exposes translated category', () => {
  const consultation = data.getTreatment('virtual-consultation');
  assert.ok(consultation, 'document consultation must be present');
  assert.equal(consultation.price, null);
  assert.equal(consultation.durationMin, 30);
  assert.equal(consultation.bookingOnly, true);
  assert.deepEqual(data.treatmentCategoryLabels.consultation, { en: 'Consultation', es: 'Consulta' });
});
