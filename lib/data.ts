import type { Localized } from "./utils";
import { patriciaTreatments } from "./patricia-treatments";

/* ------------------------------------------------------------------ *
 * Data layer: seeded from the existing site (the BRIEF).
 * Shapes mirror the intended Sanity schema so this can be swapped for
 * a live CMS client later without touching components.
 * ------------------------------------------------------------------ */

export type Tone =
  | "amber"
  | "sage"
  | "rose"
  | "espresso"
  | "ocean"
  | "plum"
  | "sand"
  | "noir";

export interface Product {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  price: number;
  compareAt?: number;
  category: "skincare" | "hair" | "body";
  ingredients: Localized[];
  tone: Tone;
  bestseller?: boolean;
  featured?: boolean;
}

export interface Treatment {
  slug: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
  price: number | null;
  durationMin: number | null;
  /** Upper bound when a service is listed as a range (e.g. 60–75 min). */
  durationMaxMin?: number | null;
  priceFrom?: boolean;
  sessions?: number;
  bookingOnly?: boolean;
  category: "signature" | "advanced" | "hydrafacial" | "body-sculpting" | "waxing" | "brightening" | "consultation" | "foot-detox" | "ear-candling" | "teeth-whitening" | "body-wrapping" | "packages" | "foot-wellness" | "mens-services";
  includes?: Localized[];
  bestFor?: Localized[];
  benefits?: Localized[];
  /** Suitability or safety note shown separately from the sales copy. */
  professionalNote?: Localized;
  depositPct?: number;
  tone: Tone;
  isPackage?: boolean;
  popular?: boolean;
}

export interface RatingSummary {
  rating: number;
  total: number;
  mapsUrl: string;
}

export interface Settings {
  name: string;
  tagline: Localized;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: { label: Localized; value: Localized }[];
  social: { facebook: string; instagram: string };
  mapsUrl: string;
  directionsUrl: string;
}

/* ----------------------------- Settings ---------------------------- */

const MAPS_CID = "https://maps.google.com/maps?cid=16562646255384912103";

export const settings: Settings = {
  name: "The Arc Beauty Services",
  tagline: {
    en: "Enhance your glow. Discover your beauty.",
    es: "Realza tu glow. Descubre tu belleza.",
  },
  address: "166 W Yamato Rd, Boca Raton, FL 33431",
  phone: "+1 561 577 5953",
  phoneHref: "tel:+15615775953",
  email: "hello@thearcbeautyservice.com",
  hours: [
    { label: { en: "Mon – Fri", es: "Lun – Vie" }, value: { en: "9:00 am – 6:00 pm", es: "9:00 – 18:00" } },
    { label: { en: "Saturday", es: "Sábado" }, value: { en: "10:00 am – 4:00 pm", es: "10:00 – 16:00" } },
    { label: { en: "Sunday", es: "Domingo" }, value: { en: "Closed", es: "Cerrado" } },
  ],
  social: {
    facebook: "https://www.facebook.com/110919815165809",
    instagram: "https://www.instagram.com/thearcbeautyservices/",
  },
  mapsUrl: MAPS_CID,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=166+W+Yamato+Rd+Boca+Raton+FL+33431",
};

export const ratingSummary: RatingSummary = {
  rating: 5.0,
  total: 34,
  mapsUrl: MAPS_CID,
};

/* ----------------------------- Products ---------------------------- */

