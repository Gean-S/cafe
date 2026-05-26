import { motion } from 'framer-motion';
import { Coffee, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onTakeQuiz: () => void;
}

export default function Hero({ onExploreMenu, onTakeQuiz }: HeroProps) {
  // Configured steam lines
  const steamLines = [
    { delay: 0.2, duration: 4, x: '25%' },
    { delay: 1.0, duration: 3.5, x: '45%' },
    { delay: 0.6, duration: 4.5, x: '65%' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-br from-coffee-950 via-coffee-900 to-coffee-950 text-white flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Noise & Blur */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-overlay">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-coffee-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600 rounded-full filter blur-3xl animate-pulse" />
      </div>

      {/* Floating beans decor overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Bean 1 */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [12, -15, 12],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[20%] left-[8%] text-coffee-600 opacity-60 text-2xl"
        >
          ☕
        </motion.div>
        {/* Bean 2 */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[25%] left-[15%] text-coffee-700 opacity-40 text-xl"
        >
          🫘
        </motion.div>
        {/* Bean 3 */}
        <motion.div
          animate={{
            y: [0, -35, 0],
            rotate: [-20, 20, -20],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[30%] right-[10%] text-coffee-800 opacity-50 text-3xl"
        >
          🫘
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-coffee-850/60 border border-coffee-700/60 rounded-full px-4 py-1.5 text-xs text-coffee-300 font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              <span>Cafés Especiais com Extração Perfeita</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display leading-[1.1]"
              >
                O aroma de <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-coffee-300 via-amber-400 to-coffee-400">
                  momentos inesquecíveis
                </span> <br />
                servido em cada xícara.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-coffee-200 text-lg md:text-xl font-light leading-relaxed max-w-xl"
              >
                No <span className="text-white font-medium">Grão Devoto</span>, selecionamos os melhores grãos arábica e preparamos cada bebida de forma artesanal. Faça seu pedido online e retire quentinho ou aprecie na nossa mesa.
              </motion.p>
            </div>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-start"
            >
              <button
                onClick={onExploreMenu}
                className="px-8 py-4 bg-gradient-to-r from-coffee-500 to-coffee-600 hover:from-coffee-400 hover:to-coffee-500 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-coffee-500/20 flex items-center justify-center space-x-2 hover:scale-[1.03] active:scale-95 cursor-pointer text-base"
                id="hero-order-btn"
              >
                <Coffee className="w-5 h-5" />
                <span>Pedir Online Agora</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={onTakeQuiz}
                className="px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-white/30 text-white rounded-full font-medium transition-all flex items-center justify-center space-x-2 hover:scale-[1.03] active:scale-95 cursor-pointer text-base"
                id="hero-quiz-btn"
              >
                <span>Descobrir Meu Café Ideal</span>
              </button>
            </motion.div>

            {/* Micro Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="pt-6 border-t border-coffee-800/60 max-w-lg grid grid-cols-3 gap-4"
            >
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

          {/* Right Cup Render / Animation Column */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, type: 'spring' }}
              className="relative w-80 h-96 sm:w-96 sm:h-[450px] flex items-center justify-center"
            >
              {/* Outer decorative circular rings */}
              <div className="absolute inset-0 border border-coffee-800/40 rounded-full animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-10 border border-dashed border-coffee-705/30 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
              
              {/* Floating Coffee Cup Wrapper */}
              <motion.div
                animate={{
                  y: [-12, 12, -12],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative z-20 flex flex-col items-center"
              >
                {/* Steaming Lines Animation */}
                <div className="absolute top-[-90px] w-24 h-24 pointer-events-none flex justify-around">
                  {steamLines.map((line, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 70, scale: 0.8 }}
                      animate={{
                        opacity: [0, 0.7, 0.7, 0],
                        y: [40, 0, -50],
                        scale: [1, 1.2, 0.9],
                        x: [0, idx % 2 === 0 ? 10 : -10, idx % 2 === 0 ? -5 : 5],
                      }}
                      transition={{
                        duration: line.duration,
                        repeat: Infinity,
                        delay: line.delay,
                        ease: 'easeInOut',
                      }}
                      className="w-1 bg-gradient-to-t from-orange-300 to-transparent rounded-full opacity-60 filter blur-[1px]"
                      style={{ height: '55px', alignSelf: 'end' }}
                    />
                  ))}
                </div>

                {/* Real coffee cup custom visual representation */}
                <div className="w-56 h-48 relative">
                  {/* Cup Body */}
                  <div className="w-full h-full bg-gradient-to-b from-coffee-400 via-coffee-550 to-coffee-800 rounded-b-[70px] rounded-t-[10px] shadow-2xl relative border-t-8 border-coffee-200 overflow-hidden">
                    {/* Sleek Cafe Emblem on Cup */}
                    <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25 flex flex-col items-center">
                      <Coffee className="w-12 h-12 text-white" />
                      <span className="text-[9px] uppercase tracking-widest font-mono text-white mt-1">Devoto</span>
                    </div>

                    {/* Highlight glare */}
                    <div className="absolute top-0 right-4 w-6 h-full bg-white/10 skew-x-12" />
                  </div>

                  {/* Cup Handle */}
                  <div className="absolute top-[20%] right-[-32px] w-12 h-24 border-[14px] border-coffee-500 rounded-r-full shadow-lg" />

                  {/* Cup Shadow */}
                  <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-48 h-5 bg-black/40 rounded-full filter blur-md" />
                </div>
              </motion.div>

              {/* Tag Floating on the side */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute right-[5%] bottom-[20%] z-30 bg-coffee-950/90 border border-coffee-700/80 p-3.5 rounded-2xl shadow-xl flex items-center space-x-3 backdrop-blur-sm"
              >
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                <div className="text-left font-sans">
                  <span className="block text-[10px] text-coffee-450 uppercase font-mono tracking-wider">Serviço Online</span>
                  <span className="block text-xs font-semibold text-white">Pedidos bombando! 🔥</span>
                </div>
              </motion.div>

              {/* Another Floating bubble */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute left-[2%] top-[15%] z-30 bg-amber-500/95 p-3 rounded-2xl shadow-xl text-coffee-950 text-left"
              >
                <span className="block font-display font-bold text-sm leading-tight">Croissant Quentinho</span>
                <span className="block text-[10px] font-mono font-medium">Saindo às 15h 🥐</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Decorative Chevron */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={onExploreMenu}
          className="text-coffee-300 hover:text-white transition-colors cursor-pointer"
          id="hero-scroll-prompt-btn"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </div>
    </section>
  );
}
