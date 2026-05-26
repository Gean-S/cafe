import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, RefreshCw, ShoppingCart, HelpCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface CoffeeQuizProps {
  onAddToCart: (item: MenuItem, quantity: number) => void;
  onOpenCart: () => void;
}

export default function CoffeeQuiz({ onAddToCart, onOpenCart }: CoffeeQuizProps) {
  const [step, setStep] = useState<number>(0); // 0: Start, 1: Temp, 2: Milk, 3: Flavor, 4: Result
  const [answers, setAnswers] = useState({
    temperature: '', // 'hot' | 'cold'
    milk: '', // 'yes' | 'no'
    flavor: '', // 'sweet' | 'intense' | 'savory'
  });
  const [recommended, setRecommended] = useState<MenuItem | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  const startQuiz = () => {
    setStep(1);
    setIsAdded(false);
  };

  const handleAnswer = (key: string, value: string) => {
    const updatedAnswers = { ...answers, [key]: value };
    setAnswers(updatedAnswers);

    if (key === 'temperature') {
      setStep(2);
    } else if (key === 'milk') {
      setStep(3);
    } else if (key === 'flavor') {
      calculateRecommendation(updatedAnswers);
      setStep(4);
    }
  };

  const calculateRecommendation = (finalAnswers: typeof answers) => {
    let matches = [...MENU_ITEMS];

    // Filter by temperature
    if (finalAnswers.temperature === 'hot') {
      matches = matches.filter(item => item.tags.includes('Quente'));
    } else {
      matches = matches.filter(item => item.tags.includes('Gelado'));
    }

    // Filter by Milk
    if (finalAnswers.milk === 'yes') {
      matches = matches.filter(item => item.customization.hasMilk || item.tags.includes('Cremoso'));
    } else {
      matches = matches.filter(item => !item.customization.hasMilk);
    }

    // Filter by flavor profiles
    if (finalAnswers.flavor === 'sweet') {
      matches = matches.filter(item => item.tags.includes('Doce') || item.category === 'doces');
    } else if (finalAnswers.flavor === 'intense') {
      matches = matches.filter(item => item.tags.includes('Intenso') || item.category === 'espressos');
    } else if (finalAnswers.flavor === 'savory') {
      matches = matches.filter(item => item.category === 'salgados');
    }

    // Fallback if no exact match is found
    if (matches.length === 0) {
      // Find closest or pick a universal favorite: Latte Floquinho de Neve for warm, Iced Caramel Macchiato for cold
      const fallbackId = finalAnswers.temperature === 'hot' ? '3' : '5';
      const fallbackItem = MENU_ITEMS.find(item => item.id === fallbackId);
      setRecommended(fallbackItem || MENU_ITEMS[0]);
    } else {
      // Pick the highest rated matching item
      matches.sort((a, b) => b.rating - a.rating);
      setRecommended(matches[0]);
    }
  };

  const resetQuiz = () => {
    setAnswers({ temperature: '', milk: '', flavor: '' });
    setRecommended(null);
    setStep(1);
    setIsAdded(false);
  };

  const handleAddRecommended = () => {
    if (recommended) {
      onAddToCart(recommended, 1);
      setIsAdded(true);
      setTimeout(() => {
        onOpenCart();
      }, 800);
    }
  };

  return (
    <section id="quiz" className="py-20 bg-coffee-100/50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold text-coffee-600 uppercase tracking-widest block mb-2 font-mono">Simulador Interativo</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-coffee-950">Ache Seu Café Ideal</h2>
          <p className="mt-3 text-stone-600 max-w-lg mx-auto">
            Responda 3 perguntinhas simples e nosso barista virtual irá programar a combinação perfeita para o seu humor!
          </p>
        </div>

        {/* Quiz Layout Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-coffee-200/60 max-w-2xl mx-auto overflow-hidden relative min-h-[350px] flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            {/* Step 0: Welcome Screen */}
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
                id="quiz-welcome"
              >
                <div className="w-16 h-16 bg-coffee-105 rounded-full flex items-center justify-center mx-auto text-coffee-600 shadow-inner">
                  <HelpCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-coffee-900">Como está o seu dia hoje?</h3>
                  <p className="text-stone-600 font-light text-sm sm:text-base">
                    Vamos decifrar suas preferências para sugerir a melhor pedida do nosso cardápio de cafés e salgados.
                  </p>
                </div>
                <button
                  onClick={startQuiz}
                  className="px-8 py-3.5 bg-coffee-700 hover:bg-coffee-800 text-white rounded-full font-medium transition-all shadow-md inline-flex items-center space-x-2 hover:scale-105 active:scale-95 cursor-pointer"
                  id="start-quiz-btn"
                >
                  <span>Iniciar Barista Virtual</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Step 1: Temperature Preference */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6 w-full"
                id="quiz-step-1"
              >
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 1 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Como deseja que seja a temperatura da sua bebida?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => handleAnswer('temperature', 'hot')}
                    className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer"
                    id="quiz-temp-hot-btn"
                  >
                    <span className="block text-3xl mb-3">🔥</span>
                    <span className="block font-bold text-coffee-900 text-base">Quente & Confortante</span>
                    <span className="block text-xs text-stone-500 mt-1">Ótimo para dias frios ou momentos de foco total.</span>
                  </button>
                  <button
                    onClick={() => handleAnswer('temperature', 'cold')}
                    className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer"
                    id="quiz-temp-cold-btn"
                  >
                    <span className="block text-3xl mb-3">❄️</span>
                    <span className="block font-bold text-coffee-900 text-base">Gelado & Refrescante</span>
                    <span className="block text-xs text-stone-500 mt-1">Super refrescante, ativa o ânimo com leveza.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Milk Preference */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6 w-full"
                id="quiz-step-2"
              >
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 2 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Você gosta de leite na sua combinação de café?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={() => handleAnswer('milk', 'yes')}
                    className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer"
                    id="quiz-milk-yes-btn"
                  >
                    <span className="block text-3xl mb-3">🥛</span>
                    <span className="block font-bold text-coffee-900 text-base">Sim, adoro cremosidade</span>
                    <span className="block text-xs text-stone-500 mt-1">Latte, Cappuccinos e bebidas bem aveludadas de leite.</span>
                  </button>
                  <button
                    onClick={() => handleAnswer('milk', 'no')}
                    className="p-6 rounded-2xl border-2 border-stone-100 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group scale-100 active:scale-98 cursor-pointer"
                    id="quiz-milk-no-btn"
                  >
                    <span className="block text-3xl mb-3">☕</span>
                    <span className="block font-bold text-coffee-900 text-base font-sans">Café puro e marcante</span>
                    <span className="block text-xs text-stone-500 mt-1">Gosto de sentir as notas ácidas e amargas reais do espresso.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Flavor Preference */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6 w-full"
                id="quiz-step-3"
              >
                <div className="text-xs font-mono text-coffee-500 uppercase tracking-widest">Pergunta 3 de 3</div>
                <h3 className="text-xl sm:text-2xl font-bold text-coffee-950">Qual o seu perfil de sabor preferido para acompanhar?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <button
                    onClick={() => handleAnswer('flavor', 'sweet')}
                    className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer"
                    id="quiz-flavor-sweet-btn"
                  >
                    <span className="block text-2xl mb-2">🍯</span>
                    <span className="block font-bold text-coffee-900 text-sm">Doce & Caldas</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Caramelo, chocolate belga, doces deliciosos.</span>
                  </button>
                  <button
                    onClick={() => handleAnswer('flavor', 'intense')}
                    className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer"
                    id="quiz-flavor-intense-btn"
                  >
                    <span className="block text-2xl mb-2">⚡</span>
                    <span className="block font-bold text-coffee-900 text-sm font-sans">Força & Intensidade</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Notas fortes, clássicos marcantes de excelente origem.</span>
                  </button>
                  <button
                    onClick={() => handleAnswer('flavor', 'savory')}
                    className="p-5 rounded-xl border border-stone-105 hover:border-coffee-500 bg-stone-50/50 hover:bg-coffee-50 text-left transition-all group cursor-pointer"
                    id="quiz-flavor-savory-btn"
                  >
                    <span className="block text-2xl mb-2">🥐</span>
                    <span className="block font-bold text-coffee-900 text-sm">Salgado & Lanche</span>
                    <span className="block text-[11px] text-stone-500 mt-1">Não quero café, quero um belo e quentinho salgado.</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Results Screen */}
            {step === 4 && recommended && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
                id="quiz-results"
              >
                <div className="inline-flex items-center space-x-1 bg-amber-100 text-amber-850 px-3 py-1 rounded-full text-xs font-semibold font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Combinação Encontrada!</span>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 bg-coffee-50/50 p-4 rounded-2xl border border-coffee-200/50 text-left">
                  {/* Recommended Item Image */}
                  <img
                    src={recommended.image}
                    alt={recommended.name}
                    className="w-full md:w-40 h-32 object-cover rounded-xl shadow-md border border-coffee-250/20"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Recommended Item Info */}
                  <div className="space-y-2 flex-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-coffee-600 block">{recommended.categoryLabel}</span>
                    <h4 className="text-xl font-bold text-coffee-900 font-display">{recommended.name}</h4>
                    <p className="text-xs text-stone-600 line-clamp-2 md:line-clamp-3 leading-relaxed">{recommended.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-lg font-extrabold text-coffee-800">
                        {recommended.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                      <span className="text-xs bg-white text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 font-medium">
                        ★ {recommended.rating} ({recommended.reviewsCount} avaliações)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                  <button
                    onClick={handleAddRecommended}
                    disabled={isAdded}
                    className={`px-8 py-3.5 rounded-full font-medium transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer ${
                      isAdded 
                        ? 'bg-green-600 text-white' 
                        : 'bg-coffee-700 hover:bg-coffee-800 text-white hover:scale-105 active:scale-95'
                    }`}
                    id="add-recommended-to-cart-btn"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{isAdded ? 'No Carrinho! ☕' : 'Pedir Esta Combinação'}</span>
                  </button>

                  <button
                    onClick={resetQuiz}
                    className="px-6 py-3.5 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-800 rounded-full font-medium transition-all flex items-center justify-center space-x-1 hover:scale-105 active:scale-95 cursor-pointer"
                    id="restart-quiz-btn"
                  >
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
