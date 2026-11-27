# 3D and asset pipeline

Written for: the team deciding whether to add real 3D later.

## Decision: no Three.js in this build

The brief asks for the most accurate technique for the available assets. The assets are:

- One entrance photograph (ALT's own brand poster, cropped).
- Short phone-shot reels, no walkthrough footage.
- No architectural model, GLB, scan, or additional camera angles of the entrance.

Without a model or extra angles, a 3D doorway would be a guess at the layout. The brief says not to build an inaccurate virtual restaurant, and not to add WebGL that photography can do better. So no `three`, `@react-three/fiber` or `drei` dependency was installed.

## Technique selected

**Static photograph with a scroll-scrubbed camera push (desktop only).** The entrance photograph scales from 1.0 to 1.22 while the copy fades and moves. This gives depth and approach without inventing geometry. On phones and with reduced motion it stays a still photograph. This is the brief's fallback path (E), with a single-layer version of the layered-photography option (B).

## Options not used, and why

| Option | Status | Reason |
|---|---|---|
| A. Real-time GLB | Not used | No model or measurements exist |
| B. Layered 2.5D | Partly | One layer only. There is no depth map or door mask |
| C. Canvas image sequence | Not used | No pre-rendered scene |
| D. Scroll-scrubbed video | Not used | No walkthrough footage. The fire loop is a short detail clip |
| E. Static photograph | Used | Fallback, and the base of the chosen technique |

## Provenance

- `hero-doorway-*`: crop of the right-hand part of ALT's brand poster (`alt_by_syah_2026-08-09_...jpg`). Text removed by the crop. Not edited otherwise.
- No AI-generated imagery or 3D is used.
- No Blender, Spline, Tripo or Meshy work was done.

## What would change this

If ALT supplies accurate architectural photographs of the entrance from several angles, or a measured model, the next step is a real 3D or layered-depth doorway. That should be added as a separate lazy-loaded component, with the current photograph as its fallback.
