---
version: 2
slug: "app-locale-page-tsx"
primary_target: "app/[locale]/page.tsx"
related_targets: ["components/sections/hero.tsx", "components/sections/home-story.tsx", "components/sections/signature-treatments.tsx", "components/sections/proof.tsx", "components/sections/closing-cta.tsx", "components/layout/nav.tsx"]
---

# Surface brief: Home

## Scope

The whole home page at `/[locale]`: the film hero and the four movements below it. The nav keeps its markup and gains the light-over-film state at the top. The announcement bar, the footer and every other route stay untouched.

## Visitor mode

Persuade. A first-time corrective-skin client deciding whether this studio is credible and whether to book.

## Audience and job

Women 28 to 55 in and around Boca Raton with acne, pigmentation, texture, dehydration or early aging. They want a practitioner who will diagnose and treat, not just pamper. The action is booking a consultation.

## Proof and content

Patricia Dumeus, licensed esthetician and owner. The exact client headline. The studio's own video. A consultation and skin analysis. The three brand values. Gold Facial ($170 / 45 min), Diamond Facial ($250 / 60 min) and Signature HydraFacial ($225 / 60 min) with their live menu data. The 5.0 Google rating, its review count and one published review. No invented prices, claims, durations or reviews.

## Constraints

Logo frozen. Ivory and mustard palette, no red, no brown section ground. The exact headline in one h1. Book is the primary action and must be fully visible in the first viewport on mobile. ES is a full parallel translation. No em dashes in site copy. Functional micro type stays at 11px or larger.

## Chosen direction

The Studio Screen, extended past the film. The hero stays a film credit over the client's own footage. After it, the page becomes four quiet movements rather than a catalog: the esthetician, the three signature treatments, the proof, and one close. Hairlines and cream grounds carry the rhythm; there is no second visual system waiting below the fold.

## Unresolved

Treatment taglines in `lib/data.ts` are stored once in English and render in both locales; translating them is a separate content pass. Some treatment durations still read as to confirm where the client has not supplied them. Do not invent either.

## Direction contract

THESIS: The studio is shown, not described. The client's own film opens the page; the rest of the page proves the practice in four short movements instead of a catalog.

OWN-WORLD: Full-bleed warm footage, espresso scrims, cream grotesk at poster scale, one mustard pill for booking, and three glass index cards pinned to the hero's bottom edge. Below it, cream and cream-deep grounds separated by hairlines, portrait-led editorial blocks, live menu data and a single proof panel. No serif, no frame, no arch, no product grid.

STORY: This is the room where the work happens, the practitioner is confident enough to show it plainly, and the results are documented. The next step is a consultation.

PAGE: Hero, then The esthetician, The work, The proof, The next step. Exactly four movements. Section headings stand alone with no tracked-caps kicker above them.

FIRST VIEWPORT: The practice name as a tracked credit with a gold rule, the exact headline at 2.35 to 4.6rem in cream, the subtitle, the mustard Book pill and the ringed Explore pill, then the three index cards at the bottom edge. The film bleeds to every viewport edge. Book is fully visible at 1440x900 and from 360x640 up.

MOBILE: One reading order: eyebrow, headline, subtitle, Book, Explore, then the index cards two across. On short phones the cards may fall below the fold, never the booking. The four movements stack without horizontal overflow at 390x844.

FORM: The Studio Screen. The original full-bleed video hero, with the current client copy, Book-first action and a keyboard-accessible pause control. The film supplies the image; the scrims supply the contrast.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
