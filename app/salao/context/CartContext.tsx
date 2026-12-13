'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Product, CartItem } from '../types/salon';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryMethod: 'pickup' | 'shipping';
  setDeliveryMethod: (method: 'pickup' | 'shipping') => void;
  cep: string;
  setCep: (cep: string) => void;
  shippingCost: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'shipping'>('pickup');
  const [cep, setCep] = useState('');

  // Nothing is saved until the stored cart has been applied, so the empty first render (or
  // React's StrictMode effect replay) can never overwrite it.
  const loaded = useRef(false);
  const [hydrated, setHydrated] = useState(false);

  // Carregar do localStorage
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    try {
      const saved = localStorage.getItem('salon_cart');
      if (saved) {
        // Hidratação do carrinho salvo (só pode ser lida no cliente)
        const parsed: unknown = JSON.parse(saved);
        // Only a list of items is accepted; anything else (another app's data) is ignored.
        if (Array.isArray(parsed)) setItems(parsed as CartItem[]);
      }
    } catch {
      // Ignorar erros de SSR ou storage
    }
    setHydrated(true);
  }, []);

  // Salvar no localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('salon_cart', JSON.stringify(items));
    } catch {
      // Ignorar
    }
  }, [items, hydrated]);

  const addToCart = (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const shippingCost = deliveryMethod === 'pickup' ? 0 : subtotal > 250 ? 0 : 22;
  const finalTotal = subtotal + shippingCost;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        deliveryMethod,
        setDeliveryMethod,
        cep,
        setCep,
        shippingCost,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
}
