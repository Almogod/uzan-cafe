// The full menu, transcribed from the cafe's printed menu card and specials board
// (photographed December 2026). Prices are in rupees. `null` marks a price that was not
// legible on the card: it shows as "Ask" until filled in.
//
// `veg`: true = vegetarian (green mark), false = non-vegetarian (red mark), left out for drinks.
// `columns`: for dishes that come in several styles, the style names; each item then has
// one price per column.

export type FullMenuItem = {
  name: string;
  prices: (number | null)[];
  veg?: boolean;
  note?: string;
  tag?: string;
};

export type FullMenuGroup = { title?: string; items: FullMenuItem[] };

export type FullMenuCategory = {
  id: string;
  title: string;
  /** Short label for the category chips. */
  short: string;
  blurb?: string;
  columns?: string[];
  /** For categories with columns: the dish word added to short item names in structured data ("Veg" → "Veg Momo"). */
  dish?: string;
  photo?: { key: string; alt: string; position?: string };
  groups: FullMenuGroup[];
};

const all = (names: string[], price: number, veg?: boolean): FullMenuItem[] =>
  names.map((name) => ({ name, prices: [price], veg }));

export const fullMenu: FullMenuCategory[] = [
  {
    id: "matcha",
    title: "Matcha",
    short: "Matcha",
    blurb: "Iced, layered and the best seller. Your name goes on the cup.",
    photo: { key: "three-cups", alt: "Three iced drinks with handwritten names and flowers", position: "50% 55%" },
    groups: [
      {
        items: all(
          ["Matcha Latte", "Strawberry Matcha", "Blueberry Matcha", "Mango Matcha", "Coconut Matcha", "Coffee Matcha"],
          229,
        ),
      },
    ],
  },
  {
    id: "coffee",
    title: "Coffee & coolers",
    short: "Coffee",
    blurb: "From the specials board. Ask at the counter for the full coffee list.",
    photo: { key: "cold-coffees", alt: "Two cold coffees with handwritten notes and yellow flowers", position: "50% 25%" },
    groups: [
      {
        items: [
          { name: "Cold Coffee", prices: [159], tag: "Best seller" },
          { name: "Coffee", prices: [89] },
          { name: "Black Coffee", prices: [60] },
          { name: "Peach Tea", prices: [99] },
          { name: "Mojito", prices: [99] },
        ],
      },
    ],
  },
  {
    id: "shakes",
    title: "Milkshakes",
    short: "Shakes",
    groups: [
      {
        items: [
          ...all(["Mango", "Strawberry", "Blueberry", "Raspberry", "Chocolate"], 159),
          { name: "Pina Colada", prices: [189] },
          { name: "Lotus Biscoff", prices: [229] },
          { name: "Banana Badam", prices: [229] },
        ],
      },
    ],
  },
  {
    id: "burgers",
    title: "Burgers & sandwiches",
    short: "Burgers",
    blurb: "All served with fries.",
    photo: { key: "table-spread", alt: "A burger with fries, American chopsuey and chicken strips on a blue table", position: "30% 60%" },
    groups: [
      {
        items: [
          { name: "Smoked Chicken Burger & Fries", prices: [169], veg: false },
          { name: "Veg Burger & Fries", prices: [149], veg: true },
          { name: "Smoked Chicken Sandwich & Fries", prices: [159], veg: false },
          { name: "Veg Sandwich & Fries", prices: [139], veg: true },
        ],
      },
    ],
  },
  {
    id: "starters",
    title: "Starters",
    short: "Starters",
    groups: [
      {
        title: "Veg",
        items: [
          { name: "Honey Chilli Potato", prices: [149], veg: true },
          { name: "Chilli Potato", prices: [139], veg: true },
          { name: "Babycorn", prices: [239], veg: true },
          { name: "Veg Manchurian Dry", prices: [229], veg: true },
          ...all(["Chilli Paneer", "Garlic Paneer", "Paneer Manchurian"], 229, true),
          ...all(["Paneer Tikka", "Paneer Hariyali Tikka", "Achari Tikka"], 249, true),
        ],
      },
      {
        title: "Non-veg",
        items: all(
          [
            "Chicken Wings",
            "Chicken Drumstick",
            "Chicken Yakitori",
            "Honey Glazed Chicken",
            "Spring Chicken",
            "Chilly Chicken",
            "Garlic Chicken",
            "Ginger Chicken",
            "Manchurian Chicken",
            "Szechuan Chicken",
            "Afgani Chicken",
            "Reshmi Chicken",
            "Achari Tikka",
            "Hariyali Tikka",
          ],
          249,
          false,
        ),
      },
    ],
  },
  {
    id: "momos",
    title: "Momos",
    short: "Momos",
    columns: ["Steam", "Fried", "Pan fried"],
    dish: "Momo",
    photo: { key: "fried-momos", alt: "Five golden fried momos on a brown plate" },
    groups: [
      {
        items: [
          { name: "Veg", prices: [89, 99, 129], veg: true },
          { name: "Chicken", prices: [99, 119, 139], veg: false },
        ],
      },
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    short: "Noodles",
    columns: ["Normal", "Szechuan", "Gravy"],
    dish: "Noodles",
    photo: { key: "chicken-noodles", alt: "A plate of chicken noodles with a fork", position: "50% 60%" },
    groups: [
      {
        items: [
          { name: "Veg", prices: [149, 159, 159], veg: true },
          { name: "Egg", prices: [169, 179, 179], veg: false },
          { name: "Chicken", prices: [179, 189, 189], veg: false },
          { name: "Mix", prices: [189, 199, 199], veg: false },
        ],
      },
    ],
  },
  {
    id: "chopsuey",
    title: "Chopsuey",
    short: "Chopsuey",
    columns: ["Veg", "Chicken"],
    dish: "Chopsuey",
    photo: { key: "american-chopsuey", alt: "American chopsuey topped with a fried egg" },
    groups: [
      {
        items: [
          { name: "American", prices: [139, 149] },
          { name: "Chinese", prices: [null, 149] },
        ],
      },
    ],
  },
  {
    id: "sizzlers",
    title: "Sizzlers",
    short: "Sizzlers",
    columns: ["Continental", "Chinese"],
    dish: "Sizzler",
    groups: [
      {
        items: [
          { name: "Paneer", prices: [349, 329], veg: true },
          { name: "Chicken", prices: [349, 329], veg: false },
        ],
      },
    ],
  },
  {
    id: "mains",
    title: "Main course",
    short: "Mains",
    blurb: "Pair with rice or a pulao.",
    groups: [
      {
        title: "Veg",
        items: all(["Paneer Butter Masala", "Kadai Paneer", "Chilli Paneer", "Garlic Paneer", "Paneer Manchurian"], 299, true),
      },
      {
        title: "Non-veg",
        items: all(
          ["Chicken Butter Masala", "Kadai Chicken", "Chicken Kosha", "Chilly Chicken", "Garlic Chicken", "Chicken Manchurian"],
          299,
          false,
        ),
      },
    ],
  },
  {
    id: "rice",
    title: "Rice & biryani",
    short: "Rice",
    groups: [
      {
        items: [
          { name: "Kolkata Chicken Biriyani", prices: [159], veg: false },
          { name: "Basanti Pulao", prices: [179], veg: true },
          { name: "Chicken Fried Rice", prices: [159], veg: false },
          { name: "Veg Fried Rice", prices: [139], veg: true },
          { name: "Plain Rice", prices: [79], veg: true },
        ],
      },
    ],
  },
  {
    id: "combos",
    title: "Combos",
    short: "Combos",
    blurb: "A full plate, one price.",
    groups: [
      {
        items: [
          { name: "Rajma Chawal", prices: [170], veg: true, note: "Rice, rajma, salad, pudina chutney, papad" },
          { name: "Butter Chicken Combo", prices: [199], veg: false, note: "Basanti pulao, butter chicken, salad" },
          { name: "Chicken Curry Combo", prices: [199], veg: false, note: "Basanti pulao, chicken curry, salad" },
          { name: "Kadai Paneer Combo", prices: [199], veg: true, note: "Basanti pulao, kadai paneer, salad" },
          { name: "Chilly Chicken Combo", prices: [159], veg: false, note: "Veg fried rice, chilly chicken, salad" },
          { name: "Chilly Paneer Combo", prices: [159], veg: true, note: "Veg fried rice, chilly paneer, salad" },
        ],
      },
    ],
  },
];

export const fullMenuStats = (() => {
  const items = fullMenu.flatMap((c) => c.groups.flatMap((g) => g.items));
  const prices = items.flatMap((i) => i.prices).filter((p): p is number => p !== null);
  return { count: items.length, min: Math.min(...prices), max: Math.max(...prices) };
})();
