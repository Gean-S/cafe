import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquarePlus, MessageSquare, ShieldCheck } from 'lucide-react';
import { Feedback } from '../types';

interface TestimonialsSectionProps {
  testimonials: Feedback[];
  onAddFeedback: (feedback: Feedback) => void;
}

export default function TestimonialsSection({ testimonials, onAddFeedback }: TestimonialsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [coffeeOrdered, setCoffeeOrdered] = useState('Cappuccino Italiano');
  const [message, setMessage] = useState('');

  const coffeesOptions = [
    'Cappuccino Italiano',
    'Espresso Tradicional',
    'Latte Floquinho de Neve',
    'Cold Brew Cítrico',
    'Iced Caramel Macchiato',
    'Croissant Recheado',
    'Pão de Queijo Gourmet'
  ];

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

    // Reset Form fields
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
        
        {/* Header Title section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="text-left max-w-xl">
            <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-1 font-mono">Voz dos Devotos</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Quem caneca por aqui...</h2>
            <p className="mt-3 text-stone-605">
              Confira os comentários de clientes apaixonados que frequentam nosso salão ou pedem nossa curadoria online todos os dias.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-2 px-6 py-3 bg-coffee-800 hover:bg-coffee-900 border border-coffee-700/35 text-white rounded-full font-semibold transition-all shadow-md self-start md:self-auto cursor-pointer"
            id="toggle-write-review-btn"
          >
            <MessageSquarePlus className="w-5 h-5 animate-pulse" />
            <span>{showForm ? 'Fechar Avaliação' : 'Escrever Avaliação'}</span>
          </button>
        </div>

        {/* Dynamic testimonial Form insertion */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-coffee-200/50 max-w-2xl mx-auto mb-12 overflow-hidden"
              id="testimonial-submit-form"
            >
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <h3 className="text-xl font-bold text-coffee-950 font-display">Compartilhe sua experiência do barista</h3>
                <p className="text-xs text-stone-500">Isso ajuda novos clientes a descobrirem os nossos melhores quitutes.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="reviewer-name" className="text-xs font-bold text-stone-800">Seu Nome:</label>
                    <input
                      id="reviewer-name"
                      type="text"
                      required
                      placeholder="Ex: João da Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none focus:border-transparent font-medium"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reviewed-coffee" className="text-xs font-bold text-stone-800">Café / Produto Preferido:</label>
                    <select
                      id="reviewed-coffee"
                      value={coffeeOrdered}
                      onChange={(e) => setCoffeeOrdered(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none"
                    >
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
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5 focus:outline-none cursor-pointer"
                        id={`rating-star-btn-${star}`}
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? 'text-amber-500 fill-current' : 'text-stone-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="reviewer-comment" className="text-xs font-bold text-stone-800">Comentário descritivo:</label>
                  <textarea
                    id="reviewer-comment"
                    placeholder="Nos conte o que achou da crosta do croissant ou da cremosidade do latte..."
                    required
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-coffee-800 hover:bg-coffee-950 text-white font-medium rounded-full text-xs transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                  id="publish-testimonial-submit-btn"
                >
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

        {/* Testimonials Review Cards display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="testimonials-grid">
          {testimonials.map((review, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={review.id}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md border border-stone-150/40 hover:border-coffee-200/50 transition-all text-left flex flex-col justify-between"
              id={`testimonial-card-${review.id}`}
            >
              <div className="space-y-4">
                {/* Rating Stars and client verification */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'text-amber-500 fill-current' : 'text-stone-150'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center space-x-1 text-emerald-600 font-semibold text-[10px] font-mono select-none">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Devoto Verificado</span>
                  </div>
                </div>

                {/* Comment quote statement */}
                <p className="text-xs text-stone-600 line-clamp-4 leading-relaxed font-sans italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Bottom Client Card header info */}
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
