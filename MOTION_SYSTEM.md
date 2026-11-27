# Motion system

Written for: whoever changes animation. Code lives in `src/lib/motion.ts`, `src/lib/useReveal.ts`, `src/components/LoopVideo.tsx` and `src/pages/Home.tsx`.

## Loop

Lenis and GSAP share one animation loop. Lenis runs on `gsap.ticker`, and `ScrollTrigger` updates from Lenis's scroll event. There is no separate `requestAnimationFrame` loop. `lagSmoothing(0)` keeps timing stable. Smooth scrolling starts after the page's `load` event, so it does not compete with first paint.

## Levels (from the brief)

**Level 1: signature motion**
- Threshold (hero). Desktop (≥900px) with motion allowed only. The section pins for 120% of the viewport. A scrubbed timeline (`scrub: 0.6`) moves the photograph from scale 1.0 to 1.22 and fades the copy. The section unpins cleanly at the end, and scrolling back reverses it.
- Art of Fire. A 4-second muted loop, playing only while at least 25% visible and only while the tab is visible. A pause control sits beside it.

**Level 2: editorial motion**
- Chapters with `.reveal` fade and rise into view once (IntersectionObserver, 650ms).
- Atelier tabs cross-fade the primary and secondary images (650ms).

**Level 3: functional motion**
- Buttons, links and the header background transition in 200ms. The header turns solid once the page has scrolled 80px.
- The mobile drawer is a native `<dialog>`. It opens and closes without animation.

## The hero's first paint

The hero photograph is in `index.html`, outside React's root, so it paints before the JavaScript runs. When React mounts, `Threshold` moves that same element into its media slot. The copy is then rendered by React. Because the element is moved rather than re-created, the browser does not decode a second copy, and the largest-contentful-paint element stays the photograph.

## Reduced motion and small screens

- `prefers-reduced-motion: reduce` turns off the pin, Lenis smooth scrolling (native scrolling is used), and all transitions and animations. `.reveal` content is shown immediately. The fire loop does not autoplay; it shows its poster and a Play button.
- Below 900px the hero is not pinned and has no camera push. The photograph sits above the copy.

## Hidden tabs

- A hidden tab pauses the fire loop.
- Returning to the tab resumes the loop only if the section is still on screen.

## Cleanup

- `gsap.matchMedia().revert()` on the hero's unmount.
- Lenis is destroyed and its ticker callback removed on app unmount.
- The `IntersectionObserver`s in `useReveal` and `LoopVideo` are disconnected on unmount, along with the `visibilitychange` listener in `LoopVideo`.
- The header's scroll listener is removed on unmount.
- The `load` listener that starts Lenis is removed if the app unmounts before the page loads.

## Not implemented

- Pointer-driven parallax, the physical menu cover, a glass model, a Canvas sequence, and fire shaders. Reasons: no authentic menu-cover asset exists, the brief prefers photography over WebGL for beverages, and the fire footage is already authentic.
