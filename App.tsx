import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Preloader from './components/Preloader';
import MenuOverlay from './components/MenuOverlay';
import Home from './components/Home';
import CategoryPage from './components/CategoryPage';
import CollectionsPage from './components/CollectionsPage';
import Archive from './components/Archive';
import { Product, CartItem, ViewState } from './types';
import { PRODUCTS } from './constants';
import { X, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Custom Cursor State
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Load Cart from LocalStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('aurum_cart_v1');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Cart load error", e);
      }
    }
  }, []);

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('aurum_cart_v1', JSON.stringify(cartItems));
  }, [cartItems]);

  // Intersection Observer for animations
  useEffect(() => {
    if (loading) return; 

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [loading, currentView]); // Re-run when view changes

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).tagName === 'A' || (e.target as HTMLElement).closest('.cursor-hover') || (e.target as HTMLElement).closest('.group') || (e.target as HTMLElement).closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setIsMenuOpen(false); // Close menu if open
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const toggleCart = () => {
    if (!isCartOpen) setIsMenuOpen(false);
    setIsCartOpen(!isCartOpen);
  }

  const toggleMenu = () => {
    if (!isMenuOpen) setIsCartOpen(false);
    setIsMenuOpen(!isMenuOpen);
  }

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return <Home onNavigate={setCurrentView} onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} />;
      case 'WOMEN':
        return <CategoryPage category="WOMEN" products={PRODUCTS.filter(p => p.department === 'WOMEN' || p.department === 'UNISEX')} onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} />;
      case 'MEN':
        return <CategoryPage category="MEN" products={PRODUCTS.filter(p => p.department === 'MEN' || p.department === 'UNISEX')} onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} />;
      case 'OBJECTS':
        return <CategoryPage category="OBJECTS" products={PRODUCTS.filter(p => p.department === 'OBJECTS')} onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} />;
      case 'COLLECTIONS':
        return <CollectionsPage />;
      case 'ARCHIVE':
        return <div className="pt-24 min-h-screen bg-brand-black"><Archive onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} /></div>;
      default:
        return <Home onNavigate={setCurrentView} onAddToCart={handleAddToCart} onOpenDetails={setSelectedProduct} />;
    }
  };

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-red selection:text-white overflow-x-hidden animate-in fade-in duration-1000">
          {/* Noise Overlay */}
          <div className="noise-overlay" />
          
          {/* Custom Cursor */}
          <div 
            className={`custom-cursor hidden md:block ${isHovering ? 'hovered' : ''}`}
            style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
          />

          <Navbar 
            cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
            onOpenCart={toggleCart}
            onToggleMenu={toggleMenu}
            onNavigate={(view) => {
              setCurrentView(view);
              setIsMenuOpen(false);
              setIsCartOpen(false);
            }}
          />

          <MenuOverlay 
            isOpen={isMenuOpen} 
            onClose={() => setIsMenuOpen(false)} 
            onNavigate={setCurrentView}
          />

          <div className="page-enter-active">
             {renderContent()}
          </div>

          {/* Running Line Footer Pre */}
          <div className="bg-brand-red py-4 overflow-hidden border-t border-brand-black">
            <div className="animate-marquee-reverse whitespace-nowrap text-black font-black text-2xl uppercase tracking-widest">
                <span>Free Worldwide Shipping +++ Limited Edition Drops +++ Virtual Fitting Room +++ Free Worldwide Shipping +++ Limited Edition Drops +++ Virtual Fitting Room</span>
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-brand-black border-t border-white/10 py-24 reveal-on-scroll">
            <div className="container mx-auto px-6 flex flex-col items-center justify-center text-center space-y-8">
              <h4 
                className="text-[15vw] font-black leading-none text-white/5 tracking-tighter select-none hover:text-white/20 transition-colors duration-500 cursor-pointer"
                onClick={() => { setCurrentView('HOME'); window.scrollTo(0,0); }}
              >
                AURUM
              </h4>
              
              <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-xs font-mono uppercase tracking-widest text-gray-500">
                <a href="#" className="hover:text-brand-red transition-colors">[Instagram]</a>
                <a href="#" className="hover:text-brand-red transition-colors">[Telegram]</a>
                <a href="#" className="hover:text-brand-red transition-colors">[Legal]</a>
                <a href="#" className="hover:text-brand-red transition-colors">[Careers]</a>
                <a href="#" className="hover:text-brand-red transition-colors">[Stores]</a>
              </div>
              <p className="text-[10px] text-gray-700 font-mono">© 2025 AURUM CORP. NO RIGHTS RESERVED.</p>
            </div>
          </footer>

          {/* Drawers */}
          <CartDrawer 
            isOpen={isCartOpen} 
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />

          {/* Product Detail Modal (Overlay) */}
          {selectedProduct && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center p-0 md:p-12">
              <div className="absolute inset-0 bg-brand-black/95 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
              
              <div className="relative w-full h-full max-w-7xl bg-brand-black border border-white/10 flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-500">
                <button 
                  className="absolute top-6 right-6 z-20 text-white hover:text-brand-red bg-black/50 p-2 rounded-full backdrop-blur-md transition-colors"
                  onClick={() => setSelectedProduct(null)}
                >
                  <X size={32} />
                </button>
                
                <div className="w-full md:w-3/5 h-1/2 md:h-full relative overflow-hidden group cursor-none">
                  <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-110 transition-transform duration-[2s]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-50"></div>
                </div>
                
                <div className="w-full md:w-2/5 p-8 md:p-16 flex flex-col justify-between bg-brand-black text-white">
                  <div>
                    <span className="font-mono text-brand-red text-xs uppercase tracking-widest block mb-4">/// {selectedProduct.category}</span>
                    <h2 className="font-serif text-5xl md:text-6xl mb-6 leading-none glitch-text" data-text={selectedProduct.name}>{selectedProduct.name}</h2>
                    <div className="text-3xl font-light mb-8 font-mono">{selectedProduct.price.toLocaleString('ru-RU')} ₽</div>
                    
                    <p className="text-gray-400 font-light leading-relaxed text-lg border-l-2 border-white/20 pl-6">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div className="space-y-4 mt-8 md:mt-0">
                    <button 
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full bg-white text-black h-16 uppercase tracking-widest hover:bg-brand-red hover:text-white transition-colors flex items-center justify-center gap-4 text-sm font-bold group"
                    >
                      <span className="group-hover:translate-x-2 transition-transform">Add to Cart</span>
                      <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform"/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default App;