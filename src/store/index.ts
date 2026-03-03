import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Book, CartItem, User, FilterState, ViewMode } from '@/types';

interface AppState {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (book: Book, quantity?: number) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  
  // Wishlist
  wishlist: string[];
  toggleWishlist: (bookId: string) => void;
  isInWishlist: (bookId: string) => boolean;
  
  // User
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  
  // Search & Filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filters: FilterState;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // UI State
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  
  // Recently Viewed
  recentlyViewed: string[];
  addRecentlyViewed: (bookId: string) => void;
  
  // Notifications
  notifications: string[];
  addNotification: (message: string) => void;
  clearNotifications: () => void;
}

const defaultFilters: FilterState = {
  categories: [],
  priceRange: [0, 5000],
  languages: [],
  formats: [],
  rating: null,
  sortBy: 'popularity',
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme
      isDarkMode: false,
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      
      // Cart
      cart: [],
      addToCart: (book, quantity = 1) => {
        set((state) => {
          const existingItem = state.cart.find((item) => item.book.id === book.id);
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.book.id === book.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { book, quantity }] };
        });
      },
      removeFromCart: (bookId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.book.id !== bookId),
        }));
      },
      updateQuantity: (bookId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(bookId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.book.id === bookId ? { ...item, quantity } : item
          ),
        }));
      },
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        return get().cart.reduce((total, item) => {
          const price = item.book.isOnSale && item.book.discount
            ? item.book.price * (1 - item.book.discount / 100)
            : item.book.price;
          return total + price * item.quantity;
        }, 0);
      },
      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
      
      // Wishlist
      wishlist: [],
      toggleWishlist: (bookId) => {
        set((state) => ({
          wishlist: state.wishlist.includes(bookId)
            ? state.wishlist.filter((id) => id !== bookId)
            : [...state.wishlist, bookId],
        }));
      },
      isInWishlist: (bookId) => get().wishlist.includes(bookId),
      
      // User
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
      
      // Search & Filter
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      filters: defaultFilters,
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },
      resetFilters: () => set({ filters: defaultFilters }),
      viewMode: 'grid',
      setViewMode: (mode) => set({ viewMode: mode }),
      
      // UI State
      isSearchOpen: false,
      setIsSearchOpen: (open) => set({ isSearchOpen: open }),
      isCartOpen: false,
      setIsCartOpen: (open) => set({ isCartOpen: open }),
      isMobileMenuOpen: false,
      setIsMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      
      // Recently Viewed
      recentlyViewed: [],
      addRecentlyViewed: (bookId) => {
        set((state) => ({
          recentlyViewed: [
            bookId,
            ...state.recentlyViewed.filter((id) => id !== bookId),
          ].slice(0, 10),
        }));
      },
      
      // Notifications
      notifications: [],
      addNotification: (message) => {
        set((state) => ({
          notifications: [...state.notifications, message],
        }));
        setTimeout(() => {
          set((state) => ({
            notifications: state.notifications.filter((n) => n !== message),
          }));
        }, 3000);
      },
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'bookhaven-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        recentlyViewed: state.recentlyViewed,
        isDarkMode: state.isDarkMode,
      }),
    }
  )
);
