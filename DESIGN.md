---
name: The Arc Beauty Services
description: A corrective skincare studio in Boca Raton, designed as a private consulting room of ivory, brass and letterpress.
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
    fontSize: "clamp(2.15rem, 4vw, 3.9rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    letterSpacing: "0.16em"
  plaque:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  slip: "3px"
  control: "2px"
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
    rounded: "{rounded.control}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
  button-secondary:
    textColor: "{colors.obsidian}"
    typography: "{typography.label}"
    padding: "8px 8px"
  card-appointment:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.obsidian}"
    rounded: "{rounded.slip}"
    padding: "16px 16px"
---

# Design System: The Arc Beauty Services

## Overview

**Creative North Star: "The Consulting Room"**

The Arc is presented as a private practice you step into, not a spa landing page. Warm ivory walls, a brass name plaque, a letterpress appointment slip and one tall arched window holding the studio's own footage. The room is quiet and exact: specificity earns trust, and luxury is the setting rather than the claim.

Materials carry the depth. Brass is a metal gradient, paper is flat stock with a hairline edge, and the only ornament is a 3px mustard rule or a live caption. Nothing floats on a soft shadow, and nothing loops decoratively. The doorway opens once and then holds still.

The hero is the first expression of this world. The sections below it still use the older rounded, soft-shadow vocabulary; they are pending migration, and the two vocabularies must not be mixed inside one surface.

**Key Characteristics:**

- Warm ivory ground, espresso text, mustard hairlines.
- Brass and letterpress, not glassmorphism and soft UI.
- One accent (mustard); no red, no brown grounds.
- Real footage through a framed arch, with a pause control.
- Wide grotesk everywhere; one serif reserved for the plaque name.
- Squared 2–3px paper edges; the arch is the only curve.

## Colors

A warm neutral room lit by one mustard accent, with brass reserved for metal.

### Primary

