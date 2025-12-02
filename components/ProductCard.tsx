import React, { useRef, useState } from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onOpenDetails }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    // Rotate Y corresponds to X axis movement, Rotate X corresponds to Y axis movement (inverted)
    setRotate({ x: yPct * -10, y: xPct * 10 }); 
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={cardRef}
      className="group relative w-full border-t border-white/20 py-8 md:py-16 hover:bg-white/5 transition-colors duration-500 cursor-none perspective-1000"
      onClick={() => onOpenDetails(product)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
    >
      <div 
         className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 px-2 transition-transform duration-200 ease-out"
         style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}
      >
        
        {/* Index/Cat */}
        <div className="w-full md:w-1/6 pointer-events-none">
           <span className="text-xs font-mono text-gray-500 group-hover:text-brand-red transition-colors">
            [{product.category}]
           </span>
        </div>

        {/* Name - Huge on hover */}
        <div className="w-full md:w-3/6 relative pointer-events-none">
          <h3 className="text-3xl md:text-5xl font-serif text-white group-hover:italic transition-all duration-300">
            {product.name}
          </h3>
          {/* Floating Image Reveal with stronger parallax */}
          <div 
            className="hidden md:block absolute top-1/2 left-full w-[300px] h-[400px] -translate-y-1/2 ml-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
            style={{ 
              transform: `translateZ(50px) translateX(${rotate.y * 2}px) translateY(${rotate.x * 2}px)` 
            }}
          >
            <img src={product.image} alt="" className="w-full h-full object-cover grayscale contrast-125 shadow-2xl" />
          </div>
        </div>

        {/* Price & Action */}
        <div className="w-full md:w-2/6 flex justify-between md:justify-end items-center gap-8">
           <span className="font-mono text-sm text-gray-400 pointer-events-none">{product.price.toLocaleString('ru-RU')} RUB</span>
           
           <button 
             onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
             className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-black transition-all duration-300 z-30"
           >
             <Plus size={20} />
           </button>
        </div>
      </div>
      
      {/* Mobile Image */}
      <div className="md:hidden mt-6 w-full aspect-[4/5] overflow-hidden grayscale">
         <img src={product.image} alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default ProductCard;