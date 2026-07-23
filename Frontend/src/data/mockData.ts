import { User, Product, Chat, Transaction, AdminReport, UserActivityLog } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u-1',
    name: 'Alex Mercer',
    email: 'alex.mercer@spu.ac.ke',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    phone: '0712345678',
    rating: 4.8,
    joinedDate: 'Jan 2026',
    location: 'Limuru Campus Library',
    bio: 'Senior Computer Science student at St. Paul\'s University. Selling my extra tech gadgets and study materials before graduating! Free to meet up around the SPU Library or Chapel area.'
  },
  {
    id: 'u-2',
    name: 'Chloe Chen',
    email: 'chloe.chen@spu.ac.ke',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    phone: '0722876543',
    rating: 4.9,
    joinedDate: 'Sep 2025',
    location: 'Student Union Cafeteria',
    bio: 'Theology major at SPU Limuru Campus. Selling reference books, revision material, and premium custom SPU hoodies. Meet me at the SPU Cafeteria!'
  },
  {
    id: 'u-3',
    name: 'Marcus Vance',
    email: 'marcus.vance@spu.ac.ke',
    role: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    phone: '0733456789',
    rating: 4.5,
    joinedDate: 'Mar 2026',
    location: 'Theology Block',
    bio: 'Business Administration freshman at SPU. Looking for neat electronics, SPU books, and stationery.'
  },
  {
    id: 'u-4',
    name: 'Emily Watson',
    email: 'emily.admin@spu.ac.ke',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    phone: '0700999000',
    joinedDate: 'Aug 2024',
    location: 'SPU Administration Block',
    bio: 'SPU Student Marketplace Administrator. Focused on SPU Limuru student commerce coordination, ensuring safe and easy on-campus cash-on-delivery or direct M-Pesa transactions.'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p-1',
    title: 'M1 MacBook Pro (13-inch, 8GB/256GB)',
    description: 'Selling my space gray M1 Macbook Pro. Perfect for software development classes, research projects, and lecture notes. Minor micro-scratches on the bottom plate, but the screen is immaculate. Battery health is at 88%. Includes original charger. Let us meet at the SPU Administration Block or Chapel for verification.',
    price: 65000.00,
    category: 'Electronics & Tech Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
    sellerId: 'u-1',
    sellerName: 'Alex Mercer',
    location: 'Limuru Campus Library',
    condition: 'Very Good',
    isApproved: true,
    status: 'available',
    createdAt: '2026-07-01T10:00:00.000Z',
    clicks: 142,
    stock: 1
  },
  {
    id: 'p-2',
    title: 'Systematic Theology Study Guide',
    description: 'An invaluable textbook companion for Theology courses. Crisp and clean pages with no pencil markings. Paperback edition. Ideal for students taking courses this semester. Meet me near SPU Chapel or Cafeteria.',
    price: 1500.00,
    category: 'Textbooks & Study Materials',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600',
    sellerId: 'u-2',
    sellerName: 'Chloe Chen',
    location: 'Student Union Cafeteria',
    condition: 'Like New',
    isApproved: true,
    status: 'available',
    createdAt: '2026-07-05T14:30:00.000Z',
    clicks: 84,
    stock: 2
  },
  {
    id: 'p-3',
    title: 'Schwinn 21-Speed Commuter Bicycle',
    description: 'Perfect bike to commute around SPU Limuru Campus. Comes with front lights, sturdy mudguards, and comfortable saddle. Recently serviced in Limuru town. High-quality chain lock included!',
    price: 12000.00,
    category: 'Bikes & Transportation',
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600',
    sellerId: 'u-1',
    sellerName: 'Alex Mercer',
    location: 'Limuru Campus Main Gate',
    condition: 'Good',
    isApproved: true,
    status: 'available',
    createdAt: '2026-07-02T11:15:00.000Z',
    clicks: 201,
    stock: 1
  },
  {
    id: 'p-4',
    title: 'SPU Branded Premium Hoodie (Navy Blue)',
    description: 'Ultra warm, thick cotton hoodie. Navy blue with St. Paul\'s University logo embroidered on the chest. Size Medium. Selling because I bought two colors.',
    price: 2200.00,
    category: 'Clothing & Fashion',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    sellerId: 'u-2',
    sellerName: 'Chloe Chen',
    location: 'Student Union Cafeteria',
    condition: 'Like New',
    isApproved: true,
    status: 'available',
    createdAt: '2026-07-10T08:00:00.000Z',
    clicks: 18,
    stock: 1
  },
  {
    id: 'p-5',
    title: 'Sony WH-1000XM4 Noise Canceling Headphones',
    description: 'Silver colorway. Active noise canceling is perfect for studying in SPU Limuru Campus library. 30-hour battery life. Includes original travel case.',
    price: 10500.00,
    category: 'Electronics & Tech Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    sellerId: 'u-1',
    sellerName: 'Alex Mercer',
    location: 'Limuru Campus Library',
    condition: 'Good',
    isApproved: true,
    status: 'available',
    createdAt: '2026-07-09T16:20:00.000Z',
    clicks: 312,
    stock: 1
  }
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat_u-3_u-1_p-3',
    buyerId: 'u-3',
    buyerName: 'Marcus Vance',
    sellerId: 'u-1',
    sellerName: 'Alex Mercer',
    productId: 'p-3',
    productTitle: 'Schwinn 21-Speed Commuter Bicycle',
    productPrice: 12000.00,
    productImage: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600',
    lastUpdated: '2026-07-11T01:30:00.000Z',
    messages: [
      {
        id: 'm-1',
        senderId: 'u-3',
        senderName: 'Marcus Vance',
        text: 'Hi Alex! I\'m very interested in your commuter bike. Is it still available for meetup around SPU Limuru Campus?',
        timestamp: '2026-07-10T18:15:00.000Z'
      },
      {
        id: 'm-2',
        senderId: 'u-1',
        senderName: 'Alex Mercer',
        text: 'Hey Marcus! Yes, it is still available. I have a class ending at noon, so I can meet up near the Main Campus Chapel or Library after that.',
        timestamp: '2026-07-10T18:40:00.000Z'
      },
      {
        id: 'm-3',
        senderId: 'u-3',
        senderName: 'Marcus Vance',
        text: 'Awesome, can we coordinate the purchase on SPU Student Marketplace? I can order via M-Pesa right now so we finalize the handover today.',
        timestamp: '2026-07-11T01:10:00.000Z'
      }
    ]
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1001',
    productId: 'p-4',
    productTitle: 'SPU Branded Premium Hoodie (Navy Blue)',
    buyerId: 'u-3',
    buyerName: 'Marcus Vance',
    sellerId: 'u-2',
    sellerName: 'Chloe Chen',
    amount: 2200.00,
    status: 'completed',
    timestamp: '2026-07-08T15:30:00.000Z',
    paymentMethod: 'M-Pesa Express (0733***789)',
    deliveryCode: 'SPU-HOODIE-12'
  }
];

