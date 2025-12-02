import React, { useState } from 'react';
import { ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import Magnetic from './Magnetic';
import { ViewState } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onToggleMenu: () => void;
  onNavigate: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onToggleMenu, onNavigate }) => {
  const [isMuted, setIsMuted] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-6 md:px-12 flex justify-between items-start mix-blend-difference text-white pointer-events-none">
      
      {/* Left: Menu Trigger */}
      <div className="flex flex-col gap-4 pointer-events-auto">
        <Magnetic strength={20}>
            <button 
                className="group flex items-center gap-2 text-sm font-mono uppercase tracking-widest hover:text-brand-red transition-colors"
                onClick={onToggleMenu}
            >
                <div className="flex flex-col gap-1.5 w-6 group-hover:gap-2 transition-all">
                    <span className="w-full h-[1px] bg-current"></span>
                    <span className="w-2/3 h-[1px] bg-current group-hover:w-full transition-all"></span>
                    <span className="w-full h-[1px] bg-current"></span>
                </div>
                <span>Menu</span>
            </button>
        </Magnetic>
      </div>

      {/* Center: Logo */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-6 pointer-events-auto">
        <Magnetic strength={40}>
          <h1 
            className="text-3xl md:text-5xl font-black tracking-tighter font-sans cursor-pointer hover:scale-105 transition-transform duration-500 p-4 select-none"
            onClick={() => onNavigate('HOME')}
          >
              AURUM<span className="text-brand-red">.</span>
          </h1>
        </Magnetic>
      </div>

      {/* Right: Cart & Sound */}
      <div className="flex flex-col items-end gap-6 pointer-events-auto">
        <Magnetic strength={20}>
          <button 
              className="flex items-center gap-2 group hover:text-brand-red transition-colors"
              onClick={onOpenCart}
          >
              <span className="hidden md:inline text-xs uppercase tracking-widest group-hover:line-through">Cart</span>
              <div className="relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
                  </span>
              )}
              </div>
          </button>
        </Magnetic>

        <Magnetic strength={10}>
            <button 
                onClick={() => setIsMuted(!isMuted)}
                className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
                <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} className="animate-pulse" />}
            </button>
        </Magnetic>
      </div>
    </nav>
  );
};

export default Navbar;