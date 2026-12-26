const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const path = require('node:path');
const moduleObject = { exports: {} };
const source = fs.readFileSync(path.join(__dirname, '../lib/treatment-display.ts'), 'utf8');
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, { exports: moduleObject.exports, module: moduleObject, Intl });
const { treatmentPrice, treatmentDuration } = moduleObject.exports;
test('unknown service price is not displayed as free; minimum and package prices stay explicit', () => {
  assert.equal(treatmentPrice({ price: null, durationMin: 30 }, 'en'), 'Price on request');
  assert.equal(treatmentPrice({ price: null, durationMin: 30 }, 'es'), 'Precio a consultar');
  assert.equal(treatmentPrice({ price: 350, priceFrom: true, durationMin: 60 }, 'en'), 'From $350');
  assert.equal(treatmentPrice({ price: 620, durationMin: null, sessions: 4 }, 'en'), '$620 · 4 sessions');
  assert.equal(treatmentPrice({ price: 160, durationMin: 60 }, 'en'), '$160');
});
test('unknown duration is not invented and package duration is per session', () => {
  assert.equal(treatmentDuration({ price: 250, durationMin: null }, 'en'), 'Duration to confirm');
  assert.equal(treatmentDuration({ price: 850, durationMin: 90, sessions: 4 }, 'es'), '90 min / sesión');
  assert.equal(treatmentDuration({ price: 160, durationMin: 60 }, 'en'), '60 min');
});
test('a listed duration range shows both bounds and ignores an invalid upper bound', () => {
  assert.equal(treatmentDuration({ price: 195, durationMin: 60, durationMaxMin: 75 }, 'en'), '60–75 min');
  assert.equal(treatmentDuration({ price: 195, durationMin: 60, durationMaxMin: 75 }, 'es'), '60–75 min');
  assert.equal(treatmentDuration({ price: 195, durationMin: 60, durationMaxMin: 60 }, 'en'), '60 min');
  assert.equal(treatmentDuration({ price: 195, durationMin: 60, durationMaxMin: null }, 'en'), '60 min');
  assert.equal(treatmentDuration({ price: 195, durationMin: 60, durationMaxMin: 45 }, 'en'), '60 min');
});
