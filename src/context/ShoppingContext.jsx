import { createContext, useContext, useEffect, useState } from 'react';

const ShoppingContext = createContext(null);
const initial = { cart: [], wishlist: [], compare: [], viewed: [] };

export function ShoppingProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('techorion-shopping') || '{}');
      return Object.fromEntries(Object.keys(initial).map(key => [key, Array.isArray(saved[key]) ? saved[key] : []]));
    } catch { return initial; }
  });
  useEffect(() => {
    localStorage.setItem('techorion-shopping', JSON.stringify(state));
  }, [state]);

  function toggle(key, product) {
    setState(current => {
      const exists = current[key].some(item => item.slug === product.slug);
      if (exists) return { ...current, [key]: current[key].filter(item => item.slug !== product.slug) };
      if (key === 'compare' && current.compare.length >= 4) return current;
      return { ...current, [key]: [...current[key], product] };
    });
  }
  function addCart(product, quantity = 1) {
    setState(current => {
      const existing = current.cart.find(item => item.slug === product.slug);
      const count = Math.min(product.stock, (existing?.quantity || 0) + quantity);
      if (count < 1) return current;
      const cart = current.cart.filter(item => item.slug !== product.slug);
      return { ...current, cart: [...cart, { ...product, quantity: count }] };
    });
  }
  function setQuantity(slug, quantity) {
    setState(current => ({ ...current, cart: current.cart
      .map(item => item.slug === slug ? { ...item, quantity: Math.min(item.stock, quantity) } : item)
      .filter(item => item.quantity > 0) }));
  }
  function clearCart() { setState(current => ({ ...current, cart: [] })); }
  function view(product) {
    setState(current => ({ ...current, viewed: [product, ...current.viewed.filter(item => item.slug !== product.slug)].slice(0, 8) }));
  }
  return <ShoppingContext.Provider value={{ ...state, toggle, addCart, setQuantity, clearCart, view }}>{children}</ShoppingContext.Provider>;
}
export function useShopping() { return useContext(ShoppingContext); }
