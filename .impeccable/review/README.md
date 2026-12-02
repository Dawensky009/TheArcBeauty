# Review captures

All six captures are the first viewport only (`captureBeyondViewport: false`) and were taken from a production build, not the dev server, so no Next.js badge appears.

| File | Viewport | URL | Build |
| --- | --- | --- | --- |
| `desktop.png` | 1440 x 900 | `http://localhost:3100/en` | `npm run build`, then `next start -p 3100` |
| `mobile.png` | 390 x 844 | `http://localhost:3100/en` | same |
| `mobile-375.png` | 375 x 667 | `http://localhost:3100/en` | same |
| `mobile-360.png` | 360 x 640 | `http://localhost:3100/en` | same |
| `desktop-es.png` | 1440 x 900 | `http://localhost:3100/es` | same |
| `mobile-es.png` | 390 x 844 | `http://localhost:3100/es` | same |

Captured 2026-12-02 by driving Chrome 158 headless over the DevTools Protocol (`Emulation.setDeviceMetricsOverride`), because Chrome's `--window-size` clamps below about 500px on Windows.

Hero-only evidence from the same build:

- `document.documentElement.scrollWidth` equals the viewport width at every size, in both languages (no horizontal overflow).
- Book button rects: 606-654 at 1440x900, 499-547 at 390x844, 460-508 at 375x667, 459-507 at 360x640. Fully visible in every first viewport.
- Spanish Book rects: 650-698 at 1440x900, 527-575 at 390x844.
- Client values line rects: 686-725 at 1440x900, 639-676 at 390x844, 600-637 at 375x667, 599-636 at 360x640. The copy block tightens to `3vh` below the eyebrow on screens under 700px tall so the line stays whole.
- Spanish values line rects: 730-769 at 1440x900, 667-704 at 390x844.
- Logo: 128 x 64 at 1440x900, 96 x 48 at 390x844 and smaller. The nav is 80px tall.
- The studio film fills the viewport: 0-900 at 1440x900, 0-844 at 390x844, edge to edge.
- Index cards: 779-879 at 1440x900, 735-805 and 815-883 at 390x844; Spanish 823-923 at 1440x900, 763-833 and 843-916 at 390x844. Card descriptions use `bg-cream/95` under the text.
- Video behaviour: starts when a quarter in view, pause control toggles Pause/Play, and the film pauses when it leaves the viewport.
- Nav: transparent with cream links and the cream logo over the film; after 8px of scroll it becomes cream at 85% and the ink logo returns. The top scrim is stronger so the language switch keeps contrast over bright frames.
- `prefers-reduced-motion: reduce`: video hidden, poster shown, video paused, pause control hidden, hero copy visible.
- `impeccable detect http://localhost:3100/en` and `/es`: 16 findings each. The only hero finding is the intentional practice-name credit above the h1 (`hero-eyebrow-chip`); everything else is outside the hero.
- Static `impeccable detect components/sections/hero.tsx`: 0 findings.
- `/en/treatments` and `/es/treatments` each render 53 service links, including the new Vaginal waxing and the Ear Candling category.

The hero's own media is the client's video (`/media/hero.mp4`) and its poster (`/media/hero-poster.jpg`). The three index card thumbnails reuse existing catalog imagery from `lib/images.ts`; the hero adds no new raster.
