# Design system

Written for: whoever builds the next section. Tokens live in `src/styles/global.css`.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--charcoal` | `#141310` | Primary dark surface, body background |
| `--parchment` | `#EFE7D8` | Light editorial surface, primary text on dark |
| `--amber` | `#A85D32` | Hover accents only, selectively |
| `--olive` | `#343B2B` | Secondary text on parchment |
| `--brass` | `#9B8060` | Eyebrows, rules, focus ring |
| `--oxblood` | `#632B29` | Active tab, eyebrows on parchment |
| `--muted` | `#B3A48C` | Secondary text on dark |
| `--gutter` | `clamp(20px, 4.5vw, 80px)` | Horizontal page margin |
| `--fast` / `--editorial` | 200ms / 650ms | Functional / editorial transitions |

## Type scale

- Display (`.display`): `clamp(2.6rem, 6.4vw, 6.2rem)`. Narrow columns use `clamp(2.2rem, 3.8vw, 3.9rem)`.
- Hero (`.chapter--threshold h1`): `clamp(3.2rem, 6.4vw, 6.6rem)`.
- Lede: `clamp(1.05rem, 0.6vw + 0.9rem, 1.25rem)`.
- Body: `clamp(16px, 0.5vw + 15px, 18px)`.
- Eyebrow: 12px, uppercase, 0.22em tracking.

## Grid

12 columns (`.grid12`), with a gap of `clamp(20px, 5vw, 72px)`. Each chapter places its own children with explicit `grid-column` and `grid-row` values. Below 900px everything stacks to one column.

## Components

- `Picture`: AVIF, then WebP, then JPEG. Each has a `srcset` at 800 and 1600 wide, and a reserved aspect ratio. The hero is the exception: it is static HTML, moved into place on mount (see MOTION_SYSTEM.md).
- `LoopVideo`: muted, looping, plays only while visible, with a pause control.
- `Header`: solid after the first screen, nav visible at 641px and wider. Under 640px a native `<dialog>` drawer.
- `Footer`: wordmark, statement, address, phone, email, Instagram, and the independence notice.

## Rules

- No rounded cards, no pill buttons, no glassmorphism. Buttons are square-cornered outlines or solid parchment.
- Photographs keep their colour. No darkening of food.
- Every image needs real alt text. Decorative images use `alt=""`.
- Reduced motion (`prefers-reduced-motion`) turns off transitions and pinning, and shows content immediately.
