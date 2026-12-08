export type MenuCategory =
  | 'Veg Starters'
  | 'Egg Starters'
  | 'Chicken Starters'
  | 'Seafood Starters'
  | 'Mutton Starters'
  | 'Veg Biryani'
  | 'Non-Veg Biryani'
  | 'Pulao'
  | 'Veg Kebabs'
  | 'Non-Veg Kebabs'
  | 'Veg Curries'
  | 'Egg Curries'
  | 'Chicken Curries'
  | 'Mutton Curries'
  | 'Fish Curries'
  | 'Prawns Curries'
  | 'Naans and Rotis'
  | 'Veg Chinese'
  | 'Non-Veg Chinese'
  | 'Veg Soups'
  | 'Non-Veg Soups'
  | 'Non-Veg Platters'
  | 'Desserts and Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Veg Starters',
  'Egg Starters',
  'Chicken Starters',
  'Seafood Starters',
  'Mutton Starters',
  'Veg Biryani',
  'Non-Veg Biryani',
  'Pulao',
  'Veg Kebabs',
  'Non-Veg Kebabs',
  'Veg Curries',
  'Egg Curries',
  'Chicken Curries',
  'Mutton Curries',
  'Fish Curries',
  'Prawns Curries',
  'Naans and Rotis',
  'Veg Chinese',
  'Non-Veg Chinese',
  'Veg Soups',
  'Non-Veg Soups',
  'Non-Veg Platters',
  'Desserts and Beverages',
];

export const TABLE_NUMBERS: string[] = Array.from(
  { length: 20 },
  (_, i) => `Table ${String(i + 1).padStart(2, '0')}`
);

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  price: number;
  image: string;
  isVeg: boolean;
  isBestSeller: boolean;
  isAvailable: boolean;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
}

export type OrderStatus =
  | 'New Order'
  | 'Accepted'
  | 'Preparing'
  | 'Ready to Serve'
  | 'Completed'
  | 'Cancelled';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  isVeg: boolean;
  image: string;
}

export interface Order {
  id: string;
  tableNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  orderStatus: OrderStatus;
  specialInstructions?: string;
  createdAt: string;
}

export interface RestaurantSettings {
  restaurantName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  openingHours: {
    weekdays: string;
    weekends: string;
  };
  gstPercentage: number;
  autoAcceptOrders: boolean;
  notifyNewOrders: boolean;
  demoPricingNotice: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}
