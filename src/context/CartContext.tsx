import React, {  createContext, useState, ReactNode } from 'react'

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export interface CartItem extends Product{
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  updateQuantity: (id: number, change: number) => void;
  clearCart: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children } : { children : ReactNode }) => {
  const [ cart, setCart ] = useState<CartItem[]>([]);
  const [ isDarkMode, setIsDarkMode ] = useState(false);

  const addToCart = ( product: Product ) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id );
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, change: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter((item): item is CartItem => item !== null));
  };

  const clearCart = () => setCart([]);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, clearCart, isDarkMode, toggleTheme }}>
      {children}
    </CartContext.Provider>
  );
}