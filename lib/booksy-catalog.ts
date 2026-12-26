/**
 * Booksy catalog snapshot for booking hand-off.
 *
 * Source of truth: Booksy Biz account 1923370 (The Arc Beauty Services),
 * read on 2026-12-16 after importing the website catalog, and extended on
 * 2026-12-25 with the Botanical Foot Wellness & Revitalization, package and
 * Men's Services entries. The public profile
 * and widget are hosted by Booksy; this file only maps one website treatment
 * slug to the Booksy variant that the widget should open. Keep it in sync
 * when Patricia changes prices, durations or services in Booksy.
 *
 * `diamond-facial` is linked to the pre-existing Booksy service so clients can
 * book it, but the values still differ: the website shows $240 / 75 min while
 * Booksy shows $250 / 90 min. Do not change either side until Patricia
 * confirms which is current. Treatments missing from this map keep the phone
 * fallback on the site.
 */

export type BooksyLocale = "en" | "es";

const BOOKSY_PROFILE_PATH =
  "1923370_the-arc-beauty-services_wellness-day-spa_15945_boca-raton";

const BOOKSY_ORIGIN: Record<BooksyLocale, string> = {
  en: "https://booksy.com/en-us",
  es: "https://booksy.com/es-us",
};

export interface BooksyService {
  /** Treatment slug on this website. */
  slug: string;
  /** Service name as it appears in Booksy. */
  name: string;
  serviceId: number;
  variantId: number;
}

