import {
  initialEditions,
  initialProducts,
  initialTestimonials,
} from "../Data.js";

export const readData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const saveData = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));

export const getProducts = () => readData("hbh_products", initialProducts);
export const getEditions = () => readData("hbh_editions", initialEditions);
export const getTestimonials = () =>
  readData("hbh_testimonials", initialTestimonials);

export const getOrders = () => readData("hbh_orders", []);
