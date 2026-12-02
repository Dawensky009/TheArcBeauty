---
name: The Arc Beauty Services
description: A corrective skincare studio in Boca Raton, shown through its own film, full frame, with cream type over warm scrims and a mustard booking action.
colors:
  ivory: "#fffdf8"
  cream: "#fffaf2"
  cream-deep: "#f8f2e5"
  silk: "#f3ead6"
  silk-deep: "#e9dcc2"
  sand: "#cdb37e"
  obsidian: "#2c1b10"
  stone: "#7c5b40"
  stone-light: "#8a6647"
  gold: "#c3a033"
  gold-bright: "#d8ba55"
  gold-soft: "#f1e7c6"
  gold-ink: "#765b12"
  line: "rgba(44, 27, 16, 0.12)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.35rem, 5vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  display-es:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.2rem, 4vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-large:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
  card-label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.18em"
  eyebrow:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.34em"
  micro:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    letterSpacing: "0.18em"
  values:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.2em"
rounded:
  pill: "999px"
  card: "1.5rem"
  thumb: "0.75rem"
  control: "0"
  focus: "2px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "16px 36px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
  button-secondary:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  index-card:
    backgroundColor: "rgba(255, 250, 242, 0.8)"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.card}"
    padding: "10px"
  media-control:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian}"
    size: "44px"
    rounded: "{rounded.control}"
---

# Design System: The Arc Beauty Services

## Overview

**Creative North Star: "The Studio Screen"**

The Arc opens on its own film. The studio footage fills the frame, warm scrims carry the contrast, and the exact client headline sits in it in cream at poster scale. A mustard pill books the visit, a second pill opens the treatment catalog, and a short glass index of the site rests along the bottom edge.

This is the first hero, restored. It is a film credit rather than a brochure cover: the practice name is a tracked-caps kicker with a gold rule, the headline is the only large object, and the video is never replaced by a still except the reduced-motion poster. The interface stays quiet so the room can be seen.

**Key Characteristics:**

- The client's own studio film, full-bleed and looping.
- Cream type over warm espresso scrims, never flat white on raw video.
- One accent, mustard, carried by the Book pill and the media control.
- A single grotesk voice; no serif.
- Pill actions, glass index cards and soft shadows, matching the sections below.
- The exact client headline, Book first, Explore second.
- No red, no brown section grounds, no em dashes.

## Colors

A warm room filmed in low light, with one mustard signal and cream type.

### Primary

