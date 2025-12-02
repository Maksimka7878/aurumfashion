import React, { useState, useEffect, useRef } from 'react';
import { X, Minus, Plus, ArrowRight, Lock, ChevronLeft, CheckCircle, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem,
  onClearCart
}) => {
  const [view, setView] = useState<'CART' | 'CHECKOUT' | 'SUCCESS'>('CART');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processLogs, setProcessLogs] = useState<string[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    card: '',
    exp: '',
    cvc: ''
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Reset state when closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setView('CART');
        setIsProcessing(false);
        setProcessLogs([]);
        setFormData({ email: '', firstName: '', lastName: '', address: '', city: '', zip: '', card: '', exp: '', cvc: '' });
      }, 500);
    }
  }, [isOpen]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [processLogs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessLogs(['INIT_SECURE_CONNECTION...']);

    const steps = [
        { msg: 'ENCRYPTING_PAYLOAD...', delay: 800 },
        { msg: 'CONTACTING_BANK_NODE...', delay: 1500 },
        { msg: 'VERIFYING_CREDENTIALS...', delay: 2200 },
        { msg: 'CHECKING_BALANCE...', delay: 2800 },
        { msg: 'TRANSACTION_AUTHORIZED.', delay: 3500 },
        { msg: 'GENERATING_RECEIPT...', delay: 4000 },
    ];

    let currentStep = 0;

    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            setProcessLogs(prev => [...prev, step.msg]);
            currentStep++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                setIsProcessing(false);
                setView('SUCCESS');
                onClearCart();
            }, 500);
        }
    }, 800);
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-brand-black/80 backdrop-blur-md z-[60] transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#050505] border-l border-white/10 z-[70] shadow-2xl transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 md:p-8 flex justify-between items-center border-b border-white/10 bg-[#050505] z-10 shrink-0">
          <div className="flex items-center gap-4">
             {view === 'CHECKOUT' && (
               <button onClick={() => setView('CART')} className="text-gray-400 hover:text-white transition-colors">
                  <ChevronLeft size={20} />
               </button>
             )}
             <h2 className="font-mono text-xl text-white tracking-widest">
                {view === 'CART' && `CART [${cartItems.reduce((a,c) => a + c.quantity, 0)}]`}
                {view === 'CHECKOUT' && 'CHECKOUT'}
                {view === 'SUCCESS' && 'RECEIPT'}
             </h2>
             {view === 'CART' && cartItems.length > 0 && (
                 <button onClick={onClearCart} className="text-xs text-gray-500 hover:text-brand-red uppercase underline underline-offset-4 ml-2">
                    Clear
                 </button>
             )}
          </div>
          <button onClick={onClose} className="text-white hover:text-brand-red transition-colors p-2">
            <X size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto custom-scrollbar relative">
            
            {/* VIEW: CART */}
            {view === 'CART' && (
                <div className="p-8 space-y-8">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-gray-600 font-mono opacity-50 h-[60vh]">
                            <span className="text-4xl mb-4">∅</span>
                            <p className="tracking-widest">VOID_DETECTED</p>
                            <button 
                                onClick={onClose} 
                                className="mt-8 border border-white/20 px-6 py-2 text-xs uppercase hover:bg-white hover:text-black transition-colors"
                            >
                                Return to Shop
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4 group animate-in slide-in-from-right-8 duration-500">
                            <div className="w-24 h-32 bg-gray-900 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500 shrink-0 border border-white/5">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-grow flex flex-col justify-between py-1">
                            <div>
                                <div className="flex justify-between items-start gap-2">
                                <h3 className="font-serif text-lg text-white leading-tight">{item.name}</h3>
                                <button 
                                    onClick={() => onRemoveItem(item.id)}
                                    className="text-gray-600 hover:text-brand-red transition-colors"
                                >
                                    <X size={14} />
                                </button>
                                </div>
                                <p className="text-sm text-gray-400 mt-1 font-mono">{item.price.toLocaleString('ru-RU')} ₽</p>
                            </div>
                            
                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center border border-white/10">
                                    <button 
                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                    className="p-2 text-white hover:bg-white hover:text-black transition-colors disabled:opacity-30"
                                    disabled={item.quantity <= 1}
                                    >
                                    <Minus size={12} />
                                    </button>
                                    <span className="font-mono text-white w-8 text-center text-sm">{item.quantity}</span>
                                    <button 
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="p-2 text-white hover:bg-white hover:text-black transition-colors"
                                    >
                                    <Plus size={12} />
                                    </button>
                                </div>
                                <span className="text-xs font-mono text-gray-500">{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                            </div>
                            </div>
                        </div>
                        ))
                    )}
                </div>
            )}

            {/* VIEW: CHECKOUT FORM */}
            {view === 'CHECKOUT' && !isProcessing && (
                <form onSubmit={handlePayment} className="p-8 space-y-8 animate-in slide-in-from-right duration-500">
                    
                    {/* Shipping */}
                    <div className="space-y-4">
                        <h3 className="font-mono text-xs text-brand-red uppercase tracking-widest mb-4">/// Shipping_Details</h3>
                        
                        <div className="grid grid-cols-1 gap-4">
                            <input 
                                required 
                                name="email" 
                                type="email"
                                placeholder="EMAIL_ADDRESS" 
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                            />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <input 
                                required 
                                name="firstName" 
                                placeholder="FIRST_NAME" 
                                value={formData.firstName}
                                onChange={handleInputChange}
                                className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                            />
                            <input 
                                required 
                                name="lastName" 
                                placeholder="LAST_NAME" 
                                value={formData.lastName}
                                onChange={handleInputChange}
                                className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                            />
                        </div>

                        <input 
                            required 
                            name="address" 
                            placeholder="STREET_ADDRESS" 
                            value={formData.address}
                            onChange={handleInputChange}
                            className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                        />
                        
                        <div className="grid grid-cols-2 gap-4">
                            <input 
                                required 
                                name="city" 
                                placeholder="CITY" 
                                value={formData.city}
                                onChange={handleInputChange}
                                className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                            />
                            <input 
                                required 
                                name="zip" 
                                placeholder="ZIP_CODE" 
                                value={formData.zip}
                                onChange={handleInputChange}
                                className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="space-y-4 pt-4">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="font-mono text-xs text-brand-red uppercase tracking-widest">/// Payment_Method</h3>
                             <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase">
                                <Lock size={10} />
                                <span>Encrypted</span>
                             </div>
                        </div>

                        <div className="p-4 bg-white/5 border border-white/10 space-y-4">
                             <div className="relative">
                                <CreditCard className="absolute left-0 top-2.5 text-gray-500" size={16} />
                                <input 
                                    required 
                                    name="card" 
                                    placeholder="CARD_NUMBER" 
                                    maxLength={19}
                                    value={formData.card}
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/20 py-2 pl-8 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                                />
                             </div>
                             
                             <div className="grid grid-cols-2 gap-4">
                                <input 
                                    required 
                                    name="exp" 
                                    placeholder="MM/YY" 
                                    maxLength={5}
                                    value={formData.exp}
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                                />
                                <input 
                                    required 
                                    name="cvc" 
                                    placeholder="CVC" 
                                    maxLength={3}
                                    type="password"
                                    value={formData.cvc}
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-sm text-white placeholder:text-gray-600 focus:border-brand-red focus:outline-none transition-colors"
                                />
                             </div>
                        </div>
                    </div>
                    
                    {/* Spacer for button */}
                    <div className="h-20" />
                </form>
            )}

            {/* VIEW: PROCESSING TERMINAL */}
            {isProcessing && (
                <div className="absolute inset-0 bg-black z-20 p-8 flex flex-col font-mono text-xs text-brand-red">
                    <div className="mb-4 text-white uppercase tracking-widest">/// processing_transaction</div>
                    <div className="space-y-2">
                        {processLogs.map((log, i) => (
                            <div key={i} className="animate-in fade-in slide-in-from-left-2 duration-300">
                                <span className="text-gray-500 mr-2">{`>`}</span>
                                {log}
                            </div>
                        ))}
                    </div>
                    <div ref={logsEndRef} />
                    <div className="mt-4 animate-pulse">_</div>
                </div>
            )}

            {/* VIEW: SUCCESS RECEIPT */}
            {view === 'SUCCESS' && (
                <div className="p-8 h-full flex flex-col items-center justify-center animate-in zoom-in-95 duration-700">
                    <div className="w-16 h-16 rounded-full border border-brand-red text-brand-red flex items-center justify-center mb-6">
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="text-2xl font-serif italic text-white mb-2">Order Confirmed</h2>
                    <p className="font-mono text-xs text-gray-500 mb-8 uppercase tracking-widest">ID: #AUR-{Math.floor(Math.random() * 90000) + 10000}</p>
                    
                    <div className="w-full bg-white text-black p-6 font-mono text-xs leading-relaxed relative receipt-mask">
                         {/* Receipt jagged edge css would go here, simulated with simple bg */}
                         <div className="text-center border-b border-black/10 pb-4 mb-4">
                            <h3 className="font-black text-lg">AURUM CORP</h3>
                            <p>OFFICIAL RECEIPT</p>
                            <p>{new Date().toLocaleDateString()}</p>
                         </div>
                         <div className="space-y-2 mb-4">
                            <div className="flex justify-between">
                                <span>STATUS</span>
                                <span>PAID</span>
                            </div>
                            <div className="flex justify-between">
                                <span>CUSTOMER</span>
                                <span className="uppercase">{formData.lastName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>TOTAL</span>
                                <span>{total.toLocaleString('ru-RU')} RUB</span>
                            </div>
                         </div>
                         <div className="text-center pt-4 border-t border-black/10 text-[10px]">
                            <p>THANK YOU FOR YOUR PATRONAGE</p>
                            <p>NO REFUNDS ON DIGITAL GOODS</p>
                         </div>
                    </div>

                    <button 
                        onClick={() => {
                            setView('CART');
                            onClose();
                        }}
                        className="mt-8 text-xs font-mono text-gray-500 hover:text-white uppercase underline underline-offset-4"
                    >
                        Close Terminal
                    </button>
                </div>
            )}

        </div>

        {/* Footer Actions (Only for Cart and Checkout) */}
        {!isProcessing && view !== 'SUCCESS' && cartItems.length > 0 && (
          <div className="p-8 border-t border-white/10 bg-[#050505] z-10 shrink-0">
            <div className="flex justify-between items-center mb-6 text-white">
              <span className="font-mono uppercase text-sm text-gray-400">Total Estimate</span>
              <span className="text-3xl font-serif">{total.toLocaleString('ru-RU')} ₽</span>
            </div>
            
            {view === 'CART' ? (
                <button 
                    onClick={() => setView('CHECKOUT')}
                    className="w-full bg-white text-black h-14 font-mono uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                </button>
            ) : (
                <button 
                    onClick={handlePayment} // Trigger form submit logic externally or use form submit
                    // For layout simplicity, we rely on the form submit if inside, but since footer is outside, we use remote trigger or just button inside form.
                    // Actually, let's make this button submit the form via ID reference or just keep it simple.
                    // We will just put the button INSIDE the form in the view above for 'CHECKOUT' to handle validation correctly, 
                    // BUT for sticky footer design, we can use form='checkout-form' attribute.
                    // Let's attach the onClick to a ref trigger or just change the design slightly to put button in scroll area?
                    // No, sticky footer is better. Let's make the button submit the specific form.
                    // Simplest way in React without refs: use the form submit button inside the form, but hide it, and click it via ref.
                    // OR just move this button inside the form view for Checkout step.
                    // Let's do the latter for reliability.
                    className="hidden" // Hiding this external button in checkout view, rendering explicit button inside form
                >
                    Submit
                </button>
            )}

            {/* Render Checkout Button specifically here if we want sticky footer for checkout too, 
                but we need to trigger form validation. 
                Let's move the 'PAY' button inside the form area for Checkout view to keep it simple and valid.
            */}
            {view === 'CHECKOUT' && (
                 <button 
                    onClick={() => document.querySelector('form')?.requestSubmit()}
                    className="w-full bg-brand-red text-white h-14 font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                    <span>PAY {total.toLocaleString('ru-RU')}</span>
                    <Lock size={16} />
                </button>
            )}
            
            <p className="text-[10px] text-gray-600 text-center mt-4 font-mono uppercase">
                Secure encrypted transmission
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;