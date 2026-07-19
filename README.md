# P. Senthil Kumar — Portfolio Homepage

A cinematic, premium portfolio homepage for a video editor / AI content
creator, built with **Next.js 15 (App Router)**, **React 19**,
**TypeScript**, **Tailwind CSS v4**, and a light touch of **Framer Motion**
for the orchestrated intro sequence and scroll reveals.

## What's included

- **One-time cinematic opening**: black screen → "SK" logo → name reveal →
  "Start Editing" button → editing room → monitor boot → editing software →
  showreel loop → smooth transition into the homepage. Plays once per
  browser session (`sessionStorage`), then is skipped on repeat visits.
- **Split-screen hero** with an entirely CSS/SVG-illustrated creative
  workspace (monitor, laptop, camera, mug, mechanical keyboard, mouse, desk
  lamp, headphones, plants, wooden desk) — no stock photography, so there
  are no licensing concerns.
- **60/40 bright-to-dark section rhythm**, warm white (`#F8F8F6`) and
  charcoal black (`#141310`), with a warm orange accent (`#FF8C42`).
- Glassmorphism cards, magnetic buttons, animated stat counters, scroll
  reveals and hover-lift project cards.
- SEO metadata, Open Graph tags, `robots.txt` and `sitemap.xml` routes.
- Respects `prefers-reduced-motion`.

## Add your own footage

Drop your exported showreel into:

```
public/videos/showreel.mp4
```

See `public/videos/README.md` for recommended export settings (H.264,
muted, under ~8MB). It's lazy-loaded and only starts playing once the
monitor scrolls into view.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

This project needs **zero configuration** on Vercel's free plan:

1. Push this folder to a GitHub repository.
2. Import the repo at https://vercel.com/new.
3. Framework preset "Next.js" is auto-detected — just click **Deploy**.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

## Notes on content

- Replace the four `FeaturedWork` entries in
  `components/FeaturedWork.tsx` with your real project titles/categories.
- Update the email address in `components/ContactCTA.tsx`.
- Update `SITE_URL` in `app/layout.tsx`, `app/robots.ts` and
  `app/sitemap.ts` once you have a real domain.
- Add a real `public/og-image.jpg` (1200×630) for social share previews.

## Folder structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Homepage — assembles all sections
  globals.css         Tailwind v4 theme tokens + base styles
  robots.ts / sitemap.ts
components/
  IntroSequence.tsx    One-time cinematic opening
  DeskScene.tsx        Illustrated workspace (used in intro + hero)
  Navbar.tsx
  Hero.tsx
  Manifesto.tsx
  FeaturedWork.tsx
  ProcessSection.tsx
  StatsSection.tsx
  ContactCTA.tsx
  Footer.tsx
  SectionReveal.tsx    Scroll fade/rise wrapper
  MagneticButton.tsx
lib/
  useCountUp.ts        Scroll-triggered counter animation
```
