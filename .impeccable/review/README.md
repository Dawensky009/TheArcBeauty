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
- Book button rects: 606-654 at 1440x900, 499-547 at 390x844, 487-535 at 375x667, 485-533 at 360x640. Fully visible in every first viewport.
- Spanish Book rects: 650-698 at 1440x900, 527-575 at 390x844.
- The studio film fills the viewport: 0-900 at 1440x900, 0-844 at 390x844, edge to edge.
- Index card thumbnails: 775-847 at 1440x900, 683-731 at 390x844.
- Video behaviour: starts when a quarter in view (currentTime 9.25 after the settle), pause control toggles Pause/Play, and the film pauses when it leaves the viewport.
- Nav: transparent with cream links and the cream logo over the film; after 8px of scroll it becomes cream at 85% and the ink logo returns.
- `prefers-reduced-motion: reduce`: video hidden, poster shown, video paused, pause control hidden, hero copy visible.
- `impeccable detect http://localhost:3100/en` and `/es`: 17 findings each. The only hero finding is the intentional practice-name credit above the h1 (`hero-eyebrow-chip`); everything else is outside the hero.
- Static `impeccable detect components/sections/hero.tsx`: 0 findings.

The hero's own media is the client's video (`/media/hero.mp4`) and its poster (`/media/hero-poster.jpg`). The three index card thumbnails reuse existing catalog imagery from `lib/images.ts`; the hero adds no new raster.
