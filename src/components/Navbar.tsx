import React, { useState } from 'react';
import { ChefHat, ShoppingCart, Menu, X, Settings2, ShieldAlert } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  cart: CartItem[];
  setIsCartOpen: (isOpen: boolean) => void;
}

export default function Navbar({ activeView, setActiveView, cart, setIsCartOpen }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products & Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Us' },
    { id: 'safety', label: 'Food Safety' },
    { id: 'blog', label: 'Blog & News' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'delivery', label: 'Order Tracking' },
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex cursor-pointer items-center space-x-3 text-bento-brown"
          id="nav-logo"
        >
          <div className="w-10 h-10 bg-bento-brown rounded-xl flex items-center justify-center shadow-xs">
            <span className="text-white font-bold text-base font-mono">GC</span>
          </div>
          <span className="font-display text-2xl font-bold tracking-tight text-bento-brown">
            The Golden Crust
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              id={`nav-link-${link.id}`}
              onClick={() => handleNavClick(link.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeView === link.id
                  ? 'bg-bento-beige text-bento-brown'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          {/* Admin Dashboard Trigger */}
          <button
            id="nav-admin-btn"
            onClick={() => handleNavClick('admin')}
            className={`flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeView === 'admin'
                ? 'bg-bento-brown text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-bento-beige hover:text-bento-brown'
            }`}
            title="Access Admin Dashboard"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          {/* Cart Icon */}
          <button
            id="nav-cart-btn"
            onClick={() => setIsCartOpen(true)}
            className="relative rounded-full p-2.5 text-stone-700 hover:bg-bento-beige hover:text-bento-brown font-medium transition-all cursor-pointer"
            aria-label="Open Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-between rounded-full bg-bento-brown text-[10px] font-bold text-white justify-center shadow-sm animate-bounce">
                <span className="w-full text-center">{totalCartItems}</span>
              </span>
            )}
          </button>

          {/* Mobile Overlay Menu Button */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-100 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 shadow-lg animate-fadeIn">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-link-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-all ${
                  activeView === link.id
                    ? 'bg-amber-500/10 text-amber-900 font-bold'
                    : 'text-stone-600 hover:bg-stone-50 hover:text-stone-950'
                }`}
              >
                <span>{link.label}</span>
                {activeView === link.id && <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />}
              </button>
            ))}
            
            <button
              onClick={() => handleNavClick('admin')}
              className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-semibold border ${
                activeView === 'admin'
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-stone-50 text-stone-800 border-stone-200'
              }`}
            >
              <span className="flex items-center space-x-2">
                <Settings2 className="h-4 w-4 text-amber-500" />
                <span>Bakery Admin Portal</span>
              </span>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded uppercase">Access</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
