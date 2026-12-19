# Cafe Uzan website

The site for Cafe Uzan on MG Road, Uzan Bazar, Guwahati. It's a Next.js static export styled with Tailwind 4,
with two interactive 3D scenes built in three.js / React Three Fiber, and it's hosted on Cloudflare Pages.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

Cloudflare Pages settings: build command `npm run build`, output directory `out`.

## Where things live

| What | File |
| --- | --- |
| Phone, address, hours, Google rating, Instagram, WhatsApp, menu and delivery links | `src/data/site.ts` |
| Signature drinks and dishes on the home page, review quotes, drink colours (also used by the 3D cup) | `src/data/menu.ts` |
| Full menu with prices (the `/menu/` page and its structured data) | `src/data/fullMenu.ts` |
| Google review excerpts in the carousel | `src/data/reviews.ts` |
| Gallery photos, captions and photo credits | `src/data/gallery.ts` |
| Colours, fonts, spacing | `src/app/globals.css` (`@theme`) |
| Hero (storefront photo, headline) | `src/components/Hero.tsx` |
| 3D cup that stands in the hero and hops into the story section | `src/components/FlyingCup.tsx`, `src/components/three/FlyingCupScene.tsx` |
| The cup model itself (shared by both 3D cups) | `src/components/three/CupModel.tsx` |
| 3D "write your name" cup | `src/components/three/CupScene.tsx` |

### Common edits

- **Prices:** the full menu lives in `src/data/fullMenu.ts` (one price per item, or one per style for momos,
  noodles, chopsuey and sizzlers). A `null` price shows "Ask". The home-page signatures in `src/data/menu.ts`
  have their own `price`; keep the two in step.
- **WhatsApp reservations:** put the number (digits with country code, e.g. `919101719110`) in
  `site.whatsapp`. "Reserve on WhatsApp" then appears in the Visit section.
- **Full menu link:** `site.fullMenuUrl` points at `/menu/`. Set it to `""` to hide the "Full menu" button.
- **Zomato / Swiggy:** set `site.zomatoUrl` / `site.swiggyUrl`.
- **Photos:** add JPGs to `assets/photos/`, run `npm run images` (this writes resized WebP files to `public/media/`),
  then reference them by file name (without `.jpg`) in the data files. Photos taken by guests (from Google Maps)
  carry a `credit` in `gallery.ts`, shown in the photo viewer; swap them for the cafe's own shots when you can.
- **Moving to cafeuzan.com:** change `SITE_URL` in `src/data/site.ts`; the canonical tag, OG images, sitemap
  and structured data all follow.

## How the 3D behaves

- The hero is the real photo of the lit sign. A small 3D cold coffee with "hello YOU" on its band drops onto a
  "Best seller" card (which links to the coffee section of the menu) once the page has loaded and is idle, so
  the photo, headline and buttons appear first. The card's text comes from the Cold Coffee entry in
  `src/data/menu.ts`.
- As you scroll, the cup hops in an arc, spins once and lands at the corner of the photo in the story section,
  leaving an empty coaster on the card.
  It positions itself on two boxes marked `data-cup-anchor="hero"` and `data-cup-anchor="story"`: move or
  resize those boxes to change where it stands. The name and note are set in `FlyingCup.tsx`.
- The cup is drawn on a see-through layer over the page that ignores taps and clicks, and it stops rendering
  once both sections are off-screen.
- The "write your name" cup in Moments loads only when someone scrolls near it.
- Without WebGL, or where the browser only has a slow software renderer, both spots show a real cup photo
  instead. Add `?force3d` to the URL to see the 3D anyway.
- With "reduce motion" switched on, nothing bounces, sways or spins: the cup stands still in the hero and
  appears in the story section once you scroll there.
