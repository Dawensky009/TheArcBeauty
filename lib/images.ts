/* ------------------------------------------------------------------ *
 * Curated free imagery (Unsplash CDN) — placeholders for the client's
 * own HD photography. All IDs verified to return 200. Swap freely.
 * ------------------------------------------------------------------ */

function img(id: string, w = 1200): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

// Hero — full-bleed editorial image (Full HD). Black-woman beauty / self-care
// portrait in warm bronze tones (matches the palette). Unsplash, verified 200.
export const HERO_FULL = img("1618509682637-e4790939cf96", 1920);

// Hero — vivid, full-colour beauty slideshow (saturation-picked)
export const HERO_SLIDES: string[] = [
  img("1624819318229-f006595a4993", 1400), // bronzed glow close-up
  img("1699206791200-414d95e68450", 1400), // luminous skin, hand on chin
  img("1637851496668-9310c745c3dc", 1400), // dewy skin, lilac
  img("1627561037197-f41503b0a7d4", 1400), // fresh spa, cool blue
];
export const HERO_MAIN = HERO_SLIDES[0];

// Salon services showcase
export const SERVICE_IMAGES: Record<string, string> = {
  skincare: img("1648249969490-44f3052a3721"),
  facials: img("1570172619644-dfd03ed5d881"),
  body: img("1544843776-7c98a52e08a4"),
};

// Maison / about
export const MAISON_IMAGE = img("1600334129128-685c5582fd35");

// Founder — Patricia, owner. Warm professional portrait (Unsplash, verified 200).
// Founder portrait — Patricia Dumeus (local asset in /public)
export const FOUNDER_IMAGE = "/patricia.png";

/* ------------------------------------------------------------------ *
 * Real salon media (client-supplied, served from /public/media).
 * ------------------------------------------------------------------ */

// Hero — client's own footage (compressed for web) + poster frame.
export const HERO_VIDEO = "/media/hero.mp4";
export const HERO_POSTER = "/media/hero-poster.jpg";

// Happy clients — real photos + a testimonial clip.
export const HAPPY_IMAGES: string[] = [
  "/media/happy/1.jpg",
  "/media/happy/2.jpg",
  "/media/ba/after-1.jpg",
  "/media/happy/4.jpg",
];
export const HAPPY_VIDEO = "/media/happy/testimonial.mp4";

// Before / after — same client, matched angles.
export const BEFORE_AFTER: { before: string; after: string }[] = [
  { before: "/media/ba/before-1.jpg", after: "/media/ba/after-2.jpg" },
  { before: "/media/ba/before-2.jpg", after: "/media/ba/after-4.jpg" },
  { before: "/media/ba/before-3.jpg", after: "/media/ba/after-3.jpg" },
];

// Editorial gallery — real work from the studio.
export const GALLERY_IMAGES: string[] = [
  "/media/treatments/facial-1.png",
  "/media/treatments/ear-wax-1.jpg",
  "/media/happy/1.jpg",
  "/media/treatments/back-facial-2.jpg",
  "/media/treatments/ear-wax-2.jpg",
  "/media/treatments/back-facial-3.png",
  "/media/treatments/back-facial-1.jpg",
];

// Products — one image per slug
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

// Treatments — facial / spa imagery per slug
const TREATMENT_IMAGES: Record<string, string> = {
  // Signature Facial Collection
  "silver-facial": img("1544717304-a2db4a7b16ee"),
  "gold-facial": "/media/happy/4.jpg", // real result from the studio
  "diamond-facial": img("1552693673-1bf958298935"),
  "platinum-facial": img("1600334129128-685c5582fd35"),
  // Advanced Corrective Skincare
  "luxury-microdermabrasion-facial": img("1531299244174-d247dd4e5a66"),
  "luxury-dermaplaning-treatment": img("1616394584738-fc6e612e71b9"),
  "nanoneedling-skin-infusion": img("1646457417455-77a66a9fcf34"),
  "pdrn-skin-regeneration": img("1613876215075-276fd62c89a4"),
  "collagen-booster-treatment": img("1693004927824-f2623bbedc8b"),
  // HydraFacial Collection
  "signature-hydrafacial": "/media/treatments/facial-1.png", // real studio photo
  "custom-hydrafacial": img("1570172619644-dfd03ed5d881"),
  "back-hydrafacial": "/media/treatments/back-facial-2.jpg", // real studio photo
};

// Review avatars
const REVIEW_AVATARS: Record<string, string> = {
  "Kerrine Estime": img("1535485156230-020016c5b156", 160),
  "tamauri hopkins": img("1581182800629-7d90925ad072", 160),
  Stephanie: img("1627561037197-f41503b0a7d4", 160),
  "Daniela R.": img("1624819318229-f006595a4993", 160),
};

export function productImage(slug: string): string | undefined {
  return PRODUCT_IMAGES[slug];
}
export function treatmentImage(slug: string): string | undefined {
  return TREATMENT_IMAGES[slug];
}
export function reviewAvatar(author: string): string | undefined {
  return REVIEW_AVATARS[author];
}
