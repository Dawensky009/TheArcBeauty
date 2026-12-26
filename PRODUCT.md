# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary clients are corrective-skin clients, mostly women 28 to 55 in and around Boca Raton, dealing with acne, pigmentation, texture, dehydration or early aging. They are hiring The Arc for visible improvement in their skin, not a relaxing hour. They compare it to a med-spa or dermatologist, and they want expertise without a clinical feel.

Secondary audiences: gift-card buyers, membership seekers, and Spanish-speaking clients (the site is fully bilingual EN/ES).

## Product Purpose

The Arc Beauty Services is a luxury skincare and body studio in Boca Raton, Florida. It delivers corrective facials, advanced skincare and body treatments, sold as single sessions, multi-session programs and monthly memberships, plus a small retail line and gift cards.

Success means booked consultations and treatments, repeat members and membership sign-ups, and product and gift-card sales. The website's main job is to turn a first-time visitor into a booked appointment.

## Positioning

Clinical results, luxury delivery. Patricia's corrective protocols and personalized treatment plans produce visible skin improvement, delivered in a calm, premium studio rather than a medical clinic. A neighboring spa could copy the marble and the candles; it could not truthfully copy the corrective method and the esthetician behind it.

## Operating Context

- Studio: 166 W Yamato Rd, Boca Raton, FL 33431. Phone +1 561 577 5953. Email hello@thearcbeautyservice.com.
- Booking runs through Booksy, opened in a new tab from `/book` and mapped treatment pages with the service preselected. Booksy handles availability, confirmation, client account, deposits and payment. Clients need a free Booksy account to confirm an online booking. Product and gift-card checkout remain on Square.
- Services are organized into Signature, Advanced, HydraFacial, Waxing, Brightening, Foot Detox, Teeth Whitening, Body Sculpting, Body Wrapping, Packages, Consultation, Botanical Foot Wellness & Revitalization and Men's Services.
- Revenue includes single treatments, multi-session programs (for example 4 and 8 session body sculpting, 10-session corrective programs), two monthly memberships, retail products and gift cards.
- The studio is bilingual; every surface exists in English and Spanish.
- Patricia Dumeus is a licensed esthetician and the owner. She is the named authority on the site.

## Capabilities and Constraints

- 61 treatments live with prices and durations, plus memberships, policies, shop, gift cards and booking. Booksy holds 50 services: 48 site treatments are linked (39 imported services, the existing Diamond facial, and 8 foot, package and men's services added 2026-12-25) and 13 site treatments stay phone-only until their prices, durations and package structure are confirmed.
- Prices and durations must match the live Booksy menu for booking. The Diamond Facial mismatch ($240 / 75 min on the site vs $250 / 1h30 in Booksy) stays open until Patricia confirms the current price and duration.
- Values are never invented: the 13 phone-only treatments keep their missing duration or package structure unconfirmed until Patricia supplies it.
- The booking embed receives the treatment slug and deep-links to the matching Booksy variant via `lib/booksy-catalog.ts`; the 13 unmapped treatments keep the phone fallback.

## Brand Commitments

- The logo is frozen. Do not redraw, recolor, resize or replace it.
- Palette: warm ivory, gold and yellow mustard, espresso/obsidian text. No red. No brown backgrounds.
- The client's exact headline is "Where Advanced Skincare Meets Timeless Beauty" (ES: "Donde el cuidado avanzado de la piel se une a la belleza atemporal").
- The hero must keep the studio's video footage. A still image is not an acceptable replacement.
- No em dashes in site copy. En dashes only in numeric ranges.
- Voice: warm, precise, confident, never clinical-cold or salesy.

## Evidence on Hand

- Real studio and treatment photography exists for some services, for example `/media/treatments/facial-1.png` (Signature HydraFacial) and `/media/treatments/back-facial-2.jpg` (Back HydraFacial), plus a founder portrait.
- Google reviews are real and shown with a 5.0 rating summary. The portrait images currently attached to those reviews are stock and must not be presented as the reviewers' actual faces.
- Before/after pairs exist but were shot handheld at slightly different angles; they are shown side by side for that reason.
- Many service images are Unsplash placeholders. They must not be described or captioned as the studio's own work.
- The service catalog, prices, durations, policies, membership terms and program copy come from the client's document.

## Product Principles

1. Proof before atmosphere. Every screen earns trust with specifics: real results, real credentials, real prices. Luxury is the setting, not the argument.
2. Patricia is the authority. Her expertise and personalized plans lead the story; the brand is not an anonymous spa.
3. Luxury is delivered, not claimed. Calm, generous, precise. Never flashy, never clinical-cold.
4. Never fabricate proof. Real work or no image. No stock face next to a real name.
5. One honest price and one clear next step. The catalog, the booking flow and Booksy must agree, and every page should make booking obvious.
