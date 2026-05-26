import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Filter, X, Heart, Plus, MessageSquare, Coffee, Check } from 'lucide-react';
import { MenuItem, CoffeeSize, MilkOption } from '../types';
import { MENU_ITEMS, EXTRAS_OPTIONS } from '../data';

interface MenuSectionProps {
  onAddToCart: (
    item: MenuItem, 
    quantity: number, 
    size?: CoffeeSize, 
    milk?: MilkOption, 
    extras?: string[], 
    notes?: string
  ) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Customization Modal State
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<CoffeeSize>('M');
  const [selectedMilk, setSelectedMilk] = useState<MilkOption>('Integral');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [customNotes, setCustomNotes] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showConfirmationToast, setShowConfirmationToast] = useState<string | null>(null);

  // Favorites state for interactive hearts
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
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Filter Menu Items
  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || item.tags.includes(selectedTag);
    return matchesCategory && matchesSearch && matchesTag;
  });

  // Calculate customized price
  const calculateModalPrice = () => {
    if (!customizingItem) return 0;
    let price = customizingItem.price;

    if (customizingItem.customization.hasSizes) {
      if (selectedSize === 'M') price += 2.50;
      if (selectedSize === 'G') price += 4.50;
    }

    if (customizingItem.customization.hasMilk) {
      if (selectedMilk === 'Leite de Aveia' || selectedMilk === 'Leite de Amêndoas') {
        price += 3.50;
      } else if (selectedMilk === 'Zero Lactose') {
        price += 1.50;
      }
    }

    selectedExtras.forEach(extraName => {
      const extraObj = EXTRAS_OPTIONS.find(e => e.name === extraName);
      if (extraObj) price += extraObj.price;
    });

    return price * quantity;
  };

  const handleOpenCustomize = (item: MenuItem) => {
    setCustomizingItem(item);
    // Presets resetting
    setSelectedSize('M');
    setSelectedMilk(item.customization.hasMilk ? 'Integral' : 'Nenhum');
    setSelectedExtras([]);
    setCustomNotes('');
    setQuantity(1);
  };

  const handleToggleExtra = (extraName: string) => {
    setSelectedExtras(prev => 
      prev.includes(extraName) 
        ? prev.filter(name => name !== extraName) 
        : [...prev, extraName]
    );
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;

    onAddToCart(
      customizingItem,
      quantity,
      customizingItem.customization.hasSizes ? selectedSize : undefined,
      customizingItem.customization.hasMilk ? selectedMilk : undefined,
      selectedExtras,
      customNotes.trim() || undefined
    );

    const itemName = customizingItem.name;
    setCustomizingItem(null);

    // Trigger confirmation toast
    setShowConfirmationToast(itemName);
    setTimeout(() => {
      setShowConfirmationToast(null);
    }, 3000);
  };

  return (
    <section id="menu" className="py-20 bg-stone-50 text-stone-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-1.5 font-mono">Grãos Selecionados</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Cardápio do Grão Devoto</h2>
          <p className="mt-3 text-stone-605">
            Explore nossa culinária e cafés pensados nos mínimos detalhes. Personalize o seu leite, tamanho do café e ingredientes como preferir!
          </p>
        </div>

        {/* Filters and Utilities Bar */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-md border border-stone-200/50 mb-10 space-y-5">
          {/* Category Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 scrollbar-hide -mx-2 px-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedTag(null); // Clear tag filter
                }}
                className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-medium transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-coffee-900 text-white shadow-lg'
                    : 'bg-stone-100/70 hover:bg-stone-200/80 text-stone-700'
                }`}
                id={`cat-tab-${cat.id}`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-2 border-t border-stone-100">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <span className="absolute inset-y-0 left-4 flex items-center text-stone-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Busque por cappuccino, bolo, pão de queijo..."
                value={searchQuery}
                aria-label="Procurar no cardápio"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-transparent text-sm transition-all"
                id="menu-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-4 flex items-center text-stone-450 hover:text-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Tags Toggle filters */}
            <div className="md:col-span-6 flex items-center space-x-1.5 overflow-x-auto py-1 scrollbar-hide justify-start md:justify-end">
              <span className="text-xs font-mono text-stone-400 mr-1 shrink-0 flex items-center space-x-1">
                <Filter className="w-3 h-3" />
                <span>Tags:</span>
              </span>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(prev => prev === tag ? null : tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all border shrink-0 ${
                    selectedTag === tag
                      ? 'bg-amber-100 text-amber-850 border-amber-300 shadow-sm'
                      : 'bg-white hover:bg-stone-50 text-stone-600 border-stone-200'
                  }`}
                  id={`tag-filter-${tag}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          id="menu-items-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isFavorite = favorites.includes(item.id);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  onClick={() => handleOpenCustomize(item)}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-150/40 hover:border-coffee-200 transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                  id={`menu-item-card-${item.id}`}
                >
                  {/* Card Image banner */}
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Glowing linear overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {/* Exclusivity Tag on Image */}
                    {item.tags.includes('Exclusivo') && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-coffee-950 font-bold px-2.5 py-0.5 rounded-full text-[10px] tracking-wide uppercase font-sans shadow-md flex items-center space-x-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>Exclusivo</span>
                      </div>
                    )}

                    {/* Heart button */}
                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      className={`absolute top-3 right-3 p-2 rounded-full transition-all border ${
                        isFavorite 
                          ? 'bg-red-50 text-red-550 border-red-200' 
                          : 'bg-black/20 hover:bg-black/30 text-white border-white/20'
                      }`}
                      id={`fav-btn-${item.id}`}
                      aria-label="Favoritar"
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick Rating Badge */}
                    <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs text-white border border-white/10">
                      <span className="text-amber-450">★</span>
                      <span className="font-semibold">{item.rating}</span>
                      <span className="text-stone-300 text-[10px]">({item.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Card Content details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-medium text-coffee-600 block uppercase tracking-wider">
                        {item.categoryLabel}
                      </span>
                      <h3 className="font-display font-bold text-lg text-stone-900 group-hover:text-coffee-700 transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed h-[36px]">
                        {item.description}
                      </p>

                      {/* Item Tag Badges */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                              tag === 'Vegano' 
                                ? 'bg-green-50 text-green-700 border border-green-200/50' 
                                : tag === 'Sem Glúten' 
                                ? 'bg-amber-50 text-amber-800 border border-amber-200/50' 
                                : 'bg-stone-100 text-stone-605'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-4 border-t border-stone-105/80 mt-4">
                      <div>
                        <span className="block text-[9px] font-mono uppercase text-stone-400">Preço Base</span>
                        <span className="text-lg font-extrabold text-stone-900 font-sans">
                          {item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>

                      {/* Big Click to customize badge */}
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

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-200 max-w-md mx-auto"
            id="empty-menu-state"
          >
            <div className="text-4xl mb-3">☕</div>
            <h4 className="text-lg font-bold text-coffee-950">Nenhum café ou acompanhamento encontrado</h4>
            <p className="text-sm text-stone-500 mt-1 px-4">
              Tente reajustar filtros ou limpar termos de busca para conferir os favoritos do barista.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setSelectedTag(null);
              }}
              className="mt-4 px-4 py-2 bg-coffee-800 hover:bg-coffee-900 text-white text-xs font-semibold rounded-full"
            >
              Exibir Cardápio Completo
            </button>
          </motion.div>
        )}

      </div>

      {/* 🧾 SECTION MULTI-OPTION CUSTOMIZATION ITEM MODAL */}
      <AnimatePresence>
        {customizingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              id="customize-modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl relative w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
              id="customize-modal-box"
            >
              {/* Close Button */}
              <button
                onClick={() => setCustomizingItem(null)}
                className="absolute top-4 right-4 z-10 bg-black/40 hover:bg-black/60 text-white rounded-full p-1.5 transition-colors cursor-pointer"
                id="close-customize-modal-btn"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Body (Scrollable part) */}
              <div className="overflow-y-auto flex-1 p-6 space-y-6">
                
                {/* Product introduction banner */}
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <img
                    src={customizingItem.image}
                    alt={customizingItem.name}
                    className="w-full sm:w-44 h-36 object-cover rounded-2xl shadow-md border border-stone-205/30 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1.5 text-left">
                    <span className="text-[10px] font-mono text-coffee-600 uppercase tracking-widest block font-bold">
                      {customizingItem.categoryLabel}
                    </span>
                    <h3 className="text-2xl font-bold text-coffee-950 font-display">
                      {customizingItem.name}
                    </h3>
                    <p className="text-sm text-stone-605">
                      {customizingItem.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {customizingItem.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-stone-105 text-stone-650 px-2 py-0.5 rounded-full font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* --- Options Configurations --- */}
                <div className="space-y-5 border-t border-stone-100 pt-5 text-left">
                  
                  {/* Option 1: Sizes (for coffees) */}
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
                          <button
                            key={opt.id}
                            onClick={() => setSelectedSize(opt.id as CoffeeSize)}
                            className={`p-3 rounded-xl border transition-all text-center cursor-pointer ${
                              selectedSize === opt.id
                                ? 'bg-coffee-50 border-coffee-600 shadow-sm relative'
                                : 'bg-white hover:bg-stone-50 border-stone-200'
                            }`}
                            id={`size-choice-btn-${opt.id}`}
                          >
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

                  {/* Option 2: Type of Milk (for beverages that have milk) */}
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
                          <button
                            key={milk.name}
                            onClick={() => setSelectedMilk(milk.name as MilkOption)}
                            className={`p-2.5 rounded-xl border transition-all text-left flex justify-between items-center cursor-pointer ${
                              selectedMilk === milk.name
                                ? 'bg-coffee-50 border-coffee-600 font-medium'
                                : 'bg-white hover:bg-stone-50 border-stone-200'
                            }`}
                            id={`milk-choice-btn-${milk.name.replace(/\s+/g, '-')}`}
                          >
                            <span className="text-xs text-stone-850 font-sans">{milk.name}</span>
                            <span className="text-[10px] font-mono font-medium text-coffee-600">{milk.tag}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Option 3: Extras */}
                  {customizingItem.customization.hasExtras && (
                    <div className="space-y-2">
                      <span className="text-sm font-bold text-stone-900 block">Adicione Confeitos & Extras adicionais:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {EXTRAS_OPTIONS.map((extra) => {
                          const isSelected = selectedExtras.includes(extra.name);
                          return (
                            <button
                              key={extra.id}
                              onClick={() => handleToggleExtra(extra.name)}
                              className={`p-3 rounded-xl border transition-all text-left flex justify-between items-center cursor-pointer ${
                                isSelected
                                  ? 'bg-coffee-50 border-coffee-600 font-medium'
                                  : 'bg-white hover:bg-stone-50 border-stone-250/60'
                              }`}
                              id={`extra-choice-btn-${extra.id}`}
                            >
                              <div className="flex items-center space-x-2">
                                <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                                  isSelected ? 'bg-coffee-700 border-coffee-700 text-white' : 'border-stone-300 bg-white'
                                }`}>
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

                  {/* Option 4: Observations notes to barista */}
                  <div className="space-y-2">
                    <label htmlFor="modal-custom-notes" className="text-sm font-bold text-stone-900 flex items-center space-x-1">
                      <MessageSquare className="w-4 h-4 text-stone-400" />
                      <span>Nota especial para o Barista:</span>
                    </label>
                    <textarea
                      id="modal-custom-notes"
                      placeholder="Ex: Sem açúcar, bem quente, chantilly separado, etc..."
                      rows={2}
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      className="w-full border border-stone-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-coffee-500 focus:outline-none focus:border-transparent bg-stone-50 text-stone-800 transition-all"
                    />
                  </div>

                </div>

              </div>

              {/* Modal Footer (Controls and Total add) */}
              <div className="bg-stone-55 border-t border-stone-100 p-5 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                
                {/* Quantity adjuster */}
                <div className="flex items-center space-x-3 bg-stone-100/80 p-1.5 rounded-2xl border border-stone-200">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="w-8 h-8 rounded-xl bg-white hover:bg-stone-200 flex items-center justify-center font-bold text-sm shadow-sm transition-all focus:outline-none cursor-pointer"
                    id="quantity-dec-btn"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-stone-800 px-2 font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="w-8 h-8 rounded-xl bg-white hover:bg-stone-200 flex items-center justify-center font-bold text-sm shadow-sm transition-all focus:outline-none cursor-pointer"
                    id="quantity-inc-btn"
                  >
                    +
                  </button>
                </div>

                {/* Confirm pricing summary */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="text-left">
                    <span className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest">Preço Total</span>
                    <span className="text-xl font-extrabold text-coffee-800">
                      {calculateModalPrice().toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>

                  <button
                    onClick={handleConfirmAddToCart}
                    className="px-6 py-3.5 bg-coffee-700 hover:bg-coffee-850 text-white font-medium rounded-full transition-all flex items-center space-x-2 shadow-md hover:scale-105 active:scale-95 shrink-0 cursor-pointer text-sm"
                    id="confirm-add-to-cart-btn"
                  >
                    <Coffee className="w-4.5 h-4.5" />
                    <span>Confirmar no Carrinho</span>
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🚀 CONFIRMATION FLOAT NOTIFICATION TOAST */}
      <AnimatePresence>
        {showConfirmationToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-coffee-950 border border-coffee-800 px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-3 backdrop-blur-md"
            id="menu-confirmation-toast"
          >
            <div className="w-7 h-7 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              ✔
            </div>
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
