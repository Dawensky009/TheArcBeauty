---
name: The Arc Beauty Services
description: A corrective skincare studio in Boca Raton, shown through its own film, full frame and graded warm, with cream type over espresso scrims and a mustard booking action.
colors:
  ivory: "#fffdf8"
  cream: "#fffaf2"
  cream-deep: "#f8f2e5"
  silk: "#f3ead6"
  silk-deep: "#e9dcc2"
  sand: "#cdb37e"
  obsidian: "#2c1b10"
  scrim: "#1b1108"
  stone: "#7c5b40"
  stone-light: "#8a6647"
  gold: "#df8e07"
  gold-bright: "#f2a32a"
  gold-soft: "#fbe9c9"
  gold-ink: "#8a5a00"
  line: "rgba(44, 27, 16, 0.12)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.35rem, 5.4vw, 5rem)"
    fontWeight: 600
    lineHeight: 0.93
    letterSpacing: "-0.03em"
  display-es:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.2rem, 4.2vw, 3.9rem)"
    fontWeight: 600
    lineHeight: 0.93
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.625
  body-large:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  action:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0"
  values:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0"
  micro:
    fontFamily: "Schibsted Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    letterSpacing: "0.18em"
rounded:
  pill: "999px"
  control: "999px"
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
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.gold-bright}"
  button-secondary:
    textColor: "{colors.cream}"
    typography: "{typography.action}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  media-control:
    backgroundColor: "rgba(27, 17, 8, 0.7)"
    textColor: "{colors.cream}"
    size: "44px"
    rounded: "{rounded.control}"
---

# Design System: The Arc Beauty Services

## Overview

**Creative North Star: "The Studio Screen"**

The Arc opens on its own film, graded warm so the white-walled studio reads like the room at dusk. The footage fills the frame, warm scrims carry the contrast, and the exact client headline sits in it in cream at poster scale. A mustard pill books the visit, a quiet ringed pill opens the treatment catalog, and nothing sits between the headline and the footage: the film owns the whole viewport.

The hero is a plain film credit, not a campaign layout. The headline is the first thing in the copy block, with no kicker, badge, rule, icon or glass above or around it. The subtitle names Patricia Dumeus and her licensed esthetician credential, the buttons are sentence-case, and the client's values close the block as a single plain sentence. The video is never replaced by a still except the reduced-motion poster. The interface stays quiet so the room can be seen.

**Key Characteristics:**

- The client's own studio film, full-bleed, looping and graded warm.
- Cream type over warm espresso scrims, never flat white on raw video.
- One accent, mustard, carried by the Book pill alone.
- A single grotesk voice; no serif.
- Flat sentence-case pills and a quiet circular film control; no cast shadows, no blur, no icons.
- The exact client headline first, Book then Explore, then the client's values as a plain sentence.
- No entrance animation in the hero; only the film and control state change.
- No red, no brown section grounds, no em dashes.

## Colors

A warm room filmed in low light, with one amber signal and cream type.

### Primary

