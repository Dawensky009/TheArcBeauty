/* eslint-disable @typescript-eslint/no-require-imports -- Node CJS test harness uses installed TypeScript without a build. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const cache = new Map();
function load(relative) {
  const file = path.resolve(root, relative);
  if (cache.has(file)) return cache.get(file).exports;
  const compiled = { exports: {} };
  cache.set(file, compiled);
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const localRequire = (name) => {
    if (name.startsWith('@/')) {
      const base = name.slice(2);
      const ext = ['.ts', '.tsx', '.json'].find(ext => fs.existsSync(path.join(root, base + ext)));
      return ext === '.json' ? require(path.join(root, base + ext)) : load(base + ext);
    }
    return require(name);
  };
  new Function('require', 'module', 'exports', code)(localRequire, compiled, compiled.exports);
  return compiled.exports;
}
function render(component, locale) { return renderToStaticMarkup(React.createElement(component, { locale })); }
test('membership cards show both complete tiers and shared restrictions, enquiry only', () => {
  const { Memberships } = load('components/sections/memberships.tsx');
  for (const locale of ['en', 'es']) {
    const html = render(Memberships, locale);
    for (const value of ['Essential Glow', 'Prestige VIP', '$99', '$199', '60', '10%', '15%', '$25', '$40', '$20', 'LED', '30', '2']) assert.ok(html.includes(value), `missing ${value} in ${locale}`);
    assert.match(html, new RegExp(`href="/${locale}/maison#contact"`));
    assert.match(html, locale === 'en' ? /Three-month minimum/ : /mínimo de tres meses/);
    assert.match(html, locale === 'en' ? /One unused monthly treatment/ : /Un tratamiento mensual no utilizado/);
    assert.match(html, locale === 'en' ? /cannot be combined/ : /no se pueden combinar/);
    assert.match(html, locale === 'en' ? /specialty treatments are excluded/ : /tratamientos especializados están excluidos/);
    assert.match(html, locale === 'en' ? /availability and eligibility/ : /disponibilidad e idoneidad/);
    assert.match(html, locale === 'en' ? /No subscription or payment/ : /No se activa ninguna suscripción ni se realiza ningún pago/);
    assert.doesNotMatch(html, /<form|<button|<input/);
  }
});
test('book and terms pages mount the shared policy and contain no unsourced terms', () => {
  for (const route of ['book', 'terms']) {
    const code = fs.readFileSync(path.join(root, `app/[locale]/${route}/page.tsx`), 'utf8');
    assert.match(code, /<BookingPolicy locale=\{locale\}/);
  }
  const terms = fs.readFileSync(path.join(root, 'app/[locale]/terms/page.tsx'), 'utf8');
  for (const text of ['Payments', 'Products', 'Gift cards', 'Pagos', 'Productos', 'Tarjetas regalo', 'unvalidated template', 'plantilla sin validar']) assert.ok(!terms.includes(text), `unsourced term present: ${text}`);
  assert.doesNotMatch(terms, /small deposit|pequeño depósito|applied to your final balance/);
});
test('booking policy renders client rules in both languages without collecting health data', () => {
  const { BookingPolicy } = load('components/commerce/booking-policy.tsx');
  for (const locale of ['en', 'es']) {
    const html = render(BookingPolicy, locale);
    for (const number of ['24', '100%', '10']) assert.ok(html.includes(number), `missing ${number} in ${locale}`);
    assert.match(html, locale === 'en' ? /may.*deposit/ : /pueden.*depósito/);
    assert.match(html, locale === 'en' ? /up to 100%/ : /hasta el 100%/);
    assert.match(html, locale === 'en' ? /completed services are non-refundable/ : /servicios completados no son reembolsables/);
    assert.doesNotMatch(html, /not collected on this website|no se recopila en este sitio web|results vary|los resultados varían/);
    assert.match(html, locale === 'en' ? /pregnancy/ : /embarazo/);
    assert.doesNotMatch(html, /<input|<textarea|<form/);
  }
});
