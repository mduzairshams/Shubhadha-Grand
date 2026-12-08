import type { Order, RestaurantSettings } from '../types';

export const INITIAL_SETTINGS: RestaurantSettings = {
  restaurantName: 'Shubhadha Grand',
  tagline: 'Multi-Cuisine Family Restaurant',
  address:
    'New Housing Board, Hyderabad Road, Vinayak Nagar, Nizamabad, Telangana, India – 503003',
  phone: '+91 8462 245 678',
  whatsapp: '+91 98480 12345',
  email: 'contact@shubhadhagrand.in',
  openingHours: {
    weekdays: '11:30 AM – 11:00 PM',
    weekends: '11:00 AM – 11:30 PM',
  },
  gstPercentage: 5,
  autoAcceptOrders: false,
  notifyNewOrders: true,
  demoPricingNotice: 'Demo prices – subject to restaurant confirmation',
};

const now = Date.now();
const minsAgo = (m: number) => new Date(now - m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();
const daysAgo = (d: number) => new Date(now - d * 86_400_000).toISOString();

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'SG-1044',
    tableNumber: 'Table 11',
    items: [
      {
        menuItemId: 'biryani-shubhadha-special',
        name: 'Shubhadha Special Boneless Biryani',
        price: 279,
        quantity: 2,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'starter-apollo-fish',
        name: 'Apollo Fish',
        price: 299,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'dessert-fresh-lime-soda',
        name: 'Fresh Lime Soda',
        price: 59,
        quantity: 3,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 1034,
    tax: 52,
    total: 1086,
    orderStatus: 'Preparing',
    specialInstructions: 'Medium spice level on Apollo Fish, extra raita please.',
    createdAt: minsAgo(14),
  },
  {
    id: 'SG-1043',
    tableNumber: 'Table 07',
    items: [
      {
        menuItemId: 'starter-paneer-65',
        name: 'Paneer 65',
        price: 199,
        quantity: 1,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'curry-paneer-butter-masala',
        name: 'Paneer Butter Masala',
        price: 219,
        quantity: 1,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'bread-butter-naan',
        name: 'Butter Naan',
        price: 55,
        quantity: 4,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 638,
    tax: 32,
    total: 670,
    orderStatus: 'New Order',
    createdAt: minsAgo(4),
  },
  {
    id: 'SG-1042',
    tableNumber: 'Table 03',
    items: [
      {
        menuItemId: 'biryani-mutton-fry-piece',
        name: 'Mutton Fry Piece Biryani',
        price: 329,
        quantity: 2,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'kebab-tandoori-chicken',
        name: 'Tandoori Chicken',
        price: 289,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 947,
    tax: 47,
    total: 994,
    orderStatus: 'Ready to Serve',
    createdAt: minsAgo(26),
  },
  {
    id: 'SG-1041',
    tableNumber: 'Table 05',
    items: [
      {
        menuItemId: 'biryani-chicken-65',
        name: 'Chicken 65 Biryani',
        price: 249,
        quantity: 2,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'starter-chicken-majestic',
        name: 'Chicken Majestic',
        price: 249,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 747,
    tax: 37,
    total: 784,
    orderStatus: 'Accepted',
    createdAt: minsAgo(9),
  },
  {
    id: 'SG-1040',
    tableNumber: 'Table 08',
    items: [
      {
        menuItemId: 'platter-shubhadha-nonveg',
        name: 'Shubhadha Special Non-Veg Platter',
        price: 699,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'curry-butter-chicken',
        name: 'Butter Chicken',
        price: 279,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'bread-butter-naan',
        name: 'Butter Naan',
        price: 55,
        quantity: 4,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 1198,
    tax: 60,
    total: 1258,
    orderStatus: 'Completed',
    createdAt: hoursAgo(2),
  },
  {
    id: 'SG-1039',
    tableNumber: 'Table 02',
    items: [
      {
        menuItemId: 'biryani-veg',
        name: 'Veg Biryani',
        price: 159,
        quantity: 2,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'chinese-veg-manchurian',
        name: 'Veg Manchurian (Gravy)',
        price: 179,
        quantity: 1,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 497,
    tax: 25,
    total: 522,
    orderStatus: 'Completed',
    createdAt: hoursAgo(4),
  },
  {
    id: 'SG-1038',
    tableNumber: 'Table 04',
    items: [
      {
        menuItemId: 'biryani-chicken-full',
        name: 'Chicken Biryani Full',
        price: 299,
        quantity: 2,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'starter-chicken-65',
        name: 'Chicken 65',
        price: 229,
        quantity: 1,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 827,
    tax: 41,
    total: 868,
    orderStatus: 'Completed',
    createdAt: daysAgo(2),
  },
  {
    id: 'SG-1037',
    tableNumber: 'Table 10',
    items: [
      {
        menuItemId: 'biryani-prawns',
        name: 'Prawns Biryani',
        price: 299,
        quantity: 2,
        isVeg: false,
        image:
          'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
      },
      {
        menuItemId: 'dessert-ice-cream',
        name: 'Artisanal Ice Cream',
        price: 89,
        quantity: 2,
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
      },
    ],
    subtotal: 776,
    tax: 39,
    total: 815,
    orderStatus: 'Completed',
    createdAt: daysAgo(4),
  },
];
