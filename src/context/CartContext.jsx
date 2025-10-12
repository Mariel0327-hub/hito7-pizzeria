import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Estructura del carrito: [{ id, name, price, img, qty }]
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart-mm");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart-mm", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    // item debe traer al menos: { id, name, price, img }
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      return found
        ? prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p))
        : [...prev, { ...item, qty: 1 }];
    });
  };

  const increment = (id) =>
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)));

  const decrement = (id) =>
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty - 1) } : p))
    );

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((p) => p.id !== id));

  const total = useMemo(() => cart.reduce((acc, p) => acc + p.price * p.qty, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, increment, decrement, removeFromCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
