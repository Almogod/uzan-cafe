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
| 3D storefront (hero) | `src/components/three/StorefrontScene.tsx` |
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

- The storefront scene loads after the page is idle, so the headline and buttons appear first. The cup scene
  loads only when someone scrolls near it.
- Both scenes stop rendering when they're off-screen, cap pixel density, and lower it on slow devices.
- Without WebGL, the hero shows the real storefront photo and the cup section shows a real cup photo.
- With "reduce motion" switched on, the scenes render still frames: no flicker, sway or idle rotation.
- On touch screens, dragging sideways turns the scene and dragging up and down still scrolls the page.
