// Single source of truth for the cafe's facts. Figures come from the cafe's Google Business
// listing (checked December 2026). Update here and every section, the footer and the
// structured data follow.

export const SITE_URL = "https://cafe-uzaan.pages.dev";

export const site = {
  name: "Cafe Uzan",
  tagline: "Moments brewed beautifully",
  description:
    "Cafe Uzan on MG Road, Uzan Bazar, Guwahati: matcha, coffee and shakes with handwritten notes and fresh flowers on every cup, plus momos and comfort food by the Brahmaputra.",
  phone: "+919101719110",
  phoneDisplay: "+91 91017 19110",
  // Set to the cafe's WhatsApp number (digits only, with country code) once confirmed,
  // and the "Reserve on WhatsApp" buttons appear. Left empty because it isn't confirmed.
  whatsapp: "",
  instagram: "https://www.instagram.com/cafeuzan",
  instagramHandle: "@cafeuzan",
  // The full menu page (src/app/menu). Set to "" to hide the "Full menu" buttons.
  fullMenuUrl: "/menu/",
  // Add delivery listings here if the cafe joins them.
  zomatoUrl: "",
  swiggyUrl: "",
  priceRange: "₹60–₹349",
  address: {
    street: "MG Rd, near BJP Bhawan, Latasil, Uzan Bazar",
    locality: "Guwahati",
    region: "Assam",
    postalCode: "781001",
    country: "IN",
    short: "MG Road, Uzan Bazar, Guwahati",
    landmark: "By the Brahmaputra riverbank, opposite the new park",
  },
  geo: { lat: 26.1940546, lng: 91.7542044 },
  google: {
    rating: 4.5,
    reviewCount: 541,
    placeId: "ChIJn84k4fBZWjcRR0F3UlWHm7s",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cafe%20Uzan&query_place_id=ChIJn84k4fBZWjcRR0F3UlWHm7s",
    reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJn84k4fBZWjcRR0F3UlWHm7s",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Cafe%20Uzan%2C%20MG%20Road%2C%20Uzan%20Bazar%2C%20Guwahati&destination_place_id=ChIJn84k4fBZWjcRR0F3UlWHm7s",
    embedUrl: "https://maps.google.com/maps?q=Cafe%20Uzan%2C%20MG%20Rd%2C%20Uzan%20Bazar%2C%20Guwahati&z=16&output=embed",
  },
  credit: { name: "Aftermate", url: "https://www.instagram.com/aftermate.in/" },
} as const;

/** Opening hours, 24h clock, India time. Day 0 = Sunday. */
export const hours: { day: number; label: string; short: string; open: string; close: string }[] = [
  { day: 1, label: "Monday", short: "Mon", open: "12:00", close: "22:00" },
  { day: 2, label: "Tuesday", short: "Tue", open: "12:00", close: "22:00" },
  { day: 3, label: "Wednesday", short: "Wed", open: "12:00", close: "22:00" },
  { day: 4, label: "Thursday", short: "Thu", open: "12:00", close: "22:00" },
  { day: 5, label: "Friday", short: "Fri", open: "12:00", close: "22:00" },
  { day: 6, label: "Saturday", short: "Sat", open: "12:00", close: "22:00" },
  { day: 0, label: "Sunday", short: "Sun", open: "11:00", close: "22:00" },
];

export const nav = [
  { href: "/#story", label: "Story" },
  { href: "/menu/", label: "Menu" },
  { href: "/#moments", label: "Moments" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#visit", label: "Visit" },
] as const;

export function whatsappUrl(message: string) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : "";
}
