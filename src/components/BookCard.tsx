import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useStore } from '@/sections/store';
import type { Book } from '@/types';

interface BookCardProps {
  book: Book;
  variant?: 'default' | 'compact' | 'horizontal';
  showQuickActions?: boolean;
}

export function BookCard({ book, variant = 'default', showQuickActions = true }: BookCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  
  const inWishlist = isInWishlist(book.id);
  const hasDiscount = book.isOnSale && book.discount;
  const currentPrice = hasDiscount 
    ? book.price * (1 - book.discount! / 100) 
    : book.price;
  
  if (variant === 'horizontal') {
    return (
      <div className="flex gap-4 p-4 bg-white dark:bg-card rounded-2xl card-shadow hover:card-shadow-hover transition-shadow">
        <Link to={`/book/${book.id}`} className="flex-shrink-0">
          <img
            src={book.cover}
            alt={book.title}
            className="w-24 h-36 object-cover rounded-xl"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/book/${book.id}`}>
            <h3 className="font-semibold text-lg line-clamp-2 hover:text-[var(--coral)] transition-colors">
              {book.title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
          
          <div className="flex items-center gap-1 mt-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{book.rating}</span>
            <span className="text-sm text-muted-foreground">({book.reviewCount})</span>
          </div>
          
          <div className="flex items-center gap-2 mt-3">
            <span className="text-lg font-bold text-[var(--coral)]">
              Rs. {currentPrice.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                Rs. {book.price.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => addToCart(book)}
              className="flex-1 btn-primary py-2 text-sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(book.id)}
              className={`p-2 rounded-xl border transition-colors ${
                inWishlist 
                  ? 'bg-[var(--coral)] border-[var(--coral)] text-white' 
                  : 'border-border hover:bg-muted'
              }`}
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  if (variant === 'compact') {
    return (
      <Link 
        to={`/book/${book.id}`}
        className="group block"
      >
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {hasDiscount && (
            <span className="absolute top-2 left-2 discount-badge">
              -{book.discount}%
            </span>
          )}
          {book.isNew && (
            <span className="absolute top-2 right-2 px-2 py-0.5 text-xs font-medium bg-green-500 text-white rounded">
              NEW
            </span>
          )}
        </div>
        <div className="mt-3">
          <h3 className="font-medium line-clamp-1 group-hover:text-[var(--coral)] transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-1">{book.author}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-semibold text-[var(--coral)]">
              Rs. {currentPrice.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                Rs. {book.price.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }
  
  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/book/${book.id}`}>
        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted card-shadow">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {hasDiscount && (
              <span className="discount-badge">
                -{book.discount}%
              </span>
            )}
            {book.isBestseller && (
              <span className="px-2 py-0.5 text-xs font-medium bg-amber-500 text-white rounded">
                BESTSELLER
              </span>
            )}
            {book.isNew && (
              <span className="px-2 py-0.5 text-xs font-medium bg-green-500 text-white rounded">
                NEW
              </span>
            )}
          </div>
          
          {/* Quick Actions Overlay */}
          {showQuickActions && (
            <div 
              className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart(book);
                }}
                className="p-3 bg-white rounded-xl hover:bg-[var(--coral)] hover:text-white transition-colors transform hover:scale-110"
                title="Add to Cart"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleWishlist(book.id);
                }}
                className={`p-3 rounded-xl transition-colors transform hover:scale-110 ${
                  inWishlist 
                    ? 'bg-[var(--coral)] text-white' 
                    : 'bg-white hover:bg-[var(--coral)] hover:text-white'
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
              <Link
                to={`/book/${book.id}`}
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
                className="p-3 bg-white rounded-xl hover:bg-[var(--coral)] hover:text-white transition-colors transform hover:scale-110"
                title="Quick View"
              >
                <Eye className="w-5 h-5" />
              </Link>
            </div>
          )}
        </div>
      </Link>
      
      {/* Info */}
      <div className="mt-4">
        <Link to={`/book/${book.id}`}>
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-[var(--coral)] transition-colors">
            {book.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
        
        <div className="flex items-center gap-1 mt-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{book.rating}</span>
          <span className="text-sm text-muted-foreground">({book.reviewCount})</span>
        </div>
        
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-[var(--coral)]">
            Rs. {currentPrice.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              Rs. {book.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
