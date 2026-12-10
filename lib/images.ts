/* ------------------------------------------------------------------ *
 * Imagery: client-supplied treatment photos from /public/media plus a
 * few remaining Unsplash placeholders. Swap placeholders when real
 * studio photos are available.
 * ------------------------------------------------------------------ */

function img(id: string, w = 1200): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

// Hero: full-bleed editorial image (Full HD). Black-woman beauty / self-care
// portrait in warm bronze tones (matches the palette). Unsplash, verified 200.
export const HERO_FULL = img("1618509682637-e4790939cf96", 1920);

// Hero: vivid, full-colour beauty slideshow (saturation-picked)
export const HERO_SLIDES: string[] = [
  img("1624819318229-f006595a4993", 1400), // bronzed glow close-up
  img("1699206791200-414d95e68450", 1400), // luminous skin, hand on chin
  img("1637851496668-9310c745c3dc", 1400), // dewy skin, lilac
  img("1627561037197-f41503b0a7d4", 1400), // fresh spa, cool blue
];
export const HERO_MAIN = HERO_SLIDES[0];

// Salon services showcase: client-supplied treatment photos
export const SERVICE_IMAGES: Record<string, string> = {
  skincare: "/media/treatments/pdrn-skin-regeneration.webp",
  facials: "/media/treatments/gold-facial.webp",
  body: "/media/treatments/facial-1.png",
};

// Maison / about: real studio interior from the client's footage
export const MAISON_IMAGE = "/media/hero-poster.jpg";

// Founder: Patricia, owner. Warm professional portrait (Unsplash, verified 200).
// Founder portrait: Patricia Dumeus (local asset in /public)
export const FOUNDER_IMAGE = "/patricia.png";

/* ------------------------------------------------------------------ *
 * Real salon media (client-supplied, served from /public/media).
 * ------------------------------------------------------------------ */

// Hero: client's own footage (compressed for web) + poster frame.
export const HERO_VIDEO = "/media/hero.mp4";
export const HERO_POSTER = "/media/hero-poster.jpg";

// Happy clients: real photos + a session still.
export const HAPPY_IMAGES: string[] = [
  "/media/happy/1.jpg",
  "/media/happy/2.jpg",
  "/media/ba/after-1.jpg",
  "/media/happy/4.jpg",
];
export const HAPPY_TESTIMONIAL = "/media/happy/testimonial.webp";

// Before / after: same client, matched angles.
export const BEFORE_AFTER: { before: string; after: string }[] = [
  { before: "/media/ba/before-1.jpg", after: "/media/ba/after-2.jpg" },
  { before: "/media/ba/before-2.jpg", after: "/media/ba/after-4.jpg" },
  { before: "/media/ba/before-3.jpg", after: "/media/ba/after-3.jpg" },
];

// Editorial gallery: real work from the studio.
export const GALLERY_IMAGES: string[] = [
  "/media/treatments/facial-1.png",
  "/media/treatments/ear-wax-1.jpg",
  "/media/happy/1.jpg",
  "/media/treatments/back-facial-2.jpg",
  "/media/treatments/ear-wax-2.jpg",
  "/media/treatments/back-facial-3.png",
  "/media/treatments/back-facial-1.jpg",
];

// Products: one image per slug
const PRODUCT_IMAGES: Record<string, string> = {
  "skin-stem-cell-plus-serum": img("1620916297397-a4a5402a3c6c", 800),
  "peppermint-toner-organic": img("1632452479455-e3d5e3159b63", 800),
  "milk-facial-cleanser-8oz": img("1633171036157-78d53387fdc0", 800),
  "dark-circle-eye-cream": img("1597931752949-98c74b5b159f", 800),
  "oil-be-gone-lemon-gel-mask-8oz": img("1599022484220-967921f2217c", 800),
  "eye-complex-cream-4oz": img("1631390179226-19682ca159de", 800),
  "batana-hair-combo": img("1605204350321-cfd0ac0702e1", 800),
  "petalisse-body-oil": img("1625457191941-9023e1fb14d4", 800),
};

