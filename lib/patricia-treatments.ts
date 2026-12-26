import type { Treatment } from "./data";

const text = (en: string, es: string) => ({ en, es });
// Audiences and intended benefits from PATRICIA-2.docx, not guarantees of results.
const collagenDetails = {
  bestFor: [
    text("Fine lines", "Líneas finas"), text("Loss of firmness", "Pérdida de firmeza"),
    text("Dehydrated skin", "Piel deshidratada"), text("Dull complexion", "Tez apagada"),
    text("Preventative aging care", "Cuidado preventivo del envejecimiento"), text("Uneven skin texture", "Textura irregular de la piel"),
  ],
  benefits: [
    text("Supports natural collagen production", "Apoya la producción natural de colágeno"),
    text("Helps improve skin elasticity", "Ayuda a mejorar la elasticidad de la piel"),
    text("Softens the appearance of fine lines", "Suaviza la apariencia de las líneas finas"),
    text("Helps restore hydration", "Ayuda a restaurar la hidratación"),
    text("Helps enhance skin firmness", "Ayuda a mejorar la firmeza de la piel"),
    text("Promotes smoother, healthier-looking, more radiant skin", "Favorece una piel más suave, luminosa y de aspecto saludable"),
  ],
};
const programDetails: Partial<Record<string, Pick<Treatment, "bestFor" | "benefits">>> = {
  "clear-confidence-acne-bootcamp": {
    bestFor: [
      text("Active acne", "Acné activo"), text("Congested pores", "Poros congestionados"),
      text("Acne scars", "Cicatrices de acné"), text("Oily skin", "Piel grasa"),
      text("Hormonal acne", "Acné hormonal"), text("Post-inflammatory pigmentation", "Pigmentación postinflamatoria"),
    ],
    benefits: [
      text("Helps reduce acne breakouts", "Ayuda a reducir los brotes de acné"),
      text("Helps improve overall skin clarity", "Ayuda a mejorar el aspecto general de la piel"),
      text("Helps reduce congestion", "Ayuda a reducir la congestión"),
      text("Helps improve skin texture", "Ayuda a mejorar la textura de la piel"),
      text("Supports a healthier skin barrier", "Apoya una barrera cutánea más saludable"),
      text("Encourages long-term skin maintenance", "Fomenta el mantenimiento de la piel a largo plazo"),
    ],
  },
  "radiance-renewal-pigment-program": {
    bestFor: [
      text("Melasma", "Manchas de melasma"), text("Hyperpigmentation", "Hiperpigmentación"),
      text("Sun damage", "Daño solar"), text("Acne discoloration", "Manchas de acné"),
      text("Uneven skin tone", "Tono desigual de la piel"),
    ],
    benefits: [
      text("Helps brighten uneven pigmentation", "Ayuda a iluminar la pigmentación desigual"),
      text("Helps improve skin clarity", "Ayuda a mejorar el aspecto de la piel"),
      text("Encourages healthy skin renewal", "Favorece la renovación saludable de la piel"),
      text("Helps restore skin hydration", "Ayuda a restaurar la hidratación de la piel"),
      text("Supports long-term pigment management", "Apoya el cuidado de la pigmentación a largo plazo"),
      text("Promotes a healthier-looking, more radiant complexion", "Favorece una tez más luminosa y de aspecto saludable"),
    ],
  },
  "collagen-renewal-elite-4": collagenDetails,
  "collagen-renewal-elite-6": collagenDetails,
  "celebration-glow-experience": {
    bestFor: [text("Birthdays, anniversaries, Mother's Day, graduation, weddings, vacations and special occasions", "Cumpleaños, aniversarios, Día de la Madre, graduaciones, bodas, vacaciones y ocasiones especiales")],
    benefits: [
      text("Deeply cleanses and hydrates the skin", "Limpia e hidrata profundamente la piel"),
      text("Helps relieve back congestion and dryness", "Ayuda a aliviar la congestión y sequedad de la espalda"),
      text("Promotes relaxation and stress relief", "Favorece la relajación y el alivio del estrés"),
      text("Leaves skin feeling smooth, radiant and refreshed", "Deja la piel suave, luminosa y fresca"),
      text("Perfect before birthdays, weddings, vacations or special events", "Perfecto antes de cumpleaños, bodas, vacaciones o eventos especiales"),
    ],
  },
  "luxury-back-facial": {
    bestFor: [text("Men and women with back breakouts, congestion, dryness or rough skin", "Hombres y mujeres con brotes en la espalda, congestión, sequedad o piel áspera")],
  },
};
type ServiceExtra = Partial<
  Pick<
    Treatment,
    | "sessions"
    | "isPackage"
    | "priceFrom"
    | "includes"
    | "tagline"
    | "durationMaxMin"
    | "bestFor"
    | "professionalNote"
  >
