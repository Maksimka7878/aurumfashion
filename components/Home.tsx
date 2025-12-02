import React from 'react';
import Hero from './Hero';
import Campaign from './Campaign';
import CategoryGrid from './CategoryGrid';
import Collections from './Collections';
import Archive from './Archive';
import Newsletter from './Newsletter';
import { ViewState, Product } from '../types';

interface HomeProps {
  onNavigate: (view: ViewState) => void;
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onAddToCart, onOpenDetails }) => {
  return (
    <>
      <Hero />

      <div className="reveal-on-scroll">
        <CategoryGrid onNavigate={onNavigate} />
      </div>

      <div className="reveal-on-scroll">
        <Campaign />
      </div>

      <div className="reveal-on-scroll">
        <Collections />
      </div>

      {/* Archive Section */}
      <div className="reveal-on-scroll">
        <Archive 
            onAddToCart={onAddToCart}
            onOpenDetails={onOpenDetails}
        />
      </div>

      {/* Break Section */}
      <section className="bg-brand-white text-brand-black py-32 relative overflow-hidden reveal-on-scroll cursor-none border-t border-brand-black">
        <div className="absolute top-0 left-0 w-full overflow-hidden opacity-10">
            <div className="text-[20vw] font-black leading-none whitespace-nowrap animate-marquee">
              AURUM AURUM AURUM AURUM
            </div>
        </div>
        
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h3 className="text-4xl md:text-6xl font-serif mb-6 glitch-text" data-text="UNREAL AESTHETICS.">UNREAL <br/> AESTHETICS.</h3>
            </div>
            <div className="text-xl md:text-2xl font-light leading-relaxed">
              <p>Мы отрицаем стандарты. Мы создаем униформу для цифрового будущего. Ткани, которые дышат, силуэты, которые ломают пространство.</p>
            </div>
        </div>
      </section>

      <div className="reveal-on-scroll">
         <Newsletter />
      </div>
    </>
  );
};

export default Home;