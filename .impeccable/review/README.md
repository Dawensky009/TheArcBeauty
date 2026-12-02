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

Captured 2026-12-01 by driving Chrome 158 headless over the DevTools Protocol (`Emulation.setDeviceMetricsOverride`), because Chrome's `--window-size` clamps below about 500px on Windows.

Hero-only evidence from the same build:

- `document.documentElement.scrollWidth` equals the viewport width at every size, in both languages (no horizontal overflow).
- Book button rects: 506-562 at 1440x900, 380-436 at 390x844, 375-431 at 375x667, 370-426 at 360x640. Fully visible in every first viewport.
- Spanish Book rects: 489-545 at 1440x900, 391-447 at 390x844.
- Video rect at 390x844 starts at y=632 with a 219px height, so 212px sits above the fold. At 1440x900 the plate is 428-824 and bleeds to the right edge.
- Video behaviour: plays when 25% in view (currentTime 8.98 after the settle), pauses out of view, pause control toggles Pause/Play.
- `prefers-reduced-motion: reduce`: video hidden, poster shown, video paused, pause control hidden, headline reveal removed.
- `impeccable detect http://localhost:3100/en` and `/es`: 16 findings each, all outside the hero. No hero finding in either language.
- Static `impeccable detect components/sections/hero.tsx`: 0 findings.

The hero does not ship any raster of its own. The only raster in the first viewport is the client's video (`/media/hero.mp4`) and its poster (`/media/hero-poster.jpg`), both studio-supplied assets.
