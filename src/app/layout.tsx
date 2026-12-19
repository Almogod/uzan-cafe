import type { Metadata, Viewport } from "next";
import { Caveat, Inter, Playfair_Display } from "next/font/google";
import { SITE_URL, hours, site } from "@/data/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Accent face: not needed for the first paint, so it isn't preloaded.
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap", preload: false });

const title = "Cafe Uzan · Matcha, coffee & comfort food in Uzan Bazar, Guwahati";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: site.description,
  keywords: [
    "Cafe Uzan",
    "Uzan Bazar cafe",
    "Guwahati cafe",
    "matcha Guwahati",
    "cafe near Brahmaputra",
    "MG Road Guwahati cafe",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Cafe Uzan's storefront with the yellow UZAN sign" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${SITE_URL}/#cafe`,
  name: site.name,
  url: SITE_URL,
  image: [`${SITE_URL}/og.jpg`, `${SITE_URL}/media/golden-evening-1600.webp`],
  logo: `${SITE_URL}/icon-512.png`,
  description: site.description,
  telephone: site.phone,
  priceRange: site.priceRange,
  servesCuisine: ["Cafe", "Coffee", "Matcha", "Indo-Chinese", "Momos"],
  hasMenu: `${SITE_URL}/menu/`,
  acceptsReservations: false,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.google.mapsUrl,
  openingHoursSpecification: hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${h.label}`,
    opens: h.open,
    closes: h.close,
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.google.rating,
    reviewCount: site.google.reviewCount,
    bestRating: 5,
  },
  sameAs: [site.instagram, site.google.mapsUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${inter.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Marks JS as available (scroll-reveal styles only apply when they can be undone), and flags missing or
          // software-only WebGL (too slow for the 3D cups) so the photo stand-ins show without a flash.
          // Add ?force3d to the URL to try the 3D anyway.
          dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');try{var c=document.createElement('canvas'),g=c.getContext('webgl2')||c.getContext('webgl'),x=g&&g.getExtension('WEBGL_debug_renderer_info'),r=x?String(g.getParameter(x.UNMASKED_RENDERER_WEBGL)):'';if(!g||(/swiftshader|llvmpipe|softpipe|software/i.test(r)&&location.search.indexOf('force3d')<0))d.classList.add('no-webgl');x=g&&g.getExtension('WEBGL_lose_context');x&&x.loseContext()}catch(e){d.classList.add('no-webgl')}" }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
