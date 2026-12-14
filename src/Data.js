export const categories = [
  "Semua",
  "Katering",
  "Bakery",
  "Pastry",
  "Pudding",
  "Dessert",
];

export const initialProducts = [
  {
    id: 1,
    name: "Nastar",
    category: "Pastry",
    description: "Nastar lembut dengan isian nanas manis dan aroma butter.",
    image: "/assets/nastar.jpe",
    available: true,
    featured: true,
    variants: ["Reguler"],
  },
  {
    id: 2,
    name: "Kastangel",
    category: "Pastry",
    description: "Kastangel gurih dengan keju premium dan tekstur renyah.",
    image: "/assets/kastangel.jpe",
    available: true,
    featured: true,
    variants: ["Reguler"],
  },
  {
    id: 3,
    name: "Sagu Keju",
    category: "Pastry",
    description: "Sagu keju klasik yang lumer di mulut dengan rasa gurih.",
    image: "/assets/sagu-keju.jpe",
    available: true,
    featured: true,
    variants: ["Reguler"],
  },
  {
    id: 4,
    name: "Putri Salju Pandan Keju",
    category: "Pastry",
    description: "Putri salju pandan berpadu keju dengan taburan gula halus.",
    image: "/assets/putri-salju-pandan-keju.jpe",
    available: true,
    featured: false,
    variants: ["Reguler"],
  },
  {
    id: 5,
    name: "Choco Spikoek",
    category: "Bakery",
    description: "Spikoek cokelat lembut dengan lapisan rasa yang kaya.",
    image: "/assets/choco-spikoek.jpe",
    available: true,
    featured: false,
    variants: ["Reguler"],
  },
  {
    id: 6,
    name: "Mede Salted Egg",
    category: "Pastry",
    description: "Mede gurih dengan baluran salted egg yang renyah.",
    image: "/assets/Mede-Salted-Egg.jpe",
    available: true,
    featured: false,
    variants: ["Reguler"],
  },
  {
    id: 7,
    name: "Strawberry Buttercookie",
    category: "Pastry",
    description: "Buttercookie renyah dengan sentuhan rasa strawberry.",
    image: "/assets/strawberry-buttercookie.jpe",
    available: true,
    featured: false,
    variants: ["Reguler"],
  },
];
export const initialEditions = [];
export const initialTestimonials = [];

export const money = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);