export const BOOKSY_SERVICES: BooksyService[] = [
  { slug: "waxing-vaginal", name: "Waxing · Vaginal", serviceId: 13785212, variantId: 22956351 },
  { slug: "ear-candling", name: "Ear Candling", serviceId: 13785189, variantId: 22956328 },
  { slug: "body-sculpting-one-area", name: "Body Sculpting · One Area", serviceId: 13785205, variantId: 22956344 },
  { slug: "body-sculpting-multiple-areas", name: "Body Sculpting · Multiple Areas", serviceId: 13785213, variantId: 22956352 },
  { slug: "butt-hip-lifting-cupping", name: "Butt & Hip Lifting or Cupping", serviceId: 13785206, variantId: 22956345 },
  { slug: "waxing-arms", name: "Waxing · Arms", serviceId: 13785214, variantId: 22956353 },
  { slug: "waxing-full-back", name: "Waxing · Full Back", serviceId: 13785215, variantId: 22956355 },
  { slug: "waxing-chest", name: "Waxing · Chest", serviceId: 13785216, variantId: 22956357 },
  { slug: "waxing-underarms", name: "Waxing · Underarms", serviceId: 13785217, variantId: 22956358 },
  { slug: "waxing-chin", name: "Waxing · Chin", serviceId: 13785219, variantId: 22956360 },
  { slug: "waxing-full-face", name: "Waxing · Full Face", serviceId: 13785221, variantId: 22956362 },
  { slug: "waxing-eyebrows", name: "Waxing · Eyebrows", serviceId: 13785222, variantId: 22956363 },
  { slug: "waxing-full-legs", name: "Waxing · Full Legs", serviceId: 13785223, variantId: 22956364 },
  { slug: "waxing-upper-lip", name: "Waxing · Upper Lip", serviceId: 13785224, variantId: 22956365 },
  { slug: "brow-lamination-shape-tint", name: "Brow Lamination, Shape & Tint", serviceId: 13785225, variantId: 22956366 },
  { slug: "brow-lamination-shape", name: "Brow Lamination & Shape", serviceId: 13785226, variantId: 22956367 },
  { slug: "brow-tint", name: "Brow Tint", serviceId: 13785227, variantId: 22956368 },
  { slug: "brightening-underarms", name: "Brightening · Underarms", serviceId: 13785228, variantId: 22956369 },
  { slug: "brightening-knees", name: "Brightening · Knees", serviceId: 13785229, variantId: 22956370 },
  { slug: "brightening-neck", name: "Brightening · Neck", serviceId: 13785230, variantId: 22956371 },
  { slug: "brightening-inner-thighs", name: "Brightening · Inner Thighs", serviceId: 13785231, variantId: 22956372 },
  { slug: "brightening-bikini", name: "Brightening · Bikini", serviceId: 13785232, variantId: 22956373 },
  { slug: "brightening-back", name: "Brightening · Back", serviceId: 13785066, variantId: 22956195 },
  { slug: "brightening-buttocks", name: "Brightening · Buttocks", serviceId: 13785233, variantId: 22956374 },
  { slug: "ionic-foot-detox", name: "Ionic Foot Detox · 1 Session", serviceId: 13785234, variantId: 22956375 },
  { slug: "teeth-whitening", name: "Teeth Whitening", serviceId: 13785235, variantId: 22956376 },
  { slug: "luxury-back-facial", name: "The ARC Luxury Back Facial", serviceId: 13785236, variantId: 22956377 },
  { slug: "virtual-consultation", name: "Virtual Consultation", serviceId: 13785101, variantId: 22956231 },
  { slug: "silver-facial", name: "Silver Facial", serviceId: 13785010, variantId: 22956123 },
  { slug: "gold-facial", name: "Gold Facial", serviceId: 13785102, variantId: 22956233 },
  { slug: "platinum-facial", name: "Platinum Facial", serviceId: 13785237, variantId: 22956378 },
  { slug: "luxury-microdermabrasion-facial", name: "Luxury Microdermabrasion Facial", serviceId: 13785238, variantId: 22956379 },
  { slug: "luxury-dermaplaning-treatment", name: "Luxury Dermaplaning Treatment", serviceId: 13785207, variantId: 22956346 },
  { slug: "nanoneedling-skin-infusion", name: "NanoNeedling Skin Infusion Therapy", serviceId: 13785239, variantId: 22956380 },
  { slug: "pdrn-skin-regeneration", name: "PDRN Skin Regeneration Therapy", serviceId: 13785209, variantId: 22956348 },
  { slug: "collagen-booster-treatment", name: "Collagen Booster Treatment", serviceId: 13785210, variantId: 22956349 },
  { slug: "signature-hydrafacial", name: "Signature HydraFacial", serviceId: 13785211, variantId: 22956350 },
  { slug: "custom-hydrafacial", name: "Custom HydraFacial", serviceId: 13785240, variantId: 22956381 },
  { slug: "back-hydrafacial", name: "Back HydraFacial", serviceId: 13785241, variantId: 22956382 },
  // Pre-existing Booksy service. Website price/duration still differ (see header).
  { slug: "diamond-facial", name: "Diamond facial", serviceId: 13731067, variantId: 22895725 },
  // Added to Booksy on 2026-12-25 (Botanical Foot Wellness & Revitalization,
  // Packages & Programs and Men's Services). Fixed site prices, $50 deposit,
  // staff Patricia. Beard Revival is 60–75 min on the site and 75 min in Booksy.
  { slug: "botanical-foot-revival", name: "Botanical Foot Revival", serviceId: 13837422, variantId: 23014453 },
  { slug: "arc-signature-foot-revitalization", name: "The Arc Signature Foot Revitalization", serviceId: 13837458, variantId: 23014492 },
  { slug: "head-to-toe-reset", name: "The Head-to-Toe Reset", serviceId: 13837459, variantId: 23014493 },
  { slug: "sculpt-silky-ritual", name: "The Sculpt & Silky Ritual", serviceId: 13837486, variantId: 23014522 },
  { slug: "beauty-brightness-duo", name: "The Beauty & Brightness Duo", serviceId: 13837487, variantId: 23014523 },
  { slug: "gentlemans-vip-skin-scalp-reset", name: "The Gentleman's VIP Skin & Scalp Reset", serviceId: 13837488, variantId: 23014524 },
  { slug: "beard-revival", name: "Beard Revival", serviceId: 13837490, variantId: 23014526 },
  { slug: "crown-experience", name: "The Crown Experience", serviceId: 13837513, variantId: 23014549 },
];

export const booksyServiceFor = (slug: string) =>
  BOOKSY_SERVICES.find((service) => service.slug === slug);

/** Public Booksy profile for the business, in the client's language. */
export function booksyProfileUrl(locale: BooksyLocale): string {
  return `${BOOKSY_ORIGIN[locale]}/${BOOKSY_PROFILE_PATH}`;
}

/**
 * Opens the general Booksy booking widget with the full imported catalog.
 * Used by /book and when no single treatment is preselected.
 */
export function booksyBookingUrl(locale: BooksyLocale): string {
  return `${booksyProfileUrl(locale)}?do=open-widget#ba_s=jld_1`;
}

/**
 * Deep link that opens one Booksy service in the widget. Returns null when
 * the treatment is not in Booksy yet, so the site can keep the phone fallback.
 */
export function booksyServiceBookingUrl(
  slug: string,
  locale: BooksyLocale,
): string | null {
  const service = booksyServiceFor(slug);
  if (!service) return null;
  return `${booksyProfileUrl(locale)}?do=open-widget&variantId=${service.variantId}#ba_s=jld_1`;
}