export const products: Product[] = [
  {
    slug: "skin-stem-cell-plus-serum",
    name: { en: "Skin Stem Cell Plus Serum", es: "Sérum Stem Cell Plus" },
    tagline: { en: "Firmness, restored", es: "Firmeza restaurada" },
    description: {
      en: "A featherlight serum that floods skin with plant stem cells and vitamin C to firm, brighten and smooth the look of fine lines.",
      es: "Un sérum ultraligero que inunda la piel de células madre vegetales y vitamina C para reafirmar, iluminar y suavizar las líneas finas.",
    },
    price: 40,
    compareAt: 60,
    category: "skincare",
    ingredients: [
      { en: "Plant stem cells", es: "Células madre vegetales" },
      { en: "Vitamin C", es: "Vitamina C" },
      { en: "Peptides", es: "Péptidos" },
    ],
    tone: "amber",
    bestseller: true,
    featured: true,
  },
  {
    slug: "peppermint-toner-organic",
    name: { en: "Peppermint Toner · Organic", es: "Tónico de Menta · Orgánico" },
    tagline: { en: "Cool, clarified, calm", es: "Frescor que clarifica" },
    description: {
      en: "Certified-organic peppermint and witch hazel sweep away the day and refine pores, leaving skin balanced and quietly luminous.",
      es: "Menta orgánica certificada y hamamelis barren el día y afinan los poros, dejando la piel equilibrada y luminosa.",
    },
    price: 40,
    compareAt: 125,
    category: "skincare",
    ingredients: [
      { en: "Peppermint", es: "Menta" },
      { en: "Witch hazel", es: "Hamamelis" },
      { en: "Aloe", es: "Aloe" },
    ],
    tone: "sage",
    bestseller: true,
    featured: true,
  },
  {
    slug: "milk-facial-cleanser-8oz",
    name: { en: "Milk Facial Cleanser 8oz", es: "Limpiador Facial de Leche 8oz" },
    tagline: { en: "The gentle daily ritual", es: "El ritual diario suave" },
    description: {
      en: "A creamy milk cleanser that melts away makeup and impurities without stripping, leaving skin soft, supple and never tight.",
      es: "Un limpiador cremoso de leche que disuelve maquillaje e impurezas sin resecar: piel suave, flexible y nunca tirante.",
    },
    price: 40,
    compareAt: 100,
    category: "skincare",
    ingredients: [
      { en: "Milk proteins", es: "Proteínas de leche" },
      { en: "Oat", es: "Avena" },
      { en: "Glycerin", es: "Glicerina" },
    ],
    tone: "sand",
    bestseller: true,
    featured: true,
  },
  {
    slug: "dark-circle-eye-cream",
    name: { en: "Dark Circle Eye Cream", es: "Crema Contorno Antiojeras" },
    tagline: { en: "Bright eyes, awake", es: "Mirada despierta" },
    description: {
      en: "Caffeine and vitamin K target shadows and puffiness while peptides firm the delicate eye area for a rested, lifted look.",
      es: "Cafeína y vitamina K atenúan ojeras y bolsas mientras los péptidos reafirman el contorno para una mirada descansada.",
    },
    price: 40,
    compareAt: 70,
    category: "skincare",
    ingredients: [
      { en: "Caffeine", es: "Cafeína" },
      { en: "Vitamin K", es: "Vitamina K" },
      { en: "Peptides", es: "Péptidos" },
    ],
    tone: "rose",
    bestseller: true,
    featured: true,
  },
  {
    slug: "oil-be-gone-lemon-gel-mask-8oz",
    name: { en: "Oil Be Gone Lemon Gel Mask 8oz", es: "Mascarilla Gel Limón 8oz" },
    tagline: { en: "Shine, sorted", es: "Adiós a los brillos" },
    description: {
      en: "A cooling lemon and kaolin gel mask that absorbs excess oil and refines texture for a fresh, matte-luminous finish.",
      es: "Una mascarilla gel de limón y caolín que absorbe el exceso de grasa y afina la textura para un acabado fresco y mate-luminoso.",
    },
    price: 40,
    compareAt: 80,
    category: "skincare",
    ingredients: [
      { en: "Lemon", es: "Limón" },
      { en: "Kaolin clay", es: "Arcilla caolín" },
      { en: "Salicylic acid", es: "Ácido salicílico" },
    ],
    tone: "sage",
    featured: true,
  },
  {
    slug: "eye-complex-cream-4oz",
    name: { en: "Eye Complex Cream 4oz", es: "Crema Complejo de Ojos 4oz" },
    tagline: { en: "Hydration that holds", es: "Hidratación que perdura" },
    description: {
      en: "A cushioning complex of niacinamide and hyaluronic acid that plumps, hydrates and softens the eye contour around the clock.",
      es: "Un complejo de niacinamida y ácido hialurónico que rellena, hidrata y suaviza el contorno de ojos a toda hora.",
    },
    price: 40,
    compareAt: 75,
    category: "skincare",
    ingredients: [
      { en: "Niacinamide", es: "Niacinamida" },
      { en: "Hyaluronic acid", es: "Ácido hialurónico" },
      { en: "Shea", es: "Karité" },
    ],
    tone: "sand",
    featured: true,
  },
  {
    slug: "batana-hair-combo",
    name: { en: "Batana Hair Combo", es: "Combo Capilar Batana" },
    tagline: { en: "Roots to lengths", es: "De la raíz a las puntas" },
    description: {
      en: "A nourishing duo of raw batana and castor oils to strengthen strands, soothe the scalp and revive shine and density.",
      es: "Un dúo nutritivo de aceites de batana y ricino para fortalecer el cabello, calmar el cuero cabelludo y revivir brillo y densidad.",
    },
    price: 65,
    compareAt: 100,
    category: "hair",
    ingredients: [
      { en: "Batana oil", es: "Aceite de batana" },
      { en: "Castor oil", es: "Aceite de ricino" },
      { en: "Rosemary", es: "Romero" },
    ],
    tone: "espresso",
    featured: true,
  },
  {
    slug: "petalisse-body-oil",
    name: { en: "Petalisse Body Oil", es: "Aceite Corporal Petalisse" },
    tagline: { en: "A whisper of petals", es: "Un susurro de pétalos" },
    description: {
      en: "A silken body oil of rosehip, jojoba and petal extracts that sinks in fast, leaving skin glazed, soft and softly scented.",
      es: "Un aceite corporal sedoso de rosa mosqueta, jojoba y extractos de pétalos que se absorbe rápido y deja la piel glaseada y suave.",
    },
    price: 20,
    compareAt: 35,
    category: "body",
    ingredients: [
      { en: "Rosehip", es: "Rosa mosqueta" },
      { en: "Jojoba", es: "Jojoba" },
      { en: "Petal extracts", es: "Extractos de pétalos" },
    ],
    tone: "rose",
    featured: true,
  },
];