export const INITIAL_REPORTS: AdminReport[] = [];

export const INITIAL_LOGS: UserActivityLog[] = [
  {
    id: 'log-301',
    userId: 'u-1',
    userName: 'Alex Mercer',
    action: 'Created SPU listing: "Sony WH-1000XM4 Headphones"',
    timestamp: '2026-07-09T16:20:00.000Z'
  }
];

export const CATEGORIES = [
  'All',
  'Textbooks & Study Materials',
  'Electronics & Tech Accessories',
  'Dorm & Home Essentials',
  'Clothing & Fashion',
  'Bikes & Transportation',
  'Tutoring & Student Services'
];

export const LOCATIONS = [
  'All Locations',
  'Main Campus Chapel',
  'Limuru Campus Library',
  'SPU Administration Block',
  'Theology Block',
  'Science & Tech Complex',
  'Student Union Cafeteria',
  'Limuru Campus Main Gate',
  'Postgraduate Center'
];

// LocalStorage helpers
export const loadLocalState = <T>(key: string, defaultValue: T): T => {
  try {
    const saved = localStorage.getItem(`st_soko_${key}`);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (e) {
    console.error('Error loading state from localStorage', e);
    return defaultValue;
  }
};

export const saveLocalState = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(`st_soko_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving state to localStorage', e);
  }
};
