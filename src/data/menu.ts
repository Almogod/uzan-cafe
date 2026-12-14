// Signature drinks and dishes. Items and quotes come from what guests order and say in
// Google reviews. Prices: only confirmed prices are filled in; set `price` (in rupees) for the
// rest from the menu card and it appears on the site automatically.

export type Layer = { color: string; stop: number };

export type MenuItem = {
  id: string;
  name: string;
  kind: "drink" | "food";
  description: string;
  price: number | null;
  /** Photo key from images.generated.json. Without one, drinks get an illustrated cup. */
  photo?: string;
  /** Liquid layers from bottom (stop 0) to top (stop 1); used by illustrations and the 3D cup. */
  layers?: Layer[];
  tag?: string;
  quote?: { text: string; name: string };
};

export const menu: MenuItem[] = [
  {
    id: "mango-matcha",
    name: "Mango Matcha",
    kind: "drink",
    description: "Iced matcha poured over sweet mango.",
    price: null,
    photo: "cup-gorgeous",
    layers: [
      { color: "#F7A928", stop: 0 },
      { color: "#FFC23A", stop: 0.45 },
      { color: "#7FA83A", stop: 0.58 },
      { color: "#5E8C2E", stop: 1 },
    ],
    tag: "Most loved",
    quote: {
      text: "The sweet, tropical mango blends surprisingly well with the earthy matcha.",
      name: "Kamaljit",
    },
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    kind: "drink",
    description: "Iced matcha layered over strawberry.",
    price: null,
    layers: [
      { color: "#E2476B", stop: 0 },
      { color: "#F27C98", stop: 0.45 },
      { color: "#9DBE5A", stop: 0.58 },
      { color: "#6E9A36", stop: 1 },
    ],
    quote: { text: "The quality of matcha tasted so good refreshing.", name: "Dibyashree" },
  },
  {
    id: "coconut-matcha",
    name: "Coconut Matcha",
    kind: "drink",
    description: "Iced matcha with creamy coconut.",
    price: null,
    layers: [
      { color: "#F4F1E8", stop: 0 },
      { color: "#ECE8DA", stop: 0.45 },
      { color: "#A9C66A", stop: 0.6 },
      { color: "#7BA33E", stop: 1 },
    ],
    quote: { text: "I love their coconut matcha, mango matcha, American chopsuey.", name: "Niva" },
  },
  {
    id: "tiramisu-latte",
    name: "Tiramisu Latte",
    kind: "drink",
    description: "The café's much-talked-about latte.",
    price: null,
    layers: [
      { color: "#6B4128", stop: 0 },
      { color: "#A87550", stop: 0.5 },
      { color: "#E9D3B4", stop: 0.75 },
      { color: "#F6EBDA", stop: 1 },
    ],
    tag: "Guest favourite",
    quote: { text: "The Tiramisu Latte was heavenly.", name: "Vaswati" },
  },
  {
    id: "mango-shake",
    name: "Mango Shake with Boba",
    kind: "drink",
    description: "A thick mango shake that comes with boba.",
    price: 159,
    layers: [
      { color: "#3B2418", stop: 0 },
      { color: "#3B2418", stop: 0.12 },
      { color: "#FFB627", stop: 0.16 },
      { color: "#FFD15C", stop: 1 },
    ],
    quote: { text: "It came with boba, which usually costs extra… and it was so delicious.", name: "Riya" },
  },
  {
    id: "momos",
    name: "Momos",
    kind: "food",
    description: "Chicken or veg, steamed or fried, with red chutney.",
    price: null,
    photo: "comfort-plate",
    tag: "Must try",
    quote: { text: "The veg fried momo was too juicy.", name: "Kritika" },
  },
  {
    id: "honey-chilli-potato",
    name: "Honey Chilli Potato",
    kind: "food",
    description: "Crispy potato tossed in honey and chilli.",
    price: null,
    quote: { text: "The honey chilli potato was very nice.", name: "Chirag" },
  },
  {
    id: "american-chopsuey",
    name: "American Chopsuey",
    kind: "food",
    description: "Crispy noodles under a sweet and tangy sauce.",
    price: null,
    quote: { text: "Chinese chopsuey and momos are must try.", name: "Anamika" },
  },
  {
    id: "chicken-yakitori",
    name: "Chicken Yakitori",
    kind: "food",
    description: "Grilled chicken skewers.",
    price: null,
    quote: { text: "I tried their chicken yakitori, which was delicious.", name: "Roohi" },
  },
  {
    id: "paneer-butter-masala",
    name: "Paneer Butter Masala",
    kind: "food",
    description: "Paneer in a rich, buttery tomato gravy.",
    price: null,
    quote: { text: "Everything tasted fresh and comforting.", name: "Gogo" },
  },
];

/** Drinks offered in the "write your name on a cup" toy. */
export const cupDrinks = menu.filter((m) => m.kind === "drink" && m.layers && m.id !== "mango-shake");
