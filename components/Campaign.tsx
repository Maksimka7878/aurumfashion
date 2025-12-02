import React from 'react';

const Campaign: React.FC = () => {
  return (
    <section className="relative w-full h-[80vh] md:h-screen overflow-hidden border-y border-white/10 group cursor-none">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-105 transition-transform duration-[2s]"
        >
          {/* Fallback abstract high fashion video */}
          <source src="https://videos.pexels.com/video-files/4057321/4057321-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        {/* Overlay Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12">
        <div className="flex justify-between items-start mix-blend-difference">
          <span className="text-white text-xs font-mono tracking-widest">[ CAMPAIGN S/S 25 ]</span>
          <span className="text-white text-xs font-mono tracking-widest animate-pulse">RECORDING...</span>
        </div>

        <div className="flex flex-col items-center text-center mix-blend-overlay">
          <h2 
            className="text-[12vw] leading-none font-black text-white glitch-text select-none"
            data-text="UNSEEN"
          >
            UNSEEN
          </h2>
          <p className="font-mono text-sm md:text-lg text-white/80 max-w-lg mt-4 backdrop-blur-sm bg-black/30 p-4">
            DIGITAL SKIN. PHYSICAL PRESENCE. <br/>
            THE BOUNDARIES HAVE DISSOLVED.
          </p>
        </div>

        <div className="flex justify-between items-end mix-blend-difference">
          <button className="text-white font-mono text-xs border border-white px-6 py-2 hover:bg-white hover:text-black transition-colors uppercase">
            View Lookbook
          </button>
          <span className="text-white text-xs font-mono">00:00:25:14</span>
        </div>
      </div>
    </section>
  );
};

export default Campaign;