/* ---------------------------- Treatments --------------------------- */

/** EN-only helper: Patricia's service copy is English for now (ES mirrors EN
 *  until translated: loc() only falls back on null/undefined, so we duplicate). */
const bi = (t: string): Localized => ({ en: t, es: t });

export const treatmentCategoryLabels: Record<Treatment['category'], { en: string; es: string }> = {
  signature: { en: "Signature Facials", es: "Faciales Signature" },
  advanced: { en: "Advanced Facials", es: "Faciales avanzados" },
  hydrafacial: { en: "HydraFacial", es: "Tratamientos HydraFacial" },
  waxing: { en: "Professional Waxing Services", es: "Servicios profesionales de depilación" },
  brightening: { en: "Intimate Brightening Treatment", es: "Tratamiento iluminador íntimo" },
  "foot-detox": { en: "Foot Detox", es: "Detox de pies" },
  "teeth-whitening": { en: "Teeth Whitening", es: "Blanqueamiento dental" },
  "body-sculpting": { en: "Body Sculpting", es: "Modelado corporal" },
  "body-wrapping": { en: "Body Wrapping", es: "Envoltura corporal" },
  packages: { en: "Packages & Programs", es: "Paquetes y programas" },
  consultation: { en: "Consultation", es: "Consulta" },
  "ear-candling": { en: "Ear Candling", es: "Conos de cera para oídos" },
  // New services stay in English on the ES pages until Patricia supplies translations.
  "foot-wellness": { en: "Botanical Foot Wellness & Revitalization", es: "Botanical Foot Wellness & Revitalization" },
  "mens-services": { en: "Men's Services", es: "Men's Services" },
};

/* Optional one-line category taglines, shown above the category heading. */
export const treatmentCategoryTaglines: Partial<Record<Treatment['category'], Localized>> = {
  "foot-wellness": { en: "Holistic Care • Organic Herbs • Deep Hydration", es: "Holistic Care • Organic Herbs • Deep Hydration" },
};

