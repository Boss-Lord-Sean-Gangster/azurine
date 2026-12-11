# Azurine · Night Swim (Next.js)

Scroll-driven jewellery site: a 366-frame canvas film of the night-pool shoot plays as you scroll, product cards dock at each piece, then Story, Craft, Moments, Client stories, Private viewing and the footer.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploy: push to GitHub and import into Vercel (zero config), or `npx vercel`.

Stack: Next.js 15 (App Router), React 19, GSAP 3.12.5, Lenis 1.1.13, fonts via `next/font` (Bodoni Moda, Manrope, JetBrains Mono).

## Where things live

| What | File |
|---|---|
| Page order | `app/page.jsx` |
| Fonts, metadata | `app/layout.jsx` |
| All styles and colour tokens | `app/globals.css` (tokens at the top: `--paraiba`, `--night`, `--pearl`…) |
| Scroll film, cards, nav states, carousel, bag, forms | `lib/azurine.js` → `initAzurine()` (mounted by `components/Experience.jsx`, returns a cleanup) |
| Each section's markup | `components/*.jsx` |
| Film frames (1920×1080 WebP) | `public/frames/f001…f366.webp` |
| Photos used in sections | `public/img/` |

## Re-timing the film

Card timings are in seconds of the 24 fps film, in the `T` object inside `lib/azurine.js`:
earrings 3.7–7.25 s, pendant 8.7–11.2 s, ring 11.75–15.25 s, closing statement from 14.6 s.
To swap the film, export new frames as `public/frames/f001.webp`… and update `FILM.frames` at the top of `lib/azurine.js`.

## Placeholders

Brand name, product names, prices, founder, testimonials, stats, address and phone are all placeholder copy. Replace before launch.
# azurine
