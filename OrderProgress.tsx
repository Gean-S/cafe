import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, CheckCircle, Clock, Heart, ArrowRight, User, Star, MapPin } from 'lucide-react';
import { Order, Feedback } from '../types';

interface OrderProgressProps {
  activeOrder: Order | null;
  onClearOrder: () => void;
  onAddFeedback: (feedback: Feedback) => void;
}

export default function OrderProgress({ activeOrder, onClearOrder, onAddFeedback }: OrderProgressProps) {
  const [status, setStatus] = useState<'recebido' | 'preparando' | 'pronto' | 'entregue'>('recebido');
  const [progressPercent, setProgressPercent] = useState<number>(15);
  const [countdown, setCountdown] = useState<number>(0);
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);

  // Review fields
  const [comment, setComment] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!activeOrder) return;
    
    setStatus('recebido');
    setProgressPercent(15);
    setCountdown(activeOrder.estimatedMinutes * 60);

    // Timeline simulator
    const stage1 = setTimeout(() => {
      setStatus('preparando');
      setProgressPercent(50);
    }, 10000); // 10s to grind beans

    const stage2 = setTimeout(() => {
      setStatus('pronto');
      setProgressPercent(100);
    }, 28000); // 28s to complete froth

    // Timer countdown
    const timer = setInterval(() => {
      setCountdown(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearTimeout(stage1);
      clearTimeout(stage2);
      clearInterval(timer);
    };
  }, [activeOrder]);

  if (!activeOrder) return null;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newFeedback: Feedback = {
      id: Math.random().toString(),
      name: activeOrder.customerName,
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      coffeeOrdered: activeOrder.items[0]?.menuItem.name || 'Café Especial'
    };

    onAddFeedback(newFeedback);
    setReviewSubmitted(true);
    setTimeout(() => {
      setShowReviewForm(false);
      onClearOrder(); // reset order visual tracker
    }, 2500);
  };

  const getStatusLabel = () => {
    if (status === 'recebido') return 'Pedido Recebido';
    if (status === 'preparando') return 'Na Maquininha! Molhando o café...';
    if (status === 'pronto') return activeOrder.orderType === 'mesa' ? 'Servido na Mesa! ☕' : 'Pronto para Retirada! 🎉';
    return 'Entregue';
  };

  const minutesRemaining = Math.floor(countdown / 60);
  const secondsRemaining = countdown % 60;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-coffee-950/70 backdrop-blur-md" />

        {/* Modal Monitor Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-lg w-full z-10 border border-coffee-200 text-left flex flex-col max-h-[90vh]"
          id="order-progress-tracker"
        >
          {/* Tracker Header banner */}
          <div className="bg-coffee-950 text-white p-6 space-y-1 relative overflow-hidden">
            {/* background circle decor */}
            <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-coffee-800 rounded-full opacity-20" />
            
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-widest text-coffee-300 uppercase">Acompanhamento de Preparo</span>
              <span className="bg-coffee-850 px-2.5 py-0.5 rounded text-xs font-mono font-bold text-amber-400">
                Ticket #{activeOrder.id}
              </span>
            </div>
            <h3 className="text-2xl font-bold font-display">Acompanhe Seu Pedido</h3>
            <p className="text-xs text-coffee-200">Preparamos tudo com carinho do grão à xícara em tempo real.</p>
          </div>

          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            {/* Status Live Notification Banner */}
            <div className="bg-coffee-50 p-4 rounded-2xl border border-coffee-200/50 flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-coffee-105 rounded-full flex items-center justify-center text-coffee-750">
                  <Coffee className={`w-6 h-6 ${status === 'preparando' ? 'animate-bounce' : ''}`} />
                </div>
                {status === 'preparando' && (
                  <span className="absolute top-0 right-0 w-3 h-3 bg-amber-500 rounded-full animate-ping" />
                )}
                {status === 'pronto' && (
                  <span className="absolute -top-1 -right-1 text-base text-emerald-600">✔</span>
                )}
              </div>
              <div className="flex-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Status Atual:</span>
                <span className="text-base font-extrabold text-coffee-900 leading-tight block">
                  {getStatusLabel()}
                </span>
              </div>
            </div>

            {/* Timer breakdown */}
            <div className="flex items-center justify-between text-stone-700 bg-stone-50 p-4 rounded-xl border">
              <span className="text-xs font-semibold flex items-center gap-1">
                <Clock className="w-4 h-4 text-coffee-600" />
                <span>Previsão de Espera:</span>
              </span>
              <span className="font-mono text-base font-bold text-stone-900">
                {countdown > 0 ? `${minutesRemaining}:${secondsRemaining < 10 ? '0' : ''}${secondsRemaining} min` : 'Quentinho! 😍'}
              </span>
            </div>

            {/* Simulated progress thermometer bar */}
            <div className="space-y-1.5 pt-1">
              <div className="h-2 w-full bg-stone-105 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-coffee-500 to-amber-500 rounded-full"
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                <span className={status === 'recebido' ? 'font-bold text-coffee-700' : ''}>1. Recebido</span>
                <span className={status === 'preparando' ? 'font-bold text-coffee-700' : ''}>2. Preparando</span>
                <span className={status === 'pronto' ? 'font-bold text-emerald-600' : ''}>3. Servido</span>
              </div>
            </div>

            {/* Table or Pickup Detail info */}
            <div className="bg-stone-50/50 rounded-2xl p-4 border text-left text-xs space-y-2">
              <div className="flex justify-between border-b pb-2">
                <span className="text-stone-400">Cliente:</span>
                <strong className="text-stone-800">{activeOrder.customerName}</strong>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-stone-400">Tipo de Entrega:</span>
                <strong className="text-stone-820 capitalize">{activeOrder.orderType === 'mesa' ? `Mesa n° ${activeOrder.tableNumber}` : 'Retirar no Balcão'}</strong>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-stone-400">Forma de Pagamento:</span>
                <strong className="text-stone-850 uppercase">{activeOrder.paymentMethod}</strong>
              </div>

              {/* Order items nested list */}
              <div className="pt-2">
                <span className="text-stone-400 tracking-wide font-medium block mb-1">Itens Adquiridos:</span>
                <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
                  {activeOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-stone-800 text-[11px] font-medium font-sans">
                      <span>• {item.menuItem.name} {item.size ? `(${item.size})` : ''} x{item.quantity}</span>
                      <span className="font-mono text-stone-500">R$ {(item.menuItem.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* --- FEEDBACK REVIEW POPUP AT THE END --- */}
            {status === 'pronto' && !reviewSubmitted && (
              <div className="border-t border-dashed border-stone-200 pt-5 space-y-4" id="tracker-review-trigger">
                {!showReviewForm ? (
                  <button
                    onClick={() => setShowReviewForm(true)}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-coffee-950 font-bold rounded-xl transition-all shadow-md inline-flex items-center justify-center space-x-1"
                    id="open-tracker-review-form-btn"
                  >
                    <Heart className="w-4.5 h-4.5 fill-current" />
                    <span>Inspecionar & Avaliar Nosso Café</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4 text-left border p-4 rounded-2xl bg-stone-55">
                    <h4 className="font-bold text-sm text-coffee-950">Gostou do seu Cappuccino / Lanche? Deixe sua nota:</h4>
                    
                    {/* Stars ratings */}
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="p-1 focus:outline-none cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${star <= rating ? 'text-amber-500 fill-current' : 'text-stone-300'}`} />
                        </button>
                      ))}
                    </div>

                    {/* text comment */}
                    <div className="space-y-1.5">
                      <label htmlFor="review-comment-textarea" className="text-xs font-semibold text-stone-700">Comentário opcional:</label>
                      <textarea
                        id="review-comment-textarea"
                        placeholder="Ex: Espuma de leite impecável! Pão de queijo servido bem quentinho..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                        rows={2}
                        className="w-full bg-white border rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-coffee-500 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-coffee-800 hover:bg-coffee-950 text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
                      id="submit-tracker-review-btn"
                    >
                      <span>Publicar Avaliação</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {reviewSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-2 text-emerald-700 font-bold text-xs"
              >
                ★ Sua avaliação foi publicada! Muito obrigado! ❤️
              </motion.div>
            )}

          </div>

          {/* Action to dismiss when finished */}
          <div className="p-4 bg-stone-50 border-t flex justify-end">
            <button
              onClick={onClearOrder}
              className="px-5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-705 text-xs font-semibold rounded-full cursor-pointer"
              id="tracker-dismiss-btn"
            >
              Fechar Visualização
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
