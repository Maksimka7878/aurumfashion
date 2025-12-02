import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { ViewState } from '../types';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewState) => void;
}

const MENU_ITEMS = [
  { label: 'WOMEN', view: 'WOMEN', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1000&auto=format&fit=crop' },
  { label: 'MEN', view: 'MEN', image: 'https://images.unsplash.com/photo-1610384104075-e05c8cf200c3?q=80&w=1000&auto=format&fit=crop' },
  { label: 'OBJECTS', view: 'OBJECTS', image: 'https://images.unsplash.com/photo-1618423691176-4d7a86f7b92f?q=80&w=1000&auto=format&fit=crop' },
  { label: 'COLLECTIONS', view: 'COLLECTIONS', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop' },
  { label: 'ARCHIVE', view: 'ARCHIVE', image: 'https://images.unsplash.com/photo-1485230946086-1d99d529c7ad?q=80&w=1000&auto=format&fit=crop' },
];

const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose, onNavigate }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleNavigate = (view: string) => {
    onNavigate(view as ViewState);
    onClose();
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-brand-black transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="relative h-full w-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 md:p-12 border-b border-white/10">
           <span className="font-mono text-xs text-brand-red animate-pulse">/// SYSTEM_NAV</span>
           <button onClick={onClose} className="text-white hover:text-brand-red transition-colors group flex items-center gap-2">
             <span className="hidden md:inline font-mono text-xs uppercase tracking-widest group-hover:line-through">Close</span>
             <X size={32} strokeWidth={1} />
           </button>
        </div>

        {/* Content */}
        <div className="flex-grow flex flex-col md:flex-row">
           
           {/* Links Area */}
           <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center space-y-2 relative z-20">
              {MENU_ITEMS.map((item, index) => (
                <div 
                  key={index}
                  className="group relative overflow-hidden cursor-none pointer-events-auto"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => handleNavigate(item.view)}
                >
                  <button className="block text-5xl md:text-8xl font-black text-transparent stroke-text hover:text-white transition-colors duration-300 uppercase italic tracking-tighter" style={{ WebkitTextStroke: '1px white' }}>
                    {item.label}
                  </button>
                  <div className="h-[1px] w-full bg-brand-red transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out mt-2" />
                </div>
              ))}
           </div>

           {/* Image Reveal Area */}
           <div className="hidden md:block w-1/2 relative border-l border-white/10 overflow-hidden bg-white/5">
              {MENU_ITEMS.map((item, index) => (
                 <div 
                   key={index}
                   className={`absolute inset-0 transition-opacity duration-500 ${hoveredIndex === index ? 'opacity-100' : 'opacity-0'}`}
                 >
                    <img src={item.image} alt={item.label} className="w-full h-full object-cover grayscale contrast-125 scale-105" />
                    <div className="absolute inset-0 bg-black/20" />
                    
                    <div className="absolute bottom-12 left-12">
                       <p className="font-mono text-xs text-white uppercase tracking-widest mb-2">[ CATEGORY 0{index+1} ]</p>
                       <p className="font-serif text-4xl text-white italic">{item.label} COLLECTION</p>
                    </div>
                 </div>
              ))}
              
              {/* Default State */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${hoveredIndex === null ? 'opacity-100' : 'opacity-0'}`}>
                 <div className="text-center">
                    <div className="text-[10vw] font-black text-white/5 leading-none select-none">AURUM</div>
                    <div className="font-mono text-xs text-gray-500 mt-4">SELECT_DESTINATION</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Footer */}
        <div className="p-6 md:p-12 border-t border-white/10 flex justify-between items-end text-gray-500 font-mono text-xs uppercase">
           <div className="flex flex-col gap-1">
              <a href="#" className="hover:text-white">Account</a>
              <a href="#" className="hover:text-white">Search</a>
           </div>
           <div className="text-right">
              <p>Aurum Studios © 2025</p>
              <p>Paris / Tokyo / New York</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MenuOverlay;