- **Amber Signal** (#df8e07): the single accent. The filled Book pill and the focus signal on light surfaces. It never becomes a page wash and is not used on the media control.
- **Amber Sheen** (#f2a32a): hover only, one step lighter.
- **Deep Amber Ink** (#8a5a00): small accent text on light surfaces, card arrows, focus outline.
- **Soft Amber** (#fbe9c9): selection and quiet tint fills only.

### Neutral

- **Warm Ivory** (#fffdf8): light surfaces and card stock.
- **Poster Cream** (#fffaf2): the page ground once the film ends, and the nav ground on scroll.
- **Cream Deep** (#f8f2e5): quiet section fills and inset media ground.
- **Silk** (#f3ead6) / **Silk Deep** (#e9dcc2): secondary surfaces and tonal layering.
- **Espresso Obsidian** (#2c1b10): primary text on light surfaces and the Book label. Never pure black.
- **Scrim Espresso** (#1b1108): the film scrims and the media control ground. Not a section background.
- **Studio Taupe** (#7c5b40): supporting copy and meta.
- **Cream Type** (#fffaf2 at 75 to 100%): headline, subtitle and values over the film.
- **Hairline** (rgba(44, 27, 16, 0.12)): card rings, rules and nav border.

### Scrims

- **Warm grade**: the film and its poster run through one light grade: brightness 0.86, contrast 1.06, saturation 0.82, sepia 0.12, then an amber multiply layer (#c9822e at 20%) and a faint top-to-bottom espresso wash (38% to transparent to 50%). The grade brings the fluorescent studio inside the palette. It never replaces the footage.
- **Copy wash (phones)**: #1b1108 from 82% at the top through 58% in the middle to 78% at the bottom, covering the full frame.
- **Copy wash (640px up)**: #1b1108 from 92% at the left through 62% in the middle to 40% at the right.
- **Top falloff**: #1b1108 at 72% to transparent over 128px, protecting the nav.
- **Bottom falloff**: #1b1108 at 70% through 22% to transparent over 176px, grounding the film and the media control.

Scrims and the warm grade are lighting, not a background color. They are never used as a flat section field. Contrast comes from the scrim, never from a text shadow or glow.

### Named Rules

**The One Accent Rule.** Mustard is the only accent color in the system. No red, no cool blue, no green, no second warm hue competing with the gold.

**The Film-Not-Field Rule.** The hero ground is the client's footage. Do not replace it with a brown, cream or gradient panel; a still is allowed only as the reduced-motion poster. Grade the footage warm; never present raw fluorescent white walls ungraded.

## Typography

**Display Font:** Schibsted Grotesk (with Helvetica Neue, Arial)
**Body Font:** Schibsted Grotesk (with Helvetica Neue, Arial)

**Character:** One precise, slightly wide grotesk does all the talking, in normal case. The headline is the first line in the hero; the subtitle and values read as plain sentences. There is no tracked-caps eyebrow, no serif and no second family.

### Hierarchy

- **Display** (600, clamp 2.35rem to 5rem at 5.4vw, line-height 0.93, -0.03em): the exact client headline in English. It is capped at 16ch and never uppercased.
- **Display ES** (600, clamp 2.2rem to 3.9rem at 4.2vw, line-height 0.93, -0.03em): the longer Spanish headline, set one step smaller so it holds the same block.
- **Subtitle** (400, 0.95rem on phones, 1.125rem from 640px up, line-height 1.625, cream at 90%, capped at 34rem, ragged right with `text-pretty`): the hero support copy in one plain sentence. It names Patricia Dumeus, licensed esthetician, and Boca Raton, with non-breaking spaces so the name and city never split across lines.
- **Actions** (600, 0.95rem, line-height 1.5, tracking 0): Book and Explore in sentence case, exactly as supplied in the dictionary: Book your experience / Explore treatments; Reserva tu experiencia / Explorar tratamientos. Never uppercased and never tracked out.
- **Values** (400, 0.9375rem, line-height 1.625, tracking 0, cream at 80%): the client's three values as one plain sentence under the actions, with middle dots. Non-breaking groups keep each value and its trailing dot together, so lines break only after a separator. Never uppercased, never split into badges or dotted micro-caps.
- **Micro** (600, 0.7rem, uppercase, 0.18em): sitewide section eyebrows and nav meta below or outside the hero. Never in the hero; never below 11px.

### Named Rules

**The One Voice Rule.** Schibsted Grotesk is the only family in the hero. No serif, no display face, no mono.

**The Exact Headline Rule.** The client headline "Where Advanced Skincare Meets Timeless Beauty" is set exactly, in one h1, with no added words or line breaks that change its reading.

**The No-Kicker Rule.** The headline is the first line of the hero copy. Do not put the practice name, a tracked-caps eyebrow, a short rule, a badge or a second label above it.

**The Plain-Values Rule.** The client's values stay a sentence in normal case. Do not turn them into tracked caps, chips, badges or dotted micro-labels.

## Layout

The hero is one full-bleed film behind a 100rem content frame, with 20px gutters on phones, 32px at 640px and 56px from 1024px. The copy block is capped at 64rem and sits optically centred in the viewport between the 80px fixed header and the bottom padding. The headline is followed by the subtitle at 16 to 24px, the two pills at 20 to 36px, then the values sentence at 16 to 28px.

The copy block uses auto vertical margins inside a full-height flex column: it centres when there is room and rests against the header when there is not, so nothing is ever clipped. The hero is at least one viewport tall (`100svh`), with 96 to 112px of top padding to clear the header. Bottom padding is 72px on phones to reserve the film-control lane, 24px from 640px and 40px from 1024px.

On mobile the order is: headline, subtitle, Book, Explore, values. Book is fully visible from 360x640 up. On screens under 700px tall the block's vertical padding tightens to 6px and the copy spacing closes to 16, 20 and 16px, so the values sentence stays whole and clears the control at 360x640 in both languages. The film owns the bottom edge; there are no cards, widgets or links pinned over it. The media control sits bottom-right in its own lane, clear of the copy.

Rhythm: 4, 8, 12, 16, 24, 32 and 56px steps. The film bleeds to every edge; the content never does.

**The Full-Frame Rule.** The studio film always fills the viewport. Do not inset it, frame it, arch it or turn it into a card.

**The Book-Above-The-Fold Rule.** On any phone from 360x640 up, the primary Book action is fully visible in the first viewport, the values stay on screen, and the film control never collides with the copy. If content must give, spacing and padding tighten first, never the booking.

## Elevation & Depth

Depth comes from the film, its warm grade and its scrims, not from stacked panels, shadows or blur. The copy, pills and values sit directly on the footage. Hero controls are flat: fill, ring and colour carry state. There is no backdrop blur, no text shadow and no cast shadow in the hero.

Legacy `shadow-soft` and `shadow-lift` tokens remain in use below the hero. The hero has no shadow token.

### Shadow Vocabulary

- **Hero**: none. Elevation is the scrim over the film.
- **Legacy soft** / **Legacy lift**: existing sections below the hero, pending migration.

### Named Rules

**The No-Panel Rule.** Do not put the hero copy in a card, a panel, a glass box or a gradient slab. The scrim is the only separation from the film.

## Shapes

The hero is soft: pills for both actions. The pause control is a 44px circle in translucent espresso with a cream ring. Focus rings are 2px with a 3px offset.

This soft vocabulary matches the sections below the hero. The earlier square poster experiment is retired.

**The Pill-Action Rule.** Book and Explore are pills. Do not square them, outline them as boxes or turn them into text links with rules.

## Components

### Buttons

- **Primary:** amber pill, 600 0.95rem sentence-case label, 28px side padding, 14px vertical padding, no icon, no shadow. Hover lightens to #f2a32a; active returns to #df8e07. No lift.
- **Secondary:** transparent pill with a 1px inset cream ring at 45%, cream 600 0.95rem sentence-case label, 24px side padding, 14px vertical padding, no backdrop blur, no icon. Hover fills cream at 10% and strengthens the ring to 75%; active fills at 15%.
- **Focus:** 2px cream outline at 3px offset on the film, never a glow.
- **Order:** Book first, Explore second. On phones they stack full width; from 640px they sit side by side with a 12px gap.

### Studio Film

- **Media:** the client's own video, muted, looping, started only when a quarter in view, graded warm through one filter chain shared by the poster.
- **Scrims:** a warm grade layer, a copy wash for the type (full-frame on phones, left-to-right from 640px up), a top falloff for the nav and a bottom falloff that grounds the film.
- **Control:** a 44px circular button in translucent espresso with a cream ring and cream pause/play icon, bottom-right, clear of the copy. No accent fill. Labels swap with state.
- **Reduced motion:** the video is hidden, the poster is shown (with the same warm grade), playback is paused and the control is hidden.

### Navigation

At the top of the home page the nav is transparent with cream links and the cream logo, because it sits over the film. After 8px of scroll it becomes cream at 85% with a blur, the ink logo returns and the links turn taupe. Other pages always use the ink palette. The mustard Book Now pill is constant. The nav is 80px tall; the logo is 48px on phones and 64px from 1024px, so the supplied wordmark reads at a glance.

## Motion

Nothing enters on load: the copy, pills and values are present immediately. Hover and control feedback are 200ms colour transitions. The film plays when a quarter of it is in view and pauses when it leaves. Under `prefers-reduced-motion: reduce` the poster is shown, the video never starts and the control is hidden. A visible pause control is always available while the film plays.

**The Film-Once Rule.** No entrance animation, parallax, scroll-linked zoom or decorative motion inside the hero. The film is the only moving element.

## Do's and Don'ts

### Do:

- **Do** keep the logo's supplied artwork; never redraw or recolor it. Scale the block only, and keep it at 48px mobile / 64px desktop in the 80px nav.
- **Do** keep the client's studio video full frame in the hero, never a still, except the reduced-motion poster.
- **Do** grade the footage warm so the white-walled studio sits inside the espresso palette.
- **Do** keep Book as the primary action, fully visible in the first viewport from 360x640 up.
- **Do** set the exact client headline in one h1 at poster scale as the first line of the hero copy.
- **Do** use cream type over the scrims and one mustard accent.
- **Do** name Patricia Dumeus and her licensed esthetician credential in the subtitle, and keep the client's values line as a plain sentence under the actions.
- **Do** keep a visible pause control on the film, in its own lane clear of the copy.
- **Do** state only real prices, durations and claims; omit what the client has not confirmed.
- **Do** respect `prefers-reduced-motion`: pause the video, show the poster, hide the control.

### Don't:

- **Don't** use red anywhere, including error and sale accents.
- **Don't** use brown or espresso as a section background; the scrim belongs to the film only.
- **Don't** inset, frame, arch or card the hero video.
- **Don't** replace the film with a flat color panel or a still outside reduced motion.
- **Don't** present raw cool-white fluorescent footage ungraded; it breaks the warm palette.
- **Don't** use a serif or a second display family.
- **Don't** put a tracked-caps kicker, rule, badge or practice-name eyebrow above the headline.
- **Don't** set the values as uppercase micro-labels, chips or dotted badges.
- **Don't** add icons or arrows inside the hero pills, backdrop blur, text shadows, cast pill shadows or hover lift.
- **Don't** stagger or animate the hero copy in; the film is the only moving element.
- **Don't** invent prices, durations, review portraits or credentials.
- **Don't** use em dashes in site copy; en dashes only in numeric ranges.
