import type { Locale } from "@/lib/i18n";

type Membership = { name: string; monthlyPrice: number; tagline: string; benefits: string[]; closing: string; included?: string };
export const memberships: Record<Locale, Membership[]> = {
  en: [
    { name: "Essential Glow", monthlyPrice: 99, tagline: "Enjoy consistent skincare with exclusive membership privileges designed to keep your skin healthy and radiant.", benefits: [
      "One 60-minute customized signature facial monthly",
      "10% off additional facial and body treatments",
      "10% off skincare products",
      "Complimentary LED Therapy",
      "Personalized skincare consultation",
      "$25 birthday treatment credit",
      "Priority booking and exclusive member promotions",
      "Invitations to special events and appreciation celebrations",
    ], closing: "Your glow deserves consistent care. Join The Arc Society today!", included: "Includes professional cleansing, exfoliation, extraction, and finishing products based on your skin needs." },
    { name: "Prestige VIP", monthlyPrice: 199, tagline: "Experience elevated skincare and luxury wellness with premium treatments and exclusive VIP rewards.", benefits: [
      "One 60-minute Hydrofacial or qualifying Advanced Corrective Facial monthly",
      "One complimentary 30-minute Express Facial",
      "Complimentary 2 modalities with your premium facial",
      "15% off additional facial and body treatments",
      "15% off skincare products",
      "Quarterly personalized skin assessment",
      "$40 birthday treatment credit",
      "VIP priority booking and exclusive event invitations",
      "Early access to new treatments and promotions",
      "$20 guest discount every 3 months",
    ], closing: "Experience more. Save more. Glow with VIP privileges." },
  ],
  es: [
    { name: "Essential Glow", monthlyPrice: 99, tagline: "Disfruta de un cuidado constante con privilegios exclusivos para miembros, diseñados para mantener tu piel sana y radiante.", benefits: [
      "Un facial signature personalizado de 60 minutos al mes",
      "10% de descuento en tratamientos faciales y corporales adicionales",
      "10% de descuento en productos para el cuidado de la piel",
      "Terapia LED de cortesía",
      "Consulta personalizada de cuidado de la piel",
      "Crédito de $25 para un tratamiento de cumpleaños",
      "Prioridad de reserva y promociones exclusivas para miembros",
      "Invitaciones a eventos especiales y celebraciones de agradecimiento",
    ], closing: "Tu glow merece un cuidado constante. Únete hoy a The Arc Society.", included: "Incluye limpieza profesional, exfoliación, extracción y productos de acabado según las necesidades de tu piel." },
    { name: "Prestige VIP", monthlyPrice: 199, tagline: "Vive un cuidado de la piel elevado y bienestar de lujo con tratamientos premium y recompensas VIP exclusivas.", benefits: [
      "Un Hydrofacial o facial correctivo avanzado elegible de 60 minutos al mes",
      "Un facial exprés de cortesía de 30 minutos",
      "2 modalidades de cortesía con tu facial premium",
      "15% de descuento en tratamientos faciales y corporales adicionales",
      "15% de descuento en productos para el cuidado de la piel",
      "Evaluación personalizada de la piel cada trimestre",
      "Crédito de $40 para un tratamiento de cumpleaños",
      "Prioridad de reserva VIP e invitaciones a eventos exclusivos",
      "Acceso anticipado a nuevos tratamientos y promociones",
      "$20 de descuento para un invitado cada 3 meses",
    ], closing: "Vive más. Ahorra más. Brilla con los privilegios VIP." },
  ],
};

export const membershipTerms: Record<Locale, string> = {
  en: "Three-month minimum commitment. One unused monthly treatment may roll over for 30 days while membership is active. Discounts cannot be combined with other promotions. Select specialty treatments are excluded. All services are subject to availability and eligibility.",
  es: "Compromiso mínimo de tres meses. Un tratamiento mensual no utilizado puede acumularse durante 30 días mientras la membresía esté activa. Los descuentos no se pueden combinar con otras promociones. Algunos tratamientos especializados están excluidos. Todos los servicios están sujetos a disponibilidad e idoneidad.",
};

// Booking and membership copy supplied in PATRICIA-2.docx; Spanish translation.
export const bookingPolicies: Record<Locale, { title: string; rules: { title: string; text: string }[]; acknowledgement: string }> = {
  en: {
    title: "Booking policy",
    rules: [
      { title: "Appointments", text: "A valid card or deposit is required to secure your appointment." },
      { title: "Cancellations", text: "Please provide at least 24 hours’ notice to cancel or reschedule. Late cancellations may result in a loss of deposit." },
      { title: "No-shows", text: "No-shows may be charged up to 100% of the scheduled service. Prepayment may be required for future bookings." },
      { title: "Late arrivals", text: "A 10-minute grace period is allowed. Late arrivals may result in a shortened or rescheduled service." },
      { title: "Refunds", text: "All completed services are non-refundable." },
      { title: "Health information", text: "Please disclose allergies, medications, pregnancy, medical conditions, or recent cosmetic procedures directly to the salon before treatment. Health information is not collected on this website. A consultation may be needed to determine suitability; results vary." },
      { title: "Packages & promotions", text: "Packages, memberships, and promotional offers are subject to their individual terms and expiration dates." },
      { title: "Respectful environment", text: "We reserve the right to refuse or discontinue service when necessary to maintain a safe and professional environment." },
    ],
    acknowledgement: "By booking with The Arc Beauty Services, you acknowledge and agree to these policies. Thank you for respecting our time and allowing us to provide you with an exceptional experience.",
  },
  es: {
    title: "Política de reservas",
    rules: [
      { title: "Citas", text: "Se requiere una tarjeta válida o un depósito para asegurar tu cita." },
      { title: "Cancelaciones", text: "Avisa con al menos 24 horas de antelación para cancelar o reprogramar. Las cancelaciones tardías pueden resultar en la pérdida del depósito." },
      { title: "Ausencias", text: "Las ausencias sin aviso pueden generar un cargo de hasta el 100% del servicio programado. Se puede requerir pago anticipado para futuras reservas." },
      { title: "Llegadas tarde", text: "Se permite un período de tolerancia de 10 minutos. Llegar tarde puede resultar en un servicio más corto o reprogramado." },
      { title: "Reembolsos", text: "Todos los servicios completados no son reembolsables." },
      { title: "Información de salud", text: "Informa directamente al salón sobre alergias, medicamentos, embarazo, condiciones médicas o procedimientos cosméticos recientes antes del tratamiento. La información de salud no se recopila en este sitio web. Puede ser necesaria una consulta para determinar la idoneidad; los resultados varían." },
      { title: "Paquetes y promociones", text: "Los paquetes, las membresías y las ofertas promocionales están sujetos a sus propios términos y fechas de vencimiento." },
      { title: "Ambiente respetuoso", text: "Nos reservamos el derecho de rechazar o interrumpir un servicio cuando sea necesario para mantener un ambiente seguro y profesional." },
    ],
    acknowledgement: "Al reservar con The Arc Beauty Services, reconoces y aceptas estas políticas. Gracias por respetar nuestro tiempo y permitirnos brindarte una experiencia excepcional.",
  },
};
