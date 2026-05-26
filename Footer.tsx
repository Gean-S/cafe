import { Coffee, Github, Instagram, Heart, ArrowUp, Send, Clock, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  return (
    <footer className="bg-coffee-950 text-coffee-100 pt-16 pb-8 border-t border-coffee-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Informative Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-coffee-900 pb-12">
          
          {/* Brand Introduction */}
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
            {/* Social handles links */}
            <div className="flex space-x-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-coffee-900 hover:bg-coffee-800 flex items-center justify-center text-coffee-300 hover:text-white transition-colors border border-coffee-800"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-coffee-900 hover:bg-coffee-800 flex items-center justify-center text-coffee-300 hover:text-white transition-colors border border-coffee-800"
                aria-label="Github Hub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Menu Links */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-display font-semibold text-white tracking-wider uppercase text-xs">Menu Rápido</h4>
            <div className="flex flex-col space-y-2 text-xs">
              {[
                { label: 'Início', target: 'hero' },
                { label: 'Cardápio Completo', target: 'menu' },
                { label: 'Ache Seu Café', target: 'quiz' },
                { label: 'Voz dos Clientes', target: 'testimonials' },
              ].map((link) => (
                <button
                  key={link.target}
                  onClick={() => onScrollTo(link.target)}
                  className="text-coffee-300 hover:text-white transition-colors text-left font-medium cursor-pointer"
                  id={`footer-shortcut-${link.target}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact and address block */}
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

        {/* Informative Step: How Online Order Works */}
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

        {/* Copyright and signature */}
        <div className="pt-8 border-t border-coffee-900/60 mt-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-coffee-400 gap-4">
          <p>© 2026 Grão Devoto Cafeteria. Todos os direitos reservados.</p>
          <div className="flex items-center space-x-1 select-none">
            <span>Desenvolvido com</span>
            <Heart className="w-3 h-3 text-red-650 fill-current animate-pulse" />
            <span>e café fresquinho.</span>
          </div>
          <button
            onClick={() => onScrollTo('hero')}
            className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer"
            id="back-to-top-btn"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
