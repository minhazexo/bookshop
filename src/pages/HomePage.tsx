import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { books, categories, getBestsellers, getNewArrivals, getOnSale } from '@/data/books';
import { BookCard } from '@/components/BookCard';

export function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const bestsellers = getBestsellers().slice(0, 4);
  const newArrivals = getNewArrivals().slice(0, 4);
  const onSale = getOnSale().slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32">
      {/* Hero Banner */}
      <section className="container mx-auto px-[6vw] mb-16">
        <div className="relative h-[60vh] rounded-[28px] overflow-hidden card-shadow">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80"
            alt="Library"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
          <div className="absolute inset-0 flex items-center px-12">
            <div className="max-w-lg">
              <span className="text-label text-white/80 block mb-4">WELCOME TO</span>
              <h1 className="text-display text-5xl md:text-6xl text-white mb-6">
                BOOK<span className="text-[var(--coral)]">HAVEN</span>
              </h1>
              <p className="text-white/80 text-lg mb-8">
                Discover your next favorite book from our curated collection of bestsellers, new releases, and timeless classics.
              </p>
              <Link to="/browse" className="btn-primary inline-flex">
                Explore Collection
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-[6vw] mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-display text-2xl text-[var(--ink)] dark:text-white">Browse by Category</h2>
          <Link to="/categories" className="text-[var(--coral)] font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group relative aspect-square rounded-2xl overflow-hidden card-shadow"
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <BookOpen className="w-6 h-6 mb-2" />
                <span className="font-medium text-sm text-center">{category.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      {onSale.length > 0 && (
        <section className="bg-gradient-to-r from-[var(--coral)] to-[#b83232] py-16 mb-16">
          <div className="container mx-auto px-[6vw]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-label text-white/80 block mb-2">LIMITED TIME</span>
                <h2 className="text-display text-3xl text-white">FLASH SALE</h2>
              </div>
              <Link to="/flash-sale" className="px-6 py-3 bg-white text-[var(--coral)] font-medium rounded-xl hover:bg-white/90 transition-colors">
                View All Deals
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {onSale.map((book) => (
                <div key={book.id} className="bg-white dark:bg-card rounded-2xl p-4">
                  <BookCard book={book} showQuickActions={false} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bestsellers */}
      <section className="container mx-auto px-[6vw] mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-label text-muted-foreground block mb-2">MOST LOVED</span>
            <h2 className="text-display text-2xl text-[var(--ink)] dark:text-white">Bestsellers</h2>
          </div>
          <Link to="/bestsellers" className="text-[var(--coral)] font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bestsellers.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-[6vw] mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-label text-muted-foreground block mb-2">FRESH IN</span>
            <h2 className="text-display text-2xl text-[var(--ink)] dark:text-white">New Arrivals</h2>
          </div>
          <Link to="/new-arrivals" className="text-[var(--coral)] font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newArrivals.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* All Books */}
      <section className="container mx-auto px-[6vw] mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-label text-muted-foreground block mb-2">EXPLORE</span>
            <h2 className="text-display text-2xl text-[var(--ink)] dark:text-white">All Books</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.slice(0, 10).map((book) => (
            <BookCard key={book.id} book={book} variant="compact" />
          ))}
        </div>
      </section>
    </div>
  );
}
