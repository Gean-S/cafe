import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coffee, MapPin, Phone, Clock, ArrowRight, ArrowUpRight, ShoppingBag, Menu, X, Sparkles,
  ChevronDown, Search, Filter, Heart, Plus, MessageSquare, Check, RefreshCw, ShoppingCart,
  HelpCircle, Trash2, ArrowLeft, Ticket, CheckCircle, CreditCard, Star, MessageSquarePlus,
  ShieldCheck, Github, Instagram, ArrowUp, Send
} from 'lucide-react';

/* ======= types.ts (inlined) ======= */
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'espressos' | 'gelados' | 'salgados' | 'doces' | 'especiais';
  categoryLabel: string;
  image: string;
  rating: number;
  reviewsCount: number;
  tags: string[];
  customization: {
    hasMilk: boolean;
    hasSizes: boolean;
    hasExtras: boolean;
  };
}

export type CoffeeSize = 'P' | 'M' | 'G';
export type MilkOption = 'Nenhum' | 'Integral' | 'Zero Lactose' | 'Leite de Aveia' | 'Leite de Amêndoas';

export interface CartItem {
  cartId: string;
  menuItem: MenuItem;
  quantity: number;
  size?: CoffeeSize;
  milk?: MilkOption;
  extras: string[];
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  customerName: string;
  orderType: 'mesa' | 'retirada';
  tableNumber?: string;
  paymentMethod: 'pix' | 'cartao' | 'dinheiro';
  status: 'recebido' | 'preparando' | 'pronto' | 'entregue';
  timestamp: string;
  estimatedMinutes: number;
}

export interface Feedback {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  coffeeOrdered?: string;
}

