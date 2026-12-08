import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_ORDERS, INITIAL_SETTINGS } from '../data/initialData';
import { INITIAL_MENU } from '../data/menuSeed';
import type {
  CartItem,
  MenuItem,
  Order,
  OrderStatus,
  RestaurantSettings,
  ToastMessage,
} from '../types';

const KEYS = {
  menu: 'sg_menu_v2',
  cart: 'sg_cart_v2',
  orders: 'sg_orders_v2',
  settings: 'sg_settings_v2',
  adminAuth: 'sg_admin_auth_v2',
  table: 'sg_table_v2',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function normalizeTableInput(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  const digits = cleaned.replace(/[^0-9]/g, '');
  if (digits) {
    const num = parseInt(digits, 10);
    if (num >= 1 && num <= 99) {
      return `Table ${String(num).padStart(2, '0')}`;
    }
  }
  return cleaned;
}

export function playNotificationChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.08, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.3);
    });
  } catch {
    // Ignore audio errors when autoplay is restricted
  }
}

interface PlaceOrderInput {
  tableNumber: string;
  specialInstructions?: string;
}

interface AppContextValue {
  menu: MenuItem[];
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  orders: Order[];
  settings: RestaurantSettings;
  isAdminAuthenticated: boolean;
  toasts: ToastMessage[];
  showToast: (
    title: string,
    description?: string,
    type?: ToastMessage['type']
  ) => void;
  dismissToast: (id: string) => void;

  // Cart actions
  addToCart: (menuItemId: string, quantity?: number) => void;
  removeFromCart: (menuItemId: string) => void;
  updateCartQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartItemQuantity: (menuItemId: string) => number;
  cartCount: number;
  cartSubtotal: number;

  // Order actions
  placeOrder: (input: PlaceOrderInput) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Menu actions (Admin)
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  toggleItemAvailability: (id: string) => void;

