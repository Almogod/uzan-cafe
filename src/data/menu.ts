// Signature drinks and dishes for the home page. Items and quotes come from what guests order
// and say in Google reviews; prices come from the cafe's menu card (see fullMenu.ts for the rest).

export type Layer = { color: string; stop: number };

export type MenuItem = {
  id: string;
  name: string;
  kind: "drink" | "food";
  description: string;
  price: number | null;
  /** Show the price as "from ₹…" when the dish comes in several versions. */
  priceFrom?: boolean;
  /** Photo key from images.generated.json. Without one, drinks get an illustrated cup. */
  photo?: string;
  /** CSS object-position for the photo crop. */
  photoPosition?: string;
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
    price: 229,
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
    price: 229,
    photo: "cup-urmi",
    photoPosition: "50% 35%",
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
    price: 229,
    layers: [
      { color: "#F4F1E8", stop: 0 },
      { color: "#ECE8DA", stop: 0.45 },
      { color: "#A9C66A", stop: 0.6 },
      { color: "#7BA33E", stop: 1 },
    ],
    quote: { text: "I love their coconut matcha, mango matcha, American chopsuey.", name: "Niva" },
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    kind: "drink",
    description: "Iced, milky and the best seller on the board.",
    price: 159,
    photo: "cold-coffee-cups",
    photoPosition: "50% 30%",
    layers: [
      { color: "#7A4A2C", stop: 0 },
      { color: "#A8754E", stop: 0.35 },
      { color: "#D9B98F", stop: 0.7 },
      { color: "#F1E2C8", stop: 1 },
    ],
    tag: "Best seller",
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
    description: "Chicken or veg; steamed, fried or pan fried, with red chutney.",
    price: 89,
    priceFrom: true,
    photo: "comfort-plate",
    tag: "Must try",
    quote: { text: "The veg fried momo was too juicy.", name: "Kritika" },
  },
  {
    id: "american-chopsuey",
    name: "American Chopsuey",
    kind: "food",
    description: "Crispy noodles, sweet and tangy sauce, a fried egg on top.",
    price: 139,
    priceFrom: true,
    photo: "american-chopsuey",
    quote: { text: "Chinese chopsuey and momos are must try.", name: "Anamika" },
  },
  {
    id: "honey-chilli-potato",
    name: "Honey Chilli Potato",
    kind: "food",
    description: "Crispy potato tossed in honey and chilli.",
    price: 149,
    quote: { text: "The honey chilli potato was very nice.", name: "Chirag" },
  },
  {
    id: "chicken-noodles",
    name: "Chicken Noodles",
    kind: "food",
    description: "Wok-tossed with chicken and veg. Plain, Szechuan or in gravy.",
    price: 179,
    priceFrom: true,
    photo: "chicken-noodles",
    photoPosition: "50% 60%",
  },
  {
    id: "chicken-yakitori",
    name: "Chicken Yakitori",
    kind: "food",
    description: "Grilled chicken skewers.",
    price: 249,
    quote: { text: "I tried their chicken yakitori, which was delicious.", name: "Roohi" },
  },
];

/** Drinks offered in the "write your name on a cup" toy. */
export const cupDrinks = menu.filter((m) => m.kind === "drink" && m.layers && m.id !== "mango-shake");
