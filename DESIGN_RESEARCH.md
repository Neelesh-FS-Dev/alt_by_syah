# Design research

Written for: the designers and engineers refining this site.

Method: each reference was opened in headless Chrome at 1440×900. I recorded the HTTP status, the page's type stack and background colour, whether it uses video, canvas or WebGL, and a first-screen screenshot. Where a page is a case study, I also followed its link to the live site. Observations below come from those screenshots and page text. Nothing was copied: no code, photography or branding.

## Access status

| Reference | URL | Status | What was observed |
|---|---|---|---|
| Khufu's case study (A) | https://monarqeg.com/case-studies/khufus/ | Inspected (200) | Case study on a dark cinematic hero. The live site is https://khufus.com/ and was inspected (200). |
| Somni (B) | https://www.designsthatnailedit.com/sites/somni/homepage | Inspected (200) | Analysis page describing chapter-based scrolling. Live site https://www.somnirestaurant.com/ was inspected (200). |
| Aristeia (C) | https://artursdev.co.uk/work/aristeia and https://aristeia.artursdev.co.uk/ | Inspected (200), both | Live site opens on a navy title card with a laurel mark, then a split-letter wordmark. |
| Ember & Oak (D) | https://www.novilance.com/portfolio/ember-oak | Inspected (200) | Case study for an ember-particle hero and pinned dish carousel. The site itself was not opened. |
| NOCTURNE (E) | https://contra.com/p/ANU7o26m-nocturne-is-an-immersive-3-d and https://nocturne-restaurant-eta.vercel.app/ | Inspected (200), both | Live site is a dark, lamp-lit, click-to-enter scene with a room selector. |
| Syah (F) | https://syahudaipur.com/ | Inspected (200) | The parent restaurant's site. See "Warnings from Syah" below. |
| MotionSites (1) | https://motionsites.ai/ | Inspected (200) | Library of 3D and background examples. Full builds are behind an "Unlimited" subscription. Previews are visible. |
| MotionSites lessons | …/lesson/build-scroll-animated-website-with-ai and …/lesson/build-3d-scroll-animated-website-with-ai | Inspected (200), free to read | Text and workflow only. No paywall. |
| React Bits (4 pages) | reactbits.dev home, scroll-reveal, scroll-stack, dome-gallery, pixel-transition | Inspected (200) | Component demos and docs. |
| Aceternity | container-scroll-animation, 3d-card-effect | Inspected (200) | Component docs. |
| 21st.dev, Magic UI, shadcn/ui, Hover.dev | home pages | Inspected (200) | Component libraries. Not adopted (see below). |
| Codrops | https://tympanus.net/codrops/ | **Blocked** (403, bot check) | Not inspected. |
| Awwwards | https://www.awwwards.com/ | Inspected (200) | Directory. Not used for layout. |
| Webflow, Siteinspire, Curated, Godly, Designspiration, Dribbble | home pages | Inspected (200) | Inspiration indexes. |
| Land-book, Lapa | home pages | **Blocked** (403, bot check) | Not inspected. |
| Behance | https://www.behance.net/ | **Error** (HTTP failure) | Not inspected. |
| Adjacent: diptyque | https://www.diptyqueparis.com/ | Inspected (200) | Fragrance site, French locale. |
| Adjacent: teamLab | https://www.teamlab.art/ | Inspected (200) | Museum. Dark, full-bleed immersive imagery with a plain navigation. |
| Adjacent: BIG | https://big.dk/ | Inspected (200) | Architecture studio. Plain project list with square logo tiles. |
| Adjacent: Kinfolk | https://www.kinfolk.com/ | Inspected (200) | Editorial magazine. Serif type and generous white space. |
| Adjacent: Wallpaper* | https://www.wallpaper.com/ | Inspected (200) | Editorial design and architecture. |
| Adjacent: Aesop | https://www.aesop.com/ | **Blocked** (403) | Not inspected. |
| Adjacent: Zaha Hadid Architects | https://www.zaha-hadid.com/ | **Blocked** (redirects to a disclaimer) | Not inspected. |

