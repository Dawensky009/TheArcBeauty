---
name: The Arc Beauty Services
description: A corrective skincare studio in Boca Raton, set as a clinical poster on unprinted ivory stock with one flat mustard signal.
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
    fontSize: "clamp(2.35rem, 10.5vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  display-large:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.4rem, 5.6vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.16em"
  micro:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    letterSpacing: "0.18em"
rounded:
  none: "0"
  focus: "2px"
  card: "1.5rem"
  pill: "999px"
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
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
  button-secondary:
    textColor: "{colors.obsidian}"
    typography: "{typography.label}"
    padding: "0"
  studio-plate:
    backgroundColor: "{colors.cream-deep}"
    border: "1px inset rgba(44, 27, 16, 0.1)"
    rounded: "{rounded.none}"
  media-control:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.obsidian}"
    size: "44px"
    rounded: "{rounded.none}"
---

# Design System: The Arc Beauty Services

## Overview

**Creative North Star: "The Protocol Wall"**

The Arc is presented as a diagnosed, typeset clinical record, not a spa room dressed in antique props. The exact client headline is set at poster scale across a twelve-column module on unprinted warm ivory. A hairline closes the top band, a measured band carries the copy and one flat mustard action block, and the studio's own footage sits in the right half as a captioned photographic plate.

The page is set matter, not painted matter. There is one grotesk voice, no serif, no radius, no shadow and no decorative frame. Depth comes from scale, alignment and the single mustard field; the only ornament is a hairline, a square caption mark or a live caption. The poster is typeset once on load and then holds still.

The hero is the first expression of this world. The sections below it still use the older rounded, soft-shadow vocabulary; they are pending migration, and the two vocabularies must not be mixed inside one surface.

**Key Characteristics:**

- Unprinted ivory ground, espresso ink, hairline seams.
- One accent, mustard, used as a flat field for the primary action and the media control.
- One grotesk voice at every size; no serif anywhere.
- A twelve-column poster module with a measured lower band.
- The studio video as a captioned plate, never a framed ornament.
- Square edges throughout the hero; motion is a single typesetting reveal.
- No red, no brown ground, no em dashes.

## Colors

A warm neutral stock lit by one mustard signal, with no metallic gradient and no second accent.

### Primary

