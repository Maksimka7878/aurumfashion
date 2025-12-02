import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ViewState } from '../types';

interface CategoryGridProps {
  onNavigate: (view: ViewState) => void;
}

const CATEGORIES = [
  { 
    id: 'women', 
    name: 'WOMEN', 
    view: 'WOMEN' as ViewState,
    image: 'https://images.unsplash.com/photo-1548454873-ba168e5e896f?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 'men', 
    name: 'MEN', 
    view: 'MEN' as ViewState,
    image: 'https://images.unsplash.com/photo-1482961674540-0b018b68cd94?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 'objects', 
    name: 'OBJECTS', 
    view: 'OBJECTS' as ViewState,
    image: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=1000&auto=format&fit=crop' 
  },
];

const CategoryGrid: React.FC<CategoryGridProps> = ({ onNavigate }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="w-full bg-brand-black border-b border-white/20">
      <div className="flex flex-col md:flex-row h-auto md:h-screen w-full">
        {CATEGORIES.map((cat, index) => (
          <div 
            key={cat.id}
            className={`
              relative group flex-1 h-[80vh] md:h-full border-b md:border-b-0 md:border-r border-white/10 overflow-hidden cursor-none pointer-events-auto
              ${index === CATEGORIES.length - 1 ? 'md:border-r-0' : ''}
            `}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onNavigate(cat.view)}
          >
            {/* Background Image - Reveal on Hover for ALL categories */}
            <div className="absolute inset-0 z-0 bg-brand-black transition-all duration-700 ease-out">
               <img 
                 src={cat.image} 
                 alt={cat.name}
                 className={`
                    w-full h-full object-cover transition-all duration-700 ease-out
                    ${hovered === cat.id ? 'opacity-100 scale-105 grayscale-0' : 'opacity-0 scale-100 grayscale'} 
                 `}
               />
               <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${hovered === cat.id ? 'opacity-100' : 'opacity-0'}`} />
            </div>

            {/* Content Container */}
            <div className="relative z-20 h-full flex flex-col justify-between p-6 md:p-8 pointer-events-none">
              
              {/* Top: Number */}
              <div className="flex justify-between items-start mix-blend-difference text-white border-t border-white/30 pt-4">
                <span className="font-mono text-xl md:text-2xl tracking-widest">0{index + 1}</span>
                <span className="font-mono text-xs text-white/50 uppercase">[ Explore ]</span>
              </div>

              {/* Bottom: Massive Outlined Title */}
              <div className="mt-auto">
                 <h2 
                   className="text-[18vw] md:text-[12vw] leading-[0.8] font-black tracking-tighter text-transparent transition-all duration-500 italic uppercase"
                   style={{ 
                       WebkitTextStroke: hovered === cat.id ? '0px' : '2px white',
                       color: hovered === cat.id ? 'white' : 'transparent',
                   }}
                 >
                   {cat.name}
                 </h2>
              </div>
            </div>
            
            {/* Hover Icon */}
             <div className={`absolute top-10 right-10 z-30 transition-all duration-500 ${hovered === cat.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="bg-brand-red p-4 rounded-full text-black">
                    <ArrowUpRight size={32} />
                </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;