## What each reference contributed

**Khufu's (A).** Heritage expressed through a dark, texture-led hero and a short, confident headline. ALT adaptation: the threshold uses the real entrance photograph. It avoids pyramid and palace imagery.

**Somni (B).** Chapter-based pacing with generous space between sections. ALT adaptation: ten numbered chapters on the homepage, each with one visual job.

**Aristeia (C).** Restrained gold-on-navy ornament and a staged intro. ALT rejects the laurel and crest motifs because they are not part of ALT's brand. The menu-book idea is kept only as an option, since no menu cover image exists.

**Ember & Oak (D).** Fire as a warm, dark atmosphere. ALT adaptation: the real flame footage, one loop only, and no particle effects.

**NOCTURNE (E).** A click-to-enter gate and a room selector. ALT rejects both. The brief asks for practical access, so there is no intro gate and no fake rooms.

**Syah (F).** Used only to confirm the relationship and to avoid copying operational details.

**MotionSites (1).** Examples inspected:
- Inknomad, Game Menu: https://motionsites.ai/3d-websites?prompt=inknomad. A dimensional menu idea, previewed with the full build behind a subscription. The preview was viewed; the build was not opened.
- Sky Cookie Food: https://motionsites.ai/3d-websites?prompt=sky-cookie. A product-to-3D transformation, the subject used as the worked example in the 3D lesson.
- Lesson workflows: https://motionsites.ai/lesson/build-scroll-animated-website-with-ai (scroll-controlled video background, MP4 workflow) and https://motionsites.ai/lesson/build-3d-scroll-animated-website-with-ai (image-to-multi-view-to-3D, then Three.js scroll scene).

ALT adaptation: scroll-scrubbed camera push on a photograph, not a generated 3D scene (see 3D_ASSET_PIPELINE.md).

**Adjacent references.**
- teamLab: full-bleed immersive imagery and minimal navigation. ALT adaptation: the fire loop fills its section edge to edge.
- BIG: a quiet project list with generous whitespace and small square marks. ALT adaptation: the Visit page's plain grid of details.
- Kinfolk and Wallpaper*: editorial serif type on parchment with wide margins. ALT adaptation: the Culinary Atelier journal layout.
- diptyque: a restrained product page. ALT adaptation: the beverage laboratory's three-photo arrangement with spare copy.

**Component libraries.** Checked, not adopted. The brief asks to avoid component-library signatures. The site uses no third-party UI kit. Its only dependencies are GSAP, Lenis and React Router.

## Warnings from Syah

Syah's own site states that it operates "exclusively from July to April" and lists a different location (Kasotia Ji Farm, Bujra, Udaipur). ALT is a separate business. The ALT site must not copy Syah's months, hours or location, and it does not.

## Principles applied, with the brief sections they serve

| Section | Principle | Applied as |
|---|---|---|
| Threshold | Architectural approach | Scroll-scrubbed push into ALT's real entrance (desktop only) |
| Same soul / familiar | Oversized editorial type | Display heading and one black-and-white photograph |
| Atelier | Culinary journal | Four volumes, arrow-key tabs, paired images |
| Fire | Authentic footage | One 4-second loop, pause control |
| Laboratory | Restrained beverage photography | Three photographs, no WebGL |
| Menu | Verified information only | Honest placeholder, no invented prices or dishes |
| People | Craft without names | One staff photograph, no names |
| Evening | Table and architecture | Asymmetric row of three photographs |
| Visit | Plain HTML details | Text address, phone, email, hours |
| Gallery | Curated, keyboard-accessible | Grid with native dialog lightbox |
| Navigation | Visible on desktop and tablet | Header nav; native dialog drawer on phones |

## Not adopted, with reasons

- Pinned multi-scene 3D experiences (Aristeia, NOCTURNE): no accurate 3D model exists.
- Click-to-enter gates and fake rooms: they delay practical information.
- Gold laurels and crests: not part of ALT's brand.
- Particle effects: the brief forbids them where authentic footage exists.
- Component-library visuals: avoided by design.
