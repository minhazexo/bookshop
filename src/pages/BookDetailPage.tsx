import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  ShoppingCart, 
  Star, 
  Share2, 
  Check, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronRight,
  Minus,
  Plus
} from 'lucide-react';
import { getBookById, books } from '@/data/books';
import { useStore } from '@/sections/store';
import { BookCard } from '@/components/BookCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const book = getBookById(id || '');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed } = useStore();
  
  if (!book) {
    return (
      <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Book Not Found</h1>
          <Link to="/" className="text-[var(--coral)] hover:underline">Return to Home</Link>
        </div>
      </div>
    );
  }
  
  // Add to recently viewed
  addRecentlyViewed(book.id);
  
  const inWishlist = isInWishlist(book.id);
  const hasDiscount = book.isOnSale && book.discount;
  const currentPrice = hasDiscount 
    ? book.price * (1 - book.discount! / 100) 
    : book.price;
  
  const relatedBooks = books
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-[var(--coral)]">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to={`/category/${book.category.toLowerCase()}`} className="hover:text-[var(--coral)]">{book.category}</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">{book.title}</span>
        </nav>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] rounded-[28px] overflow-hidden bg-white dark:bg-card card-shadow mb-4">
              <img
                src={book.images[selectedImage] || book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
            {book.images.length > 1 && (
              <div className="flex gap-3">
                {book.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-28 rounded-xl overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-[var(--coral)]' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`${book.title} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                {book.isNew && <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs font-medium rounded-full mb-3">NEW</span>}
                {book.isBestseller && <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full mb-3 mr-2">BESTSELLER</span>}
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{book.title}</h1>
                <p className="text-lg text-muted-foreground">by <span className="text-[var(--coral)]">{book.author}</span></p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleWishlist(book.id)}
                  className={`p-3 rounded-xl border transition-colors ${
                    inWishlist ? 'bg-[var(--coral)] border-[var(--coral)] text-white' : 'border-border hover:bg-muted'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 rounded-xl border border-border hover:bg-muted transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                ))}
              </div>
              <span className="font-medium">{book.rating}</span>
              <span className="text-muted-foreground">({book.reviewCount} reviews)</span>
            </div>
            
            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[var(--coral)]">
                Rs. {currentPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    Rs. {book.price.toLocaleString()}
                  </span>
                  <span className="px-2 py-1 bg-[var(--coral)]/10 text-[var(--coral)] text-sm font-medium rounded">
                    -{book.discount}%
                  </span>
                </>
              )}
            </div>
            
            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-6">
              {book.description}
            </p>
            
            {/* Details */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">ISBN:</span>
                <span className="font-medium">{book.isbn}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Publisher:</span>
                <span className="font-medium">{book.publisher}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Pages:</span>
                <span className="font-medium">{book.pages}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Language:</span>
                <span className="font-medium">{book.language}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Format:</span>
                <span className="font-medium">{book.format}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Published:</span>
                <span className="font-medium">{new Date(book.publicationDate).getFullYear()}</span>
              </div>
            </div>
            
            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              {book.inStock ? (
                <>
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-green-600 font-medium">In Stock</span>
                  <span className="text-muted-foreground">({book.stockQuantity} available)</span>
                </>
              ) : (
                <span className="text-red-500 font-medium">Out of Stock</span>
              )}
            </div>
            
            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center bg-white dark:bg-card rounded-xl border border-border hover:bg-muted transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(book.stockQuantity, quantity + 1))}
                  className="w-12 h-12 flex items-center justify-center bg-white dark:bg-card rounded-xl border border-border hover:bg-muted transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => addToCart(book, quantity)}
                disabled={!book.inStock}
                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </button>
            </div>
            
            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-white dark:bg-card rounded-xl">
                <Truck className="w-6 h-6 text-[var(--coral)] mb-2" />
                <span className="text-sm font-medium">Free Shipping</span>
                <span className="text-xs text-muted-foreground">Over Rs. 2,000</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white dark:bg-card rounded-xl">
                <Shield className="w-6 h-6 text-[var(--coral)] mb-2" />
                <span className="text-sm font-medium">Secure</span>
                <span className="text-xs text-muted-foreground">Payment</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white dark:bg-card rounded-xl">
                <RotateCcw className="w-6 h-6 text-[var(--coral)] mb-2" />
                <span className="text-sm font-medium">Easy</span>
                <span className="text-xs text-muted-foreground">Returns</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="author">About Author</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="bg-white dark:bg-card rounded-2xl p-8">
            <p className="text-muted-foreground leading-relaxed">{book.description}</p>
          </TabsContent>
          <TabsContent value="author" className="bg-white dark:bg-card rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-[var(--coral)]">{book.author[0]}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{book.author}</h3>
                <p className="text-muted-foreground leading-relaxed">{book.authorBio || 'Author biography coming soon.'}</p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="bg-white dark:bg-card rounded-2xl p-8">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Reviews coming soon. Be the first to review!</p>
            </div>
          </TabsContent>
        </Tabs>
        
        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <div>
            <h2 className="text-display text-2xl text-[var(--ink)] dark:text-white mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
