import { createContext, useContext, useState } from "react";
import { readData, saveData } from "../Utils/storage.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readData("hbh_cart", []));

  const persist = (nextItems) => {
    saveData("hbh_cart", nextItems);
    setItems(nextItems);
  };

  const addToCart = (product) => {
    const existing = items.find((item) => item.productId === product.id);
    const nextItems = existing
      ? items.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...items, { productId: product.id, quantity: 1 }];
    persist(nextItems);
  };

  const setQuantity = (productId, quantity) => {
    const nextItems = items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
        : item,
    );
    persist(nextItems);
  };

  const removeFromCart = (productId) => {
    persist(items.filter((item) => item.productId !== productId));
  };

  return (
    <CartContext.Provider
      value={{ items, addToCart, setQuantity, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
