# YBCode — Premium Software Studio Site

An original Next.js 14 (App Router) marketing site for YBCode, built with a
premium dark UI: glassmorphic navigation, ambient gradient glow, grain
texture, magnetic buttons, a custom cursor, scroll-linked parallax, and a
signature animated "schematic" hero diagram.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom dark design tokens in `tailwind.config.ts`)
- Framer Motion for scroll/entry/parallax animation
- lucide-react for icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Premium features included

- **Glass nav** — frosted blur bar that activates on scroll
- **Ambient glow blobs** — cyan/violet gradients drifting behind the hero on scroll
- **Grain texture overlay** — subtle noise for material depth (pure CSS, no image)
- **Custom cursor** — desktop-only circular follower with contextual labels
  (add `data-cursor="Label"` to any element to trigger it)
- **Magnetic buttons** — primary CTAs pull toward the cursor within a small radius
- **Scroll progress bar** — thin gradient bar pinned to the top
- **Animated counters** — stats count up from 0 when scrolled into view
- **3D tilt cards** — work/case-study cards tilt toward the cursor on hover
- **Marquee fade mask** — client logo ticker fades at both edges instead of a hard cut
- **Scroll parallax** — hero text, diagram, and background blobs move at
  different speeds down the page

## Structure

- `app/page.tsx` — homepage
- `app/work/page.tsx` — full case study listing
- `app/contact/page.tsx` — contact form
- `components/` — all page sections + premium interaction components
  (`CustomCursor.tsx`, `Magnetic.tsx`, `ScrollProgress.tsx`, `AnimatedCounter.tsx`, `WorkCard.tsx`)
- `lib/data.ts` — all site copy/content in one place, edit here first
- `public/logo.jpg` — your YBCode logo, used in the nav, footer, and favicon

## Customizing

1. **Brand name & copy** — edit `lib/data.ts`. A few strings also live directly
   in `Nav.tsx`, `Footer.tsx`, `Hero.tsx`, and `app/layout.tsx`.
2. **Colors** — edit the palette in `tailwind.config.ts`:
   - `paper` — main dark background
   - `ink` — main light text
   - `signal` / `signal2` — cyan/violet accent pair used for gradients
   - `surface` / `surface2` — panel shades for section contrast
3. **Logo** — swap `public/logo.jpg` for a higher-res version any time (PNG/SVG works too, just update the `src` in `Nav.tsx` and `Footer.tsx`).
4. **Contact form** — currently static; wire the `<form>` in
   `app/contact/page.tsx` up to your email service or an API route.

## Build

```bash
npm run build
npm start
```
