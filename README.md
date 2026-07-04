# IZUNNA — Anti-Portfolio v2

React + TypeScript + Tailwind + Framer Motion SPA. Digital Brutalism visual
engine, rebuilt around a single typed content model (`src/data/projects.ts`
and `src/data/site.ts`) so new work ships by editing an array, not by
writing a new component.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a static
`dist/` folder you can deploy anywhere (Vercel, Netlify, GitHub Pages, etc).

## What's already wired up

- **Content model** — `src/types.ts` defines `Project` and `SiteConfig`.
  Every gallery, card, and grid reads from `src/data/projects.ts` /
  `src/data/site.ts`. Nothing is hardcoded in a component.
- **Routes** — `/`, `/case-studies`, `/ui-gallery`, `/branding`,
  `/motion-graphics`, wired in `src/App.tsx`.
- **Shared systems** — one `<VaultGrid>` (masonry + hover reveal) and one
  `<Lightbox>` (single image or multi-image carousel) power all three
  gallery tabs and the homepage teaser.
- **Global engine** — noise overlay, custom cursor (auto-disabled on
  touch), MENU/CLOSE overlay, footer ticker, and the flash-bang
  transition all live in `src/components/`.
- **Placeholder assets** — every image slot uses the
  `placehold.co/000000/39FF14` convention (spec §1b) so nothing reads as
  a broken image or a generic gray box. 6–7 placeholder projects per
  category are seeded in `projects.ts` to stress-test the masonry grid.
- **Reduced motion** — `useReducedMotion` gates the scramble text,
  parallax hero, ticker, and flash-bang everywhere they're used.

## Before you ship: real content checklist

1. **`src/data/site.ts`** — replace the `TODO` email, Instagram, Behance,
   LinkedIn, Twitter values, and `stats.yearsExperience`.
2. **`src/data/projects.ts`** — swap each `placeholder(...)` call for a
   real image path (drop files in `public/` or `src/assets/` and
   reference them), fill in real `externalLink` Behance URLs for case
   studies, and adjust `tags` / `featured` / `aspect` per project.
3. **Motion Graphics** — once real clips exist, replace the placeholder
   `<img>` + play-icon in `VaultGrid.tsx` and `Lightbox.tsx` with a
   `<video>` element (both are marked with a `TODO` comment at the
   swap point). Add a `videoSrc` field to `Project` in `types.ts` if a
   dedicated video field is preferred over reusing `coverImage`.
4. **About profile photo** — replace the `Profile+Photo` placeholder in
   `src/sections/About.tsx`; the sepia/brightness/contrast filter is
   already applied, so the real photo drops in with zero style changes.
5. **Fonts** — the brief calls for Syne Extra Bold / Antique Olive Black
   as the display face. Syne ships via Google Fonts and is wired up in
   `index.html`; Antique Olive Black isn't freely licensed for web
   embedding, so Syne Extra Bold (800) is used everywhere the spec calls
   for the display face. Swap in a licensed Antique Olive Black webfont
   in `index.html` + `tailwind.config.js` (`fontFamily.display`) if you
   have a license for it.

## Notes on a couple of judgment calls

- **Gallery preview "VIEW ALL"** — the homepage teaser samples across
  UI/Branding/Motion, so instead of one ambiguous link it shows three
  small "UI / BRANDING / MOTION — VIEW ALL →" links that route to the
  matching tab.
- **About/Contact "routes"** — the menu lists ABOUT and CONTACT, but
  per spec they're homepage sections, not standalone pages, so those
  menu links navigate home and scroll to the `#about` / `#contact`
  anchor.
