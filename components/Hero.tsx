import React, { useEffect, useState, useRef } from 'react';

const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden bg-brand-black flex flex-col justify-center pt-20"
    >
      
      {/* Background Media */}
      <div className="absolute inset-0 z-0 opacity-40 grayscale contrast-125">
         <video 
           autoPlay 
           loop 
           muted 
           playsInline
           className="w-full h-full object-cover"
         >
           <source src="https://videos.pexels.com/video-files/3205898/3205898-hd_1920_1080_25fps.mp4" type="video/mp4" />
         </video>
         <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
         
         {/* Spotlight Effect */}
         <div 
            className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
            style={{
                background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,42,42,0.15), transparent 40%)`
            }}
         />
      </div>

      {/* Marquee Content */}
      <div className="relative z-10 flex flex-col gap-4 py-10 mix-blend-screen select-none pointer-events-none">
        
        <div className="w-full overflow-hidden border-y border-white/20 py-2 bg-brand-black/30 backdrop-blur-sm">
          <div className="animate-marquee whitespace-nowrap flex gap-8 items-center text-xs md:text-sm uppercase tracking-[0.5em] text-white/70">
            <span>Spring Summer 2025</span>
            <span>+++</span>
            <span>No Compromise</span>
            <span>+++</span>
            <span>Aurum Vision</span>
            <span>+++</span>
            <span>Digital Luxury</span>
            <span>+++</span>
            <span>Spring Summer 2025</span>
            <span>+++</span>
            <span>No Compromise</span>
            <span>+++</span>
            <span>Aurum Vision</span>
            <span>+++</span>
            <span>Digital Luxury</span>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <h1 className="animate-marquee-reverse whitespace-nowrap text-[15vw] md:text-[18vw] leading-[0.8] font-black font-sans text-transparent tracking-tighter" style={{ WebkitTextStroke: '2px white' }}>
            AVANT GARDE LUXURY AVANT GARDE
          </h1>
        </div>
        
        <div className="w-full overflow-hidden">
           <h1 className="animate-marquee whitespace-nowrap text-[15vw] md:text-[18vw] leading-[0.8] font-black font-sans text-white tracking-tighter">
            FUTURE IS NOW FUTURE IS NOW
          </h1>
        </div>

      </div>

      {/* Hero Interaction Text - Positioned to flow into Categories */}
      <div className="absolute bottom-8 left-6 md:left-12 z-20 max-w-sm pointer-events-auto">
        <p className="text-xs font-mono text-brand-red mb-2 animate-pulse">/// SYSTEM_READY</p>
        <div 
          className="text-sm text-gray-300 font-light leading-relaxed backdrop-blur-md bg-black/50 p-4 border-l-2 border-brand-red hover:bg-brand-red/10 transition-colors duration-300 cursor-help"
        >
          Исследуйте новую форму цифровой моды. <br/>
          Коллекция, созданная на грани реальности и кода.
        </div>
      </div>

    </section>
  );
};

export default Hero;