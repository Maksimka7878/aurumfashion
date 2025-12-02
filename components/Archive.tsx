import React, { useState, useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { ArrowUpRight, Plus } from 'lucide-react';

interface ArchiveProps {
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

const Archive: React.FC<ArchiveProps> = ({ onAddToCart, onOpenDetails }) => {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  
  // Motion values for smooth cursor following
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for "lag" effect (makes it feel heavy/expensive)
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Offset the image so the cursor is in the center/top-left
    mouseX.set(e.clientX - 150); // 150 is half of w-72 (approx 300px)
    mouseY.set(e.clientY - 200); // 200 is half of h-96
  };

  return (
    <section 
        className="relative py-20 md:py-32 bg-brand-black z-20 overflow-hidden"
        onMouseMove={handleMouseMove}
    >
      <div className="container mx-auto px-4 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 border-b border-white/20 pb-8 reveal-on-scroll">
          <h2 className="text-6xl md:text-8xl font-black font-sans tracking-tighter text-transparent stroke-text" style={{ WebkitTextStroke: '1px white' }}>
            ARCHIVE
          </h2>
          <div className="flex items-center gap-4 mb-2">
             <span className="font-mono text-brand-red text-sm animate-pulse">/// INDEX_VIEW</span>
             <span className="font-mono text-gray-500 text-sm">[{PRODUCTS.length} ITEMS]</span>
          </div>
        </div>

        {/* List */}
        <div className="flex flex-col">
          {PRODUCTS.map((product, index) => (
            <div 
              key={product.id}
              onMouseEnter={() => setActiveProduct(product)}
              onMouseLeave={() => setActiveProduct(null)}
              onClick={() => onOpenDetails(product)}
              className="group relative border-b border-white/10 py-8 md:py-12 flex flex-col md:flex-row items-baseline justify-between transition-colors duration-300 hover:bg-white/5 cursor-none"
            >
              {/* Index & ID */}
              <div className="w-full md:w-1/6 font-mono text-xs text-gray-500 mb-2 md:mb-0 group-hover:text-brand-red transition-colors">
                 <span>{String(index + 1).padStart(2, '0')}</span>
                 <span className="mx-2">//</span>
                 <span>{product.id.toUpperCase()}</span>
              </div>

              {/* Name */}
              <div className="w-full md:w-3/6 relative overflow-hidden">
                <h3 className="text-4xl md:text-6xl font-serif text-white transition-transform duration-500 group-hover:translate-x-4 md:group-hover:translate-x-12 group-hover:italic">
                  {product.name}
                </h3>
              </div>

              {/* Category */}
              <div className="w-full md:w-1/6 font-mono text-xs uppercase text-gray-400 hidden md:block group-hover:text-white transition-colors text-right pr-12">
                [{product.category}]
              </div>

              {/* Price & Action */}
              <div className="w-full md:w-1/6 flex items-center justify-between md:justify-end gap-8 mt-4 md:mt-0">
                <span className="font-mono text-lg text-white">{product.price.toLocaleString('ru-RU')} ₽</span>
                
                <button 
                    onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-black transition-all duration-300 transform group-hover:scale-110"
                >
                    <Plus size={16} />
                </button>
              </div>

              {/* Mobile Only Image Reveal (Standard Accordion style for mobile) */}
              <div className="md:hidden h-0 overflow-hidden group-hover:h-64 transition-all duration-500 w-full mt-4">
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Image Cursor (Desktop Only) */}
      <motion.div
        className="hidden md:block fixed top-0 left-0 w-[350px] h-[450px] pointer-events-none z-50 overflow-hidden bg-brand-black border border-white/20 shadow-2xl"
        style={{
          x: springX,
          y: springY,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
            opacity: activeProduct ? 1 : 0, 
            scale: activeProduct ? 1 : 0.8,
            rotate: activeProduct ? -5 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        {activeProduct && (
          <>
            <img 
                src={activeProduct.image} 
                alt="preview" 
                className="w-full h-full object-cover grayscale contrast-125"
            />
            {/* Overlay Info on Image */}
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <div className="font-mono text-xs text-brand-red mb-1">VIEW_DETAILS</div>
                <div className="font-serif text-xl text-white">{activeProduct.name}</div>
            </div>
          </>
        )}
      </motion.div>
    </section>
  );
};

export default Archive;