# Sthetic

Landing page for a 3D room-planning app. Light, minimal, editorial layout with parallax and
scroll-reveal motion — modeled on the "Homie" v0 template direction.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4 (CSS-first theme in `src/index.css`)
- Framer Motion for parallax / reveal / accordion motion
- lucide-react for icons

## Commands

```bash
npm install
npm run dev      # local dev server on http://localhost:5173
npm run build    # typecheck + production build to dist/
npm run preview  # serve the production build
npm run lint     # typecheck only
```

## Structure

```
src/
  App.tsx                    section composition
  index.css                  theme tokens, base styles, keyframes
  components/
    Nav.tsx                  sticky glass nav + mobile menu
    Hero.tsx                 headline, app-window mockup, parallax badges, stats
    Marquee.tsx              infinite logo strip
    Features.tsx             bento grid + self-drawing floor plan
    HowItWorks.tsx           three-step flow
    Showcase.tsx             two-column parallax room gallery
    Testimonials.tsx         quote cards
    Pricing.tsx              three tiers
    Faq.tsx                  animated accordion
    Cta.tsx                  dark closing banner
    Footer.tsx               link columns
    ui/
      Button.tsx             primary / secondary / ghost variants
      Reveal.tsx             scroll-into-view wrapper
      SectionHeading.tsx     eyebrow + title + description
      RoomScene.tsx          isometric room drawn from projected 3D coordinates
```

## Design tokens

All colors, fonts and radii live in the `@theme` block at the top of `src/index.css`.
The palette is warm neutral (`paper`, `ink`, `line`) with a terracotta accent (`clay`) and a
muted green secondary (`sage`). Fonts are Inter Tight for UI and Instrument Serif italic for
the accent words in headings.

## Notes

- No external image assets: the room mockup and gallery previews are generated SVG, so the page
  works offline and stays sharp at any size.
- `RoomScene.tsx` projects room-space coordinates (x, y, z) to 2D isometric, so furniture can be
  repositioned by editing plain numbers rather than SVG path data.
- All motion respects `prefers-reduced-motion`.
