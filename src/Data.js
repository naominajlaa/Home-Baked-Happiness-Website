export const categories = [
  "Semua",
  "Katering",
  "Bakery",
  "Pastry",
  "Pudding",
  "Dessert",
];

export const initialProducts = [];
export const initialEditions = [];
export const initialTestimonials = [];

export const money = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);