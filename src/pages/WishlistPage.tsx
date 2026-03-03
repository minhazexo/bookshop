import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '@/sections/store';
import { getBookById } from '@/data/books';
import { BookCard } from '@/components/BookCard';

export function WishlistPage() {
  const { wishlist } = useStore();
  const wishlistBooks = wishlist.map(id => getBookById(id)).filter(Boolean);
  
  if (wishlistBooks.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Your wishlist is empty</h1>
          <p className="text-muted-foreground mb-6">Save books you love to your wishlist.</p>
          <Link to="/" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">{wishlistBooks.length} books saved</p>
          </div>
          <Link to="/" className="btn-outline">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {wishlistBooks.map((book) => book && (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}
