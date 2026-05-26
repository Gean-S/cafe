import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Coffee, Clock } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onScrollTo: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ cart, onOpenCart, onScrollTo, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartBouncing, setIsCartBouncing] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Monitor cart additions to trigger bounce animation
  useEffect(() => {
    if (totalItems > 0) {
      setIsCartBouncing(true);
      const timer = setTimeout(() => setIsCartBouncing(false), 500);
      return () => clearTimeout(timer);
    }
  }, [totalItems]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Início', id: 'hero' },
    { title: 'Cardápio', id: 'menu' },
    { title: 'Ache Seu Café', id: 'quiz' },
    { title: 'Depoimentos', id: 'testimonials' },
    { title: 'Como Funciona', id: 'how-it-works' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-coffee-950/90 backdrop-blur-md shadow-xl py-3 border-b border-coffee-900/40 text-coffee-100'
            : 'bg-gradient-to-b from-coffee-950/70 to-transparent py-5 text-coffee-50'
        }`}
        id="app-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => onScrollTo('hero')}
              className="flex items-center space-x-2 group cursor-pointer text-left"
              id="navbar-logo-btn"
            >
              <div className="bg-coffee-600 group-hover:bg-coffee-500 text-coffee-50 p-2 rounded-full transition-all duration-300 shadow-md group-hover:scale-110">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight block text-white group-hover:text-coffee-300 transition-colors">
                  Grão Devoto
                </span>
                <span className={`text-[10px] tracking-wider uppercase font-mono block transition-colors ${isScrolled ? 'text-coffee-400' : 'text-coffee-300/80'}`}>
                  Cafeteria Online
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onScrollTo(link.id)}
                  className={`text-sm font-medium tracking-wide transition-all relative hover:text-white cursor-pointer ${
                    activeSection === link.id
                      ? 'text-coffee-300 font-semibold'
                      : isScrolled
                      ? 'text-coffee-200'
                      : 'text-coffee-100/90'
                  }`}
                  id={`nav-link-btn-${link.id}`}
                >
                  {link.title}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-coffee-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Right Buttons: Call & Cart */}
            <div className="flex items-center space-x-4">
              {/* Working hours badge (hidden on small mobile) */}
              <div className="hidden lg:flex items-center space-x-1.5 bg-white/10 px-3 py-1 rounded-full text-xs text-coffee-100">
                <Clock className="w-3.5 h-3.5 text-coffee-400" />
                <span>Aberto: 08:00 às 21:00</span>
              </div>

              {/* Cart Button */}
              <motion.button
                onClick={onOpenCart}
                className="relative bg-coffee-600 hover:bg-coffee-500 text-white p-2.5 rounded-full transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center"
                animate={isCartBouncing ? { scale: [1, 1.25, 1] } : {}}
                transition={{ duration: 0.3 }}
                id="open-cart-btn"
                aria-label="Carrinho"
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1.5 -right-1.5 bg-amber-500 text-coffee-950 font-sans text-xs font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-coffee-950 shadow-inner"
                      id="cart-badge-count"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-coffee-200 hover:text-white transition-colors p-1"
                id="mobile-menu-toggle-btn"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-coffee-950 border-b border-coffee-900 overflow-hidden"
              id="mobile-menu-panel"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onScrollTo(link.id);
                    }}
                    className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-coffee-900 text-coffee-300'
                        : 'text-coffee-200 hover:bg-coffee-900 hover:text-white'
                    }`}
                    id={`mobile-nav-link-btn-${link.id}`}
                  >
                    {link.title}
                  </button>
                ))}
                
                <div className="pt-3 border-t border-coffee-900 flex items-center space-x-1.5 text-xs text-coffee-400 px-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Aberto todos os dias: das 08:00 às 21:00</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
