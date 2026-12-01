# Review captures

All four captures are the first viewport only (`captureBeyondViewport: false`) and were taken from a production build, not the dev server, so no Next.js badge appears.

| File | Viewport | URL | Build |
| --- | --- | --- | --- |
| `desktop.png` | 1440 x 900 | `http://localhost:3100/en` | `npm run build`, then `next start -p 3100` |
| `mobile.png` | 390 x 844 | `http://localhost:3100/en` | same |
| `mobile-375.png` | 375 x 667 | `http://localhost:3100/en` | same |
| `mobile-360.png` | 360 x 640 | `http://localhost:3100/en` | same |

Captured 2026-12-01 by driving Chrome 158 headless over the DevTools Protocol (`Emulation.setDeviceMetricsOverride`), because Chrome's `--window-size` clamps below about 500px on Windows.

Hero-only evidence from the same build:

- `document.documentElement.scrollWidth` equals the viewport width at all four sizes (no horizontal overflow).
- Book button rects: 667-715 at 1440x900, 542-590 at 390x844 and 375x667, 542-590 at 360x640.
- Video rect at 390x844 starts at y=684, so 160px of its 287px height sits above the fold.
- Video behaviour: plays when 25% in view, pauses out of view, pause control toggles Pause/Play.
- `prefers-reduced-motion: reduce`: video hidden, poster shown, video paused, door animation removed.
- `impeccable detect http://localhost:3100/en`: 16 findings, all outside the hero.

The hero does not ship any raster of its own. The only raster in the first viewport is the client's video (`/media/hero.mp4`) and its poster (`/media/hero-poster.jpg`), both studio-supplied assets.