// Treatments: one client-supplied photo per slug where available
const TREATMENT_IMAGES: Record<string, string> = {
  // Signature Facial Collection
  "silver-facial": "/media/treatments/silver-facial.webp",
  "gold-facial": "/media/treatments/gold-facial.webp",
  "diamond-facial": "/media/treatments/diamond-facial.webp",
  "platinum-facial": "/media/treatments/platinum-facial.webp",
  "luxury-back-facial": "/media/treatments/luxury-back-facial.webp",
  // Advanced Corrective Skincare
  "luxury-microdermabrasion-facial": "/media/treatments/luxury-microdermabrasion-facial.webp",
  "luxury-dermaplaning-treatment": "/media/treatments/luxury-dermaplaning-treatment.webp",
  "nanoneedling-skin-infusion": "/media/treatments/nanoneedling-skin-infusion.webp",
  "pdrn-skin-regeneration": "/media/treatments/pdrn-skin-regeneration.webp",
  "collagen-booster-treatment": "/media/treatments/collagen-booster-treatment.webp",
  // HydraFacial Collection
  "signature-hydrafacial": "/media/treatments/facial-1.png", // real studio photo
  "custom-hydrafacial": img("1570172619644-dfd03ed5d881"),
  "back-hydrafacial": "/media/treatments/back-facial-2.jpg", // real studio photo
  // Professional Waxing Services
  "waxing-vaginal": "/media/treatments/waxing-vaginal.webp",
  "waxing-arms": "/media/treatments/waxing-arms.webp",
  "waxing-full-back": "/media/treatments/waxing-full-back.webp",
  "waxing-chest": "/media/treatments/waxing-chest.webp",
  "waxing-underarms": "/media/treatments/waxing-underarms.webp",
  "waxing-chin": "/media/treatments/waxing-chin.webp",
  "waxing-full-face": "/media/treatments/waxing-full-face.webp",
  "waxing-eyebrows": "/media/treatments/waxing-eyebrows.webp",
  "waxing-full-legs": "/media/treatments/waxing-full-legs.webp",
  "waxing-upper-lip": "/media/treatments/waxing-upper-lip.webp",
  "waxing-brazilian": "/media/treatments/waxing-brazilian.webp",
  "waxing-bikini": "/media/treatments/waxing-bikini.webp",
  "brow-lamination-shape-tint": "/media/treatments/brow-lamination-shape-tint.webp",
  "brow-lamination-shape": "/media/treatments/brow-lamination-shape.webp",
  "brow-tint": "/media/treatments/brow-tint.webp",
  // Intimate Brightening Treatment
  "brightening-underarms": "/media/treatments/brightening-underarms.webp",
  "brightening-knees": "/media/treatments/brightening-knees.webp",
  "brightening-neck": "/media/treatments/brightening-neck.webp",
  "brightening-inner-thighs": "/media/treatments/brightening-inner-thighs.webp",
  "brightening-bikini": "/media/treatments/brightening-bikini.webp",
  "brightening-back": "/media/treatments/brightening-back.webp",
  "brightening-buttocks": "/media/treatments/brightening-buttocks.webp",
  // Body Sculpting
  "body-sculpting-one-area": "/media/treatments/body-sculpting-one-area.webp",
  "body-sculpting-one-area-4": "/media/treatments/body-sculpting-one-area-4.webp",
  "body-sculpting-one-area-8": "/media/treatments/body-sculpting-one-area-8.webp",
  "body-sculpting-multiple-areas": "/media/treatments/body-sculpting-multiple-areas.webp",
  "body-sculpting-multiple-areas-4": "/media/treatments/body-sculpting-multiple-areas-4.webp",
  "body-sculpting-multiple-areas-8": "/media/treatments/body-sculpting-multiple-areas-8.webp",
  "butt-hip-lifting-cupping": "/media/treatments/butt-hip-lifting-cupping.webp",
  // Body Wrapping
  "body-wrapping": "/media/treatments/body-wrapping.webp",
  // Ear Candling
  "ear-candling": "/media/treatments/ear-candling.webp",
  // Foot Detox
  "ionic-foot-detox": "/media/treatments/ionic-foot-detox.webp",
  "ionic-foot-detox-2": "/media/treatments/ionic-foot-detox-2.webp",
  // Teeth Whitening
  "teeth-whitening": "/media/treatments/teeth-whitening.webp",
  // Packages & Programs
  "celebration-glow-experience": "/media/treatments/celebration-glow-experience.webp",
  "clear-confidence-acne-bootcamp": "/media/treatments/clear-confidence-acne-bootcamp.webp",
  "radiance-renewal-pigment-program": "/media/treatments/radiance-renewal-pigment-program.webp",
  "collagen-renewal-elite-4": "/media/treatments/collagen-renewal-elite-4.webp",
  "collagen-renewal-elite-6": "/media/treatments/collagen-renewal-elite-6.webp",
  // Consultation
  "virtual-consultation": "/media/treatments/virtual-consultation.webp",
};

export function productImage(slug: string): string | undefined {
  return PRODUCT_IMAGES[slug];
}
export function treatmentImage(slug: string): string | undefined {
  return TREATMENT_IMAGES[slug];
}
