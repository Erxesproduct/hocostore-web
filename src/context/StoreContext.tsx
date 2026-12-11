'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '@/data/catalog';
import { ORDER_STATUS_STEPS, type DeliveryZoneId, type OrderStatusId } from '@/data/delivery';
import type { EBarimtReceipt } from '@/lib/ebarimt';
import type { QPayInvoice } from '@/lib/qpay';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  zoneId: DeliveryZoneId;
  items: CartItem[];
  subtotalMnt: number;
  deliveryFeeMnt: number;
  totalMnt: number;
  qpayInvoice: QPayInvoice;
  receipt: EBarimtReceipt;
  status: OrderStatusId;
}

interface StoreContextValue {
  items: CartItem[];
  totalItems: number;
  subtotalMnt: number;
  isCartOpen: boolean;
  selectedProduct: Product | null;
  lastOrder: CompletedOrder | null;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  setSelectedProduct: (product: Product | null) => void;
  setLastOrder: (order: CompletedOrder | null) => void;
  advanceLastOrderStatus: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  const addToCart = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.max(0, i.quantity + delta) }
            : i,
        )
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const advanceLastOrderStatus = useCallback(() => {
    setLastOrder((prev) => {
      if (!prev) return prev;
      const idx = ORDER_STATUS_STEPS.findIndex((s) => s.id === prev.status);
      if (idx < 0 || idx >= ORDER_STATUS_STEPS.length - 1) return prev;
      return { ...prev, status: ORDER_STATUS_STEPS[idx + 1].id };
    });
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const subtotalMnt = useMemo(
    () => items.reduce((sum, i) => sum + i.product.priceMnt * i.quantity, 0),
    [items],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      items,
      totalItems,
      subtotalMnt,
      isCartOpen,
      selectedProduct,
      lastOrder,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      setSelectedProduct,
      setLastOrder,
      advanceLastOrderStatus,
    }),
    [
      items,
      totalItems,
      subtotalMnt,
      isCartOpen,
      selectedProduct,
      lastOrder,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      advanceLastOrderStatus,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
