import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Coffee, MapPin, Phone, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';

import { MenuItem, CartItem, Order, Feedback, CoffeeSize, MilkOption } from './types';
import { TESTIMONIALS } from './data';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoffeeQuiz from './components/CoffeeQuiz';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import OrderProgress from './components/OrderProgress';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('grao_devoto_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    const saved = localStorage.getItem('grao_devoto_active_order');
    return saved ? JSON.parse(saved) : null;
  });

  const [testimonials, setTestimonials] = useState<Feedback[]>(() => {
    const saved = localStorage.getItem('grao_devoto_testimonials');
    if (saved) return JSON.parse(saved);
    return TESTIMONIALS;
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Synchronise Cart to localStorage
  useEffect(() => {
    localStorage.setItem('grao_devoto_cart', JSON.stringify(cart));
  }, [cart]);

  // Synchronise Active Order to localStorage
  useEffect(() => {
    if (activeOrder) {
      localStorage.setItem('grao_devoto_active_order', JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem('grao_devoto_active_order');
    }
  }, [activeOrder]);

  // Synchronise custom Reviews to localStorage
  useEffect(() => {
    localStorage.setItem('grao_devoto_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  // Intersection observer for navbar section tracing
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'menu', 'quiz', 'testimonials', 'how-it-works'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    size?: CoffeeSize,
    milk?: MilkOption,
    extras?: string[],
    notes?: string
  ) => {
    // Generate an identity cart id based on options
    const extrasKey = extras ? [...extras].sort().join('-') : '';
    const cartId = `${item.id}-${size || ''}-${milk || ''}-${extrasKey}-${notes || ''}`;

    setCart((prevCart) => {
      const alreadyInCart = prevCart.find((ci) => ci.cartId === cartId);
      if (alreadyInCart) {
        return prevCart.map((ci) =>
          ci.cartId === cartId ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      }
      return [
        ...prevCart,
        {
          cartId,
          menuItem: item,
          quantity,
          size,
          milk,
          extras: extras || [],
          notes,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePlaceOrder = (order: Order) => {
    setActiveOrder(order);
    setCart([]); // Clear cart once placed
  };

  const handleClearOrder = () => {
    setActiveOrder(null);
  };

  const handleAddFeedback = (newFeedback: Feedback) => {
    setTestimonials((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="bg-coffee-50 min-h-screen text-stone-800 flex flex-col justify-between" id="app-root-layout">
      {/* Dynamic Floating bar */}
      <Navbar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollTo={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* Main landing segments */}
      <main className="flex-grow">
        
        {/* HERO INTRO BLOCK */}
        <Hero
          onExploreMenu={() => handleScrollToSection('menu')}
          onTakeQuiz={() => handleScrollToSection('quiz')}
        />

        {/* PROMINENT INTERACTIVE NOTIFICATION FOR ACTIVE ORDERS */}
        {activeOrder && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-white/40" id="global-tracking-alert">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-amber-500 rounded-3xl p-6 shadow-xl border border-amber-400 text-coffee-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-left"
            >
              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] bg-coffee-950/20 text-coffee-950 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                  Barista em Ação! ⏱️
                </span>
                <h3 className="font-display font-bold text-lg leading-tight">
                  Prezado(a) {activeOrder.customerName}, o preparo do seu pedido #{activeOrder.id} começou!
                </h3>
                <p className="text-xs text-coffee-900 leading-normal max-w-2xl font-light">
                  Acompanhe em detalhes cada etapa de preparo dos seus cappuccino e salgados a qualquer momento.
                </p>
              </div>

              <button
                current-tracker="active"
                onClick={() => {
                  const alertEl = document.getElementById('order-progress-tracker');
                  if (!alertEl) {
                    // Force a local state re-render if needed
                    setActiveOrder({ ...activeOrder });
                  }
                }}
                className="px-6 py-3 bg-coffee-950 hover:bg-stone-900 text-white rounded-full font-semibold text-xs tracking-wide transition-colors shadow-md flex items-center space-x-1 cursor-pointer shrink-0"
              >
                <span>Acompanhar Preparo</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}

        {/* CARDÁPIO INTERATIVO SECTION */}
        <MenuSection onAddToCart={handleAddToCart} />

        {/* BARISTA VIRTUAL QUIZ RECOMMENDATIONS */}
        <CoffeeQuiz
          onAddToCart={handleAddToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* TESTIMONIALS & FEEDBACK SECTION */}
        <TestimonialsSection
          testimonials={testimonials}
          onAddFeedback={handleAddFeedback}
        />

        {/* STATIC BRIEF INFO TILES SECTION: CAFETERIA PHYSICAL VIBE */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              
              {/* Cozy image representation */}
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=700&auto=format&fit=crop"
                  alt="Salão da nossa cafeteria"
                  className="rounded-3xl shadow-xl border border-stone-200 object-cover w-full h-[380px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/40 to-transparent rounded-3xl" />
                <div className="absolute bottom-6 left-6 bg-white/95 p-4 rounded-2xl shadow-lg border max-w-xs text-left">
                  <span className="block text-2xl font-display font-extrabold text-coffee-950">Espaço Físico</span>
                  <p className="text-[11px] text-stone-500 mt-1 leading-normal">
                    Sofás confortáveis, Wi-Fi de ultra velocidade e tomadas individuais para seu notebook de trabalho.
                  </p>
                </div>
              </div>

              {/* Informative description panel */}
              <div className="space-y-6 text-left">
                <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block font-mono">Nosso Salão</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950 leading-tight">
                  Um refúgio urbano para desacelerar da rotina
                </h2>
                <p className="text-sm text-stone-605 leading-relaxed font-light">
                  A nossa cafeteria na Savassi une tradição e modernidade. Nós torramos grãos de fazendas parceiras em Minas Gerais e servimos em métodos variados como Hario V60, Pressca, Aeropress e nossa tradicional máquina de Espresso italiana.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-2 text-stone-700">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-coffee-105 flex items-center justify-center text-coffee-750 font-bold shrink-0">✓</div>
                    <span className="text-xs">Espaço pet-friendly 🐾</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-coffee-105 flex items-center justify-center text-coffee-750 font-bold shrink-0">✓</div>
                    <span className="text-xs">Estacionamento Gratuito 🚗</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-coffee-105 flex items-center justify-center text-coffee-750 font-bold shrink-0">✓</div>
                    <span className="text-xs">Grãos para levar moídos na hora 🫘</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-coffee-105 flex items-center justify-center text-coffee-750 font-bold shrink-0">✓</div>
                    <span className="text-xs">Opções de pães sem glúten 🥐</span>
                  </div>
                </div>

                <div className="inline-flex flex-col sm:flex-row gap-4 items-start sm:items-center text-xs text-stone-500 pt-2 border-t">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-coffee-600" />
                    <span>08:00 às 21:00</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4 text-coffee-600" />
                    <span>Savassi, Belo Horizonte</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Cart Drawer Slide Over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* LIVE PROGRESS MONITOR MODAL OVERLAY */}
      <OrderProgress
        activeOrder={activeOrder}
        onClearOrder={handleClearOrder}
        onAddFeedback={handleAddFeedback}
      />

      {/* Static Completed Footer */}
      <Footer onScrollTo={handleScrollToSection} />
    </div>
  );
}
