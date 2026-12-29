# Nails by Alda

Bilingual (Albanian / English) landing page for a nail art studio in Korçë.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint

## Photos

Studio photos live in `public/assets/images/` with short names such as `orange-ombre.jpg`. Paths are wired in `app/_lib/content.ts` (`photos` map) for the hero, portfolio, and artist sections.

## Map

The booking section shows a monochrome Leaflet map pinned to Alda Nails (`40.6152016, 20.7803357`). The Google Maps link is `mapsUrl` in `app/_lib/content.ts`.

## Testimonials

The reviews carousel uses client quotes in `app/_lib/content.ts` (`testimonials`).

## Design reference

The original static mock is `Nails by Alda.html`.
