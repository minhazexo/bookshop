export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  cover: string;
  rating: number;
  reviewCount: number;
  category: string;
  subcategory?: string;
  description: string;
  isbn: string;
  publisher: string;
  publicationDate: string;
  pages: number;
  language: 'English' | 'Urdu' | 'Bilingual';
  format: 'Hardcover' | 'Paperback' | 'E-book';
  inStock: boolean;
  stockQuantity: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isOnSale?: boolean;
  discount?: number;
  tags: string[];
  images: string[];
  authorBio?: string;
  reviews?: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
  helpful: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'customer' | 'vendor' | 'admin';
  addresses: Address[];
  phone?: string;
  wishlist: string[];
  orders: Order[];
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingAddress: Address;
  billingAddress: Address;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
}

export interface OrderItem {
  book: Book;
  quantity: number;
  price: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  subcategories?: string[];
  bookCount: number;
}

export interface Vendor {
  id: string;
  name: string;
  logo?: string;
  description: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  books: string[];
  joinedDate: string;
  commissionRate: number;
}

export interface FlashSale {
  id: string;
  title: string;
  endTime: string;
  books: { book: Book; discount: number }[];
}

export interface FilterState {
  categories: string[];
  priceRange: [number, number];
  languages: string[];
  formats: string[];
  rating: number | null;
  sortBy: 'popularity' | 'price-low' | 'price-high' | 'newest' | 'bestselling' | 'rating';
}

export type ViewMode = 'grid' | 'list';
