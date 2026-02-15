import React, { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { ShoppingCart, Search, Menu, X, User, Heart, LogOut, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategorySelect: (category: string) => void;
  searchQuery: string;
  onOpenAuth: () => void;
  onOpenDashboard: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, onCategorySelect, searchQuery, onOpenAuth, onOpenDashboard }) => {
  const { cartCount, toggleCart } = useCart();
  const { user, isAuthenticated, logout, wishlist } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { name: 'All Products', category: 'All' },
    { name: 'Electronics', category: 'Electronics' },
    { name: 'Fashion', category: 'Fashion' },
    { name: 'Home', category: 'Home' },
    { name: 'Sports', category: 'Sports' },
  ];

  const handleUserClick = () => {
    if (isAuthenticated) {
      setUserMenuOpen(!userMenuOpen);
    } else {
      onOpenAuth();
    }
  };

  return (
    <>
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-2 px-4 text-sm">
        <span className="font-medium">Free shipping on orders over $100</span>
        <span className="hidden sm:inline"> | Use code <span className="font-bold">WELCOME</span> for 15% off</span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 
                onClick={() => onCategorySelect('All')}
                className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
              >
                LUXE
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.category}
                  onClick={() => onCategorySelect(link.category)}
                  className="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200"
                >
                  {link.name}
                </button>
              ))}
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-full bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 outline-none"
                />
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <button 
                onClick={() => isAuthenticated ? onOpenDashboard() : onOpenAuth()}
                className="hidden sm:flex relative p-2 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
              >
                <Heart className="w-5 h-5" />
                {isAuthenticated && wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {wishlist.length > 9 ? '9+' : wishlist.length}
                  </span>
                )}
              </button>

              {/* User Menu */}
              <div className="relative">
                <button 
                  onClick={handleUserClick}
                  className="hidden sm:flex items-center gap-1 p-2 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
                >
                  {isAuthenticated ? (
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {user?.first_name?.[0] || user?.email[0].toUpperCase()}
                    </div>
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  {isAuthenticated && <ChevronDown className="w-4 h-4" />}
                </button>

                {/* User Dropdown */}
                {userMenuOpen && isAuthenticated && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setUserMenuOpen(false)} 
                    />
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-semibold text-gray-900">
                          {user?.first_name ? `${user.first_name} ${user.last_name}` : 'Welcome!'}
                        </p>
                        <p className="text-sm text-gray-500 truncate">{user?.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          onOpenDashboard();
                        }}
                        className="w-full text-left px-4 py-2.5 text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                      >
                        <User className="w-4 h-4" />
                        My Account
                      </button>
                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          onOpenDashboard();
                        }}
                        className="w-full text-left px-4 py-2.5 text-gray-700 hover:bg-gray-50 flex items-center gap-3"
                      >
                        <Heart className="w-4 h-4" />
                        Wishlist
                        {wishlist.length > 0 && (
                          <span className="ml-auto text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                            {wishlist.length}
                          </span>
                        )}
                      </button>
                      <div className="border-t border-gray-100 mt-2 pt-2">
                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            logout();
                          }}
                          className="w-full text-left px-4 py-2.5 text-red-600 hover:bg-red-50 flex items-center gap-3"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={toggleCart}
                className="relative p-2 rounded-full text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {searchOpen && (
            <div className="md:hidden pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-full bg-gray-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 outline-none"
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <nav className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.category}
                  onClick={() => {
                    onCategorySelect(link.category);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium transition-colors duration-200"
                >
                  {link.name}
                </button>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="pt-4 border-t border-gray-100 mt-4">
                {isAuthenticated ? (
                  <>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenDashboard();
                      }}
                      className="block w-full text-left px-4 py-3 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium"
                    >
                      My Account
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="block w-full text-left px-4 py-3 text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium"
                  >
                    Sign In / Sign Up
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
