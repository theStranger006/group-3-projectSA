export type UserRole = 'buyer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;

  avatar: string;          // Keep this for compatibility
  profileImage?: string;   // NEW: image stored in the database

  phone?: string;
  rating?: number;
  joinedDate: string;
  location: string;
  balance?: number;
  bio?: string;
}

// export interface Product {
//   ProductID: string;
//   ProductName: string;
//   Description: string;
//   Price: string;
//   CategoryName: string;
//   ImageURL: string | null;
//   ProductCondition: string;
//   Status: string;
//   Quantity: string;
//   UserID: string;
// }




export interface Product {
  ProductID: string;
  ProductName: string;
  Description: string;
  Price: string;
  CategoryID: string;
  CategoryName?: string;
  ImageURL: string | null;
  Location: string | null;
  UserID: string;
  SellerName?: string;
  sellerAvatar?: string;
  ProductCondition: string;
  Status: string;
  Quantity: string;
  DatePosted: string;
}










export interface Chat {
  id: string; // combination of buyerId_sellerId_productId
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  messages: Message[];
  lastUpdated: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Transaction {
  id: string;
  productId: string;
  productTitle: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  status: 'pending' | 'completed' | 'refunded';
  timestamp: string;
  paymentMethod: string;
  deliveryCode: string;
}

export interface AdminReport {
  id: string;
  type: 'user' | 'product';
  targetId: string;
  targetName: string;
  reporterName: string;
  reason: string;
  status: 'pending' | 'resolved' | 'dismissed';
  date: string;
}

export interface UserActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
}