/* Category introductions from PATRICIA-2.docx, translated. */
export const treatmentCategoryIntros: Partial<Record<Treatment['category'], Localized>> = {
  "body-sculpting": {
    en: "Enhance your natural curves with our non-invasive body sculpting treatment. This service combines ultrasonic cavitation, radio frequency (RF) and wood therapy to help improve skin firmness, reduce the appearance of cellulite, and contour target areas. A consultation is recommended to determine eligibility; a customized series may be recommended for optimal results. Start your body transformation journey today!",
    es: "Realza tus curvas naturales con nuestro tratamiento no invasivo de modelado corporal. Combina cavitación ultrasónica, radiofrecuencia (RF) y maderoterapia para ayudar a mejorar la firmeza de la piel, reducir la apariencia de la celulitis y contornear las zonas deseadas. Se recomienda una consulta para determinar la idoneidad; puede recomendarse una serie personalizada para obtener los mejores resultados. ¡Empieza hoy tu viaje de transformación corporal!",
  },
  waxing: {
    en: "Enjoy smooth, soft skin with our professional waxing services. We gently remove unwanted hair using quality products and techniques designed to minimize discomfort and irritation, leaving your skin feeling refreshed and beautifully smooth.",
    es: "Disfruta de una piel suave y cuidada con nuestros servicios profesionales de depilación. Retiramos el vello con delicadeza utilizando productos y técnicas de calidad pensados para minimizar las molestias y la irritación, dejando tu piel fresca y suavemente cuidada.",
  },
  brightening: {
    en: "Reveal smoother, more even-looking skin with our specialized Intimate Brightening Treatment. This gentle service helps improve the appearance of dark spots and discoloration caused by shaving, waxing, friction and irritation in delicate external areas. Each treatment is customized to your skin's needs, and multiple sessions may be recommended for optimal results.",
    es: "Revela una piel más suave y de tono más uniforme con nuestro Tratamiento iluminador íntimo. Este servicio suave ayuda a mejorar la apariencia de manchas y discromías causadas por el afeitado, la depilación, la fricción y la irritación en zonas externas delicadas. Cada tratamiento se personaliza según las necesidades de tu piel y pueden recomendarse varias sesiones para obtener los mejores resultados.",
  },
  packages: {
    en: "At The Arc Beauty Services, we believe healthy skin is achieved through consistency, not one-time treatments. Our corrective programs are designed to deliver progressive, long-term improvements using professional treatments, customized home care recommendations, and ongoing skin evaluations.",
    es: "En The Arc Beauty Services creemos que una piel sana se consigue con constancia, no con tratamientos aislados. Nuestros programas correctivos están diseñados para lograr mejoras progresivas y duraderas mediante tratamientos profesionales, recomendaciones personalizadas de cuidado en casa y evaluaciones continuas de la piel.",
  },
  "foot-wellness": {
    en: "Give your feet the attention they deserve. Our botanical wellness treatments combine freshly steeped organic herbs, soothing warmth, and nourishing skincare to refresh tired feet and restore softness.",
    es: "Give your feet the attention they deserve. Our botanical wellness treatments combine freshly steeped organic herbs, soothing warmth, and nourishing skincare to refresh tired feet and restore softness.",
  },
};