/* ======= data.ts (inlined) ======= */
export const EXTRAS_OPTIONS = [
  { id: 'shot', name: 'Shot Extra de Espresso', price: 4.50 },
  { id: 'chantilly', name: 'Chantilly Artesanal', price: 3.00 },
  { id: 'syrup_vanilla', name: 'Xarope de Baunilha', price: 3.50 },
  { id: 'syrup_caramel', name: 'Xarope de Caramelo Salgado', price: 3.50 },
  { id: 'chocolate', name: 'Calda de Chocolate Belga', price: 4.00 }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso Tradicional',
    description: 'Espresso curto com grãos de origem única selecionados, corpo denso, notas de chocolate amargo e uma crema aveludada impecável.',
    price: 7.90,
    category: 'espressos',
    categoryLabel: 'Espresso & Co.',
    image: 'https://images.unsplash.com/photo-1510972527409-cef190317e0c?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 124,
    tags: ['Quente', 'Intenso', 'Sem Lactose'],
    customization: { hasMilk: false, hasSizes: true, hasExtras: true }
  },
  {
    id: '2',
    name: 'Cappuccino Italiano',
    description: 'A clássica sinfonia italiana: dose dupla de espresso, leite vaporizado delicadamente e uma leve e perfeita camada de espuma de leite.',
    price: 13.90,
    category: 'espressos',
    categoryLabel: 'Espresso & Co.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53f?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 98,
    tags: ['Quente', 'Cremoso', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '3',
    name: 'Latte Floquinho de Neve',
    description: 'Delicioso espresso premium com leite vaporizado cremoso e um sutil toque artesanal de coco ralado e chocolate branco.',
    price: 16.50,
    category: 'especiais',
    categoryLabel: 'Especiais do Barista',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 156,
    tags: ['Quente', 'Doce', 'Contém Lactose', 'Exclusivo'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '4',
    name: 'Cold Brew de Frutas Cítricas',
    description: 'Café extraído a frio por 18 horas, resultando em baixíssima acidez, combinado perfeitamente com suco fresco de laranja e gelo.',
    price: 15.00,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 64,
    tags: ['Gelado', 'Frutado', 'Vegano', 'Refrescante'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: true }
  },
  {
    id: '5',
    name: 'Iced Caramel Macchiato',
    description: 'Leite gelado, xarope de baunilha, gelo e uma dose de espresso fresco derramada por cima, finalizada com nossa calda artesanal de caramelo salgado.',
    price: 17.50,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 112,
    tags: ['Gelado', 'Doce', 'Cremoso', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '6',
    name: 'Mocha Belga Gelado',
    description: 'Combinação gelada majestosa de ganache de chocolate belga, leite cremoso, gelo, nosso espresso encorpado e chantilly.',
    price: 18.90,
    category: 'gelados',
    categoryLabel: 'Bebidas Geladas',
    image: 'https://images.unsplash.com/photo-1534687941688-651cacd5c901?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 89,
    tags: ['Gelado', 'Doce', 'Contém Lactose'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  },
  {
    id: '7',
    name: 'Pão de Queijo Mineiro Gourmet',
    description: 'Receita tradicional de Minas Gerais usando blend de queijo canastra e meia cura. Casquinha crocante por fora e extrema maciez por dentro, servido quentinho.',
    price: 6.50,
    category: 'salgados',
    categoryLabel: 'Salgados & Lanches',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 231,
    tags: ['Quente', 'Crocante', 'Sem Glúten'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '8',
    name: 'Croissant Recheado de Chocolate',
    description: 'Massa folhada incrivelmente crocante com manteiga francesa de alta qualidade, recheada generosamente com cremoso chocolate premium.',
    price: 14.90,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 145,
    tags: ['Folhado', 'Doce', 'Crocante'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '9',
    name: 'Torta Red Velvet Especial',
    description: 'Fatia de torta veludo vermelho com recheio à base de cream cheese levemente cítrico e adocicado, decorada com farelos de bolo.',
    price: 16.90,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 78,
    tags: ['Doce', 'Cremoso', 'Sofisticado'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '10',
    name: 'Waffle Cremoso de Morango',
    description: 'Waffle belga quentinho enriquecido com morangos frescos picados, uma generosa bola de sorvete de baunilha Bourbon e raspas finas de limão siciliano.',
    price: 19.50,
    category: 'doces',
    categoryLabel: 'Doces & Sobremesas',
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 104,
    tags: ['Doce', 'Especial', 'Quente'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '11',
    name: 'Toast Rústico de Abacate e Ovo',
    description: 'Fatia de pão de fermentação natural levain tostado na manteiga, purê rústico de abacate temperado com limão, azeite extra virgem, pimenta calabresa e um ovo perfeitamente pochê.',
    price: 21.90,
    category: 'salgados',
    categoryLabel: 'Salgados & Lanches',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 167,
    tags: ['Salada', 'Nutritivo', 'Quente'],
    customization: { hasMilk: false, hasSizes: false, hasExtras: false }
  },
  {
    id: '12',
    name: 'Mocha Branco de Pistache',
    description: 'Nosso cappuccino com recheio irresistível de calda cremosa de pistache italiano legítimo, chocolate branco e finalizado com pistache picado.',
    price: 21.00,
    category: 'especiais',
    categoryLabel: 'Especiais do Barista',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 214,
    tags: ['Pistache', 'Quente', 'Doce', 'Exclusivo'],
    customization: { hasMilk: true, hasSizes: true, hasExtras: true }
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Paula Siqueira',
    rating: 5,
    comment: 'O Espresso Tradicional é de outro mundo! Os grãos são muito frescos e dá pra sentir as notas de chocolate. Peço pelo site e quando chego na mesa já está servido.',
    date: '2026-05-24',
    coffeeOrdered: 'Espresso Tradicional'
  },
  {
    id: 't2',
    name: 'Guilherme Mendes',
    rating: 5,
    comment: 'Sou fanático pelo Iced Caramel Macchiato e pelo Toast de Abacate. O sistema de pedidos online deles é incrivelmente rápido e elegante!',
    date: '2026-05-22',
    coffeeOrdered: 'Iced Caramel Macchiato'
  },
  {
    id: 't3',
    name: 'Mariana Costa',
    rating: 5,
    comment: 'Waffle belga com morango perfeito! Amo o fato de ter a opção de leite de aveia para os cafés, facilitou minha vida intolerante a lactose de forma deliciosa.',
    date: '2026-05-20',
    coffeeOrdered: 'Latte Floquinho de Neve'
  }
];

/* ======= Components (inlined) ======= */

function Navbar({ cart, onOpenCart, onScrollTo, activeSection }: any) {
  // body copied from original Navbar (kept same)
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartBouncing, setIsCartBouncing] = useState(false);

  const totalItems = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);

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
            <button
              onClick={() => onScrollTo('hero')}
              className="flex items-center space-x-2 group cursor-pointer text-left"
              id="navbar-logo-btn"
            >
              <div className="bg-coffee-600 group-hover:bg-coffee-500 text-coffee-50 p-2 rounded-full transition-all duration-300 shadow-md group-hover:scale-110">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-bold text-xl tracking-tight block text-white group-hover:text-coffee-300 transition-colors">Grão Devoto</span>
                <span className={`text-[10px] tracking-wider uppercase font-mono block transition-colors ${isScrolled ? 'text-coffee-400' : 'text-coffee-300/80'}`}>Cafeteria Online</span>
              </div>
            </button>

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
                >
                  {link.title}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-1.5 bg-white/10 px-3 py-1 rounded-full text-xs text-coffee-100">
                <Clock className="w-3.5 h-3.5 text-coffee-400" />
                <span>Aberto: 08:00 às 21:00</span>
              </div>

              <motion.button
                onClick={onOpenCart}
                className="relative bg-coffee-600 hover:bg-coffee-500 text-white p-2.5 rounded-full transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center"
                animate={isCartBouncing ? { scale: [1, 1.25, 1] } : {}}
                transition={{ duration: 0.3 }}
                id="open-cart-btn"
                aria-label="Carrinho"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1.5 -right-1.5 bg-amber-500 text-coffee-950 font-sans text-xs font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-coffee-950 shadow-inner"
                    id="cart-badge-count"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </motion.button>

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

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="md:hidden bg-coffee-950 border-b border-coffee-900 overflow-hidden">
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <button key={link.id} onClick={() => { setIsMobileMenuOpen(false); onScrollTo(link.id); }} className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium transition-colors ${activeSection === link.id ? 'bg-coffee-900 text-coffee-300' : 'text-coffee-200 hover:bg-coffee-900 hover:text-white'}`}>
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

function Hero({ onExploreMenu, onTakeQuiz }: any) {
  const steamLines = [
    { delay: 0.2, duration: 4, x: '25%' },
    { delay: 1.0, duration: 3.5, x: '45%' },
    { delay: 0.6, duration: 4.5, x: '65%' },
  ];

  return (
    <section id="hero" className="relative min-h-screen bg-gradient-to-br from-coffee-950 via-coffee-900 to-coffee-950 text-white flex items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-overlay">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-coffee-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl animate-pulse" />
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.div animate={{ y: [0, -25, 0], rotate: [12, -15, 12] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="absolute top-[20%] left-[8%] text-coffee-600 opacity-60 text-2xl">☕</motion.div>
        <motion.div animate={{ y: [0, 30, 0], rotate: [0, 45, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }} className="absolute bottom-[25%] left-[15%] text-coffee-700 opacity-40 text-xl">🫘</motion.div>
        <motion.div animate={{ y: [0, -35, 0], rotate: [-20, 20, -20] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }} className="absolute top-[30%] right-[10%] text-coffee-800 opacity-50 text-3xl">🫘</motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="inline-flex items-center space-x-2 bg-coffee-850/60 border border-coffee-700/60 rounded-full px-4 py-1.5 text-xs text-coffee-300 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              <span>Cafés Especiais com Extração Perfeita</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.1]">O aroma de <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-coffee-300 via-amber-400 to-coffee-400">momentos inesquecíveis</span> <br /> servido em cada xícara.</motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-coffee-200 text-lg md:text-xl font-light leading-relaxed max-w-xl">
                No <span className="text-white font-medium">Grão Devoto</span>, selecionamos os melhores grãos arábica e preparamos cada bebida de forma artesanal. Faça seu pedido online e retire quentinho ou aprecie na nossa mesa.
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-start">
              <button onClick={onExploreMenu} className="px-8 py-4 bg-gradient-to-r from-coffee-500 to-coffee-600 hover:from-coffee-400 hover:to-coffee-500 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-coffee-500/20 flex items-center justify-center space-x-2 hover:scale-[1.03] active:scale-95 cursor-pointer text-base" id="hero-order-btn">
                <Coffee className="w-5 h-5" />
                <span>Pedir Online Agora</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button onClick={onTakeQuiz} className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white rounded-full font-medium transition-all flex items-center justify-center space-x-2 hover:scale-[1.03] active:scale-95 cursor-pointer text-base" id="hero-quiz-btn">
                <span>Descobrir Meu Café Ideal</span>
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} className="pt-6 border-t border-coffee-800/60 max-w-lg grid grid-cols-3 gap-4">
              <div>
                <span className="block text-2xl font-bold font-display text-white">4.9</span>
                <span className="text-xs text-coffee-400 block font-mono">Avaliação Google</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-display text-white">18h</span>
                <span className="text-xs text-coffee-400 block font-mono">Cold Brew Lento</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-display text-white">100%</span>
                <span className="text-xs text-coffee-400 block font-mono">Arábica Premium</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, type: 'spring' }} className="relative w-80 h-96 sm:w-96 sm:h-[450px] flex items-center justify-center">
              <div className="absolute inset-0 border border-coffee-800/40 rounded-full animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-10 border border-dashed border-coffee-705/30 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
              <motion.div animate={{ y: [-12, 12, -12] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} className="relative z-20 flex flex-col items-center">
                <div className="absolute top-[-90px] w-24 h-24 pointer-events-none flex justify-around">
                  {steamLines.map((line, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, y: 70, scale: 0.8 }} animate={{ opacity: [0, 0.7, 0.7, 0], y: [40, 0, -50], scale: [1, 1.2, 0.9], x: [0, idx % 2 === 0 ? 10 : -10, idx % 2 === 0 ? -5 : 5] }} transition={{ duration: line.duration, repeat: Infinity, delay: line.delay, ease: 'easeInOut' }} className="w-1 bg-gradient-to-t from-orange-300 to-transparent rounded-full opacity-60 filter blur-[1px]" style={{ height: '55px', alignSelf: 'end' }} />
                  ))}
                </div>

                <div className="w-56 h-48 relative">
                  <div className="w-full h-full bg-gradient-to-b from-coffee-400 via-coffee-550 to-coffee-800 rounded-b-[70px] rounded-t-[10px] shadow-2xl relative border-t-8 border-coffee-200 overflow-hidden">
                    <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25 flex flex-col items-center">
                      <Coffee className="w-12 h-12 text-white" />
                      <span className="text-[9px] uppercase tracking-widest font-mono text-white mt-1">Devoto</span>
                    </div>
                    <div className="absolute top-0 right-4 w-6 h-full bg-white/10 skew-x-12" />
                  </div>
                  <div className="absolute top-[20%] right-[-32px] w-12 h-24 border-[14px] border-coffee-500 rounded-r-full shadow-lg" />
                  <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-48 h-5 bg-black/40 rounded-full filter blur-md" />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="absolute right-[5%] bottom-[20%] z-30 bg-coffee-950/90 border border-coffee-700/80 p-3.5 rounded-2xl shadow-xl flex items-center space-x-3 backdrop-blur-sm">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                <div className="text-left font-sans">
                  <span className="block text-[10px] text-coffee-450 uppercase font-mono tracking-wider">Serviço Online</span>
                  <span className="block text-xs font-semibold text-white">Pedidos bombando! 🔥</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="absolute left-[2%] top-[15%] z-30 bg-amber-500/95 p-3 rounded-2xl shadow-xl text-coffee-950 text-left">
                <span className="block font-display font-bold text-sm leading-tight">Croissant Quentinho</span>
                <span className="block text-[10px] font-mono font-medium">Saindo às 15h 🥐</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <motion.button animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} onClick={onExploreMenu} className="text-coffee-300 hover:text-white transition-colors cursor-pointer" id="hero-scroll-prompt-btn">
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>
    </section>
  );
}

/* ======= TODOS OS COMPONENTES COMPLETOS ======= */

function MenuSection({ onAddToCart }: any) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<CoffeeSize>('M');
  const [selectedMilk, setSelectedMilk] = useState<MilkOption>('Integral');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [customNotes, setCustomNotes] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showConfirmationToast, setShowConfirmationToast] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const categories = [
    { id: 'all', label: 'Todos', emoji: '🍽️' },
    { id: 'espressos', label: 'Espresso', emoji: '☕' },
    { id: 'especiais', label: 'Especiais', emoji: '✨' },
    { id: 'gelados', label: 'Gelados', emoji: '❄️' },
    { id: 'salgados', label: 'Salgados', emoji: '🥐' },
    { id: 'doces', label: 'Doces', emoji: '🍰' },
  ];

  const allTags = ['Quente', 'Gelado', 'Vegano', 'Sem Glúten', 'Doce', 'Intenso', 'Exclusivo'];

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  };

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || item.tags.includes(selectedTag);
    return matchesCategory && matchesSearch && matchesTag;
  });

  const calculateModalPrice = () => {
    if (!customizingItem) return 0;
    let price = customizingItem.price;
    if (customizingItem.customization.hasSizes) {
      if (selectedSize === 'M') price += 2.50;
      if (selectedSize === 'G') price += 4.50;
    }
    if (customizingItem.customization.hasMilk) {
      if (selectedMilk === 'Leite de Aveia' || selectedMilk === 'Leite de Amêndoas') price += 3.50;
      else if (selectedMilk === 'Zero Lactose') price += 1.50;
    }
    selectedExtras.forEach(extraName => {
      const extraObj = EXTRAS_OPTIONS.find(e => e.name === extraName);
      if (extraObj) price += extraObj.price;
    });
    return price * quantity;
  };

  const handleOpenCustomize = (item: MenuItem) => {
    setCustomizingItem(item);
    setSelectedSize('M');
    setSelectedMilk(item.customization.hasMilk ? 'Integral' : 'Nenhum');
    setSelectedExtras([]);
    setCustomNotes('');
    setQuantity(1);
  };

  const handleToggleExtra = (extraName: string) => {
    setSelectedExtras(prev => prev.includes(extraName) ? prev.filter(name => name !== extraName) : [...prev, extraName]);
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;
    onAddToCart(customizingItem, quantity, customizingItem.customization.hasSizes ? selectedSize : undefined, customizingItem.customization.hasMilk ? selectedMilk : undefined, selectedExtras, customNotes.trim() || undefined);
    const itemName = customizingItem.name;
    setCustomizingItem(null);
    setShowConfirmationToast(itemName);
    setTimeout(() => { setShowConfirmationToast(null); }, 3000);
  };

  return (
    <section id="menu" className="py-20 bg-stone-50 text-stone-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-1.5 font-mono">Grãos Selecionados</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Cardápio do Grão Devoto</h2>
          <p className="mt-3 text-stone-605">Explore nossa culinária e cafés pensados nos mínimos detalhes. Personalize o seu leite, tamanho do café e ingredientes como preferir!</p>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-md border border-stone-200/50 mb-10 space-y-5">
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => { setSelectedCategory(cat.id); setSelectedTag(null); }} className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-medium transition-all shrink-0 cursor-pointer ${selectedCategory === cat.id ? 'bg-coffee-900 text-white shadow-lg' : 'bg-stone-100/70 hover:bg-stone-200/80 text-stone-700'}`} id={`cat-tab-${cat.id}`}>
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-2 border-t border-stone-100">
            <div className="md:col-span-6 relative">
              <span className="absolute inset-y-0 left-4 flex items-center text-stone-400">
                <Search className="w-5 h-5" />
              </span>
              <input type="text" placeholder="Busque por cappuccino, bolo, pão de queijo..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-transparent text-sm transition-all" id="menu-search-input" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-4 flex items-center text-stone-450 hover:text-stone-700">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-6 flex items-center space-x-1.5 overflow-x-auto py-1 scrollbar-hide justify-start md:justify-end">
              <span className="text-xs font-mono text-stone-400 mr-1 shrink-0 flex items-center space-x-1">
                <Filter className="w-3 h-3" />
                <span>Tags:</span>
              </span>
              {allTags.map((tag) => (
                <button key={tag} onClick={() => setSelectedTag(prev => prev === tag ? null : tag)} className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all border shrink-0 ${selectedTag === tag ? 'bg-amber-100 text-amber-850 border-amber-300 shadow-sm' : 'bg-white hover:bg-stone-50 text-stone-600 border-stone-200'}`} id={`tag-filter-${tag}`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" id="menu-items-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isFavorite = favorites.includes(item.id);
              return (
                <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} key={item.id} onClick={() => handleOpenCustomize(item)} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-150/40 hover:border-coffee-200 transition-all duration-300 group cursor-pointer flex flex-col justify-between" id={`menu-item-card-${item.id}`}>
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                    {item.tags.includes('Exclusivo') && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-coffee-950 font-bold px-2.5 py-0.5 rounded-full text-[10px] tracking-wide uppercase font-sans shadow-md flex items-center space-x-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>Exclusivo</span>
                      </div>
                    )}
                    <button onClick={(e) => toggleFavorite(item.id, e)} className={`absolute top-3 right-3 p-2 rounded-full transition-all border ${isFavorite ? 'bg-red-50 text-red-550 border-red-200' : 'bg-black/20 hover:bg-black/30 text-white border-white/20'}`} id={`fav-btn-${item.id}`} aria-label="Favoritar">
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs text-white border border-white/10">
                      <span className="text-amber-450">★</span>
                      <span className="font-semibold">{item.rating}</span>
                      <span className="text-stone-300 text-[10px]">({item.reviewsCount})</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-medium text-coffee-600 block uppercase tracking-wider">{item.categoryLabel}</span>
                      <h3 className="font-display font-bold text-lg text-stone-900 group-hover:text-coffee-700 transition-colors line-clamp-1">{item.name}</h3>
                      <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed h-[36px]">{item.description}</p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${tag === 'Vegano' ? 'bg-green-50 text-green-700 border border-green-200/50' : tag === 'Sem Glúten' ? 'bg-amber-50 text-amber-800 border border-amber-200/50' : 'bg-stone-100 text-stone-605'}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-stone-105/80 mt-4">
                      <div>
                        <span className="block text-[9px] font-mono uppercase text-stone-400">Preço Base</span>
                        <span className="text-lg font-extrabold text-stone-900 font-sans">{item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      </div>
                      <div className="bg-coffee-105 group-hover:bg-coffee-700 text-coffee-800 group-hover:text-white p-2 rounded-xl transition-all shadow-inner group-hover:shadow-md">
                        <Plus className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-200 max-w-md mx-auto" id="empty-menu-state">
            <div className="text-4xl mb-3">☕</div>
            <h4 className="text-lg font-bold text-coffee-950">Nenhum café ou acompanhamento encontrado</h4>
            <p className="text-sm text-stone-500 mt-1 px-4">Tente reajustar filtros ou limpar termos de busca para conferir os favoritos do barista.</p>
            <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setSelectedTag(null); }} className="mt-4 px-4 py-2 bg-coffee-800 hover:bg-coffee-900 text-white text-xs font-semibold rounded-full">
              Exibir Cardápio Completo
            </button>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {customizingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCustomizingItem(null)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" id="customize-modal-backdrop" />

            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }} transition={{ type: 'spring', duration: 0.5 }} className="bg-white rounded-3xl shadow-2xl relative w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col" id="customize-modal-box">
              <button onClick={() => setCustomizingItem(null)} className="absolute top-4 right-4 z-10 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 transition-colors cursor-pointer" id="close-customize-modal-btn" aria-label="Fechar">
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-1 p-6 space-y-6">
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <img src={customizingItem.image} alt={customizingItem.name} className="w-full sm:w-44 h-36 object-cover rounded-2xl shadow-md border border-stone-205/30 shrink-0" referrerPolicy="no-referrer" />
                  <div className="space-y-1.5 text-left">
                    <span className="text-[10px] font-mono text-coffee-600 uppercase tracking-widest block font-bold">{customizingItem.categoryLabel}</span>
                    <h3 className="text-2xl font-bold text-coffee-950 font-display">{customizingItem.name}</h3>
                    <p className="text-sm text-stone-605">{customizingItem.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {customizingItem.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-stone-105 text-stone-650 px-2 py-0.5 rounded-full font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-5 border-t border-stone-100 pt-5 text-left">
                  {customizingItem.customization.hasSizes && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-stone-900 font-sans">Escolha o Tamanho:</span>
                        <span className="text-[10px] font-mono text-stone-400">Obrigatório</span>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: 'P', label: 'Pequeno', vol: '150ml', upPrice: 'Base' },
                          { id: 'M', label: 'Médio', vol: '300ml', upPrice: '+ R$ 2,50' },
                          { id: 'G', label: 'Grande', vol: '450ml', upPrice: '+ R$ 4,50' },
                        ].map((opt) => (
                          <button key={opt.id} onClick={() => setSelectedSize(opt.id as CoffeeSize)} className={`p-3 rounded-xl border transition-all text-center cursor-pointer ${selectedSize === opt.id ? 'bg-coffee-50 border-coffee-600 shadow-sm relative' : 'bg-white hover:bg-stone-50 border-stone-200'}`} id={`size-choice-btn-${opt.id}`}>
                            {selectedSize === opt.id && (
                              <span className="absolute top-1 right-1 bg-coffee-600 text-white p-0.5 rounded-full">
                                <Check className="w-2.5 h-2.5" />
                              </span>
                            )}
                            <span className="block text-sm font-bold text-stone-900">{opt.label}</span>
                            <span className="block text-[11px] text-stone-500 font-mono">{opt.vol}</span>
                            <span className="block text-[10px] text-coffee-600 font-bold mt-1">{opt.upPrice}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {customizingItem.customization.hasMilk && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-stone-900">Tipo de Leite:</span>
                        <span className="text-[10px] font-mono text-stone-400">Opcional</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {[
                          { name: 'Integral', price: 0, tag: 'Incluso' },
                          { name: 'Zero Lactose', price: 1.50, tag: '+R$1,50' },
                          { name: 'Leite de Aveia', price: 3.50, tag: '+R$3,50' },
                          { name: 'Leite de Amêndoas', price: 3.50, tag: '+R$3,50' },
                        ].map((milk) => (
                          <button key={milk.name} onClick={() => setSelectedMilk(milk.name as MilkOption)} className={`p-2.5 rounded-xl border transition-all text-left flex justify-between items-center cursor-pointer ${selectedMilk === milk.name ? 'bg-coffee-50 border-coffee-600 font-medium' : 'bg-white hover:bg-stone-50 border-stone-200'}`} id={`milk-choice-btn-${milk.name.replace(/\s+/g, '-')}`}>
                            <span className="text-xs text-stone-850 font-sans">{milk.name}</span>
                            <span className="text-[10px] font-mono font-medium text-coffee-600">{milk.tag}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {customizingItem.customization.hasExtras && (
                    <div className="space-y-2">
                      <span className="text-sm font-bold text-stone-900 block">Adicione Confeitos & Extras adicionais:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {EXTRAS_OPTIONS.map((extra) => {
                          const isSelected = selectedExtras.includes(extra.name);
                          return (
                            <button key={extra.id} onClick={() => handleToggleExtra(extra.name)} className={`p-3 rounded-xl border transition-all text-left flex justify-between items-center cursor-pointer ${isSelected ? 'bg-coffee-50 border-coffee-600 font-medium' : 'bg-white hover:bg-stone-50 border-stone-250/60'}`} id={`extra-choice-btn-${extra.id}`}>
                              <div className="flex items-center space-x-2">
                                <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${isSelected ? 'bg-coffee-700 border-coffee-700 text-white' : 'border-stone-300 bg-white'}`}>
                                  {isSelected && <Check className="w-3 h-3" />}
                                </div>
                                <span className="text-xs text-stone-850">{extra.name}</span>
                              </div>
                              <span className="text-[10px] font-mono font-bold text-coffee-600">
                                + {extra.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label htmlFor="modal-custom-notes" className="text-sm font-bold text-stone-900 flex items-center space-x-1">
                      <MessageSquare className="w-4 h-4 text-stone-400" />
                      <span>Nota especial para o Barista:</span>
                    </label>
                    <textarea id="modal-custom-notes" placeholder="Ex: Sem açúcar, bem quente, chantilly separado, etc..." rows={2} value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} className="w-full border border-stone-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-coffee-500 focus:outline-none focus:border-transparent bg-stone-50 text-stone-800 transition-all" />
                  </div>
                </div>
              </div>

              <div className="bg-stone-55 border-t border-stone-100 p-5 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-3 bg-stone-100/80 p-1.5 rounded-2xl border border-stone-200">
                  <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))} className="w-8 h-8 rounded-xl bg-white hover:bg-stone-200 flex items-center justify-center font-bold text-sm shadow-sm transition-all focus:outline-none cursor-pointer" id="quantity-dec-btn">
                    -
                  </button>
                  <span className="text-sm font-bold text-stone-800 px-2 font-mono">{quantity}</span>
                  <button onClick={() => setQuantity(prev => prev + 1)} className="w-8 h-8 rounded-xl bg-white hover:bg-stone-200 flex items-center justify-center font-bold text-sm shadow-sm transition-all focus:outline-none cursor-pointer" id="quantity-inc-btn">
                    +
                  </button>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest">Preço Total</span>
                    <span className="text-xl font-extrabold text-coffee-800">
                      {calculateModalPrice().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>

                  <button onClick={handleConfirmAddToCart} className="px-6 py-3.5 bg-coffee-700 hover:bg-coffee-850 text-white font-medium rounded-full transition-all flex items-center space-x-2 shadow-md hover:scale-105 active:scale-95 shrink-0 cursor-pointer text-sm" id="confirm-add-to-cart-btn">
                    <Coffee className="w-4.5 h-4.5" />
                    <span>Confirmar no Carrinho</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showConfirmationToast && (
          <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-coffee-950 border border-coffee-800 px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-3 backdrop-blur-md" id="menu-confirmation-toast">
            <div className="w-7 h-7 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">✔</div>
            <div className="text-left font-sans text-xs">
              <span className="block text-white font-bold">{showConfirmationToast}</span>
              <span className="block text-coffee-300">Foi adicionado ao seu carrinho! 🛍️</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CoffeeQuiz({ onAddToCart, onOpenCart }: any) {
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState({ temperature: '', milk: '', flavor: '' });
  const [recommended, setRecommended] = useState<MenuItem | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  const startQuiz = () => { setStep(1); setIsAdded(false); };

  const handleAnswer = (key: string, value: string) => {
    const updatedAnswers = { ...answers, [key]: value };
    setAnswers(updatedAnswers);
    if (key === 'temperature') setStep(2);
    else if (key === 'milk') setStep(3);
    else if (key === 'flavor') {
      calculateRecommendation(updatedAnswers);
      setStep(4);
    }
  };

  const calculateRecommendation = (finalAnswers: typeof answers) => {
    let matches = [...MENU_ITEMS];
    if (finalAnswers.temperature === 'hot') {
      matches = matches.filter(item => item.tags.includes('Quente'));
    } else {
      matches = matches.filter(item => item.tags.includes('Gelado'));
    }
    if (finalAnswers.milk === 'yes') {
      matches = matches.filter(item => item.customization.hasMilk || item.tags.includes('Cremoso'));
    } else {
      matches = matches.filter(item => !item.customization.hasMilk);
    }
    if (finalAnswers.flavor === 'sweet') {
      matches = matches.filter(item => item.tags.includes('Doce') || item.category === 'doces');
    } else if (finalAnswers.flavor === 'intense') {
      matches = matches.filter(item => item.tags.includes('Intenso') || item.category === 'espressos');
    } else if (finalAnswers.flavor === 'savory') {
      matches = matches.filter(item => item.category === 'salgados');
    }
    if (matches.length === 0) {
      const fallbackId = finalAnswers.temperature === 'hot' ? '3' : '5';
      const fallbackItem = MENU_ITEMS.find(item => item.id === fallbackId);
      setRecommended(fallbackItem || MENU_ITEMS[0]);
    } else {
      matches.sort((a, b) => b.rating - a.rating);
      setRecommended(matches[0]);
    }
  };

  const resetQuiz = () => { setAnswers({ temperature: '', milk: '', flavor: '' }); setRecommended(null); setStep(1); setIsAdded(false); };

  const handleAddRecommended = () => {
    if (recommended) {
      onAddToCart(recommended, 1);
      setIsAdded(true);
      setTimeout(() => { onOpenCart(); }, 800);
    }
  };

  return (
    <section id="quiz" className="py-20 bg-coffee-100/50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-2 font-mono">Simulador Interativo</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Ache Seu Café Ideal</h2>
          <p className="mt-3 text-stone-600 max-w-lg mx-auto">Responda 3 perguntinhas simples e nosso barista virtual irá programar a combinação perfeita para o seu humor!</p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-coffee-200/60 max-w-2xl mx-auto overflow-hidden relative min-h-[350px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step-0" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="space-y-6" id="quiz-welcome">
                <div className="w-16 h-16 bg-coffee-105 rounded-full flex items-center justify-center mx-auto text-coffee-600 shadow-inner">
                  <HelpCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-coffee-900">Como está o seu dia hoje?</h3>
                  <p className="text-stone-600 font-light text-sm sm:text-base">Vamos decifrar suas preferências para sugerir a melhor pedida do nosso cardápio de cafés e salgados.</p>
                </div>
                <button onClick={startQuiz} className="px-8 py-3.5 bg-coffee-700 hover:bg-coffee-800 text-white rounded-full font-medium transition-all shadow-md inline-flex items-center space-x-2 hover:scale-105 active:scale-95 cursor-pointer" id="start-quiz-btn">
                  <span>Iniciar Barista Virtual</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step-1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-6 w-full" id="quiz-step-1">
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 1 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Como deseja que seja a temperatura da sua bebida?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button onClick={() => handleAnswer('temperature', 'hot')} className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer" id="quiz-temp-hot-btn">
                    <span className="block text-3xl mb-3">🔥</span>
                    <span className="block font-bold text-coffee-900 text-base">Quente & Confortante</span>
                    <span className="block text-xs text-stone-500 mt-1">Ótimo para dias frios ou momentos de foco total.</span>
                  </button>
                  <button onClick={() => handleAnswer('temperature', 'cold')} className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer" id="quiz-temp-cold-btn">
                    <span className="block text-3xl mb-3">❄️</span>
                    <span className="block font-bold text-coffee-900 text-base">Gelado & Refrescante</span>
                    <span className="block text-xs text-stone-500 mt-1">Super refrescante, ativa o ânimo com leveza.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step-2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-6 w-full" id="quiz-step-2">
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 2 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Você gosta de leite na sua combinação de café?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button onClick={() => handleAnswer('milk', 'yes')} className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer" id="quiz-milk-yes-btn">
                    <span className="block text-3xl mb-3">🥛</span>
                    <span className="block font-bold text-coffee-900 text-base">Sim, adoro cremosidade</span>
                    <span className="block text-xs text-stone-500 mt-1">Latte, Cappuccinos e bebidas bem aveludadas de leite.</span>
                  </button>
                  <button onClick={() => handleAnswer('milk', 'no')} className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer" id="quiz-milk-no-btn">
                    <span className="block text-3xl mb-3">☕</span>
                    <span className="block font-bold text-coffee-900 text-base font-sans">Café puro e marcante</span>
                    <span className="block text-xs text-stone-500 mt-1">Gosto de sentir as notas ácidas e amargas reais do espresso.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step-3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-6 w-full" id="quiz-step-3">
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 3 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Qual o seu perfil de sabor preferido para acompanhar?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <button onClick={() => handleAnswer('flavor', 'sweet')} className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer" id="quiz-flavor-sweet-btn">
                    <span className="block text-2xl mb-2">🍯</span>
                    <span className="block font-bold text-coffee-900 text-sm">Doce & Caldas</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Caramelo, chocolate belga, doces deliciosos.</span>
                  </button>
                  <button onClick={() => handleAnswer('flavor', 'intense')} className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer" id="quiz-flavor-intense-btn">
                    <span className="block text-2xl mb-2">⚡</span>
                    <span className="block font-bold text-coffee-900 text-sm font-sans">Força & Intensidade</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Notas fortes, clássicos marcantes de excelente origem.</span>
                  </button>
                  <button onClick={() => handleAnswer('flavor', 'savory')} className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer" id="quiz-flavor-savory-btn">
                    <span className="block text-2xl mb-2">🥐</span>
                    <span className="block font-bold text-coffee-900 text-sm">Salgado & Lanche</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Não quero café, quero um belo e quentinho salgado.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && recommended && (
              <motion.div key="step-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-6" id="quiz-results">
                <div className="inline-flex items-center space-x-1 bg-amber-100 text-amber-850 px-3 py-1 rounded-full text-xs font-semibold font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Combinação Encontrada!</span>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 bg-coffee-50/50 p-4 rounded-2xl border border-coffee-200/50 text-left">
                  <img src={recommended.image} alt={recommended.name} className="w-full md:w-40 h-32 object-cover rounded-xl shadow-md border border-coffee-250/20" referrerPolicy="no-referrer" />
                  <div className="space-y-2 flex-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-coffee-600 block">{recommended.categoryLabel}</span>
                    <h4 className="text-xl font-bold text-coffee-900 font-display">{recommended.name}</h4>
                    <p className="text-xs text-stone-600 line-clamp-2 md:line-clamp-3 leading-relaxed">{recommended.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-lg font-extrabold text-coffee-800">{recommended.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                      <span className="text-xs bg-white text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 font-medium">★ {recommended.rating} ({recommended.reviewsCount} avaliações)</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                  <button onClick={handleAddRecommended} disabled={isAdded} className={`px-8 py-3.5 rounded-full font-medium transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer ${isAdded ? 'bg-green-600 text-white' : 'bg-coffee-700 hover:bg-coffee-800 text-white hover:scale-105 active:scale-95'}`} id="add-recommended-to-cart-btn">
                    <ShoppingCart className="w-5 h-5" />
                    <span>{isAdded ? 'No Carrinho! ☕' : 'Pedir Esta Combinação'}</span>
                  </button>

                  <button onClick={resetQuiz} className="px-6 py-3.5 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 rounded-full font-medium transition-all flex items-center justify-center space-x-1 hover:scale-105 active:scale-95 cursor-pointer" id="restart-quiz-btn">
                    <RefreshCw className="w-4 h-4" />
                    <span>Refazer Escolha</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection({ testimonials, onAddFeedback }: any) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [coffeeOrdered, setCoffeeOrdered] = useState('Cappuccino Italiano');
  const [message, setMessage] = useState('');

  const coffeesOptions = ['Cappuccino Italiano', 'Espresso Tradicional', 'Latte Floquinho de Neve', 'Cold Brew Cítrico', 'Iced Caramel Macchiato', 'Croissant Recheado', 'Pão de Queijo Gourmet'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newFeedback: Feedback = {
      id: Math.random().toString(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      coffeeOrdered
    };

    onAddFeedback(newFeedback);
    setMessage('Obrigado! Sua avaliação foi cadastrada com sucesso.');
    setName('');
    setComment('');
    setRating(5);
    setCoffeeOrdered('Cappuccino Italiano');

    setTimeout(() => {
      setMessage('');
      setShowForm(false);
    }, 3000);
  };

  return (
    <section id="testimonials" className="py-20 bg-coffee-50/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left max-w-xl">
            <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-1 font-mono">Voz dos Devotos</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Quem caneca por aqui...</h2>
            <p className="mt-3 text-stone-605">Confira os comentários de clientes apaixonados que frequentam nosso salão ou pedem nossa curadoria online todos os dias.</p>
          </div>

          <button onClick={() => setShowForm(!showForm)} className="flex items-center space-x-2 px-6 py-3 bg-coffee-800 hover:bg-coffee-900 border border-coffee-700/35 text-white rounded-full font-semibold transition-all shadow-md self-start md:self-auto cursor-pointer" id="toggle-write-review-btn">
            <MessageSquarePlus className="w-5 h-5 animate-pulse" />
            <span>{showForm ? 'Fechar Avaliação' : 'Escrever Avaliação'}</span>
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, height: 0, scale: 0.95 }} animate={{ opacity: 1, height: 'auto', scale: 1 }} exit={{ opacity: 0, height: 0, scale: 0.95 }} className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-coffee-200/50 max-w-2xl mx-auto mb-12 overflow-hidden" id="testimonial-submit-form">
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <h3 className="text-xl font-bold text-coffee-950 font-display">Compartilhe sua experiência do barista</h3>
                <p className="text-xs text-stone-500">Isso ajuda novos clientes a descobrirem os nossos melhores quitutes.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="reviewer-name" className="text-xs font-bold text-stone-800">Seu Nome:</label>
                    <input id="reviewer-name" type="text" required placeholder="Ex: João da Silva" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none focus:border-transparent font-medium" />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reviewed-coffee" className="text-xs font-bold text-stone-800">Café / Produto Preferido:</label>
                    <select id="reviewed-coffee" value={coffeeOrdered} onChange={(e) => setCoffeeOrdered(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none">
                      {coffeesOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <span className="text-xs font-bold text-stone-800">Sua Nota:</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setRating(star)} className="p-0.5 focus:outline-none cursor-pointer" id={`rating-star-btn-${star}`}>
                        <Star className={`w-5 h-5 ${star <= rating ? 'text-amber-500 fill-current' : 'text-stone-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="reviewer-comment" className="text-xs font-bold text-stone-800">Comentário descritivo:</label>
                  <textarea id="reviewer-comment" placeholder="Nos conte o que achou da crosta do croissant ou da cremosidade do latte..." required rows={3} value={comment} onChange={(e) => setComment(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none" />
                </div>

                <button type="submit" className="px-6 py-3 bg-coffee-800 hover:bg-coffee-950 text-white font-medium rounded-full text-xs transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer" id="publish-testimonial-submit-btn">
                  Publicar Comentário
                </button>

                {message && (
                  <p className="text-emerald-700 text-xs font-bold font-mono pt-1">
                    ★ {message}
                  </p>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="testimonials-grid">
          {testimonials.map((review, idx) => (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} key={review.id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md border border-stone-150/40 hover:border-coffee-200/50 transition-all text-left flex flex-col justify-between" id={`testimonial-card-${review.id}`}>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex space-x-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-amber-500 fill-current' : 'text-stone-150'}`} />
                    ))}
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-600 font-semibold text-[10px] font-mono select-none">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Devoto Verificado</span>
                  </div>
                </div>

                <p className="text-xs text-stone-600 line-clamp-4 leading-relaxed font-sans italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-stone-105 pt-4 mt-6">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 bg-coffee-105 text-coffee-800 rounded-full flex items-center justify-center font-bold font-display text-sm">
                    {review.name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-stone-900 leading-tight">{review.name}</span>
                    <span className="block text-[10px] text-stone-400 font-mono mt-0.5">{review.date}</span>
                  </div>
                </div>

                {review.coffeeOrdered && (
                  <span className="text-[9px] bg-coffee-55 text-coffee-750 px-2 py-0.5 rounded-full font-mono font-medium max-w-[120px] truncate">
                    ☕ {review.coffeeOrdered}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onScrollTo }: any) {
  return (
    <footer className="bg-coffee-950 text-coffee-100 pt-16 pb-8 border-t border-coffee-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-coffee-900 pb-12">
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2.5">
              <div className="bg-coffee-600 p-2.5 rounded-full text-white shadow-md">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-tight">Grão Devoto</span>
            </div>
            <p className="text-xs text-coffee-300 font-light leading-relaxed max-w-sm">
              Um ambiente projetado para amantes do café espresso e grãos arábica selecionados. Venha nos visitar ou faça seu pedido online na nossa plataforma confortável e ágil.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-coffee-900 hover:bg-coffee-800 flex items-center justify-center text-coffee-300 hover:text-white transition-colors border border-coffee-800" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-coffee-900 hover:bg-coffee-800 flex items-center justify-center text-coffee-300 hover:text-white transition-colors border border-coffee-800" aria-label="Github Hub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-display font-semibold text-white tracking-wider uppercase text-xs">Menu Rápido</h4>
            <div className="flex flex-col space-y-2 text-xs">
              {[
                { label: 'Início', target: 'hero' },
                { label: 'Cardápio Completo', target: 'menu' },
                { label: 'Ache Seu Café', target: 'quiz' },
                { label: 'Voz dos Clientes', target: 'testimonials' },
              ].map((link) => (
                <button key={link.target} onClick={() => onScrollTo(link.target)} className="text-coffee-300 hover:text-white transition-colors text-left font-medium cursor-pointer" id={`footer-shortcut-${link.target}`}>
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-display font-semibold text-white tracking-wider uppercase text-xs">Nossa Cafeteria</h4>
            <div className="space-y-3 text-xs text-coffee-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-coffee-505 shrink-0 mt-0.5" />
                <span>Rua dos Baristas, 102 - Savassi, Belo Horizonte - MG</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-coffee-505 shrink-0" />
                <span>Segunda a Domingo: 08:00 às 21:00</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-coffee-550 shrink-0" />
                <span>(31) 98765-4321 - Ligamos para você</span>
              </div>
            </div>
          </div>
        </div>

        <div id="how-it-works" className="py-8 text-left">
          <h4 className="font-display font-bold text-sm tracking-widest text-white uppercase mb-5">Como funciona o Pedido Online:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-coffee-300">
            <div className="space-y-1">
              <div className="font-bold text-white text-sm">1. Escolha e Personalize 🥐</div>
              <p className="font-light">Navegue pelas fotos, mude os tamanhos ou tire a lactose do leite.</p>
            </div>
            <div className="space-y-1">
              <div className="font-bold text-white text-sm">2. Defina a Mesa ou Retire 🛋️</div>
              <p className="font-light">Informe o número da sua mesa no local ou pegue no balcão express.</p>
            </div>
            <div className="space-y-1">
              <div className="font-bold text-white text-sm">3. Acompanhe na Timeline ⏱️</div>
              <p className="font-light">Veja os tempos exatos enquanto o barista vaporiza seu leite.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-coffee-900/60 mt-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-coffee-400 gap-4">
          <p>© 2026 Grão Devoto Cafeteria. Todos os direitos reservados.</p>
          <div className="flex items-center space-x-1 select-none">
            <span>Desenvolvido com</span>
            <Heart className="w-3 h-3 text-red-650 fill-current animate-pulse" />
            <span>e café fresquinho.</span>
          </div>
          <button onClick={() => onScrollTo('hero')} className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer" id="back-to-top-btn">
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ======= App (inlined) ======= */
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

  useEffect(() => { localStorage.setItem('grao_devoto_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { if (activeOrder) localStorage.setItem('grao_devoto_active_order', JSON.stringify(activeOrder)); else localStorage.removeItem('grao_devoto_active_order'); }, [activeOrder]);
  useEffect(() => { localStorage.setItem('grao_devoto_testimonials', JSON.stringify(testimonials)); }, [testimonials]);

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
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); setActiveSection(sectionId); }
  };

  const handleAddToCart = (item: MenuItem, quantity: number, size?: CoffeeSize, milk?: MilkOption, extras?: string[], notes?: string) => {
    const extrasKey = extras ? [...extras].sort().join('-') : '';
    const cartId = `${item.id}-${size || ''}-${milk || ''}-${extrasKey}-${notes || ''}`;
    setCart((prev) => {
      const already = prev.find(p => p.cartId === cartId);
      if (already) return prev.map(p => p.cartId === cartId ? { ...p, quantity: p.quantity + quantity } : p);
      return [...prev, { cartId, menuItem: item, quantity, size, milk, extras: extras || [], notes }];
    });
  };

  const handleUpdateQuantity = (cartId: string, quantity: number) => setCart(prev => prev.map(i => i.cartId === cartId ? { ...i, quantity } : i));
  const handleRemoveItem = (cartId: string) => setCart(prev => prev.filter(i => i.cartId !== cartId));
  const handleClearCart = () => setCart([]);
  const handlePlaceOrder = (order: Order) => { setActiveOrder(order); setCart([]); };
  const handleClearOrder = () => setActiveOrder(null);
  const handleAddFeedback = (newFeedback: Feedback) => setTestimonials(prev => [newFeedback, ...prev]);

  return (
    <div className="bg-coffee-50 min-h-screen text-stone-800 flex flex-col justify-between" id="app-root-layout">
      <Navbar cart={cart} onOpenCart={() => setIsCartOpen(true)} onScrollTo={handleScrollToSection} activeSection={activeSection} />
      <main className="flex-grow">
        <Hero onExploreMenu={() => handleScrollToSection('menu')} onTakeQuiz={() => handleScrollToSection('quiz')} />
        <MenuSection onAddToCart={handleAddToCart} />
        <CoffeeQuiz onAddToCart={handleAddToCart} onOpenCart={() => setIsCartOpen(true)} />
        <TestimonialsSection testimonials={testimonials} onAddFeedback={handleAddFeedback} />
      </main>
      <Footer onScrollTo={handleScrollToSection} />
      <OrderProgress activeOrder={activeOrder} onClearOrder={handleClearOrder} onAddFeedback={handleAddFeedback} />
    </div>
  );
}
