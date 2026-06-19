export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Cakes' | 'Pastries' | 'Breads' | 'Desserts';
  imageUrl: string;
  rating: number;
  ratingCount: number;
  ingredients: string[];
  isBestSeller: boolean;
  stock: number;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Order received' | 'Baking' | 'Out for delivery' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  deliveryAddress: string;
  deliveryDate: string;
  preferredTime: string;
  status: OrderStatus;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: 'M-pesa' | 'Credit/Debit Card' | 'Bank Transfer' | 'Cash on Delivery';
  createdAt: string;
  loyaltyPointsEarned: number;
  invoiceNumber: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
  category?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: 'Cakes' | 'Pastries' | 'Bread' | 'Event' | 'Behind the scenes';
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: 'Baking Tips' | 'New Products' | 'News' | 'Events';
  author: string;
  date: string;
  comments: BlogComment[];
  likes: number;
}

export interface BlogComment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  loyaltyPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  orderHistory: string[]; // Order IDs
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
