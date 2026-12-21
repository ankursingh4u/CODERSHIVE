# CodersHive website

A Next.js (App Router) site with a real animation stack: Framer Motion for scroll reveals
and the floating hero mockup, GSAP + ScrollTrigger for the pinned process track and the
product-card stack-scroll, react-three-fiber (Three.js) for the ambient particle-network
hero background, and Lenis for smooth scrolling.

The previous no-build static version (plain HTML/CSS/JS, 3D honeycomb hero) is kept in
`legacy-static/` for reference and is not served by anything.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Files

- `app/layout.js` fonts, metadata, mounts `SmoothScroll`
- `app/page.js` assembles every section
- `app/globals.css` all styles and design tokens (colors at the top)
- `data/site.js` **all text, services, products, projects, team** — edit this first
- `components/` one component per section, plus:
  - `Logo.jsx` the CS monogram mark (header + footer)
  - `TiltCard.jsx` pointer-reactive 3D tilt + glow, used on every card
  - `Reveal.jsx` the standard scroll-in-view animation wrapper
  - `three/Scene.jsx` the hero's particle-network background (react-three-fiber)
  - `ScrollVideoSequence.jsx` frame-by-frame scroll-scrub player — see below
  - `ProductMockups.jsx` illustrated fallback screens used only when a product has no `img`

## Fill in before going live

Everything marked `ph: true` in `data/site.js` shows a "placeholder" badge on the page.

1. Product names: CodersHive CRM, CodersHive Hotel PMS, CodersHive Hospital PMS, Shopify apps.
2. Projects 2 to 4 in the Work section (name, description, results).
3. Client logos (six slots in the Clients section).
4. Team: names, roles, one-line bios and photos (CEO and Founder, two Co-founders, Head of Engineering).
5. Contact form: set `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.env.local` so submissions actually send somewhere.

## Scroll-scrubbed video clips

`components/ScrollVideoSequence.jsx` is built and ready but has no frames yet — it needs
real video files extracted into an image sequence first. See `scripts/extract-frames.md`
for the ffmpeg command, then drop the component into `app/page.js` wherever a clip should play.

## Deploy

This now needs a Node-capable host (Vercel, Netlify, a VPS with `next start`, etc.) instead
of plain static file hosting — `npm run build` produces the production build.
