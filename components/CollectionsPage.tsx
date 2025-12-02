import React from 'react';
import { ArrowDown } from 'lucide-react';

const SEASONS = [
  { 
    id: 1, 
    name: 'SUMMER 25', 
    theme: 'THE MUD SHOW', 
    description: "Исследование взаимодействия органической материи и цифровой чистоты. Грязь как символ реальности в стерильном мире.",
    date: 'OCT 2024',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
    video: 'https://videos.pexels.com/video-files/3205898/3205898-hd_1920_1080_25fps.mp4'
  },
  { 
    id: 2, 
    name: 'WINTER 24', 
    theme: 'SNOW STORM', 
    description: "Белый шум. Изоляция. Защитные слои одежды как броня от внешнего информационного хаоса.",
    date: 'MAR 2024',
    image: 'https://images.unsplash.com/photo-1485230946086-1d99d529c7ad?q=80&w=1000&auto=format&fit=crop',
    video: null
  },
  { 
    id: 3, 
    name: 'COUTURE', 
    theme: 'ARMOR', 
    description: "Высокая мода на стыке средневековья и киберпанка. Металл, кожа, структурированный шёлк.",
    date: 'JULY 2024',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
    video: null
  }
];

const CollectionsPage: React.FC = () => {
  return (
    <div className="bg-brand-black text-white animate-in fade-in duration-700">
      
      {/* Intro */}
      <div className="h-screen flex flex-col justify-center items-center relative border-b border-white/10">
         <h1 className="text-[12vw] font-black tracking-tighter text-transparent stroke-text text-center leading-[0.8]" style={{ WebkitTextStroke: '2px white' }}>
            SEASONS <br/> ARCHIVE
         </h1>
         <div className="absolute bottom-12 animate-bounce">
            <ArrowDown size={32} className="text-brand-red" />
         </div>
      </div>

      {/* Seasons List */}
      <div>
        {SEASONS.map((season, index) => (
          <section key={season.id} className="relative min-h-screen w-full flex items-center overflow-hidden border-b border-white/10 group">
             {/* Background Media */}
             <div className="absolute inset-0 z-0 grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000">
                {season.video ? (
                    <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-40">
                       <source src={season.video} type="video/mp4" />
                    </video>
                ) : (
                    <img src={season.image} alt={season.name} className="w-full h-full object-cover opacity-50" />
                )}
                <div className="absolute inset-0 bg-black/60"></div>
             </div>

             {/* Content */}
             <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-end">
                <div className="mb-8 md:mb-0">
                   <span className="font-mono text-brand-red text-sm mb-4 block">/// SEASON {String(index + 1).padStart(2, '0')}</span>
                   <h2 className="text-6xl md:text-9xl font-black italic tracking-tighter mb-6">{season.name}</h2>
                   <div className="inline-block border border-white px-4 py-1 font-mono text-xs uppercase tracking-widest mb-6 hover:bg-white hover:text-black transition-colors cursor-pointer">
                      [{season.theme}]
                   </div>
                   <p className="max-w-xl text-lg md:text-xl font-light text-gray-300 border-l-2 border-brand-red pl-6 leading-relaxed">
                      {season.description}
                   </p>
                </div>

                <div className="text-right">
                   <div className="text-[10vw] font-black text-white/5 leading-none select-none">{season.date}</div>
                   <button className="mt-8 text-xl font-serif italic border-b border-transparent hover:border-white transition-all">
                      View Lookbook &rarr;
                   </button>
                </div>
             </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default CollectionsPage;