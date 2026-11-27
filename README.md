# ALT BY SYAH — Through Another Door

An independent concept preview by Codevirel Studio. It is not commissioned, approved or published by ALT BY SYAH or Syah. The site is `noindex` until ALT authorises it.

React, Vite and TypeScript. GSAP with ScrollTrigger, Lenis, React Router, self-hosted fonts.

## Commands

```bash
npm install
npm run dev            # local development
npm run build          # type-check and production build
npm run preview        # serve the build on port 4173
npm run lint
npm run qa             # browser checks against the preview server (Chromium: needs Google Chrome)
BROWSER=webkit npm run qa      # WebKit (after: npx playwright-core install webkit)
BROWSER=firefox npm run qa     # Firefox (after: npx playwright-core install firefox)
./scripts/optimize-media.sh    # regenerate web media from the original files
```

Media generation needs ffmpeg with `libsvtav1` (AVIF) and Python with Pillow (WebP):

```bash
python3 -m pip install pillow
PYTHON=python3 ./scripts/optimize-media.sh
```

## Layout

- `src/data/content.ts`: every business fact and piece of copy. Change facts here.
- `src/pages/`: Home (the chapters), Visit, Gallery.
- `src/components/`: Header (with mobile drawer), Footer, Picture, LoopVideo.
- `src/lib/motion.ts`: Lenis and GSAP setup, reduced-motion check.
- `public/media/`: generated AVIF, WebP and JPEG stills, the logo, and the fire loop. Originals stay in the project root and are not edited.
- `index.html`: the hero photograph is here, so it paints before the JavaScript runs.
- `scripts/`: `optimize-media.sh` and `make_webp.py` (media), `qa-browser.cjs` (browser tests).

## Documentation

- BUSINESS_RESEARCH.md: verified facts, discrepancies, what is missing
- DESIGN_RESEARCH.md, DESIGN_DIRECTION.md, DESIGN_SYSTEM.md
- MEDIA_INVENTORY.md: every source file, its use and its permission status
- 3D_ASSET_PIPELINE.md, MOTION_SYSTEM.md
- PERFORMANCE_REPORT.md, QA_REPORT.md
