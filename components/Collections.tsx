import React from 'react';
import { ArrowRight } from 'lucide-react';

const COLLECTIONS = [
  { 
    id: 1, 
    name: 'SUMMER 25', 
    theme: 'THE MUD SHOW', 
    date: 'OCT 2024',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 2, 
    name: 'WINTER 24', 
    theme: 'SNOW STORM', 
    date: 'MAR 2024',
    image: 'https://images.unsplash.com/photo-1485230946086-1d99d529c7ad?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    name: 'COUTURE', 
    theme: 'ARMOR', 
    date: 'JULY 2024',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    name: 'RESORT', 
    theme: 'OFFICE CORE', 
    date: 'DEC 2024',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    name: 'SKIWEAR', 
    theme: 'TECHNICAL', 
    date: 'JAN 2025',
    image: 'https://images.unsplash.com/photo-1551583899-d3f6258ec7c9?q=80&w=1000&auto=format&fit=crop' 
  },
];

const Collections: React.FC = () => {
  return (
    <section className="py-12 md:py-24 border-b border-white/10 overflow-hidden bg-brand-black relative z-10">
      <div className="container mx-auto px-6 mb-8 md:mb-12 flex items-end justify-between">
         <div className="flex flex-col">
            <span className="font-mono text-brand-red text-xs mb-2 animate-pulse">/// SEASONS</span>
            <h2 className="text-4xl md:text-6xl font-black text-transparent stroke-text leading-none" style={{ WebkitTextStroke: '1px white' }}>
              COLLECTIONS
            </h2>
         </div>
         <a href="#" className="hidden md:flex items-center gap-2 text-xs font-mono uppercase hover:text-brand-red transition-colors group">
            View Archive <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
         </a>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto gap-1 px-6 pb-12 no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing">
        {COLLECTIONS.map((col, i) => (
          <div 
            key={col.id} 
            className="min-w-[85vw] md:min-w-[35vw] h-[60vh] md:h-[70vh] relative group snap-center border border-white/10 bg-brand-black overflow-hidden"
          >
             {/* Image */}
             <div className="absolute inset-0 overflow-hidden">
                <img 
                  src={col.image} 
                  alt={col.name} 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[0.8s] cubic-bezier(0.25, 0.46, 0.45, 0.94)" 
                />
             </div>
             
             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>

             {/* Content */}
             <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col items-start transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="flex items-center gap-4 mb-2 overflow-hidden">
                   <span className="font-mono text-white/60 text-xs border border-white/20 px-2 py-1 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                     {col.date}
                   </span>
                   <span className="font-mono text-brand-red text-xs uppercase transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                     [{col.theme}]
                   </span>
                </div>
                
                <h3 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mix-blend-screen glitch-text" data-text={col.name}>
                  {col.name}
                </h3>
             </div>

             {/* Hover Number */}
             <span className="absolute top-4 right-4 font-mono text-6xl text-transparent stroke-text opacity-0 group-hover:opacity-20 transition-all duration-500 group-hover:rotate-12" style={{ WebkitTextStroke: '2px white' }}>
                0{i + 1}
             </span>

             {/* Action Button (Visible on hover) */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-24 h-24 rounded-full border border-white backdrop-blur-md flex items-center justify-center">
                   <span className="font-mono text-xs text-white uppercase tracking-widest">View</span>
                </div>
             </div>
          </div>
        ))}
        
        {/* "See All" End Card */}
        <div className="min-w-[20vw] h-[60vh] md:h-[70vh] flex items-center justify-center snap-center border-l border-white/10 group cursor-pointer hover:bg-white/5 transition-colors">
            <div className="rotate-90 md:rotate-0 flex items-center gap-4">
               <span className="font-mono text-sm uppercase tracking-[0.5em] text-white group-hover:text-brand-red transition-colors">See All</span>
               <ArrowRight className="text-white group-hover:translate-x-2 transition-transform" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Collections;