>;
const service = (
  slug: string, nameEn: string, nameEs: string, price: number | null,
  durationMin: number | null, category: Treatment["category"],
  descriptionEn: string, descriptionEs: string,
  extra: ServiceExtra = {},
): Treatment => ({
  slug, name: text(nameEn, nameEs), tagline: text(nameEn, nameEs),
  description: text(descriptionEn, descriptionEs), price, durationMin,
  category, tone: "sand", bookingOnly: true, ...programDetails[slug], ...extra,
});
const sculptEn = "Body contouring with radio frequency, ultrasonic cavitation and wood therapy. A consultation is recommended to assess suitability; results vary.";
const sculptEs = "Modelado corporal con radiofrecuencia, cavitación ultrasónica y maderoterapia. Se recomienda una consulta para valorar la idoneidad; los resultados varían.";
const possible = (items: [string, string][]) => items.map(([en, es]) => text(`May include: ${en}`, `Puede incluir: ${es}`));
const collagenIncludes = possible([
  ["Comprehensive skin analysis", "Análisis completo de la piel"],
  ["Collagen Booster Treatment", "Tratamiento potenciador de colágeno"],
  ["Advanced corrective serums", "Sueros de cuidado avanzado"],
  ["LED light therapy", "Terapia de luz LED"],
  ["Professional hydration therapy", "Hidratación profesional"],
  ["Customized firming mask", "Mascarilla reafirmante personalizada"],
  ["Barrier repair care", "Cuidado de la barrera cutánea"],
  ["Personalized home-care recommendations", "Recomendaciones de cuidado en casa"],
]);

/** Source: PATRICIA-2.docx. Unknown amounts/times are deliberately null.
 * Services stay booking-only until their Square mapping or catalog entry is verified. */