- **Mustard Signal** (#c3a033): the single accent. The Book pill, the pause/play control and the focus ring. It may fill a control; it never becomes a page wash.
- **Mustard Sheen** (#d8ba55): hover only, one step lighter.
- **Deep Mustard Ink** (#765b12): small accent text on light surfaces, card arrows, focus outline.
- **Soft Mustard** (#f1e7c6): selection and quiet tint fills only.

### Neutral

- **Warm Ivory** (#fffdf8): light surfaces and card stock.
- **Poster Cream** (#fffaf2): the page ground once the film ends, and the nav ground on scroll.
- **Cream Deep** (#f8f2e5): quiet section fills and inset media ground.
- **Silk** (#f3ead6) / **Silk Deep** (#e9dcc2): secondary surfaces and tonal layering.
- **Espresso Obsidian** (#2c1b10): primary text on light surfaces and the Book label. Never pure black.
- **Studio Taupe** (#7c5b40): supporting copy, card descriptions and meta.
- **Cream Type** (#fffaf2 at 85 to 100%): headline and body over the film.
- **Hairline** (rgba(44, 27, 16, 0.12)): card rings, rules and nav border.

### Scrims

- **Left wash** (#28190d at 88% to 10%): carries headline contrast on desktop.
- **Top and bottom falloff** (#1b1108 at 60% and 82%): protects the nav and the index cards.

Scrims are lighting, not a background color. They are never used as a flat section field.

### Named Rules

**The One Accent Rule.** Mustard is the only accent color in the system. No red, no cool blue, no green, no second warm hue competing with the gold.

**The Film-Not-Field Rule.** The hero ground is the client's footage. Do not replace it with a brown, cream or gradient panel; a still is allowed only as the reduced-motion poster.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Arial)
**Body Font:** Schibsted Grotesk (with Helvetica Neue, Arial)

**Character:** One precise, slightly wide grotesk does all the talking. The headline carries the film; the eyebrow is a small tracked credit; the index cards use compact caps and a quiet line of taupe. There is no serif and no second family.

### Hierarchy

- **Display** (600, clamp 2.35rem to 4.6rem, line-height 0.94, -0.02em): the exact client headline in English. It is capped at 16ch and never uppercased.
- **Display ES** (600, clamp 2.2rem to 3.6rem, line-height 0.94): the longer Spanish headline, set one step smaller so it holds the same block.
- **Body** (400, 1rem, line-height 1.6): the subtitle on phones.
- **Body Large** (400, 1.125rem, line-height 1.625): the subtitle from 640px up.
- **Small** (400, 0.875rem, line-height 1.35): card descriptions from 1024px up.
- **Card Label** (600, 0.8rem, uppercase, 0.06em): the three index card names.
- **Label** (600, 0.75rem, uppercase, 0.18em): Book and Explore labels, card descriptions on phones.
- **Eyebrow** (600, 0.72rem, uppercase, 0.34em): the practice credit above the headline, with a 36px gold rule.
- **Micro** (600, 0.7rem, uppercase, 0.18em to 0.22em): the sitewide eyebrow utility and nav meta. Never below 11px.
- **Values** (600, 0.7rem mobile / 0.75rem desktop, uppercase, 0.2em to 0.24em, cream at 80%): the three client values under the CTA pair, from the embedded headline panel.

### Named Rules

**The One Voice Rule.** Schibsted Grotesk is the only family in the hero. No serif, no display face, no mono.

**The Exact Headline Rule.** The client headline "Where Advanced Skincare Meets Timeless Beauty" is set exactly, in one h1, with no added words or line breaks that change its reading.

**The Film-Credit Rule.** The practice name sits above the headline as a tracked credit with a gold rule. It is not a pill, not a badge and not a second headline.

## Layout

The hero is one full-bleed film behind a 100rem content frame, with 20px gutters on phones, 32px at 640px and 56px from 1024px. The copy block is capped at 48rem and starts 7vh below the 80px fixed header. The headline is followed by the subtitle at 28px, the two pills at 40px, then the values line at 32px.

A flexible spacer with a 7vh minimum (6vh on desktop) separates the copy from a three-card index pinned to the bottom edge. The cards are two across on phones and three across from 1024px, on a 95% cream surface so the taupe descriptions keep contrast over the film. The hero is at least one viewport tall (`100svh`), with 80 to 128px of top padding to clear the header.

On mobile the order is: eyebrow, headline, subtitle, Book, Explore, values, then the index cards. Book is fully visible from 360x640 up. On screens under 700px tall the copy block starts at 3vh instead of 7vh, so the values line stays whole from 360x640 up. The cards may fall below the first viewport on short phones; the booking and values may not.

Rhythm: 4, 8, 12, 16, 24, 32 and 56px steps. The film bleeds to every edge; the content never does.

**The Full-Frame Rule.** The studio film always fills the viewport. Do not inset it, frame it, arch it or turn it into a card.

**The Book-Above-The-Fold Rule.** On any phone from 360x640 up, the primary Book action is fully visible in the first viewport. If content must give, the index cards move below the fold, never the booking.

## Page Architecture

### Home

Below the film the home page is four quiet movements, divided by a hairline and a change of cream ground, not by a new visual system:

1. **The esthetician** (`HomeStory`): Patricia's portrait, one paragraph on how she works, her four credentials, and the link to the full story. Cream ground.
2. **The work** (`SignatureTreatments`): Gold Facial, Diamond Facial and Signature HydraFacial as a three-row editorial index with the live menu prices and durations. Cream Deep ground.
3. **The proof** (`Proof`): the before/after carousel beside the 5.0 rating and one real review. Cream ground.
4. **The next step** (`ClosingCta`): one headline, one Book pill, the phone number and the address. Silk ground.

Catalog grids, bestsellers, the full review wall and the happy-client media grid stay off the home page and live on their own routes. The home does not repeat what the nav already offers.

### Our Story

`/[locale]/maison` is an editorial page in five movements: a portrait hero with its own h1; the full founder bio with the quote, specialties and credentials; a three-image studio triptych; three guiding values; and a compact visit panel pairing the address, hours, phone and email with the contact form. It is not a headline, one paragraph and a form.

### Named Rules

**The Four-Movement Rule.** The home page has exactly four sections after the film: story, treatments, proof, close. Adding a fifth means removing one.

**The No-Kicker Rule.** On the home page and Our Story, a section heading stands alone. No tracked-caps label sits above it; the heading carries the section.

## Elevation & Depth

Depth comes from the film and its scrims, not from stacked panels. The copy sits directly on the footage. The index cards are the one raised surface: a translucent cream glass with a 1px white ring, a backdrop blur and a soft shadow on hover. The pills carry a soft cast shadow to separate them from the film.

Legacy `shadow-soft` and `shadow-lift` tokens remain in use below the hero. The hero uses its own two shadows only.

### Shadow Vocabulary

- **Primary pill** (`0 18px 46px -18px rgba(20, 12, 6, 0.7)`): the Book pill at rest; deeper on hover.
- **Glass card** (`0 20px 44px -26px rgba(20, 12, 6, 0.6)`): index cards on hover only.
- **Legacy soft** / **Legacy lift**: existing sections below the hero, pending migration.

### Named Rules

**The No-Panel Rule.** Do not put the hero copy in a card, a panel, a glass box or a gradient slab. The scrim is the only separation from the film.

## Shapes

The hero is soft: pills for both actions, 1.5rem index cards, 0.75rem thumbnails. The pause control is the one square, a 44px mustard block, because it is a media control rather than a brand surface. Focus rings are 2px with a 3px offset.

This soft vocabulary matches the sections below the hero. The earlier square poster experiment is retired.

**The Pill-Action Rule.** Book and Explore are pills. Do not square them, outline them as boxes or turn them into text links with rules.

## Components

### Buttons

- **Primary:** mustard pill, espresso 0.75rem tracked caps, 36px side padding, 16px vertical padding, arrow 10px from the label. Hover lifts 2px, lightens to #d8ba55 and deepens the cast shadow.
- **Secondary:** transparent pill with a 1px cream ring at 40%, cream label, 32px side padding, backdrop blur. Hover fills cream at 10% and strengthens the ring.
- **Focus:** 2px deep-mustard outline at 3px offset, never a glow.
- **Order:** Book first, Explore second. On phones they stack full width; from 640px they sit side by side.

### Studio Film

- **Media:** the client's own video, muted, looping, started only when a quarter in view.
- **Scrims:** a left wash for the headline, a top falloff for the nav and a bottom falloff for the index.
- **Control:** a 44px square mustard pause/play button at the top right, clear of the copy and the cards. Labels swap with state.
- **Reduced motion:** the video is hidden, the poster is shown, playback is paused and the control is hidden.

### Index Cards

Three glass cards pinned to the bottom edge: Shop, Treatments and Our Story. Each carries a 72px thumbnail, a tracked-caps name and one line of taupe description. Two across on phones, three across from 1024px. The card lifts 2px and clears to solid cream on hover.

### Navigation

At the top of the home page the nav is transparent with cream links and the cream logo, because it sits over the film. After 8px of scroll it becomes cream at 85% with a blur, the ink logo returns and the links turn taupe. Other pages always use the ink palette. The mustard Book Now pill is constant. The nav is 80px tall; the logo is 48px on phones and 64px from 1024px, so the supplied wordmark reads at a glance.

## Motion

The copy enters as a short stagger (`stagger`, 0.6s, 60ms steps) and the index cards reveal at 0.45s with `reveal-up`. Hover transitions run at 200 to 300ms on `cubic-bezier(0.23, 1, 0.32, 1)`.

The film plays when a quarter of it is in view and pauses when it leaves. Under `prefers-reduced-motion: reduce` the poster is shown, the video never starts and the reveal is removed. A visible pause control is always available while the film plays.

**The Film-Once Rule.** The hero reveals once on load. Do not add parallax, scroll-linked zoom or a second entrance inside the first viewport.

## Do's and Don'ts

### Do:

- **Do** keep the logo's supplied artwork; never redraw or recolor it. Scale the block only, and keep it at 48px mobile / 64px desktop in the 80px nav.
- **Do** keep the client's studio video full frame in the hero, never a still, except the reduced-motion poster.
- **Do** keep Book as the primary action, fully visible in the first viewport from 360x640 up.
- **Do** set the exact client headline in one h1 at film-credit scale.
- **Do** use cream type over the scrims and one mustard accent.
- **Do** put the practice name in the tracked-caps credit above the headline.
- **Do** keep a visible pause control on the film.
- **Do** state only real prices, durations and claims; omit what the client has not confirmed.
- **Do** respect `prefers-reduced-motion`: pause the video, show the poster, remove the reveal.
- **Do** keep the home page to the four movements below the film: story, treatments, proof, close.
- **Do** let section headings stand alone on the home page and Our Story, with no kicker above them.
- **Do** keep functional micro type at 11px or larger, including captions and before/after labels.

### Don't:

- **Don't** use red anywhere, including error and sale accents.
- **Don't** use brown or espresso as a section background; the scrim belongs to the film only.
- **Don't** inset, frame, arch or card the hero video.
- **Don't** replace the film with a flat color panel or a still outside reduced motion.
- **Don't** use a serif or a second display family.
- **Don't** invent prices, durations, review portraits or credentials.
- **Don't** use em dashes in site copy; en dashes only in numeric ranges.
- **Don't** loop decorative motion or animate the hero more than once.
- **Don't** add another section to the home page without removing one; the page stays at four movements.
- **Don't** turn Our Story back into a generic hero, paragraph and contact form.