export const treatments: Treatment[] = [
  ...patriciaTreatments,
  /* ---------------- Signature Facial Collection ---------------- */
  {
    slug: "silver-facial",
    name: bi("Silver Facial"),
    tagline: bi("Your essential glow"),
    description: bi(
      "Perfect for maintaining healthy skin, our Silver Facial is a refreshing treatment that deeply cleanses, gently exfoliates, and replenishes hydration while improving your skin's natural glow. Customized for your skin type, it helps remove impurities, restore balance, and leave your complexion feeling soft, smooth, and refreshed.",
    ),
    price: 125,
    durationMin: 45,
    category: "signature",
    includes: [
      bi("Skin Analysis"),
      bi("Deep Cleansing"),
      bi("Gentle Exfoliation"),
      bi("Hydrating Products"),
      bi("Moisturizer & SPF"),
    ],
    bestFor: [bi("First-time clients and routine skin maintenance")],
    tone: "sand",
  },
  {
    slug: "gold-facial",
    name: bi("Gold Facial"),
    tagline: bi("A deeper cleanse"),
    description: bi(
      "Our Gold Facial is designed for clients seeking a deeper level of cleansing and skin renewal. This corrective treatment combines professional cleansing, exfoliation, extractions, a customized treatment mask, relaxing facial massage, and advanced modality therapy to improve skin health while restoring a brighter, healthier complexion.",
    ),
    price: 170,
    durationMin: 45,
    category: "signature",
    includes: [
      bi("Skin Analysis"),
      bi("Deep Cleansing"),
      bi("Professional Exfoliation"),
      bi("Extractions (if needed)"),
      bi("Customized Treatment Mask"),
      bi("Relaxing Facial Massage"),
      bi("Advanced Modality Therapy"),
      bi("Moisturizer & SPF"),
    ],
    bestFor: [bi("Congested, oily, combination, or dull skin")],
    tone: "amber",
    popular: true,
  },
  {
    slug: "diamond-facial",
    name: bi("Diamond Facial"),
    tagline: bi("Advanced correction"),
    description: bi(
      "Experience advanced corrective skincare with our Diamond Facial. This results-driven treatment combines deep cleansing, dermaplaning, enzyme or chemical exfoliation (when appropriate), extractions, LED light therapy, customized corrective serums, and a luxury hydration mask to improve texture, brighten the complexion, and reduce the appearance of fine lines, acne, and hyperpigmentation.",
    ),
    price: 240,
    durationMin: 75,
    category: "signature",
    includes: [
      bi("Comprehensive Skin Analysis"),
      bi("Deep Cleansing"),
      bi("Dermaplaning"),
      bi("Professional Exfoliation"),
      bi("Extractions"),
      bi("Corrective Treatment Mask"),
      bi("LED Light Therapy"),
      bi("Corrective Serums"),
      bi("Facial Massage"),
      bi("Moisturizer & SPF"),
    ],
    bestFor: [bi("Hyperpigmentation, acne-prone skin, uneven texture, and early signs of aging")],
    tone: "ocean",
    popular: true,
  },
  {
    slug: "platinum-facial",
    name: bi("Platinum Facial"),
    tagline: bi("The ultimate ritual"),
    description: bi(
      "Our Platinum Facial is the ultimate luxury corrective skincare experience. Designed for clients who want maximum results with complete relaxation, this premium treatment combines multiple advanced corrective techniques with intensive hydration and rejuvenation to restore healthier, firmer, and more radiant skin. Each Platinum Facial is fully customized using professional-grade products and advanced technologies based on your skin analysis.",
    ),
    price: 350,
    durationMin: 90,
    category: "signature",
    includes: [
      bi("Advanced Skin Analysis"),
      bi("Double Deep Cleanse"),
      bi("Dermaplaning"),
      bi("Professional Exfoliation"),
      bi("Extractions"),
      bi("Customized Corrective Peel (when appropriate)"),
      bi("LED Light Therapy"),
      bi("High Frequency or Ultrasonic Therapy"),
      bi("Intensive Hydration Mask"),
      bi("Luxury Facial, Neck & Shoulder Massage"),
      bi("Professional Corrective Serums"),
      bi("Moisturizer & SPF"),
    ],
    bestFor: [bi("Aging skin, hyperpigmentation, acne, dehydrated skin, uneven texture, and clients seeking the ultimate corrective experience")],
    tone: "plum",
  },

  /* ------------- Advanced Corrective Skincare ------------- */
  {
    slug: "luxury-microdermabrasion-facial",
    name: bi("Luxury Microdermabrasion Facial"),
    tagline: bi("Resurface & renew"),
    description: bi(
      "Reveal smoother, brighter, and healthier-looking skin with our Luxury Microdermabrasion Facial. This advanced resurfacing treatment uses diamond-tip microdermabrasion technology to gently remove dead skin cells, stimulate cellular renewal, and improve overall texture without downtime. Combined with professional corrective skincare, customized serums, and intensive hydration, it helps diminish the appearance of fine lines, acne scars, enlarged pores, and uneven pigmentation.",
    ),
    price: 185,
    durationMin: 60,
    category: "advanced",
    includes: [
      bi("Comprehensive Skin Analysis"),
      bi("Double Deep Cleanse"),
      bi("Diamond-Tip Microdermabrasion"),
      bi("Gentle Extractions (if needed)"),
      bi("Corrective Serum Infusion"),
      bi("Customized Hydration Mask"),
      bi("LED Light Therapy"),
      bi("Moisturizer & Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Fine lines and wrinkles"),
      bi("Sun damage"),
      bi("Hyperpigmentation"),
      bi("Acne scarring"),
      bi("Enlarged pores"),
      bi("Dull, uneven skin tone"),
    ],
    benefits: [
      bi("Smooths skin texture"),
      bi("Brightens complexion"),
      bi("Stimulates healthy cell turnover"),
      bi("Enhances product absorption"),
      bi("Promotes healthier, more youthful-looking skin"),
    ],
    tone: "sage",
  },
  {
    slug: "luxury-dermaplaning-treatment",
    name: bi("Luxury Dermaplaning Treatment"),
    tagline: bi("Instantly smooth"),
    description: bi(
      "Experience instantly smoother, softer, and more radiant skin with our Luxury Dermaplaning Treatment. Using a sterile surgical blade, this advanced exfoliation procedure safely removes dead skin cells and fine vellus hair (peach fuzz), revealing a fresh, luminous complexion. It enhances the penetration of professional skincare products and creates the perfect canvas for flawless makeup application.",
    ),
    price: 185,
    durationMin: 60,
    category: "advanced",
    includes: [
      bi("Comprehensive Skin Analysis"),
      bi("Double Deep Cleanse"),
      bi("Professional Dermaplaning"),
      bi("Customized Enzyme or Hydrating Treatment"),
      bi("Corrective Serum Application"),
      bi("Luxury Hydration Mask"),
      bi("LED Light Therapy"),
      bi("Moisturizer & Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Dry skin"),
      bi("Rough texture"),
      bi("Hyperpigmentation"),
      bi("Fine lines"),
      bi("Dull complexion"),
    ],
    benefits: [
      bi("Instantly smooths the skin"),
      bi("Improves skincare absorption"),
      bi("Brightens dull complexions"),
      bi("Softens the appearance of fine lines"),
      bi("Leaves skin silky, radiant, and refreshed"),
    ],
    tone: "rose",
  },
  {
    slug: "nanoneedling-skin-infusion",
    name: bi("NanoNeedling Skin Infusion Therapy"),
    tagline: bi("Deep serum infusion"),
    description: bi(
      "Our NanoNeedling Skin Infusion Therapy is an advanced, non-invasive treatment designed to deeply infuse professional corrective serums into the epidermis without needles penetrating the skin. This innovative technology enhances product absorption while improving hydration, elasticity, and overall radiance with no downtime. Each treatment is customized to address your unique skin concerns.",
    ),
    price: 295,
    durationMin: 75,
    category: "advanced",
    includes: [
      bi("Comprehensive Skin Consultation"),
      bi("Double Deep Cleanse"),
      bi("Gentle Enzyme Exfoliation"),
      bi("NanoNeedling Infusion Treatment"),
      bi("Professional Corrective Serum Cocktail"),
      bi("LED Light Therapy"),
      bi("Luxury Recovery Mask"),
      bi("Moisturizer & Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Dehydrated skin"),
      bi("Fine lines"),
      bi("Uneven skin tone"),
      bi("Early signs of aging"),
      bi("Sensitive skin"),
      bi("Dull complexion"),
    ],
    benefits: [
      bi("Boosts hydration"),
      bi("Improves skin texture"),
      bi("Enhances serum penetration"),
      bi("Increases skin luminosity"),
      bi("Supports collagen production with no downtime"),
    ],
    tone: "amber",
  },
  {
    slug: "pdrn-skin-regeneration",
    name: bi("PDRN Skin Regeneration Therapy"),
    tagline: bi("Next-generation regeneration"),
    description: bi(
      "Experience the next generation of skin rejuvenation with our PDRN Skin Regeneration Therapy. This advanced regenerative treatment utilizes Polydeoxyribonucleotide (PDRN), a powerful skin-repairing ingredient known for supporting tissue regeneration, collagen production, and skin recovery. Combined with advanced delivery techniques and professional corrective skincare, it helps restore healthier, firmer, and more radiant skin while improving the appearance of fine lines, acne scars, redness, and uneven tone.",
    ),
    price: 325,
    durationMin: 75,
    category: "advanced",
    includes: [
      bi("Comprehensive Skin Analysis"),
      bi("Double Deep Cleanse"),
      bi("Gentle Professional Exfoliation"),
      bi("Advanced PDRN Serum Infusion"),
      bi("Customized Corrective Booster"),
      bi("LED Light Therapy"),
      bi("Intensive Recovery Mask"),
      bi("Neck & Shoulder Relaxation Massage"),
      bi("Professional Barrier Repair Products"),
      bi("Moisturizer & Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Aging skin"),
      bi("Loss of firmness"),
      bi("Acne scars"),
      bi("Hyperpigmentation"),
      bi("Sensitive or compromised skin"),
      bi("Post-inflammatory redness"),
      bi("Dehydrated skin"),
    ],
    benefits: [
      bi("Supports natural skin regeneration"),
      bi("Stimulates collagen production"),
      bi("Improves elasticity and firmness"),
      bi("Accelerates skin recovery"),
      bi("Reduces the appearance of scars and fine lines"),
      bi("Restores a healthier, youthful glow"),
      bi("Strengthens the skin barrier for long-term health"),
    ],
    tone: "espresso",
    popular: true,
  },
  {
    slug: "collagen-booster-treatment",
    name: bi("Collagen Booster Treatment"),
    tagline: bi("Firm & rejuvenate"),
    description: bi(
      "Restore your skin's youthful strength and radiance with our Collagen Booster Treatment, an advanced corrective facial designed to stimulate collagen production, improve elasticity, and visibly rejuvenate the complexion. It combines professional exfoliation, targeted collagen-boosting technology, and concentrated regenerative serums for firmer, smoother skin. For optimal results we recommend a series of 4–6 treatments with a customized home regimen.",
    ),
    price: 250,
    durationMin: 75,
    category: "advanced",
    includes: [
      bi("Comprehensive Skin Analysis"),
      bi("Double Deep Cleanse"),
      bi("Professional Exfoliation"),
      bi("Collagen-Stimulating Treatment"),
      bi("Advanced Corrective Serum Infusion"),
      bi("Customized Firming & Hydration Mask"),
      bi("LED Light Therapy (when appropriate)"),
      bi("Neck & Shoulder Relaxation Massage"),
      bi("Barrier Repair Moisturizer"),
      bi("Broad-Spectrum SPF Protection"),
    ],
    bestFor: [
      bi("Fine lines and wrinkles"),
      bi("Loss of firmness and elasticity"),
      bi("Dehydrated skin"),
      bi("Dull or tired complexion"),
      bi("Uneven skin texture"),
      bi("Preventative anti-aging care"),
    ],
    benefits: [
      bi("Stimulates natural collagen production"),
      bi("Improves firmness and elasticity"),
      bi("Softens the appearance of fine lines and wrinkles"),
      bi("Enhances skin hydration and plumpness"),
      bi("Promotes smoother, healthier texture"),
      bi("Improves skin tone and radiance"),
      bi("Strengthens the skin's natural barrier"),
    ],
    tone: "rose",
    popular: true,
  },

  /* ---------------- HydraFacial Collection ---------------- */
  {
    slug: "signature-hydrafacial",
    name: bi("Signature HydraFacial"),
    tagline: bi("Hydrate & restore"),
    description: bi(
      "Refresh, hydrate, and restore your skin with our Signature HydraFacial, a multi-step treatment that deeply cleanses, exfoliates, extracts impurities, and infuses the skin with nourishing, antioxidant-rich serums. Using advanced vortex technology, this non-invasive treatment delivers immediate hydration while leaving your complexion smoother, brighter, and healthier. Suitable for all skin types with no downtime.",
    ),
    price: 180,
    durationMin: 30,
    category: "hydrafacial",
    includes: [
      bi("Personalized Skin Analysis"),
      bi("Deep Cleansing"),
      bi("Gentle Exfoliation"),
      bi("Painless Vortex Extractions"),
      bi("Hydrating Serum Infusion"),
      bi("Antioxidant & Peptide Protection"),
      bi("Moisturizer"),
      bi("Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Dry or dehydrated skin"),
      bi("Congested pores"),
      bi("Dull complexion"),
      bi("Oily and combination skin"),
      bi("Preventative skincare maintenance"),
    ],
    benefits: [
      bi("Deeply cleanses and hydrates the skin"),
      bi("Removes impurities and excess oil"),
      bi("Improves skin texture and tone"),
      bi("Refines the appearance of pores"),
      bi("Restores a healthy, radiant glow"),
      bi("Leaves skin instantly refreshed"),
    ],
    tone: "ocean",
    popular: true,
  },
  {
    slug: "custom-hydrafacial",
    name: bi("Custom HydraFacial"),
    tagline: bi("Tailored to your skin"),
    description: bi(
      "Our Custom HydraFacial is an elevated corrective treatment designed specifically for your skin's unique concerns. Following an in-depth analysis, your esthetician personalizes every step using targeted boosters and advanced technologies to address acne, hyperpigmentation, dehydration, sensitivity, fine lines, or loss of firmness, combining HydraFacial technology with professional corrective skincare for visible, long-lasting results.",
    ),
    price: 275,
    durationMin: 75,
    category: "hydrafacial",
    includes: [
      bi("Advanced Skin Consultation & Analysis"),
      bi("Deep Double Cleanse"),
      bi("Professional Exfoliation"),
      bi("HydraFacial Deep Cleanse & Extractions"),
      bi("Customized Corrective Booster"),
      bi("Targeted Serum Infusion"),
      bi("LED Light Therapy (when appropriate)"),
      bi("Customized Treatment Mask"),
      bi("Relaxing Face, Neck & Shoulder Massage"),
      bi("Barrier Repair Moisturizer"),
      bi("Broad-Spectrum SPF"),
    ],
    bestFor: [
      bi("Acne-prone skin"),
      bi("Hyperpigmentation"),
      bi("Fine lines and wrinkles"),
      bi("Dehydration"),
      bi("Sensitive skin"),
      bi("Uneven texture"),
      bi("Enlarged pores"),
    ],
    benefits: [
      bi("Personalized to your skin goals"),
      bi("Deeply hydrates and nourishes"),
      bi("Improves skin clarity and texture"),
      bi("Brightens uneven skin tone"),
      bi("Supports collagen production"),
      bi("Strengthens the skin barrier"),
      bi("Leaves skin glowing and balanced"),
    ],
    tone: "amber",
  },
  {
    slug: "back-hydrafacial",
    name: bi("Back HydraFacial"),
    tagline: bi("For a clear, smooth back"),
    description: bi(
      "Give your back the same level of professional care as your face with our Back HydraFacial. This advanced treatment deeply cleanses, exfoliates, extracts congested pores, and infuses the skin with hydrating and corrective serums to improve the appearance of acne, rough texture, dryness, and uneven tone. Ideal for back breakouts or preparing for vacations, weddings, and special occasions.",
    ),
    price: 250,
    durationMin: 60,
    category: "hydrafacial",
    includes: [
      bi("Skin Assessment"),
      bi("Double Deep Cleanse"),
      bi("Professional Exfoliation"),
      bi("HydraFacial Deep Extraction"),
      bi("Corrective Serum Infusion"),
      bi("Customized Treatment Mask"),
      bi("LED Light Therapy (when appropriate)"),
      bi("Hydrating Finishing Products"),
    ],
    bestFor: [
      bi("Back acne"),
      bi("Congested pores"),
      bi("Dry or rough skin"),
      bi("Hyperpigmentation"),
      bi("Keratosis pilaris"),
      bi("Uneven skin texture"),
    ],
    benefits: [
      bi("Deeply cleanses hard-to-reach areas"),
      bi("Removes impurities and excess oil"),
      bi("Helps reduce congestion and breakouts"),
      bi("Improves texture and smoothness"),
      bi("Restores hydration and radiance"),
      bi("Promotes clearer-looking skin"),
    ],
    tone: "espresso",
  },
];

/* -------------------------- Gift card data ------------------------- */

export const giftCardAmounts = [50, 100, 150, 250, 300, 500];

/* ----------------------------- Accessors --------------------------- */

export const getProducts = () => products;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getBestsellers = () => products.filter((p) => p.bestseller);
export const getFeaturedProducts = () => products.filter((p) => p.featured);

export const getTreatments = () => treatments;
export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
export const getPackages = () => treatments.filter((t) => t.isPackage);
export const getPopularTreatments = () => treatments.filter((t) => t.popular);

/** Lightweight treatment index for navigation: every category and its treatments. */
export function getTreatmentGroups(locale: "en" | "es") {
  return Object.entries(treatmentCategoryLabels)
    .map(([category, label]) => ({
      category,
      label: label[locale],
      treatments: treatments
        .filter((treatment) => treatment.category === category)
        .map((treatment) => ({
          slug: treatment.slug,
          name: treatment.name[locale],
        })),
    }))
    .filter((group) => group.treatments.length > 0);
}

export const getRatingSummary = () => ratingSummary;
export const getSettings = () => settings;