- **Mustard Brass** (#c3a033): the single accent. Booking buttons, the 3px card bar, focus outlines, the plaque and frame gradient. It never becomes a background wash.
- **Brass Sheen** (#d8ba55): hover only, one step lighter than the accent.
- **Deep Brass Ink** (#765b12): small accent text, links on hover, the slip number. Legible on ivory at 6:1 or better.

### Neutral

- **Warm Ivory** (#fffdf8): paper surfaces, the appointment card, caption chips.
- **Room Cream** (#fffaf2): the wall ground and the page background.
- **Cream Deep** (#f8f2e5): inset media ground and quiet section fills.
- **Silk** (#f3ead6) / **Silk Deep** (#e9dcc2): secondary surfaces and tonal layering below the hero.
- **Espresso Obsidian** (#2c1b10): primary text and the primary button label. Never pure black.
- **Studio Taupe** (#7c5b40): body and meta text on ivory. Warm, never grey.
- **Hairline** (rgba(44, 27, 16, 0.12)): 1px card borders, rules and the wall seam.

### Named Rules

**The One Accent Rule.** Mustard is the only accent color in the system. Brass is a material, not a second accent. No red, no cool blue, no green, no second warm hue competing with the gold.

**The Ivory Ground Rule.** Backgrounds are ivory, cream or cream-deep. A brown or espresso field is never a section background; espresso is text and linework only.

**The Brass-Is-Metal Rule.** The brass gradient appears only on the name plaque and the arched frame. It is never used as a page or card background.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Arial)
**Body Font:** Schibsted Grotesk (with Helvetica Neue, Arial)
**Plaque Font:** Bodoni Moda (with Georgia, serif)

**Character:** A precise, slightly wide grotesk does the talking; a thin old-style serif appears once, engraved on brass, like a name on a door. The pairing is clinical confidence with a human hand, never fashion-editorial whimsy.

### Hierarchy

- **Display** (600, clamp 2.15rem to 3.9rem, line-height 1, -0.03em): the exact client headline and other page h1s. Uppercase is never applied to it.
- **Headline** (600, 1.125rem to 1.25rem, line-height 1.35): card and slip titles, the visit name.
- **Body** (400, 0.95rem to 1.05rem, line-height 1.6): supporting copy, capped near 42ch so the wall column stays readable.
- **Label** (600, 0.7rem, uppercase, 0.16em to 0.2em): eyebrows, plaque lines, values, meta labels, button text.

### Named Rules

**The Plaque Serif Rule.** Bodoni is reserved for Patricia's name on the brass plaque. It is never used for headings, buttons, slip numbers or body copy.

**The No-Eyebrow-Chip Rule.** Do not float a tracked-caps label immediately above an oversized h1. The practice name, the practitioner and the credential live on the plaque instead; that object is the kicker.

**The Exact Headline Rule.** The client headline "Where Advanced Skincare Meets Timeless Beauty" is set exactly, in one h1, with no added words or line breaks that change its reading.

## Layout

The hero is one room split 41/59 on large screens: an ivory wall holding the plaque, headline, appointment slip and values line, and a tall arched window holding the video. The wall and the window meet at a 1px hairline that starts below the header, not through it. Content is capped at 100rem with 56px gutters on desktop and 20px on mobile.

On mobile the two halves stack in reading order: plaque, headline, subtitle, appointment slip with Book above the fold, then the arch and the values line below it. The hero is at least one viewport tall (`100svh`), with 80px of top padding to clear the 64px fixed header. Booking must be visible without scrolling down to 360x640; the arch is the reward for the first scroll.

Rhythm: 4, 8, 12, 16, 24, 32 and 56px steps. The wall never crowds: 24px between plaque and headline, 16px to the subtitle, 24px to the slip, 20px to the values. Sections elsewhere keep 56 to 96px vertical padding.

**The Two-Halves Rule.** At large sizes the composition is always wall and room side by side. Do not center a single column over the video; the split is the world.

**The Book-Above-The-Fold Rule.** On any phone from 360x640 up, the primary Book action is fully visible in the first viewport. If content must give, the values line moves below the arch, never the booking.

## Elevation & Depth

Flat by default. Paper sits on the wall with a hairline border, not a drop shadow; the appointment slip has none at all. Depth comes from material and edge: the brass gradient's bevel, the 3px gold bar tipped onto the slip, a 1px inner rebate where the video meets the frame, and one soft outer shadow under the heavy brass frame so it stands off the wall.

Soft shadows survive only on floating interface over media: the caption chip and the pause control. Below the hero, the legacy `shadow-soft` and `shadow-lift` tokens remain in use until those sections migrate; do not add them to new work.

### Shadow Vocabulary

- **Frame stand-off** (`0 30px 60px -45px rgba(44, 27, 16, 0.6)`): the arched frame against the ivory wall.
- **Floating control** (`0 1px 2px rgba(44, 27, 16, 0.04), 0 8px 24px -12px rgba(44, 27, 16, 0.14), 0 24px 60px -34px rgba(44, 27, 16, 0.22)`): caption chip and pause button only.
- **Legacy soft** (`--shadow-soft`) and **legacy lift** (`--shadow-lift`): existing sections below the hero, pending migration.

### Named Rules

**The Flat-By-Default Rule.** New surfaces are flat at rest. A shadow is allowed only when an object floats over media or physically stands off the wall.

**The No-Soft-Card Rule.** Do not put a large blurred shadow and a 24px radius on a content card. Paper is square, thin-edged and matte.

## Shapes

Paper is squared: appointment slips use a 3px radius, buttons and controls 2px, the video rebate 2px. Hairlines are 1px; the gold top bar on a slip is 3px. The only large curve in the system is the arched window: `border-radius: 50% 50% 12px 12px / 22% 22% 0 0`, a segmental arch that reads as a framed window rather than a doorway.

Legacy pills (999px) and the 1.5rem card radius remain below the hero. They do not appear in the consulting-room surfaces.

**The Arch Rule.** There is at most one arch per surface. It is a frame for real footage, with a brass band 8 to 10px wide, an inner rebate and a caption. The arch is never a decorative shape behind text.

## Components

### Buttons

- **Shape:** squared 2px radius; 48px tall; full width inside the slip, inline elsewhere.
- **Primary:** mustard (#c3a033) ground, espresso label, 1px deep-brass edge, 14px by 24px padding, uppercase 0.72rem at 0.16em. The arrow sits 10px from the label and slides 4px on hover.
- **Hover / Focus:** hover lightens to #d8ba55 over 200ms; focus is a 2px deep-brass outline at 3px offset, never a glow. Active drops the arrow's travel.
- **Secondary:** no box. Espresso uppercase label with a 14px arrow, hover shifts to deep brass ink. It sits under the primary, not beside it on mobile.

### Cards / Containers

- **Corner Style:** 3px slip radius, 2px inner controls.
- **Background:** ivory (#fffdf8) on cream (#fffaf2).
- **Shadow Strategy:** none at rest.
- **Border:** 1px hairline, plus a 3px mustard bar across the top.
- **Internal Padding:** 16px on phones, 24px from 640px up.
- **Signature detail:** a "No. 01" slip number in tracked grotesk at the top right, and a hairline rule between the visit details and the actions.

### Navigation

Espresso links on ivory, 0.7rem uppercase with 0.14em tracking, the frozen logo centered, language, phone, cart and a mustard Book Now pill on the right. The home hero is ivory, so the nav never switches to the on-dark palette. Below 1024px the links collapse into a menu; the primary Book action stays visible.

### Signature Component: Brass Plaque

A 3px-radius brass plate carrying three lines: the practice name in tracked caps, Patricia's name in Bodoni, and her credential in tracked caps. The plate uses the brass gradient with an inset top highlight, an inset bottom shade, a 1px dark brass ring and engraved text shadows. It replaces the eyebrow chip and is the first object in the hero.

### Signature Component: Arched Window

A brass band holding the studio video. The band uses the same gradient, an outer 1px ring and a soft stand-off shadow; the video sits in a 1px espresso rebate. A small ivory caption chip with a static gold dot marks the studio, and a squared pause/play control sits opposite it. Motion: the arch opens once with a clip-path reveal, and the whole animation is removed under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** keep the logo exactly as supplied; never redraw, recolor or resize it.
- **Do** keep the client's studio video in the hero, never a still, except the reduced-motion poster fallback.
- **Do** keep Book as the primary action, fully visible in the first viewport from 360x640 up.
- **Do** set the exact client headline in one h1 with the display grotesk.
- **Do** put the practice name, Patricia and her credential on the brass plaque.
- **Do** use the brass gradient only for the plaque and the arch frame.
- **Do** use Bodoni only for Patricia's name on the plaque.
- **Do** keep paper flat, squared and hairline-edged.
- **Do** state only real prices, durations and claims; omit what the client has not confirmed.
- **Do** respect `prefers-reduced-motion`: pause the video, show the poster, remove the door animation.
- **Do** keep a visible pause control on any autoplaying footage.

### Don't:

- **Don't** use red anywhere, including error and sale accents.
- **Don't** use brown or espresso as a section background.
- **Don't** float a tracked-caps eyebrow immediately above the h1.
- **Don't** put soft shadows or 24px radii on new cards.
- **Don't** use pills inside the consulting-room surfaces; pills are legacy below the hero.
- **Don't** use em dashes in site copy; en dashes only in numeric ranges.
- **Don't** invent prices, durations, review portraits or credentials.
- **Don't** loop decorative motion or auto-open the arch more than once.
