import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface CartItem {
  id: string;
  slug: string;
  product: string;
  image: string;
  color: string;
  size: string;
  price: number | null;
  priceLabel: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  count: number;
  total: number | null;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'zarokha-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const hasUndisclosedPrice = items.some((item) => item.price === null);
    return {
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (item) => {
        const id = `${item.slug}-${item.color}-${item.size}`;
        setItems((current) => {
          const existing = current.find((entry) => entry.id === id);
          if (existing) {
            return current.map((entry) => entry.id === id ? { ...entry, quantity: entry.quantity + item.quantity } : entry);
          }
          return [...current, { ...item, id }];
        });
        setIsOpen(true);
      },
      removeItem: (id) => setItems((current) => current.filter((entry) => entry.id !== id)),
      updateQuantity: (id, quantity) => setItems((current) => quantity <= 0 ? current.filter((entry) => entry.id !== id) : current.map((entry) => entry.id === id ? { ...entry, quantity } : entry)),
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: hasUndisclosedPrice ? null : items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0),
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
