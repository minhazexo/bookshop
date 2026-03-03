import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '@/sections/store';
import { Header } from '@/components/Header';
import { CartDrawer } from '@/components/CartDrawer';
import { Hero } from '@/sections/Hero';
import { CuratedPicks } from '@/sections/CuratedPicks';
import { GenreExplorer } from '@/sections/GenreExplorer';
import { NewArrivals } from '@/sections/NewArrivals';
import { Bestsellers } from '@/sections/Bestsellers';
import { FlashSale } from '@/sections/FlashSale';
import { AuthorSpotlight } from '@/sections/AuthorSpotlight';
import { Reviews } from '@/sections/Reviews';
import { Membership } from '@/sections/Membership';
import { Events } from '@/sections/Events';
import { Gifts } from '@/sections/Gifts';
import { Newsletter } from '@/sections/Newsletter';
import { Footer } from '@/sections/Footer';
import { HomePage } from '@/pages/HomePage';
import { BookDetailPage } from '@/pages/BookDetailPage';
import { SearchPage } from '@/pages/SearchPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { LoginPage } from '@/pages/LoginPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { WishlistPage } from '@/pages/WishlistPage';
import { CategoryPage } from '@/pages/CategoryPage';

// Admin imports
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { UserManagement } from '@/pages/admin/UserManagement';
import { VendorManagement } from '@/pages/admin/VendorManagement';
import { ProductManagement } from '@/pages/admin/ProductManagement';
import { OrderManagement } from '@/pages/admin/OrderManagement';
import { InventoryManagement } from '@/pages/admin/InventoryManagement';
import { PromotionsManagement } from '@/pages/admin/Promotions';
import { ContentManagement } from '@/pages/admin/ContentManagement';
import { ReviewModeration } from '@/pages/admin/ReviewModeration';
import { Reports } from '@/pages/admin/Reports';
import { Settings } from '@/pages/admin/Settings';
import { Security } from '@/pages/admin/Security';
import { Support } from '@/pages/admin/Support';

gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

// Main layout with header and sections
function MainLayout() {
  const { isDarkMode } = useStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Setup global snap for pinned sections
    const setupSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    };

    // Delay to allow all ScrollTriggers to initialize
    const timer = setTimeout(setupSnap, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Header />
      <CartDrawer />
      <main>
        <Hero />
        <CuratedPicks />
        <GenreExplorer />
        <NewArrivals />
        <Bestsellers />
        <FlashSale />
        <AuthorSpotlight />
        <Reviews />
        <Membership />
        <Events />
        <Gifts />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />} />
        <Route path="/book/:id" element={<><Header /><CartDrawer /><BookDetailPage /><Footer /></>} />
        <Route path="/search" element={<><Header /><CartDrawer /><SearchPage /><Footer /></>} />
        <Route path="/category/:slug" element={<><Header /><CartDrawer /><CategoryPage /><Footer /></>} />
        <Route path="/cart" element={<><Header /><CartDrawer /><CartPage /><Footer /></>} />
        <Route path="/checkout" element={<><Header /><CheckoutPage /><Footer /></>} />
        <Route path="/login" element={<><Header /><LoginPage /><Footer /></>} />
        <Route path="/profile" element={<><Header /><CartDrawer /><ProfilePage /><Footer /></>} />
        <Route path="/wishlist" element={<><Header /><CartDrawer /><WishlistPage /><Footer /></>} />
        <Route path="/bestsellers" element={<HomePage />} />
        <Route path="/new-arrivals" element={<HomePage />} />
        <Route path="/flash-sale" element={<HomePage />} />
        <Route path="/events" element={<HomePage />} />
        <Route path="/gifts" element={<HomePage />} />
        <Route path="/membership" element={<HomePage />} />
        <Route path="/categories" element={<HomePage />} />
        <Route path="/browse" element={<HomePage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="vendors" element={<VendorManagement />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="inventory" element={<InventoryManagement />} />
          <Route path="promotions" element={<PromotionsManagement />} />
          <Route path="content" element={<ContentManagement />} />
          <Route path="reviews" element={<ReviewModeration />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="security" element={<Security />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