- **Mustard Signal** (#c3a033): the single accent. The Book block, the pause/play control, the square caption mark and the hairline focus ring. It may be a flat field on a control; it never becomes a page wash.
- **Mustard Sheen** (#d8ba55): hover only, one step lighter than the signal.
- **Deep Mustard Ink** (#765b12): small accent text, the consultation label and the practice imprint. Legible on ivory at 6:1 or better.
- **Soft Mustard** (#f1e7c6): selection and quiet tint fills only.

### Neutral

- **Warm Ivory** (#fffdf8): paper surfaces and card stock.
- **Poster Cream** (#fffaf2): the wall ground, the page background and the nav ground.
- **Cream Deep** (#f8f2e5): the plate ground before the video paints.
- **Silk** (#f3ead6) / **Silk Deep** (#e9dcc2): secondary surfaces and tonal layering below the hero.
- **Espresso Obsidian** (#2c1b10): primary text and the Book label. Never pure black.
- **Studio Taupe** (#7c5b40): supporting copy and marginal values. Warm, never grey.
- **Hairline** (rgba(44, 27, 16, 0.12)): the band rules, the vertical seam and inset plate ring.

### Named Rules

**The One Accent Rule.** Mustard is the only accent color in the system. No red, no cool blue, no green, no second warm hue competing with the gold.

**The Ivory Ground Rule.** Backgrounds are ivory, cream or cream-deep. A brown or espresso field is never a section background; espresso is text and linework only.

**The Mustard-Field Rule.** Mustard may fill a control, a mark or the Book block. It is never a page, section or card background.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Arial)
**Body Font:** Schibsted Grotesk (with Helvetica Neue, Arial)

**Character:** One precise, slightly wide grotesk does all the talking. The headline carries the poster; labels are tracked caps; supporting copy stays quiet. There is no serif, no italic voice and no second family. Clinical confidence comes from scale and alignment, never from ornament.

### Hierarchy

- **Display** (600, clamp 2.35rem to 3.6rem, line-height 0.94, -0.035em): the exact client headline on phones. The Spanish headline uses its own smaller clamp because it runs longer. Uppercase is never applied.
- **Display Large** (600, clamp 3.4rem to 5.5rem, line-height 0.94, -0.035em): the exact client headline from 1024px up. It occupies nine of twelve columns and breaks over three lines.
- **Body** (400, 1rem, line-height 1.6): the subtitle and running copy, capped near 46ch.
- **Lede** (400, 0.95rem, line-height 1.625): the subtitle on phones, and quiet long-form copy elsewhere.
- **Small** (400, 0.875rem, line-height 1.375): the consultation detail and the practice credit name.
- **Label** (600, 0.75rem, uppercase, 0.16em): the Book label, Explore link, studio caption, marginal values and consultation label.
- **Micro** (600, 0.7rem, uppercase, 0.18em to 0.22em): the sitewide eyebrow utility and nav meta. Never below 11px.

### Named Rules

**The One Voice Rule.** Schibsted Grotesk is the only family in the hero. No serif, no display face, no mono. If a surface needs a second voice, it needs a better hierarchy instead.

**The Exact Headline Rule.** The client headline "Where Advanced Skincare Meets Timeless Beauty" is set exactly, in one h1, with no added words or line breaks that change its reading.

**The No-Eyebrow-Chip Rule.** Do not float a tracked-caps label immediately above the h1. The practice name and Patricia sit in the bottom-left imprint, and the studio caption belongs to the plate.

**The Marginal-Values Rule.** The three values are a right-marginal column baseline-aligned to the last line of the headline on desktop. On phones they drop below the plate as one wrapped line. They are never a centered row of chips.

## Layout

The hero is a twelve-column poster inside a 100rem frame, with 56px gutters on desktop and 20px on mobile. The top module gives nine columns to the headline and three to the marginal values. A hairline closes it. The measured band below splits six and six at a 1px vertical seam: copy, Book, Explore and the consultation line on the left; the captioned studio plate on the right. The practice imprint closes the left column, bottom-aligned to the plate.

The plate is 16:9 and bleeds off the right edge of the frame (`lg:mr-[-3.5rem]`), so it reads as printed stock running past the trim rather than a framed object. On phones it bleeds edge to edge with `-mx-5` and begins inside the first viewport at 390x844.

On mobile the stack is reading order: headline, subtitle, Book, Explore, consultation line, studio plate, values, practice imprint. Book is fully visible from 360x640 up. The hero is at least one viewport tall (`100svh`), with 80px of top padding to clear the 64px fixed header.

Rhythm: 4, 8, 12, 16, 24, 32 and 56px steps. The headline sits 24px above the closing hairline; the band opens with 20 to 24px of padding; Book follows the subtitle by 24px; the consultation row sits 20px below the actions. Sections elsewhere keep 56 to 96px vertical padding.

**The Poster-Module Rule.** At large sizes the hero is always a headline module over a measured two-column band. Do not center a single column over the video; the module is the world.

**The Book-Above-The-Fold Rule.** On any phone from 360x640 up, the primary Book action is fully visible in the first viewport. If content must give, the values and imprint move below the plate, never the booking.

## Elevation & Depth

Flat by default, and flat at rest everywhere in the hero. Nothing floats, nothing casts a shadow, nothing is framed. Depth comes from the plate's inset 1px ring, the hairline seams and the contrast between unprinted stock and photographic footage.

Legacy `shadow-soft` and `shadow-lift` tokens remain in use below the hero until those sections migrate. Do not add them to new work.

### Shadow Vocabulary

- **Legacy soft** (`--shadow-soft`): existing sections below the hero, pending migration.
- **Legacy lift** (`--shadow-lift`): existing raised surfaces below the hero, pending migration.

### Named Rules

**The Flat-By-Default Rule.** New surfaces are flat at rest. The hero uses no shadow at all; a plate is separated by a ring and a caption, not by elevation.

**The No-Soft-Card Rule.** Do not put a large blurred shadow and a 24px radius on a content card. Paper is square, thin-edged and matte.

## Shapes

The hero is square: no border radius on the Book block, the plate, the media control or any band. Hairlines are 1px; the caption mark is an 8px square; the pause control is a 44px square. The only rounding is the 2px focus outline used sitewide for keyboard focus.

Legacy pills (999px) and the 1.5rem card radius remain below the hero. They do not appear in the Protocol Wall surfaces.

**The No-Radius Rule.** There is no decorative radius in the hero. If an element looks like a chip, a pill or a card, it is the wrong element.

## Components

### Buttons

- **Shape:** square, 56px tall, 19rem wide on desktop and full width on phones.
- **Primary:** flat mustard (#c3a033) field, espresso label, uppercase 0.75rem at 0.16em, 20px side padding, arrow pinned to the right edge. Hover lightens to #d8ba55 over 200ms and the arrow slides 4px.
- **Focus:** a 2px deep-mustard outline at 3px offset, never a glow.
- **Secondary:** no box. Espresso uppercase label with a 15px arrow, hover shifts to deep mustard ink. On phones it sits under the primary, not beside it.

### Studio Plate

- **Shape:** square 16:9, edge-bleeding on the right, 1px inset espresso ring at 10% opacity.
- **Caption:** above the plate, not over it: an 8px mustard square and the tracked-caps line "The Studio · Boca Raton".
- **Media:** the client's own video, muted, looping, started only when a quarter in view.
- **Control:** a 44px square mustard button at the bottom-right of the plate, with Pause and Play labels that swap with state.
- **Reduced motion:** the video is hidden, the poster is shown, playback is paused and the control is removed.

### Consultation Row

A two-column definition list under the actions: a tracked-caps mustard-ink label ("Your First Visit") and the visit name with its one-line description in taupe. A hairline closes the row above. No price and no duration appear until the client confirms them.

### Practice Imprint

The bottom-left close: "The Arc Beauty Services" in tracked caps deep mustard ink, then "Patricia Dumeus, Licensed Esthetician" in espresso and taupe. It replaces both the old eyebrow chip and the brass plaque, and it is never placed above the headline.

### Navigation

Espresso links on poster cream, 0.7rem uppercase with 0.14em tracking, the frozen logo centered, language, phone, cart and a mustard Book Now pill on the right. The home hero is cream, so the nav never switches to the on-dark palette. Below 1024px the links collapse into a menu; the primary Book action stays visible.

## Motion

The poster is typeset once, then holds still. The headline is uncovered from the baseline with a clip-path reveal (`hero-unset`, 0.95s); the subtitle, actions, consultation row, plate and imprint settle upward in a short stagger (`hero-settle`, 0.7s, 100 to 240ms delays). Hover transitions run at 200ms; the arrow moves at 300ms on `cubic-bezier(0.23, 1, 0.32, 1)`.

Under `prefers-reduced-motion: reduce` both keyframes are removed, the video is paused and the poster is shown. Nothing loops decoratively.

**The Set-Once Rule.** The hero animates on load only. Do not add scroll-linked motion, parallax or a second reveal inside the first viewport.

## Do's and Don'ts

### Do:

- **Do** keep the logo exactly as supplied; never redraw, recolor or resize it.
- **Do** keep the client's studio video in the hero, never a still, except the reduced-motion poster fallback.
- **Do** keep Book as the primary action, fully visible in the first viewport from 360x640 up.
- **Do** set the exact client headline in one h1 at poster scale.
- **Do** use one grotesk voice; the headline, labels and body share the family.
- **Do** use mustard as a flat field only on controls and marks.
- **Do** keep paper flat, square and hairline-edged.
- **Do** put the practice name, Patricia and her credential in the bottom-left imprint.
- **Do** state only real prices, durations and claims; omit what the client has not confirmed.
- **Do** respect `prefers-reduced-motion`: pause the video, show the poster, remove the typesetting reveal.
- **Do** keep a visible pause control on any autoplaying footage.

### Don't:

- **Don't** use red anywhere, including error and sale accents.
- **Don't** use brown or espresso as a section background.
- **Don't** use a serif, a brass gradient, an arch, a plaque or a letterpress slip in the hero.
- **Don't** float a tracked-caps eyebrow immediately above the h1.
- **Don't** put soft shadows or rounded corners on new surfaces.
- **Don't** use pills inside the Protocol Wall surfaces; pills are legacy below the hero.
- **Don't** use em dashes in site copy; en dashes only in numeric ranges.
- **Don't** invent prices, durations, review portraits or credentials.
- **Don't** loop decorative motion or animate the hero more than once.
