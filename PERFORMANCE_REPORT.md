# Performance report

Written for: the team deciding whether the site is ready to launch.

Measured on the production build (`npm run build`, then `npm run preview`) with Lighthouse 12 and Google Chrome. Numbers are from this environment, not field data.

## Lighthouse

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | FCP | Speed index |
|---|---|---|---|---|---|---|---|---|---|
| Desktop | 100 | 100 | 100 | 66* | 0.7 s | 0 | 0 ms | 0.2 s | 0.3 s |
| Mobile (simulated throttling) | 93 | 100 | 100 | 66* | **3.2 s** | 0.001 | 0 ms | 1.7 s | 1.7 s |

\* SEO is 66 on purpose. The site is `noindex`, and `robots.txt` disallows all crawling, because this is an independent preview that ALT has not authorised. Lighthouse flags that as "page is blocked from indexing".

### Against the brief's targets

| Target | Result | Status |
|---|---|---|
| Performance 90+ | Desktop 100, mobile 93 | Met |
| Accessibility 95+ | 100 | Met |
| Best practices 95+ | 100 | Met |
| SEO 95+ | 66, by design | Not applicable while noindex |
| LCP 2.5 s or less | Desktop 0.7 s. Mobile 3.2 s (simulated) | **Mobile not met in Lighthouse** |
| CLS 0.1 or less | 0 to 0.001 | Met |
| TBT | 0 ms | Met |

## Mobile LCP: what was done, and what the numbers say

The LCP element is the entrance photograph. The steps below were made in order.

1. **Preload the hero image** (`<link rel="preload">` in `index.html`), so the image starts downloading early.
2. **Lazy-load Visit and Gallery** (`React.lazy`). They are not needed on the first screen.
3. **Defer smooth scrolling** until `load`. Lenis no longer runs during first paint.
4. **Logo to WebP**, 58 kB → 8 kB. The logo is on the first screen.
5. **Lazy-load the fire-loop poster.** It is fetched only near the section (600 px margin), so it no longer competes with the hero.
6. **Static hero in the HTML shell.** The photograph is in `index.html`, outside React's root, so it can paint before the bundle runs. On mount, React moves that same element into the threshold section. The browser does not decode a second copy. Before this step, React re-created the image after mount, and Lighthouse attributed LCP to the new element.

After these steps, the browser itself measures LCP at **1.4 s** under the same throttling profile (4× CPU, 1.6 Mbps, 150 ms RTT, set through the Chrome DevTools protocol). The LCP element is the hero image, which finishes downloading at about 1.2 s.

Lighthouse's simulator still reports 3.2 s. It attributes LCP to the image node, and its simulated timeline puts that paint later than the browser's own trace does. Its main-thread numbers are small (534 ms total, 180 ms bootup), so JavaScript execution is not the reason. I could not find a further change that moves the simulated figure without changing what the page does, so this is recorded as a known gap, not as met.

**If the simulated figure must be met:** split GSAP's ScrollTrigger into the hero chunk only, to shrink the main bundle (415 kB raw, 137 kB gzipped). Or render the hero copy into the HTML shell as well, so the first screen needs no JavaScript.

## Bundle and assets

| Asset | Size | Notes |
|---|---|---|
| Main JavaScript (`index-*.js`) | 415 kB raw, 137 kB gzipped | React, React Router, GSAP with ScrollTrigger, Lenis, app code |
| Visit route | 2.1 kB | Loaded on demand |
| Gallery route | 1.8 kB | Loaded on demand |
| Styles (`index-*.css`) | 26 kB raw, 5.6 kB gzipped | Includes self-hosted font declarations |
| Fonts | Woff/Woff2, Latin subset in use | Loaded on demand per unicode range |
| Photographs (`public/media/stills`) | 6.7 MB on disk: 1.4 MB AVIF, 1.9 MB WebP, 3.3 MB JPEG | A visitor downloads one format per image |
| Hero photograph, 800 px | AVIF 91 kB, WebP 127 kB, JPEG 204 kB | The browser takes the first format it supports |
| Fire loop (`fire-loop.mp4`) | 0.98 MB | Loads only near the section (`preload="none"`) |
| Fire loop poster | 79 kB | Fetched only near the section |
| Logo (`logo-alt.webp`) | 8 kB | Keyed to transparency |

## Memory

Chromium, 10 cycles of Home → Visit → Gallery → Home, with a forced garbage collection before each reading:

- JS heap: 2.5 MB before, 3.5 MB after (+1.0 MB).
- DOM nodes, pin spacers and video elements stayed flat across the cycles (checked in the QA suite).

Not measured: GPU memory, heap in WebKit (the heap check is Chromium-only in this setup), and memory over a long session.

## Not measured

- **Field (real-user) metrics.** None exist yet.
- **Frame rate during the hero scrub, and GPU cost.** These need a browser profiler run on real hardware.
- **Firefox.** Blocked on this machine (see QA_REPORT.md).
- **A real mid-range phone.** The mobile numbers are simulated.
