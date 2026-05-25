# The Pizza Cartel

A cinematic single-page site inspired by [oryzo.ai](https://oryzo.ai/): dark editorial layout, oversized condensed display type, video backgrounds, layered GSAP scroll animations.

Stack: **Next.js 15 · React 19 · Tailwind CSS · Framer Motion · GSAP (ScrollTrigger)**.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Assets

Place the following in [public/](public/) (already done — copies of the originals are there):

- `public/hero.mp4` — hero background video loop
- `public/loop.mp4` — story-section video loop
- `public/pizza-cheese.jpg` — feature image, cheese pull
- `public/pizza-margherita.jpg` — menu plate
- `public/pizza-pepperoni.jpg` — visit / hero poster

## Sections

- [app/layout.tsx](app/layout.tsx) — Anton (display) / Inter / Fraunces (editorial italics) / JetBrains Mono
- [components/Nav.tsx](components/Nav.tsx) — fixed, scroll-aware blur, blood-red dot mark
- [components/Hero.tsx](components/Hero.tsx) — full-bleed video, word-by-word mask reveals, parallax scale + scroll fade
- [components/Marquee.tsx](components/Marquee.tsx) — two-row infinite ticker (display + mono)
- [components/Features.tsx](components/Features.tsx) — image-led grid, GSAP slide-ins, clip-path heading reveal
- [components/Menu.tsx](components/Menu.tsx) — large hero plate + 3-column menu on charcoal
- [components/Testimonials.tsx](components/Testimonials.tsx) — staggered, tilted quote cards
- [components/Story.tsx](components/Story.tsx) — sticky video reel + manifesto, parallax blobs, oversized pull quote
- [components/Visit.tsx](components/Visit.tsx) — hours / address + image with cartographic overlay
- [components/Footer.tsx](components/Footer.tsx) — oversized wordmark, subscribe form

## Palette

| Token  | Hex       | Use                            |
| ------ | --------- | ------------------------------ |
| `bg`   | `#0A0908` | base near-black                |
| `ink`  | `#F2EBDA` | primary cream text             |
| `blood`| `#C8341F` | primary accent (CTAs, dots)    |
| `ember`| `#E4571B` | hover / secondary accent       |
| `gold` | `#E0A14A` | crust highlight                |
| `char` | `#1A1411` | section blocks                 |
| `mute` | `#8A7E6E` | secondary text                 |

Configured in [tailwind.config.ts](tailwind.config.ts).

## Notes

- Animations respect `prefers-reduced-motion` for the marquees; GSAP scroll triggers are non-essential to content.
- The video files are large (~20MB each). For production, transcode to web-optimized H.264/AV1 and add a smaller poster.
- All copy, address, and brand are placeholders.
# test_frontend_project
# pizza_restaurant
# pizza_restaurant
