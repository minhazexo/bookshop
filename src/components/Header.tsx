import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  ShoppingBag, 
  Menu, 
  X, 
  Heart, 
  User, 
  ChevronDown,
  Moon,
  Sun,
  BookOpen
} from 'lucide-react';
import { useStore } from '@/sections/store';
import { categories } from '@/data/books';

export function Header() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  
  const { 
    isDarkMode, 
    toggleDarkMode, 
    cart, 
    wishlist, 
    isAuthenticated, 
    user,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    setIsCartOpen,
    setSearchQuery
  } = useStore();
  
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setSearchQuery(searchValue);
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
      setSearchValue('');
      setIsSearchFocused(false);
    }
  };
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={` top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-md shadow-lg' 
            : 'bg-transparent'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-[var(--coral)] text-white text-xs py-2">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <p className="font-mono tracking-wider">FREE SHIPPING ON ORDERS OVER Rs. 2,000</p>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/help" className="hover:underline">Help</Link>
              <Link to="/track-order" className="hover:underline">Track Order</Link>
              {isAuthenticated ? (
                <button onClick={() => navigate('/profile')} className="hover:underline">
                  {user?.name}
                </button>
              ) : (
                <Link to="/login" className="hover:underline">Login / Register</Link>
              )}
            </div>
          </div>
        </div>
        
        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-[var(--coral)] rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight hidden sm:block">
                Book<span className="text-[var(--coral)]">Haven</span>
              </span>
            </Link>
            
            {/* Search Bar */}
            <form 
              onSubmit={handleSearch}
              className={`hidden md:flex flex-1 max-w-xl relative transition-all duration-300 ${
                isSearchFocused ? 'scale-105' : ''
              }`}
            >
              <input
                type="text"
                placeholder="Search by title, author, or ISBN..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full px-5 py-3 pr-12 bg-white dark:bg-[#2A2A2A] border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30 transition-all"
              />
              <button 
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-xl transition-colors"
                aria-label="Search"
                title="Search"
              >
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
            </form>
            
            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2.5 hover:bg-muted rounded-xl transition-colors hidden sm:flex"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
              
              {/* Wishlist */}
              <button
                onClick={() => navigate('/wishlist')}
                className="p-2.5 hover:bg-muted rounded-xl transition-colors relative hidden sm:flex"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--coral)] text-white text-xs rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              
              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 hover:bg-muted rounded-xl transition-colors relative"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--coral)] text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              
              {/* User */}
              <button
                onClick={() => navigate(isAuthenticated ? '/profile' : '/login')}
                className="p-2.5 hover:bg-muted rounded-xl transition-colors hidden sm:flex"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>
              
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2.5 hover:bg-muted rounded-xl transition-colors md:hidden"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Navigation - Desktop */}
        <nav className="hidden md:block border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-1">
              {/* Categories Mega Menu */}
              <div className="mega-menu-trigger relative">
                <button className="flex items-center gap-1 px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors">
                  Categories
                  <ChevronDown className="w-4 h-4" />
                </button>
                
                {/* Mega Menu */}
                <div className="mega-menu">
                  <div className="container mx-auto px-4 py-8">
                    <div className="grid grid-cols-4 gap-8">
                      {categories.map((category) => (
                        <div key={category.id}>
                          <Link 
                            to={`/category/${category.slug}`}
                            className="block font-semibold text-lg mb-3 hover:text-[var(--coral)] transition-colors"
                          >
                            {category.name}
                          </Link>
                          <ul className="space-y-2">
                            {category.subcategories?.slice(0, 4).map((sub) => (
                              <li key={sub}>
                                <Link 
                                  to={`/category/${category.slug}/${sub.toLowerCase()}`}
                                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                  {sub}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => scrollToSection('bestsellers')}
                className="px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors"
                aria-label="Bestsellers"
                title="Bestsellers"
              >
                Bestsellers
              </button>
              <button 
                onClick={() => scrollToSection('new-arrivals')}
                className="px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors"
                aria-label="New Arrivals"
              >
                New Arrivals
              </button>
              <button 
                onClick={() => scrollToSection('flash-sale')}
                className="px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors"
                aria-label="Flash Sale"
              >
                Flash Sale
              </button>
              <button 
                onClick={() => scrollToSection('events')}
                className="px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors"
                aria-label="Events"
              >
                Events
              </button>
              <Link 
                to="/gifts"
                className="px-4 py-3 text-sm font-medium hover:text-[var(--coral)] transition-colors"
              >
                Gifts
              </Link>
            </div>
          </div>
        </nav>
      </header>
      
      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-40 bg-white dark:bg-[#1A1A1A] transform transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-6">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search books..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full px-4 py-3 pr-12 bg-muted rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--coral)]/30"
              />
              <button 
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-xl transition-colors"
                aria-label="Search"
                title="Search"
              >
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </form>
          
          {/* Mobile Navigation */}
          <nav className="space-y-1">
            <p className="text-label text-muted-foreground mb-3">Categories</p>
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-lg font-medium hover:bg-muted rounded-xl transition-colors"
              >
                {category.name}
              </Link>
            ))}
            
            <div className="border-t border-border my-4" />
            
            <p className="text-label text-muted-foreground mb-3">Quick Links</p>
            <button 
              onClick={() => scrollToSection('bestsellers')}
              className="block w-full text-left px-4 py-3 text-lg font-medium hover:bg-muted rounded-xl transition-colors"
              aria-label="Bestsellers"
            >
              Bestsellers
            </button>
            <button 
              onClick={() => scrollToSection('new-arrivals')}
              className="block w-full text-left px-4 py-3 text-lg font-medium hover:bg-muted rounded-xl transition-colors"
              aria-label="New Arrivals"
            >
              New Arrivals
            </button>
            <Link 
              to="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-lg font-medium hover:bg-muted rounded-xl transition-colors"
            >
              Wishlist ({wishlist.length})
            </Link>
            <Link 
              to={isAuthenticated ? '/profile' : '/login'}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-lg font-medium hover:bg-muted rounded-xl transition-colors"
            >
              {isAuthenticated ? 'My Account' : 'Login / Register'}
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
