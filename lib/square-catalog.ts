/**
 * Square Appointments catalog snapshot, read from the public booking site
 * on 2026-12-09. Prices are USD cents, durations are seconds, both exactly
 * as Square stores them. `siteSlug` points at the page on this site that
 * must mirror the Square service. Keep this file in sync when Patricia
 * changes a service in Square.
 */

/**
 * Public Square booking page. This URL is public, the same link Square shows
 * to clients, so it is kept in code rather than treated as a secret. The
 * environment variable stays first so Patricia can point the site at a new
 * Square booking link without a code change.
 */
export const DEFAULT_SQUARE_BOOKING_URL =
  "https://book.squareup.com/appointments/ezfrmsggmr9a1z/location/LDWWEDG3VRVH3/services";

export function squareBookingUrl(): string {
  return process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL || DEFAULT_SQUARE_BOOKING_URL;
}

export interface SquareService {
  id: string;
  variationId: string;
  variationVersion: number;
  name: string;
  price: number;
  durationMin: number;
  categoryId: string | null;
  siteSlug: string | null;
}

export const SQUARE_SERVICES: SquareService[] = [
  {
    name: "TEEN FACIAL",
    id: "VSO5UXM6TZ3N3Y5EVX4QEEI3",
    variationId: "CWRQMU5MYHD5WDLIKS4LO7BR",
    variationVersion: 1783347716409,
    price: 80,
    durationMin: 45,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "HAIR BOOSTER TREATMENT",
    id: "GBISXKVKNO2HDN27DY4PIUN2",
    variationId: "C4UG52SL7MMAENKBVEFUIOUE",
    variationVersion: 1770572631186,
    price: 250,
    durationMin: 60,
    categoryId: "TMS47CZ2YT4XECTL6HCL4TQL",
    siteSlug: null,
  },
  {
    name: "QUICK WIG INSTALL SPECIAL",
    id: "OBGLEQZEF4ZIJ7INMGZODT4S",
    variationId: "T2R4F6EPQYNU2ELLGJMTLNJL",
    variationVersion: 1769701459222,
    price: 80,
    durationMin: 30,
    categoryId: null,
    siteSlug: null,
  },
  {
    name: "BRAIDS HOLIDAY SPECIAL",
    id: "C7T4GYLBJBGOQNLYFHWQEPF6",
    variationId: "MMRW23ZHKM6CV55O6DQSAFE4",
    variationVersion: 1769701277863,
    price: 100,
    durationMin: 30,
    categoryId: null,
    siteSlug: null,
  },
  {
    name: "BODY SCULPTING (Cavitation therapy)",
    id: "NJNP6YPQHTO3DSVNBHWJGYLT",
    variationId: "RTO43DEY3JAUE5SEAO5OBSSO",
    variationVersion: 1770483042346,
    price: 180,
    durationMin: 60,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: "body-sculpting-one-area",
  },
  {
    name: "BUTT LIFTING",
    id: "EOUNKVSERMQWGTSRR4SOTIC5",
    variationId: "3DXUA47TTBOEYMBYCSDB4HAB",
    variationVersion: 1770483205721,
    price: 150,
    durationMin: 45,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: "butt-hip-lifting-cupping",
  },
  {
    name: "FULL BODY DETOX",
    id: "F352ROT6KUMOTBTE2NFHEWG5",
    variationId: "QZM42OILPWDQE7FCDSNA2LXF",
    variationVersion: 1770483105385,
    price: 250,
    durationMin: 120,
    categoryId: "EMNUJNTDBFT6B4JKGKVQFG37",
    siteSlug: null,
  },
  {
    name: "HYDROFACIAL",
    id: "NQTUUTBSKDKAGKKUKUQWHWT4",
    variationId: "QWYJCI2PXBNTPPWRNCDCYR73",
    variationVersion: 1770569102739,
    price: 180,
    durationMin: 30,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "signature-hydrafacial",
  },
  {
    name: "FAT REDUCTION",
    id: "MJJPXYCFMXK44HGDJJDZQ72U",
    variationId: "FH2SNWPPCC5RELPWDKJTTT4X",
    variationVersion: 1770482814925,
    price: 180,
    durationMin: 30,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: null,
  },
  {
    name: "LOVE & RETREAT (Couple Package)",
    id: "WMFAF5KGRWOIZ46MDH2WZ64A",
    variationId: "JQNMFGVFCXNV6YHMEQAGVA7F",
    variationVersion: 1770587259300,
    price: 599.97,
    durationMin: 90,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "ACNE CHEMICAL PEEL",
    id: "S5NDWKUFOQUVJTCBV3VVPGKI",
    variationId: "UN6L7HTOV7G3CRTDYW2SWQGE",
    variationVersion: 1770644424476,
    price: 250,
    durationMin: 75,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "HYPERPIGMENTATION/MELASMA",
    id: "65HZQ7H4GGY5MK7TYKP5N4C7",
    variationId: "K43SK5N272FE4JQDOZOCDI4K",
    variationVersion: 1770569191492,
    price: 270,
    durationMin: 30,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "DERMAPLANNING",
    id: "X46A7TEYNLL5FOTJKGWQEOW4",
    variationId: "XQGDF2UB22SRBL2D7FI4SNXJ",
    variationVersion: 1770579105853,
    price: 185,
    durationMin: 60,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "luxury-dermaplaning-treatment",
  },
  {
    name: "SILVER FACIAL",
    id: "2GEUJFMRCFXJPKEXXACJWDN5",
    variationId: "H3THQ2LRN7KEJHYMYLRDPEB5",
    variationVersion: 1769701432842,
    price: 125,
    durationMin: 45,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "silver-facial",
  },
  {
    name: "EAR WAX REMOVAL/EAR CANDLING",
    id: "BRBP4EBALNVQSJM4MS4OSBTV",
    variationId: "ARTF73OVEL5INZHKE6FN2SND",
    variationVersion: 1770515172378,
    price: 50,
    durationMin: 30,
    categoryId: "CNQFCKSQEEJCJWVOYEKMHVSO",
    siteSlug: "ear-candling",
  },
  {
    name: "FAT DISSOLVE TREATMENTS (ARMS)",
    id: "45IVAQMBT2BRYYFFS2QZCDMC",
    variationId: "OH3QGBTSBUX5CMKOMPXJDJJS",
    variationVersion: 1769701489822,
    price: 200,
    durationMin: 75,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: null,
  },
  {
    name: "GOLD FACIAL",
    id: "YAXWEIDKYB54S5FWJWS4XXID",
    variationId: "2VH7QNL4ZJTLRHFPEZTOAVHA",
    variationVersion: 1770568843673,
    price: 170,
    durationMin: 45,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "gold-facial",
  },
  {
    name: "DIAMOND FACIAL",
    id: "JD5U45EUXJ24IAWR2Q574UN4",
    variationId: "OJUEXMWNVUUZQ37DYGTKM4RI",
    variationVersion: 1790642467274,
    price: 240,
    durationMin: 75,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "diamond-facial",
  },
  {
    name: "FACIAL NEEDLE FREE BOTOX",
    id: "BFW6DTDOUCSFSGFLKYCHO5VH",
    variationId: "45XKFFNYTJJBANH7GGQLDUCU",
    variationVersion: 1770572631186,
    price: 280,
    durationMin: 75,
    categoryId: null,
    siteSlug: null,
  },
  {
    name: "FAT DISSOLVE TREATMENTS (THIGHS)",
    id: "IYZFNBJ6F3FKCSVAOPR7LGIJ",
    variationId: "QZIZE6X66JNRQ7PGZNFAZTQ6",
    variationVersion: 1769701357700,
    price: 0,
    durationMin: 75,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: null,
  },
  {
    name: "ANTI AGING CHEMICAL PEEL SESSION",
    id: "7M5HLX6BFXUOVLADGZ6NYCQT",
    variationId: "3SXTGL2VWZBBHQAJGAMYZUI3",
    variationVersion: 1770568278897,
    price: 200,
    durationMin: 75,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "WOOD THERAPY",
    id: "6C7MHVVZJQ72LT6RLRQSMAFV",
    variationId: "NSQOUB47LEEKTUNVVGC33DWK",
    variationVersion: 1770644699922,
    price: 150,
    durationMin: 60,
    categoryId: "2DQQDNORA74DL6HTFPPEX5PP",
    siteSlug: null,
  },
  {
    name: "SKIN TAG REMOVAL (from $50 & up)",
    id: "BFBNABBE74WHNMJ57B7DU3AO",
    variationId: "ZRLKLLVFCGBLT6ANPPLLSO2G",
    variationVersion: 1770570179827,
    price: 50,
    durationMin: 30,
    categoryId: "TKMY56VLUDVJFBSATINLHBKZ",
    siteSlug: null,
  },
  {
    name: "COLLAGEN BOOSTER",
    id: "N6GUQKFADGGAHEVBENYS7GRI",
    variationId: "2HRZGLVL2CFQ3NKJ5TPOILQ3",
    variationVersion: 1770568382923,
    price: 250,
    durationMin: 75,
    categoryId: null,
    siteSlug: "collagen-booster-treatment",
  },
  {
    name: "SCULPLLA FILLER FACIAL",
    id: "SIN5W56I4Q47DZU6MATDYMEX",
    variationId: "ALNN7O3LMVSIP2XQVSKFHE6Z",
    variationVersion: 1790642467274,
    price: 220,
    durationMin: 75,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: null,
  },
  {
    name: "PDRN/SALMON DNA FACIAL",
    id: "TZZLLQKHXPKY35RJBYVIK35H",
    variationId: "7RGZNHR3Q3VRNXWQFXEA5NZJ",
    variationVersion: 1770572631186,
    price: 325,
    durationMin: 75,
    categoryId: "XH7SEBRNXMOHC7LNYOAB6S3D",
    siteSlug: "pdrn-skin-regeneration",
  },
];

export const squareServiceFor = (slug: string) =>
  SQUARE_SERVICES.find((service) => service.siteSlug === slug);

/**
 * Deep link that opens one service directly in Square, with the service
 * already selected, instead of the general catalog. Returns null when the
 * treatment has no Square service yet.
 */
export function squareServiceBookingUrl(slug: string): string | null {
  const service = squareServiceFor(slug);
  if (!service) return null;
  return `${squareBookingUrl().replace(/\/+$/, "")}/${service.id}`;
}
