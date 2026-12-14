// `credit` marks photos taken by guests and posted on the cafe's Google Maps listing.
// They're shown with the photographer's name; replace them with the cafe's own shots when possible.
export type GalleryItem = { photo: string; alt: string; caption: string; credit?: string };

export const gallery: GalleryItem[] = [
  { photo: "golden-evening", alt: "Cafe Uzan's white storefront with cobalt-blue windows and the yellow UZAN sign at dusk", caption: "The sign, just after dusk" },
  { photo: "garden-interior", alt: "Blue tables and patterned chairs under hanging flowers and filament bulbs", caption: "Blue tables, hanging garden", credit: "a guest" },
  { photo: "personalised-drinks", alt: "Four iced drinks with handwritten names and fresh flowers on a blue table", caption: "Four names, four notes" },
  { photo: "table-spread", alt: "A burger with fries, American chopsuey with a fried egg, chicken strips and three iced drinks", caption: "A table for three", credit: "Asmita Haloi" },
  { photo: "ambient-lights", alt: "Artificial flowers and glass bulbs hanging from the cafe ceiling", caption: "The hanging garden" },
  { photo: "cold-coffees", alt: "Two cold coffees with handwritten notes and yellow flowers behind a plate of chilli starter", caption: "“You have a beautiful smile”", credit: "Sraboni Dey" },
  { photo: "comfort-plate", alt: "A plate of steamed momos with red chutney beside a mocktail with a handwritten note", caption: "Momos and a mocktail" },
  { photo: "three-cups", alt: "Three iced drinks named Neevs, Eloni and Urmi, each with flowers in the band", caption: "Neevs, Eloni and Urmi", credit: "Urmi L" },
  { photo: "night-ambience", alt: "Cafe Uzan at night under palm trees and blue-and-white umbrellas", caption: "Umbrellas after dark" },
  { photo: "momos-noodles", alt: "Fried momos and chicken noodles with a cold coffee and a green mocktail", caption: "Fried momos, chicken noodles", credit: "a guest" },
  { photo: "cafe-exterior", alt: "Guests at the counter window under rainbow umbrellas", caption: "The counter window" },
  { photo: "cozy-corner", alt: "Inside Cafe Uzan: white walls, blue tables and vine-wrapped pillars", caption: "Cobalt tables inside" },
];
