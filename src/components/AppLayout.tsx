import React, { useState, useRef } from 'react';
import { Product } from '@/types/store';
import { products } from '@/data/products';
import Header from './store/Header';
import HeroSection from './store/HeroSection';
import CategorySection from './store/CategorySection';
import FeaturedSection from './store/FeaturedSection';
import ProductGrid from './store/ProductGrid';
import PromoSection from './store/PromoSection';
import TestimonialsSection from './store/TestimonialsSection';
import Footer from './store/Footer';
import CartDrawer from './store/CartDrawer';
import ProductModal from './store/ProductModal';
import CheckoutModal from './store/CheckoutModal';
import AuthModal from './auth/AuthModal';
import UserDashboard from './dashboard/UserDashboard';

const AppLayout: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    scrollToProducts();
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      setSelectedCategory('All');
      scrollToProducts();
    }
  };

  const scrollToProducts = () => {
    setTimeout(() => {
      productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header
        onSearch={handleSearch}
        onCategorySelect={handleCategorySelect}
        searchQuery={searchQuery}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(true)}
      />

      {/* Hero Section */}
      <HeroSection onShopNow={scrollToProducts} />

      {/* Category Section */}
      <CategorySection onCategorySelect={handleCategorySelect} />

      {/* Featured Products */}
      <FeaturedSection onViewAll={scrollToProducts} />

      {/* Promo Section */}
      <PromoSection onShopNow={scrollToProducts} />

      {/* Product Grid */}
      <div ref={productsRef}>
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onQuickView={handleQuickView}
        />
      </div>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer onCheckout={handleCheckout} />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* User Dashboard */}
      <UserDashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />
    </div>
  );
};

export default AppLayout;
