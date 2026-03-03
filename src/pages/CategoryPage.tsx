import { useParams, Link } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import { categories, getBooksByCategory } from '@/data/books';
import { useStore } from '@/sections/store';
import { BookCard } from '@/components/BookCard';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useState } from 'react';

export function CategoryPage() {
  const { slug } = useParams() as { slug: string };
  const category = categories.find(c => c.slug === slug);
  const books = slug ? getBooksByCategory(slug) : [];
  const { filters, setFilters, resetFilters } = useStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  if (!category) {
    return (
      <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
          <Link to="/" className="text-[var(--coral)] hover:underline">Return to Home</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-[var(--coral)]">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">{category.name}</span>
        </nav>
        
        {/* Header */}
        <div className="relative h-[40vh] rounded-[28px] overflow-hidden card-shadow mb-8">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
          <div className="absolute inset-0 flex items-center px-12">
            <div>
              <span className="text-label text-white/80 block mb-4">CATEGORY</span>
              <h1 className="text-display text-4xl md:text-5xl text-white mb-4">{category.name}</h1>
              <p className="text-white/80 max-w-md">{category.description}</p>
              <p className="text-white/60 mt-2">{category.bookCount} books</p>
            </div>
          </div>
        </div>
        
        {/* Subcategories */}
        {category.subcategories && (
          <div className="flex flex-wrap gap-2 mb-8">
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                className="px-4 py-2 bg-white dark:bg-card rounded-full text-sm font-medium hover:bg-[var(--coral)] hover:text-white transition-colors"
              >
                {sub}
              </button>
            ))}
          </div>
        )}
        
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-card rounded-xl border border-border hover:bg-muted transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
          
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ sortBy: e.target.value as any })}
            className="px-4 py-2 bg-white dark:bg-card rounded-xl border border-border focus:outline-none"
          >
            <option value="popularity">Popularity</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="newest">Newest</option>
            <option value="rating">Rating</option>
          </select>
        </div>
        
        {/* Books Grid */}
        {books.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No books found in this category.</p>
          </div>
        )}
      </div>
      
      {/* Filter Sheet */}
      <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            <div>
              <h4 className="font-medium mb-3">Price Range</h4>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={filters.priceRange[0]}
                  onChange={(e) => setFilters({ priceRange: [Number(e.target.value), filters.priceRange[1]] })}
                  className="w-24 px-3 py-2 border border-border rounded-lg"
                  placeholder="Min"
                />
                <span>to</span>
                <input
                  type="number"
                  value={filters.priceRange[1]}
                  onChange={(e) => setFilters({ priceRange: [filters.priceRange[0], Number(e.target.value)] })}
                  className="w-24 px-3 py-2 border border-border rounded-lg"
                  placeholder="Max"
                />
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Language</h4>
              <div className="space-y-2">
                {['English', 'Urdu', 'Bilingual'].map((lang) => (
                  <label key={lang} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.languages.includes(lang)}
                      onChange={() => {
                        const newLangs = filters.languages.includes(lang)
                          ? filters.languages.filter(l => l !== lang)
                          : [...filters.languages, lang];
                        setFilters({ languages: newLangs });
                      }}
                      className="w-4 h-4 rounded border-border text-[var(--coral)]"
                    />
                    <span className="text-sm">{lang}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Format</h4>
              <div className="space-y-2">
                {['Hardcover', 'Paperback', 'E-book'].map((fmt) => (
                  <label key={fmt} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.formats.includes(fmt)}
                      onChange={() => {
                        const newFormats = filters.formats.includes(fmt)
                          ? filters.formats.filter(f => f !== fmt)
                          : [...filters.formats, fmt];
                        setFilters({ formats: newFormats });
                      }}
                      className="w-4 h-4 rounded border-border text-[var(--coral)]"
                    />
                    <span className="text-sm">{fmt}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button onClick={resetFilters} className="w-full btn-outline">Reset Filters</button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