  // Settings & Auth
  updateSettings: (next: RestaurantSettings) => void;
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [menu, setMenu] = useState<MenuItem[]>(() =>
    loadFromStorage(KEYS.menu, INITIAL_MENU)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(KEYS.cart, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tableNumber, setTableNumberState] = useState<string>(() =>
    loadFromStorage(KEYS.table, '')
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage(KEYS.orders, INITIAL_ORDERS)
  );
  const [settings, setSettings] = useState<RestaurantSettings>(() =>
    loadFromStorage(KEYS.settings, INITIAL_SETTINGS)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(
    () => loadFromStorage(KEYS.adminAuth, false)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const setTableNumber = (val: string) => {
    setTableNumberState(normalizeTableInput(val));
  };

  useEffect(() => {
    localStorage.setItem(KEYS.menu, JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem(KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(KEYS.table, JSON.stringify(tableNumber));
  }, [tableNumber]);

  useEffect(() => {
    localStorage.setItem(KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(KEYS.adminAuth, JSON.stringify(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  const showToast = (
    title: string,
    description?: string,
    type: ToastMessage['type'] = 'success'
  ) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync across browser tabs (so customer & admin tabs stay live!)
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === KEYS.orders && e.newValue) {
        try {
          const incoming = JSON.parse(e.newValue) as Order[];
          setOrders((prev) => {
            if (incoming.length > prev.length && settings.notifyNewOrders) {
              playNotificationChime();
              showToast(
                `New Order Received (${incoming[0]?.tableNumber})`,
                `Order ${incoming[0]?.id} • ₹${incoming[0]?.total}`,
                'info'
              );
            }
            return incoming;
          });
        } catch {
          // ignore parse error
        }
      } else if (e.key === KEYS.menu && e.newValue) {
        try {
          setMenu(JSON.parse(e.newValue) as MenuItem[]);
        } catch {
          // ignore
        }
      } else if (e.key === KEYS.settings && e.newValue) {
        try {
          setSettings(JSON.parse(e.newValue) as RestaurantSettings);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [settings.notifyNewOrders]);

  // Cart calculations
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const found = menu.find((m) => m.id === item.menuItemId);
    return sum + (found ? found.price * item.quantity : 0);
  }, 0);

  const getCartItemQuantity = (menuItemId: string) =>
    cart.find((c) => c.menuItemId === menuItemId)?.quantity ?? 0;

  const addToCart = (menuItemId: string, quantity = 1) => {
    const item = menu.find((m) => m.id === menuItemId);
    if (!item || !item.isAvailable) return;

    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === menuItemId);
      if (existing) {
        return prev.map((c) =>
          c.menuItemId === menuItemId
            ? { ...c, quantity: c.quantity + quantity }
            : c
        );
      }
      return [...prev, { menuItemId, quantity }];
    });
    showToast(`Added ${item.name}`, 'Updated in your order cart', 'success');
  };

  const removeFromCart = (menuItemId: string) => {
    setCart((prev) => prev.filter((c) => c.menuItemId !== menuItemId));
  };

  const updateCartQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(menuItemId);
      return;
    }
    setCart((prev) =>
      prev.map((c) =>
        c.menuItemId === menuItemId ? { ...c, quantity } : c
      )
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = (input: PlaceOrderInput): Order => {
    const normalizedTable = normalizeTableInput(input.tableNumber);
    const orderItems = cart
      .map((c) => {
        const found = menu.find((m) => m.id === c.menuItemId);
        if (!found) return null;
        return {
          menuItemId: found.id,
          name: found.name,
          price: found.price,
          quantity: c.quantity,
          isVeg: found.isVeg,
          image: found.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = Math.round((subtotal * settings.gstPercentage) / 100);
    const total = subtotal + tax;

    const maxNum = orders.reduce((max, o) => {
      const n = parseInt(o.id.replace('SG-', ''), 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 1044);
    const newOrderId = `SG-${maxNum + 1}`;

    const initialStatus: OrderStatus = settings.autoAcceptOrders
      ? 'Accepted'
      : 'New Order';

    const newOrder: Order = {
      id: newOrderId,
      tableNumber: normalizedTable,
      items: orderItems,
      subtotal,
      tax,
      total,
      orderStatus: initialStatus,
      specialInstructions: input.specialInstructions?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    setTableNumberState(normalizedTable);
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    if (settings.notifyNewOrders) {
      playNotificationChime();
    }
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, orderStatus: status } : o
      )
    );
    showToast(`Order ${orderId} updated`, `Status: ${status}`, 'info');
  };

  // Menu Admin Actions
  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMenu((prev) => [{ ...item, id }, ...prev]);
    showToast('Dish added', `${item.name} is now on the menu`, 'success');
  };

  const updateMenuItem = (updated: MenuItem) => {
    setMenu((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    showToast('Dish updated', `${updated.name} saved`, 'success');
  };

  const deleteMenuItem = (id: string) => {
    const found = menu.find((m) => m.id === id);
    setMenu((prev) => prev.filter((m) => m.id !== id));
    setCart((prev) => prev.filter((c) => c.menuItemId !== id));
    showToast(
      'Dish removed',
      found ? `${found.name} deleted from menu` : undefined,
      'info'
    );
  };

  const toggleItemAvailability = (id: string) => {
    setMenu((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, isAvailable: !m.isAvailable } : m
      )
    );
  };

  const updateSettings = (next: RestaurantSettings) => {
    setSettings(next);
    showToast('Settings saved', 'Changes applied across the demo');
  };

  const loginAdmin = (email: string, password: string): boolean => {
    if (
      email.trim().toLowerCase() === 'admin@shubhadha.com' &&
      password === 'Admin@123'
    ) {
      setIsAdminAuthenticated(true);
      showToast('Welcome back', 'Signed in to Shubhadha Grand POS', 'success');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    showToast('Signed out', 'Admin session ended', 'info');
  };

  const resetDemoData = () => {
    setMenu(INITIAL_MENU);
    setOrders(INITIAL_ORDERS);
    setSettings(INITIAL_SETTINGS);
    setCart([]);
    setTableNumberState('');
    showToast('Demo data reset', 'Restored default menu & orders');
  };

  return (
    <AppContext.Provider
      value={{
        menu,
        cart,
        isCartOpen,
        setIsCartOpen,
        tableNumber,
        setTableNumber,
        orders,
        settings,
        isAdminAuthenticated,
        toasts,
        showToast,
        dismissToast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        getCartItemQuantity,
        cartCount,
        cartSubtotal,
        placeOrder,
        updateOrderStatus,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleItemAvailability,
        updateSettings,
        loginAdmin,
        logoutAdmin,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