export const patriciaTreatments: Treatment[] = [
  service("waxing-vaginal", "Waxing · Vaginal", "Depilación · Vaginal", 150, 45, "waxing", "Professional hair removal for the vaginal area, with attention to skin comfort. Brazilian and Bikini are listed separately.", "Depilación profesional de la zona vaginal, con atención a la comodidad de la piel. Brasileña y Bikini se ofrecen por separado."),
  service("ear-candling", "Ear Candling", "Conos de cera para oídos", 50, 30, "ear-candling", "An ear candling service. Contact us to confirm suitability and appointment details. This is separate from the professional ear wax removal included in the Celebration Glow Experience.", "Un servicio de conos de cera para oídos. Contáctanos para confirmar la idoneidad y los detalles de la cita. Es distinto de la eliminación profesional de cerumen incluida en la Experiencia de luminosidad para celebraciones."),
  service("body-sculpting-one-area", "Body Sculpting · One Area", "Modelado corporal · Una zona", 180, 60, "body-sculpting", sculptEn, sculptEs, { sessions: 1 }),
  // The document gives no duration for the single-area series; do not infer it.
  service("body-sculpting-one-area-4", "Body Sculpting · One Area · 4 Sessions", "Modelado corporal · Una zona · 4 sesiones", 620, null, "body-sculpting", sculptEn, sculptEs, { sessions: 4, isPackage: true }),
  service("body-sculpting-one-area-8", "Body Sculpting · One Area · 8 Sessions", "Modelado corporal · Una zona · 8 sesiones", 1200, null, "body-sculpting", sculptEn, sculptEs, { sessions: 8, isPackage: true }),
  service("body-sculpting-multiple-areas", "Body Sculpting · Multiple Areas", "Modelado corporal · Varias zonas", 250, 90, "body-sculpting", sculptEn, sculptEs, { sessions: 1 }),
  service("body-sculpting-multiple-areas-4", "Body Sculpting · Multiple Areas · 4 Sessions", "Modelado corporal · Varias zonas · 4 sesiones", 850, 90, "body-sculpting", `${sculptEn} Listed duration: 90 minutes per session.`, `${sculptEs} Duración indicada: 90 minutos por sesión.`, { sessions: 4, isPackage: true }),
  service("body-sculpting-multiple-areas-8", "Body Sculpting · Multiple Areas · 8 Sessions", "Modelado corporal · Varias zonas · 8 sesiones", 1500, 90, "body-sculpting", `${sculptEn} Listed duration: 90 minutes per session.`, `${sculptEs} Duración indicada: 90 minutos por sesión.`, { sessions: 8, isPackage: true }),
  service("butt-hip-lifting-cupping", "Butt & Hip Lifting or Cupping", "Modelado de glúteos y caderas o ventosas", 150, 45, "body-sculpting", "A session focused on the buttocks and hips. Discuss the technique and suitability when booking.", "Una sesión enfocada en glúteos y caderas. Consulta la técnica y su idoneidad al reservar.", { sessions: 1 }),
  ...([
    ["arms", "Arms", "Brazos", 40, 30],
    ["full-back", "Full Back", "Espalda completa", 65, 30],
    ["chest", "Chest", "Pecho", 35, 20],
    ["underarms", "Underarms", "Axilas", 30, 20],
    ["chin", "Chin", "Mentón", 15, 15],
    ["full-face", "Full Face", "Rostro completo", 60, 30],
    ["eyebrows", "Eyebrows", "Cejas", 20, 30],
    ["full-legs", "Full Legs", "Piernas completas", 75, 30],
    ["upper-lip", "Upper Lip", "Labio superior", 15, 15],
    // PATRICIA-2 lists Vaginal $150 / 45 min separately from these corrections.
    // It does not say Brazilian replaces it. Hold the ambiguous offer pending
    // client confirmation; preserve both source entries in docs/patricia-integration.md.
    // Brazilian and Bikini have explicit prices but no durations.
    ["brazilian", "Brazilian", "Brasileña", 65, null],
    ["bikini", "Bikini", "Zona del bikini", 60, null],
  ] satisfies [string, string, string, number, number | null][]).map(([slug, en, es, price, minutes]) =>
    service(`waxing-${slug}`, `Waxing · ${en}`, `Depilación · ${es}`, price, minutes, "waxing", `Professional hair removal for ${en.toLowerCase()}, with attention to skin comfort.`, `Depilación profesional de ${es.toLowerCase()}, con atención a la comodidad de la piel.`)),
  service("brow-lamination-shape-tint", "Brow Lamination, Shape & Tint", "Laminado, diseño y tinte de cejas", 140, 60, "waxing", "Smooth and shape brow hairs with lamination and customized tint for a groomed appearance.", "Alisa y da forma al vello de las cejas con laminado y tinte personalizado para un aspecto cuidado."),
  service("brow-lamination-shape", "Brow Lamination & Shape", "Laminado y diseño de cejas", 100, 45, "waxing", "Lamination and shaping to groom and define your natural brows.", "Laminado y diseño para cuidar y definir tus cejas naturales."),
  service("brow-tint", "Brow Tint", "Tinte de cejas", 35, 30, "waxing", "Customized brow color for a more defined appearance.", "Color personalizado para unas cejas de aspecto más definido."),
  ...([
    ["underarms", "Underarms", "Axilas", 150, 45],
    ["knees", "Knees", "Rodillas", 160, 45],
    ["neck", "Neck", "Cuello", 150, 45],
    ["inner-thighs", "Inner Thighs", "Cara interna de los muslos", 200, 45],
    ["bikini", "Bikini", "Zona del bikini", 185, 45],
    ["back", "Back", "Espalda", 350, 60],
    ["buttocks", "Buttocks", "Glúteos", 320, 45],
  ] satisfies [string, string, string, number, number][]).map(([slug, en, es, price, minutes]) =>
    service(`brightening-${slug}`, `Brightening · ${en}`, `Tratamiento iluminador · ${es}`, price, minutes, "brightening", `Customized external skin care for ${en.toLowerCase()}, focused on the appearance of uneven tone. Multiple sessions may be recommended. Results vary.${slug === "back" ? " Prices start at $350; confirm your quote when booking." : ""}`, `Cuidado personalizado de la piel externa de ${es.toLowerCase()}, enfocado en el aspecto del tono desigual. Pueden recomendarse varias sesiones. Los resultados varían.${slug === "back" ? " Precios desde $350; confirma tu presupuesto al reservar." : ""}`, slug === "back" ? { priceFrom: true } : {})),
  service("ionic-foot-detox", "Ionic Foot Detox · 1 Session", "Baño iónico de pies · 1 sesión", 60, 45, "foot-detox", "An ionic foot-bath session for relaxation. This service is not a medical detoxification treatment.", "Una sesión de baño iónico de pies para relajarte. No es un tratamiento médico de desintoxicación.", { sessions: 1 }),
  service("ionic-foot-detox-2", "Ionic Foot Detox · 2 Sessions", "Baño iónico de pies · 2 sesiones", 110, 45, "foot-detox", "Two ionic foot-bath sessions for relaxation, listed at 45 minutes per session. Not a medical detoxification treatment.", "Dos sesiones de baño iónico de pies para relajarte, de 45 minutos por sesión. No es un tratamiento médico de desintoxicación.", { sessions: 2, isPackage: true }),
  service("teeth-whitening", "Teeth Whitening", "Blanqueamiento dental", 150, 45, "teeth-whitening", "A cosmetic whitening session. Confirm suitability and treatment details when booking; results vary.", "Una sesión de blanqueamiento estético. Confirma la idoneidad y los detalles al reservar; los resultados varían."),
  service("body-wrapping", "Body Wrapping", "Envoltura corporal", 250, null, "body-wrapping", "A body-wrap service. Contact us to confirm the technique and appointment duration.", "Un servicio de envoltura corporal. Contáctanos para confirmar la técnica y la duración de la cita."),
  service("celebration-glow-experience", "The Celebration Glow Experience", "Experiencia de luminosidad para celebraciones", 300, null, "packages", "A skincare and relaxation package for birthdays, anniversaries and special occasions. Contact us to confirm appointment duration and details of the ear wax removal component.", "Un paquete de cuidado de la piel y relajación para cumpleaños, aniversarios y ocasiones especiales. Contáctanos para confirmar la duración y los detalles del componente de eliminación de cerumen.", { isPackage: true, includes: [
    text("Signature Custom Facial", "Facial exclusivo personalizado"),
    text("Luxury Back Facial", "Tratamiento de lujo para la espalda"),
    text("Professional Ear Wax Removal", "Eliminación profesional de cerumen"),
    text("Personalized Skin Consultation", "Consulta personalizada de la piel"),
    text("Home Care Recommendations", "Recomendaciones de cuidado en casa"),
  ] }),
  service("clear-confidence-acne-bootcamp", "Clear Confidence Acne Bootcamp™", "Programa Clear Confidence™ para piel con acné", 2500, null, "packages", "A comprehensive corrective program designed to help reduce active breakouts, improve skin texture and minimize the look of post-acne discoloration. A personalized 10-session skincare program for acne-prone skin. The suggested course is 10–16 weeks, depending on frequency and your plan. Treatments and possible home-care items are selected according to skin assessment and progress; results vary.", "Un programa correctivo integral diseñado para ayudar a reducir los brotes activos, mejorar la textura de la piel y minimizar el aspecto de las manchas post-acné. Un programa personalizado de 10 sesiones para piel con tendencia al acné. La duración sugerida es de 10 a 16 semanas, según la frecuencia y tu plan. Los tratamientos y posibles productos para casa se eligen según la evaluación y la evolución de la piel; los resultados varían.", { sessions: 10, isPackage: true, includes: possible([
    ["Advanced skin analysis", "Análisis avanzado de la piel"],
    ["Customized corrective facials", "Faciales de cuidado específico personalizados"],
    ["Professional chemical peels", "Exfoliaciones químicas profesionales"],
    ["Deep pore cleansing", "Limpieza profunda de poros"],
    ["Professional extractions", "Extracciones profesionales"],
    ["LED blue light therapy", "Terapia de luz LED azul"],
    ["High frequency treatment", "Tratamiento de alta frecuencia"],
    ["Hydration and barrier repair care", "Hidratación y cuidado de la barrera cutánea"],
    ["Acne education", "Orientación sobre el cuidado de piel con acné"],
    ["Personalized home-care plan", "Plan personalizado de cuidado en casa"],
    ["One home-care kit", "Un kit de cuidado en casa"],
  ]) }),
  service("radiance-renewal-pigment-program", "Radiance Renewal Pigment Correction Program™", "Programa Radiance Renewal™ para tono desigual", 2500, null, "packages", "A signature pigment correction program for melasma, sun damage, post-inflammatory hyperpigmentation and uneven skin tone, combining advanced corrective therapies to gradually brighten and restore the skin while protecting its barrier. A personalized 10-session program focused on the appearance of uneven skin tone, including concerns about melasma and hyperpigmentation. Sessions adapt to your skin's response. Consistent care, daily sun protection and professional home care products are recommended; results vary.", "Un programa signature de corrección de la pigmentación para melasma, daño solar, hiperpigmentación postinflamatoria y tono desigual, que combina terapias correctivas avanzadas para iluminar y restaurar gradualmente la piel mientras protege su barrera. Un programa personalizado de 10 sesiones enfocado en el aspecto del tono desigual, incluidas inquietudes sobre melasma e hiperpigmentación. Las sesiones se adaptan a la respuesta de tu piel. Se recomienda constancia, protección solar diaria y productos profesionales de cuidado en casa; los resultados varían.", { sessions: 10, isPackage: true, includes: possible([
    ["Professional skin analysis", "Análisis profesional de la piel"],
    ["Customized corrective facial", "Facial de cuidado específico personalizado"],
    ["Professional chemical peels", "Exfoliaciones químicas profesionales"],
    ["Advanced brightening treatments", "Tratamientos iluminadores avanzados"],
    ["NanoNeedling when appropriate", "NanoNeedling cuando sea adecuado"],
    ["LED light therapy", "Terapia de luz LED"],
    ["Corrective serums", "Sueros de cuidado específico"],
    ["Hydrating recovery treatments", "Tratamientos hidratantes de recuperación"],
    ["Pigment-focused home-care guidance", "Orientación de cuidado en casa para el tono desigual"],
    ["One home-care kit", "Un kit de cuidado en casa"],
  ]) }),
  ...([ [4, 1200], [6, 1700] ] satisfies [number, number][]).map(([sessions, price]) =>
    service(`collagen-renewal-elite-${sessions}`, `Collagen Renewal Elite™ · ${sessions} Sessions`, `Renovación Collagen Elite™ · ${sessions} sesiones`, price, null, "packages", "A collagen-stimulating series designed to improve the appearance of firmness, elasticity, hydration and overall skin quality while addressing early signs of aging. A personalized skincare series focused on the appearance of firmness, fine lines and hydration. The suggested schedule is one treatment every 2–4 weeks. Techniques depend on your skin assessment; results vary.", "Una serie estimulante de colágeno diseñada para mejorar el aspecto de la firmeza, la elasticidad, la hidratación y la calidad general de la piel, abordando los primeros signos del envejecimiento. Una serie personalizada enfocada en el aspecto de la firmeza, las líneas finas y la hidratación. Se sugiere un tratamiento cada 2 a 4 semanas. Las técnicas dependen de la evaluación de tu piel; los resultados varían.", { sessions, isPackage: true, includes: collagenIncludes })),
  service("luxury-back-facial", "The ARC Luxury Back Facial", "Tratamiento de lujo para la espalda The ARC", 185, 45, "signature", "A back treatment combining deep cleansing, exfoliation, extractions as needed, organic clay masks and hydration for smoother-looking skin. Distinct from the Back HydraFacial. Reveal smoother, clearer-looking skin with The ARC luxury touch.", "Un tratamiento para la espalda que combina limpieza profunda, exfoliación, extracciones según necesidad, mascarillas de arcilla orgánica e hidratación para una piel de aspecto más suave. Es distinto del HydraFacial de espalda. Revela una piel más suave y de aspecto más claro con el toque de lujo de The ARC."),
  {
    slug: "virtual-consultation",
    name: { en: "Virtual Consultation", es: "Consulta virtual" },
    tagline: { en: "Personalized skincare guidance", es: "Orientación personalizada para tu piel" },
    description: { en: "Discuss your skin concerns, goals, suitable treatments and home-care routine from home. Contact us to confirm the consultation price.", es: "Desde casa, conversa sobre tus inquietudes, objetivos, tratamientos adecuados y rutina de cuidado de la piel. Contáctanos para confirmar el precio de la consulta." },
    price: null, durationMin: 30, category: "consultation", tone: "sage", bookingOnly: true,
  },
  /* -------- Botanical Foot Wellness & Revitalization (2026-12-25) -------- *
   * Source: new catalog supplied by Patricia. The Spanish pages mirror the
   * English copy until Patricia supplies translations. */
  service(
    "botanical-foot-revival", "Botanical Foot Revival", "Botanical Foot Revival", 85, 45, "foot-wellness",
    "A soothing herbal experience created for tired feet and dry skin. Enjoy a relaxing botanical soak followed by gentle skin conditioning and deep hydration.",
    "A soothing herbal experience created for tired feet and dry skin. Enjoy a relaxing botanical soak followed by gentle skin conditioning and deep hydration.",
    {
      tagline: text("Refresh. Hydrate. Revive.", "Refresh. Hydrate. Revive."),
      includes: [
        "20-minute organic herbal foot soak",
        "Choice of peppermint & chamomile or rosemary & lavender",
        "Gentle botanical foot cleansing",
        "Hydrating foot and lower-leg mask",
        "Warm steamed towel compress",
        "Rich botanical moisturizing balm",
      ].map((line) => text(line, line)),
      bestFor: [text("Tired feet, dry skin, and everyday self-care.", "Tired feet, dry skin, and everyday self-care.")],
    },
  ),
  service(
    "arc-signature-foot-revitalization", "The Arc Signature Foot Revitalization", "The Arc Signature Foot Revitalization", 165, 75, "foot-wellness",
    "Indulge in a premium botanical ritual designed to comfort tired feet, replenish moisture, and leave your skin feeling exceptionally soft and renewed.",
    "Indulge in a premium botanical ritual designed to comfort tired feet, replenish moisture, and leave your skin feeling exceptionally soft and renewed.",
    {
      tagline: text("Our Ultimate Luxury Foot Wellness Experience", "Our Ultimate Luxury Foot Wellness Experience"),
      includes: [
        "20-minute customized organic herbal foot soak",
        "Botanical foot and lower-leg cleansing",
        "Gentle organic sugar exfoliation",
        "Intensive botanical hydration mask",
        "Warm paraffin foot cocoon",
        "Collagen face mask",
        "Botanical clays mask",
        "LED light therapy",
        "Steamed towel treatment",
        "Rich botanical finishing balm",
        "A cup of organic herbal tea",
      ].map((line) => text(line, line)),
      bestFor: [text("Deep hydration, tired feet, special occasions, and a luxurious wellness escape.", "Deep hydration, tired feet, special occasions, and a luxurious wellness escape.")],
    },
  ),
  /* ---------------------- Packages (2026-12-25) ---------------------- *
   * Bundled single appointments (not multi-session programs): no `sessions`
   * count, so prices and durations show without a per-session suffix. */
  service(
    "head-to-toe-reset", "The Head-to-Toe Reset", "The Head-to-Toe Reset", 350, 120, "packages",
    "Refresh your skin and unwind from head to toe with this relaxing self-care experience.",
    "Refresh your skin and unwind from head to toe with this relaxing self-care experience.",
    {
      isPackage: true,
      includes: ["Customized Facial", "Back Detox Treatment", "Ionic Foot Soak"].map((line) => text(line, line)),
    },
  ),
  service(
    "sculpt-silky-ritual", "The Sculpt & Silky Ritual", "The Sculpt & Silky Ritual", 449, 120, "packages",
    "Combine targeted contouring with skin-smoothing body care for a luxurious finish.",
    "Combine targeted contouring with skin-smoothing body care for a luxurious finish.",
    {
      isPackage: true,
      includes: ["Non-Invasive Body Sculpting", "Full-Body Exfoliation & Hydrating Wrap"].map((line) => text(line, line)),
    },
  ),
  service(
    "beauty-brightness-duo", "The Beauty & Brightness Duo", "The Beauty & Brightness Duo", 259, 90, "packages",
    "The perfect beauty refresh before weddings, vacations, birthdays, and special occasions.",
    "The perfect beauty refresh before weddings, vacations, birthdays, and special occasions.",
    {
      isPackage: true,
      includes: ["Silver Facial", "Professional Teeth Whitening"].map((line) => text(line, line)),
    },
  ),
  /* ---------------------- Men's Services (2026-12-25) ---------------------- */
  service(
    "gentlemans-vip-skin-scalp-reset", "The Gentleman's VIP Skin & Scalp Reset", "The Gentleman's VIP Skin & Scalp Reset", 650, 180, "mens-services",
    "A complete grooming and skincare experience designed for men who appreciate premium self-care.",
    "A complete grooming and skincare experience designed for men who appreciate premium self-care.",
    {
      includes: ["Men's Scalp Detox", "Advanced Facial", "Back Detox Treatment"].map((line) => text(line, line)),
    },
  ),
  // Website shows the range 60–75 min; Booksy is set to the 75-minute maximum.
  service(
    "beard-revival", "Beard Revival", "Beard Revival", 195, 60, "mens-services",
    "A refined treatment that addresses razor bumps, ingrown hairs, and congested pores while promoting smoother, healthier-looking skin.",
    "A refined treatment that addresses razor bumps, ingrown hairs, and congested pores while promoting smoother, healthier-looking skin.",
    {
      durationMaxMin: 75,
      includes: ["Beard & Ingrown Hair Treatment", "Customized Gentleman's Facial"].map((line) => text(line, line)),
    },
  ),
  service(
    "crown-experience", "The Crown Experience", "The Crown Experience", 350, 60, "mens-services",
    "Revitalize your scalp with our luxurious treatment featuring deep cleansing, organic detoxifying clays, gentle mechanical exfoliation, and moisture restoration. Designed to remove excess oil, dead skin cells, and product buildup while leaving the scalp feeling clean, refreshed, and hydrated.",
    "Revitalize your scalp with our luxurious treatment featuring deep cleansing, organic detoxifying clays, gentle mechanical exfoliation, and moisture restoration. Designed to remove excess oil, dead skin cells, and product buildup while leaving the scalp feeling clean, refreshed, and hydrated.",
    {
      includes: ["Men's Scalp Detox", "LED Light Therapy"].map((line) => text(line, line)),
      bestFor: [text("Men and women experiencing dry or flaky scalp, excess oil, product buildup, razor bumps, or ingrown hairs from head shaving.", "Men and women experiencing dry or flaky scalp, excess oil, product buildup, razor bumps, or ingrown hairs from head shaving.")],
      professionalNote: text(
        "This treatment is best for intact, non-inflamed skin. Active infections, open sores, severe scalp irritation, or suspected inflammatory scalp conditions should be evaluated before exfoliation. The service removes buildup but does not medically detoxify follicles or cure hair loss, dandruff, or folliculitis.",
        "This treatment is best for intact, non-inflamed skin. Active infections, open sores, severe scalp irritation, or suspected inflammatory scalp conditions should be evaluated before exfoliation. The service removes buildup but does not medically detoxify follicles or cure hair loss, dandruff, or folliculitis.",
      ),
    },
  ),
];
