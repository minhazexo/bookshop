import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { searchBooks, filterBooks, categories } from '@/data/books';
import { useStore } from '@/sections/store';
import { BookCard } from '@/components/BookCard';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { filters, setFilters, resetFilters, viewMode, setViewMode } = useStore();
  
  const [searchValue, setSearchValue] = useState(query);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const searchResults = query ? searchBooks(query) : [];
  const filteredResults = filterBooks(filters).filter(book => 
    searchResults.length === 0 || searchResults.some(sb => sb.id === book.id)
  );
  
  useEffect(() => {
    setSearchValue(query);
  }, [query]);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setSearchParams({ q: searchValue });
    }
  };
  
  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    setFilters({ categories: newCategories });
  };
  
  const toggleLanguage = (language: string) => {
    const newLanguages = filters.languages.includes(language)
      ? filters.languages.filter(l => l !== language)
      : [...filters.languages, language];
    setFilters({ languages: newLanguages });
  };
  
  const toggleFormat = (format: string) => {
    const newFormats = filters.formats.includes(format)
      ? filters.formats.filter(f => f !== format)
      : [...filters.formats, format];
    setFilters({ formats: newFormats });
  };

  return (
    <div className="min-h-screen bg-[var(--paper)] paper-texture pt-32 pb-16">
      <div className="container mx-auto px-[6vw]">
        {/* Search Header */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="relative max-w-2xl mb-4">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search books..."
              className="w-full px-5 py-4 pr-12 bg-white dark:bg-card rounded-2xl border border-border focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30"
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 p-2">
              <Search className="w-5 h-5 text-muted-foreground" />
            </button>
          </form>
          
          {query && (
            <p className="text-muted-foreground">
              {filteredResults.length} results for "{query}"
            </p>
          )}
        </div>
        
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-card rounded-xl border border-border hover:bg-muted transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {(filters.categories.length > 0 || filters.languages.length > 0 || filters.formats.length > 0) && (
              <span className="w-5 h-5 bg-[var(--coral)] text-white text-xs rounded-full flex items-center justify-center">
                {filters.categories.length + filters.languages.length + filters.formats.length}
              </span>
            )}
          </button>
          
          <div className="flex items-center gap-4">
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
            
            <div className="flex items-center gap-1 bg-white dark:bg-card rounded-xl border border-border p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[var(--coral)] text-white' : 'hover:bg-muted'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[var(--coral)] text-white' : 'hover:bg-muted'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Active Filters */}
        {(filters.categories.length > 0 || filters.languages.length > 0 || filters.formats.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {filters.categories.map(cat => (
              <span key={cat} className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--coral)]/10 text-[var(--coral)] text-sm rounded-full">
                {cat}
                <button onClick={() => toggleCategory(cat)}><X className="w-3 h-3" /></button>
              </span>
            ))}
            {filters.languages.map(lang => (
              <span key={lang} className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--coral)]/10 text-[var(--coral)] text-sm rounded-full">
                {lang}
                <button onClick={() => toggleLanguage(lang)}><X className="w-3 h-3" /></button>
              </span>
            ))}
            {filters.formats.map(fmt => (
              <span key={fmt} className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--coral)]/10 text-[var(--coral)] text-sm rounded-full">
                {fmt}
                <button onClick={() => toggleFormat(fmt)}><X className="w-3 h-3" /></button>
              </span>
            ))}
            <button onClick={resetFilters} className="text-sm text-[var(--coral)] hover:underline">Clear all</button>
          </div>
        )}
        
        {/* Results */}
        {filteredResults.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6' 
            : 'space-y-4'
          }>
            {filteredResults.map((book) => (
              <BookCard key={book.id} book={book} variant={viewMode === 'list' ? 'horizontal' : 'default'} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">No books found matching your criteria.</p>
            <button onClick={resetFilters} className="text-[var(--coral)] hover:underline">Clear filters</button>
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
            {/* Categories */}
            <div>
              <h4 className="font-medium mb-3">Categories</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(cat.name)}
                      onChange={() => toggleCategory(cat.name)}
                      className="w-4 h-4 rounded border-border text-[var(--coral)] focus:ring-[var(--coral)]"
                    />
                    <span className="text-sm">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Price Range */}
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
            
            {/* Language */}
            <div>
              <h4 className="font-medium mb-3">Language</h4>
              <div className="space-y-2">
                {['English', 'Urdu', 'Bilingual'].map((lang) => (
                  <label key={lang} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.languages.includes(lang)}
                      onChange={() => toggleLanguage(lang)}
                      className="w-4 h-4 rounded border-border text-[var(--coral)] focus:ring-[var(--coral)]"
                    />
                    <span className="text-sm">{lang}</span>
                  </label>
                ))}
              </div>
            </div>
            
            {/* Format */}
            <div>
              <h4 className="font-medium mb-3">Format</h4>
              <div className="space-y-2">
                {['Hardcover', 'Paperback', 'E-book'].map((fmt) => (
                  <label key={fmt} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.formats.includes(fmt)}
                      onChange={() => toggleFormat(fmt)}
                      className="w-4 h-4 rounded border-border text-[var(--coral)] focus:ring-[var(--coral)]"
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
