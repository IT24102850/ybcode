# Parallax — Software Studio Site

An original Next.js 14 (App Router) marketing site for a software engineering
studio, built in the same motion-driven, editorial style as modern creative
studio sites — with its own brand, copy, and a custom SVG "schematic" hero
animation as its signature visual.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens in `tailwind.config.ts`)
- Framer Motion for scroll/entry animations
- lucide-react for icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` — homepage (hero, logos, services, process, work, stats, testimonials, CTA)
- `app/work/page.tsx` — full case study listing
- `app/contact/page.tsx` — contact form
- `components/` — all page sections
- `lib/data.ts` — all site copy/content in one place, edit here first

## Customizing

1. **Brand name & copy** — everything lives in `lib/data.ts` plus a few
   strings in `Nav.tsx`, `Footer.tsx`, `Hero.tsx`, and `CTA.tsx`. Search for
   "Parallax" to rename the brand throughout.
2. **Colors** — edit the palette in `tailwind.config.ts` (`paper`, `ink`,
   `signal`, `moss`, `rule`, `muted`).
3. **Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono
   (labels/eyebrows), loaded via `next/font/google` in `app/layout.tsx`.
4. **Contact form** — currently a static form; wire the `<form>` in
   `app/contact/page.tsx` up to your email service or API route of choice.

## Build

```bash
npm run build
npm start
```
