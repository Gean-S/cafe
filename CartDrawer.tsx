import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, ArrowLeft, Ticket, CheckCircle, CreditCard, Sparkles, MapPin, Coffee } from 'lucide-react';
import { CartItem, CoffeeSize, MilkOption, Order } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<number>(1); // 1: Cart, 2: Details/Checkout Form, 3: Pix QR state
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  // Form Fields
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<'mesa' | 'retirada'>('mesa');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [cashChangeDetail, setCashChangeDetail] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const subtotal = cart.reduce((acc, item) => {
    let price = item.menuItem.price;
    if (item.size === 'M') price += 2.50;
    if (item.size === 'G') price += 4.50;
    if (item.milk === 'Leite de Aveia' || item.milk === 'Leite de Amêndoas') price += 3.50;
    if (item.milk === 'Zero Lactose') price += 1.50;

    item.extras.forEach(extraName => {
      // extra pricing matches data.ts
      if (extraName.includes('Shot')) price += 4.50;
      else if (extraName.includes('Chantilly')) price += 3.00;
      else if (extraName.includes('Baunilha') || extraName.includes('Caramelo')) price += 3.50;
      else if (extraName.includes('Chocolate')) price += 4.00;
    });

    return acc + (price * item.quantity);
  }, 0);

  const discountAmount = subtotal * (discountPercent / 100);
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = () => {
    setCouponError(null);
    setCouponSuccess(null);
    const code = couponCode.trim().toUpperCase();

    if (code === 'CAFE15') {
      setDiscountPercent(15);
      setCouponSuccess('Cupom CAFE15 aplicado! 15% de desconto.');
    } else if (code === 'GRATA') {
      setDiscountPercent(10);
      setCouponSuccess('Cupom GRATA aplicado! 10% de desconto.');
    } else {
      setCouponError('Cupom inválido. Experimente "CAFE15" ou "GRATA"');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;

    if (orderType === 'mesa' && !tableNumber.trim()) {
      alert('Por favor, informe o número da mesa!');
      return;
    }

    if (paymentMethod === 'pix') {
      // Go to QR code phase
      setCheckoutStep(3);
    } else {
      processOrder();
    }
  };

  const processOrder = () => {
    setIsSubmitting(true);
    
    // Simulate barista receipt / order creation
    setTimeout(() => {
      const generatedOrder: Order = {
        id: Math.floor(1000 + Math.random() * 9000).toString(),
        items: [...cart],
        subtotal,
        discount: discountAmount,
        total,
        customerName: customerName.trim(),
        orderType,
        tableNumber: orderType === 'mesa' ? tableNumber.trim() : undefined,
        paymentMethod,
        status: 'recebido',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        estimatedMinutes: orderType === 'mesa' ? 8 : 12,
      };

      onPlaceOrder(generatedOrder);
      setIsSubmitting(false);
      onClose(); // close drawer
      
      // Reset State
      setCheckoutStep(1);
      setCustomerName('');
      setTableNumber('');
      setDiscountPercent(0);
      setCouponCode('');
      setCouponSuccess(null);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            id="cart-backdrop"
          />

          {/* Sliding Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full"
              id="cart-container-panel"
            >
              
              {/* Header */}
              <div className="px-6 py-5 bg-coffee-950 text-white flex items-center justify-between border-b border-coffee-900">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-coffee-300" />
                  <span className="font-display font-bold text-lg">Meu Pedido</span>
                </div>
                <button
                  onClick={onClose}
                  className="text-coffee-300 hover:text-white rounded-full p-1.5 hover:bg-white/10 transition-colors cursor-pointer"
                  id="close-cart-btn"
                  aria-label="Voltar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Layout Contents (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Cart has NO items state */}
                {cart.length === 0 ? (
                  <div className="text-center py-20 space-y-4" id="cart-empty-view">
                    <div className="text-5xl">🛍️</div>
                    <h3 className="font-display font-bold text-lg text-coffee-950">Seu carrinho está limpo</h3>
                    <p className="text-sm text-stone-550 max-w-xs mx-auto">
                      Inspecione o cardápio e selecione cappuccinos cremosos ou quitutes para rechear seu pedido.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-2 px-6 py-2.5 bg-coffee-700 hover:bg-coffee-800 text-white text-xs font-semibold rounded-full shadow-sm cursor-pointer"
                    >
                      Ver Cardápio
                    </button>
                  </div>
                ) : (
                  
                  /* STEP 1: Shopping Cart Review list */
                  checkoutStep === 1 ? (
                    <div className="space-y-4 text-left" id="cart-step-1-view">
                      <div className="flex justify-between items-center text-xs text-stone-400 uppercase tracking-widest font-mono border-b pb-2">
                        <span>Produtos</span>
                        <button
                          onClick={onClearCart}
                          className="text-red-550 hover:text-red-700 flex items-center space-x-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Esvaziar</span>
                        </button>
                      </div>

                      {/* Items list */}
                      <div className="space-y-4 divide-y divide-stone-100">
                        {cart.map((item) => {
                          const itemBasePrice = item.menuItem.price;
                          let calculatedPrice = itemBasePrice;
                          if (item.size === 'M') calculatedPrice += 2.50;
                          if (item.size === 'G') calculatedPrice += 4.50;
                          if (item.milk === 'Leite de Aveia' || item.milk === 'Leite de Amêndoas') calculatedPrice += 3.50;
                          if (item.milk === 'Zero Lactose') calculatedPrice += 1.50;

                          item.extras.forEach(extraName => {
                            if (extraName.includes('Shot')) calculatedPrice += 4.50;
                            else if (extraName.includes('Chantilly')) calculatedPrice += 3.00;
                            else if (extraName.includes('Baunilha') || extraName.includes('Caramelo')) calculatedPrice += 3.50;
                            else if (extraName.includes('Chocolate')) calculatedPrice += 4.00;
                          });

                          return (
                            <div key={item.cartId} className="flex gap-4 pt-4 first:pt-0">
                              <img
                                src={item.menuItem.image}
                                alt={item.menuItem.name}
                                className="w-16 h-16 object-cover rounded-xl shadow-inner border border-stone-150 shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <div className="flex-1 space-y-1">
                                <div className="flex justify-between items-start">
                                  <h4 className="font-bold text-sm text-stone-900 leading-tight">
                                    {item.menuItem.name}
                                  </h4>
                                  <button
                                    onClick={() => onRemoveItem(item.cartId)}
                                    className="text-stone-350 hover:text-red-650 p-0.5"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                {/* Custom Choices Details */}
                                <div className="text-[11px] text-stone-500 space-y-0.5">
                                  {item.size && (
                                    <span className="inline-block mr-2 bg-stone-105 px-1.5 py-0.5 rounded">
                                      Tam: <strong>{item.size}</strong>
                                    </span>
                                  )}
                                  {item.milk && item.milk !== 'Nenhum' && (
                                    <span className="inline-block mr-2 bg-stone-105 px-1.5 py-0.5 rounded">
                                      Leite: <strong>{item.milk}</strong>
                                    </span>
                                  )}
                                  {item.extras.length > 0 && (
                                    <p className="text-coffee-600 font-mono mt-0.5 leading-tight">
                                      + {item.extras.join(', ')}
                                    </p>
                                  )}
                                  {item.notes && (
                                    <p className="text-amber-700 italic mt-1 bg-amber-50 rounded px-2 py-0.5">
                                      " {item.notes} "
                                    </p>
                                  )}
                                </div>

                                {/* Adjust and sub-price row */}
                                <div className="flex justify-between items-center pt-1.5">
                                  <div className="flex items-center space-x-2 bg-stone-100 p-1 rounded-lg">
                                    <button
                                      onClick={() => onUpdateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                                      className="w-5 h-5 bg-white hover:bg-stone-200 rounded text-center text-xs font-bold shadow-xs cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs font-bold font-mono px-1 w-4 text-center">{item.quantity}</span>
                                    <button
                                      onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                                      className="w-5 h-5 bg-white hover:bg-stone-200 rounded text-center text-xs font-bold shadow-xs cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                  <span className="font-bold text-sm text-stone-800">
                                    {(calculatedPrice * item.quantity).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Coupon input code */}
                      <div className="pt-4 border-t border-stone-100 space-y-2">
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1.5">
                          <Ticket className="w-3.5 h-3.5 text-coffee-600" />
                          <span>Cupom de Desconto?</span>
                        </label>
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            placeholder="Ex: CAFE15 ou GRATA"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs flex-1 uppercase focus:ring-1 focus:ring-coffee-500 focus:outline-none focus:border-transparent font-semibold"
                            id="coupon-input"
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="bg-stone-850 hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-medium cursor-pointer"
                            id="apply-coupon-btn"
                          >
                            Aplicar
                          </button>
                        </div>
                        {couponError && <p className="text-[10px] text-red-600 font-mono">{couponError}</p>}
                        {couponSuccess && <p className="text-[10px] text-green-600 font-mono font-medium">{couponSuccess}</p>}
                      </div>
                    </div>
                  ) : checkoutStep === 2 ? (
                    
                    /* STEP 2: Custom details of user ordering */
                    <form onSubmit={handleCheckoutSubmit} className="space-y-5 text-left" id="cart-step-2-view">
                      <div className="flex items-center justify-between border-b pb-2 mb-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(1)}
                          className="text-stone-500 hover:text-stone-800 text-xs flex items-center space-x-1 font-medium cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Rever Carrinho</span>
                        </button>
                        <span className="text-xs font-mono text-stone-400">Dados do Pedido</span>
                      </div>

                      {/* Customer Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="customer-name-input" className="text-xs font-bold text-stone-800">Seu Nome Completinho:</label>
                        <input
                          id="customer-name-input"
                          type="text"
                          required
                          placeholder="Quem irá saborear esta maravilha?"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-coffee-500 focus:outline-none focus:border-transparent font-medium"
                        />
                      </div>

                      {/* Order Type Selector */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-800 block">Tipo do Pedido:</label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setOrderType('mesa');
                              setTableNumber('');
                            }}
                            className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                              orderType === 'mesa'
                                ? 'bg-coffee-50 border-coffee-600 font-bold text-coffee-950'
                                : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-605'
                            }`}
                          >
                            <span className="block text-lg">🛋️</span>
                            <span className="text-xs">Consumir na Mesa</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOrderType('retirada');
                              setTableNumber('');
                            }}
                            className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                              orderType === 'retirada'
                                ? 'bg-coffee-50 border-coffee-600 font-bold text-coffee-950'
                                : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-650'
                            }`}
                          >
                            <span className="block text-lg">🛍️</span>
                            <span className="text-xs">Retirar no Balcão</span>
                          </button>
                        </div>
                      </div>

                      {/* Conditionally reveal Table Number */}
                      {orderType === 'mesa' && (
                        <div className="space-y-1.5 bg-coffee-100/40 p-3.5 rounded-2xl border border-coffee-200/50">
                          <label htmlFor="table-number-input" className="text-xs font-bold text-coffee-900 flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 text-coffee-700" />
                            <span>Informe o número da sua Mesa (1 a 15):</span>
                          </label>
                          <input
                            id="table-number-input"
                            type="number"
                            required={orderType === 'mesa'}
                            min={1}
                            max={15}
                            placeholder="Mesa n°"
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            className="bg-white border border-coffee-200 rounded-xl px-3 py-2 text-xs w-28 text-center font-bold"
                          />
                        </div>
                      )}

                      {/* Payment Method Selector */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-800 block">Método de Pagamento:</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'pix', label: 'Pix ⚡' },
                            { id: 'cartao', label: 'Cartão 💳' },
                            { id: 'dinheiro', label: 'Dinheiro 💵' },
                          ].map(pay => (
                            <button
                              key={pay.id}
                              type="button"
                              onClick={() => {
                                setPaymentMethod(pay.id as any);
                                setCashChangeDetail('');
                              }}
                              className={`p-2.5 rounded-xl border transition-all cursor-pointer text-center ${
                                paymentMethod === pay.id
                                  ? 'bg-coffee-50 border-coffee-600 font-bold text-coffee-950'
                                  : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-600'
                              }`}
                            >
                              <span className="text-xs">{pay.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Cash Change Details */}
                      {paymentMethod === 'dinheiro' && (
                        <div className="space-y-1.5">
                          <label htmlFor="cash-change-input" className="text-xs font-medium text-stone-705">Precisa de troco para quanto?</label>
                          <input
                            id="cash-change-input"
                            type="text"
                            placeholder="Troco para R$ 50,00, etc..."
                            value={cashChangeDetail}
                            onChange={(e) => setCashChangeDetail(e.target.value)}
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs"
                          />
                        </div>
                      )}

                      {/* Submit button inside form since layout handles bottom */}
                      <div className="hidden">
                        <button type="submit" id="hidden-submit-trigger" />
                      </div>
                    </form>
                  ) : (
                    
                    /* STEP 3: PIX QR code processing simulation */
                    <div className="text-center py-4 space-y-6 text-left" id="cart-step-3-pix">
                      <div className="flex items-center justify-between border-b pb-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep(2)}
                          className="text-stone-500 hover:text-stone-800 text-xs flex items-center space-x-1 font-medium cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Voltar aos Dados</span>
                        </button>
                        <span className="text-xs font-mono text-stone-400">Pagamento Pix</span>
                      </div>

                      <div className="space-y-4 text-center">
                        <div className="inline-flex items-center space-x-1 bg-amber-100 text-amber-850 px-3 py-1 rounded-full text-[10px] font-semibold font-mono">
                          <Sparkles className="w-3 h-3 animate-pulse" />
                          <span>Escaneie e Pague</span>
                        </div>
                        
                        <p className="text-xs text-stone-600 leading-relaxed max-w-xs mx-auto">
                          Nosso Pix é instantâneo. Escaneie o QR Code abaixo com seu aplicativo de banco para faturar seu pedido.
                        </p>

                        {/* Beautiful QR Code simulation */}
                        <div className="mx-auto w-40 h-40 border-4 border-coffee-950 p-2 rounded-xl bg-white shadow-md relative">
                          <div className="w-full h-full bg-[radial-gradient(#291811_2.5px,transparent_2.5px)] [background-size:10px_10px] opacity-80" />
                          <div className="absolute inset-4 border-2 border-dashed border-red-500 rounded flex items-center justify-center bg-white/90">
                            <span className="text-xs font-mono font-bold text-coffee-900 flex flex-col items-center">
                              <Coffee className="w-6 h-6 animate-bounce text-coffee-600" />
                              <span>PIX GRÃO</span>
                            </span>
                          </div>
                        </div>

                        {/* Copy Paste Code */}
                        <div className="bg-stone-100 p-2 rounded-xl border border-stone-200 flex justify-between items-center text-xs">
                          <code className="text-[10px] font-mono select-all truncate max-w-[200px] text-stone-605 text-left">
                            00020126360014br.gov.bcb.pix0114graodevoto2026cafe950
                          </code>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText('00020126360014br.gov.bcb.pix0114graodevoto2026cafe950');
                              alert('Código Pix copiado com sucesso! 🎉');
                            }}
                            className="bg-coffee-700 text-white font-semibold text-[10px] px-2.5 py-1 rounded-md hover:bg-coffee-800 shrink-0"
                          >
                            Copiar
                          </button>
                        </div>

                        <div className="pt-4 border-t border-stone-100">
                          <button
                            onClick={processOrder}
                            disabled={isSubmitting}
                            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-md inline-flex items-center justify-center space-x-2"
                            id="confirm-pix-pay-btn"
                          >
                            <CheckCircle className="w-4.5 h-4.5" />
                            <span>Já Realizei o Pagamento!</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )

                )}

              </div>

              {/* Drawer Footer Summary & Checkout CTA */}
              {cart.length > 0 && (
                <div className="bg-stone-50 border-t border-stone-100 p-6 space-y-4">
                  {/* Calculation Breakdown Details */}
                  <div className="space-y-1.5 text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-mono text-stone-800">
                        {subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>

                    {discountPercent > 0 && (
                      <div className="flex justify-between text-green-600 font-medium">
                        <span>Desconto ({discountPercent}%):</span>
                        <span className="font-mono">
                          - {discountAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Serviço / Mesa:</span>
                      <span className="text-emerald-600 font-bold uppercase font-mono text-[10px]">Cortesia</span>
                    </div>

                    <div className="flex justify-between text-base font-extrabold text-stone-900 border-t border-stone-200/60 pt-2.5">
                      <span>Total:</span>
                      <span className="font-mono text-coffee-800">
                        {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </span>
                    </div>
                  </div>

                  {/* Operational Action Buttons */}
                  <div className="pt-2">
                    {checkoutStep === 1 ? (
                      <button
                        onClick={() => setCheckoutStep(2)}
                        className="w-full py-4 bg-coffee-800 hover:bg-coffee-900 text-white font-bold rounded-full transition-all flex items-center justify-center space-x-2 shadow-lg hover:scale-[1.02] active:scale-98 cursor-pointer text-sm"
                        id="proceed-checkout-step-btn"
                      >
                        <span>Avançar para Pedido</span>
                        <ArrowRight className="w-4.5 h-4.5" />
                      </button>
                    ) : checkoutStep === 2 ? (
                      <button
                        onClick={() => {
                          const form = document.getElementById('cart-container-panel')?.querySelector('form');
                          if (form) {
                            form.requestSubmit();
                          }
                        }}
                        disabled={!customerName.trim() || isSubmitting || (orderType === 'mesa' && !tableNumber.trim())}
                        className="w-full py-4 bg-coffee-700 hover:bg-coffee-800 text-white font-bold rounded-full transition-all flex items-center justify-center space-x-2 shadow-lg hover:scale-[1.02] active:scale-98 disabled:opacity-45 disabled:pointer-events-none cursor-pointer text-sm"
                        id="finalise-order-form-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Processando com o Barista...</span>
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-4.5 h-4.5" />
                            <span>Confirmar & Pagar {total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                          </>
                        )}
                      </button>
                    ) : null}
                  </div>
                </div>
              )}

            </motion.div>
          </div>

        </div>
      )}
    </AnimatePresence>
  );
}
