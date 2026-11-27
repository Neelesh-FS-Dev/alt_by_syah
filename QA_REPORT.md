# QA report

Written for: the team and ALT, before launch. Every result below was produced by a command run in this environment. Nothing here is estimated.

## Results at a glance

| Check | Result |
|---|---|
| Automated browser suite, Chromium (Google Chrome) | **71 of 71 passed** |
| Automated browser suite, WebKit (Playwright build) | **69 of 69 passed** (the heap test is Chromium-only) |
| Automated browser suite, Firefox | **Not run: blocked.** See "Firefox" below |
| Accessibility scan, axe-core, WCAG 2.2 AA, five states | **0 violations** |
| Lighthouse, desktop | Performance 100, Accessibility 100, Best practices 100, SEO 66* |
| Lighthouse, mobile (simulated) | Performance 93, Accessibility 100, Best practices 100, SEO 66* |
| TypeScript and production build | Pass |
| Lint (oxlint) | 0 warnings, 0 errors |
| JS heap after 10 route cycles (Chromium) | +1.0 MB after forced GC (2.5 → 3.5 MB) |

\* SEO is 66 on purpose: the site is `noindex` and `robots.txt` disallows it, until ALT authorises the preview.

## How to run it

```bash
npm run build && npm run preview     # serve the build on port 4173
npm run qa                           # Chromium: needs Google Chrome, or set CHROME_PATH
BROWSER=webkit npm run qa            # WebKit: needs `npx playwright-core install webkit`
BROWSER=firefox npm run qa           # Firefox: needs `npx playwright-core install firefox`
```

Screenshots and `results.json` are written to `qa-output/` (git-ignored). The script is `scripts/qa-browser.cjs`.

## What the suite covers

- **Layout at 11 widths**, 320 to 2560 px: no horizontal overflow, no broken images, no runtime errors on the homepage.
- **Keyboard**: the skip link is the first focusable element. In Chromium and Firefox, Tab reaches it first. In WebKit, Safari's default is to skip links on Tab, so only the DOM-order check runs there.
- **Mobile navigation** (390 px): the drawer opens, the body scroll locks, Escape closes it, and focus returns to the menu button.
- **Gallery lightbox**: opens with a caption, the arrow keys move between images, and Escape closes it.
- **Atelier tabs**: clicking selects a volume; the arrow keys move focus and selection.
- **Routes**: each route has its own document title. The Visit phone link is `tel:`. An unknown path falls back to the homepage.
- **Reduced motion**: the hero is not pinned, the fire loop does not autoplay, and there are no runtime errors.
- **Desktop motion**: the hero is pinned for scrubbing. The fire loop plays on screen and pauses when the tab is hidden, then resumes when shown again.
- **Orientation**: landscape at 844×390 has no horizontal overflow; rotating back to portrait also has none.
- **Repeated navigation**: 10 cycles of Home → Visit → Gallery → Home. Pin spacers, DOM node count and video count stay stable. The JS heap grows by 1 MB after forced GC.
- **Accessibility scan** (axe-core, WCAG 2.0/2.1/2.2 A and AA tags): home, visit, gallery, lightbox open, and mobile menu open. Zero violations.

## Lighthouse

Lighthouse 12, Google Chrome, on the production build. Full numbers are in PERFORMANCE_REPORT.md.

- Desktop: performance 100, accessibility 100, best practices 100. LCP 0.7 s, CLS 0.
- Mobile (simulated throttling): performance 93, accessibility 100, best practices 100. **LCP 3.2 s, above the 2.5 s target.** See PERFORMANCE_REPORT.md for what was tried and what the browser itself measures.

## Visual review

Reviewed as screenshots at the sizes below, and fixed where needed.

| Size | Screens reviewed | Result |
|---|---|---|
| 1440 px | Hero, mid-page states, statement, atelier, fire, laboratory, menu, evening, Visit, Gallery | Fixed: hero heading collision; eyebrow labels squeezed into one column; statement grid placement; Menu heading squeezed; header links invisible over parchment; Visit and Gallery lede spacing |
| 1024 px | Hero | Fixed: a display heading overflowed its narrow column (the page was 1056 px wide) |
| 768 px | Hero (tablet, full-width photograph) | Reviewed: navigation visible, photograph crops well. No change |
| 390 px | Hero, menu open and closed | Reviewed. No change |
| 1280 px | Gallery, Visit | Reviewed. Fixed: spacing under the heading |

## Refinement passes (the brief asks for three)

1. **Creative quality.** Removed the collage and guest images (see MEDIA_INVENTORY.md). Replaced the menu-page reel with a 4-second flame loop from the same reel, since most of it shows a printed menu. Removed unused video loops. Corrected a volume label that did not match its photograph.
2. **Motion quality.** Checked the pinned hero scrub in two browsers. Checked the reduced-motion path. Added tab-visibility handling for the fire loop. Verified that lazy-loaded routes do not change the scroll position.
3. **Production quality.** Lazy-loaded Visit and Gallery. Deferred smooth scrolling until the page loads. Added WebP. Reduced the logo from 58 KB to 8 KB. Lazy-loaded the fire-loop poster. Removed an unused dependency. Ran the accessibility scan and the heap test.

## Firefox

**Blocked on this machine.** The Playwright Firefox build (Nightly, 1572) fails at launch on macOS with a code-signature check: "code has no resources but signature indicates they must be present". Re-downloading the build (`--force`) gave the same failure. No system Firefox is installed. I did not install one, because that changes the machine. To run it, install Firefox and point Playwright at it with `executablePath`.

## Not tested

- **Real devices.** No physical phone or tablet was used. Mobile results are emulation and simulation only.
- **Screen readers.** VoiceOver and NVDA were not run by hand. The axe scan and keyboard checks are automated only.
- **Slow networks beyond simulation.** Lighthouse's simulated throttling and the 4×CPU and 1.6 Mbps profile are the only network tests.
- **Field data.** None exists yet.
- **Orientation with real rotation events.** Tested by resizing the viewport.
- **Background tabs in real use.** Tested by simulating `document.hidden`.
- **Unit tests.** None written. The checks above are end-to-end.

## Known issues

- Mobile LCP is 3.2 s in Lighthouse's simulation (target 2.5 s). The browser measures 1.4 s under the same throttling profile. The gap is in how the simulator attributes paint time.
- The physical menu cover is not built. No cover image was supplied.
- The business facts and reservation details are from ALT's posts and listings, not confirmed by ALT. See BUSINESS_RESEARCH.md.
- The logo is a raster crop, not a vector.
- Photograph permissions are unconfirmed. See MEDIA_INVENTORY.md.
- Without JavaScript, only the hero photograph shows. The rest of the site is rendered by React. This was already true, and the brief asks for information to work without JavaScript where feasible; it is not feasible in this build.
