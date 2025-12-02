import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const WORDS = ["INITIALIZING", "ASSETS_LOAD", "NEURAL_NET", "RENDERING", "LUXURY_V2", "AURUM_CORE", "SYSTEM_CHECK", "OPTICAL_FLUX"];

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentWord, setCurrentWord] = useState(WORDS[0]);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Progress counter
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    // Random word switcher
    const wordTimer = setInterval(() => {
      setCurrentWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
    }, 150);

    return () => {
      clearInterval(timer);
      clearInterval(wordTimer);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 1000); // Wait for animation to finish
      }, 500);
    }
  }, [progress, onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-brand-black flex flex-col justify-between p-6 md:p-12 text-white font-mono uppercase cursor-none ${
        isExiting ? 'preloader-exit' : ''
      }`}
    >
      <div className="flex justify-between items-start">
        <span className="animate-pulse">/// SYSTEM_BOOT</span>
        <span>EST. 2025</span>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center">
        <div className="overflow-hidden h-12 md:h-24 flex items-center justify-center">
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter animate-pulse text-transparent stroke-text" style={{ WebkitTextStroke: '1px white' }}>
                {currentWord}
            </h1>
        </div>
        <div className="mt-4 flex justify-center gap-1">
            <div className="w-64 h-1 bg-white/20 relative overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-brand-red transition-all duration-75 ease-linear"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
      </div>

      <div className="flex justify-between items-end text-8xl md:text-[12rem] leading-none font-black text-white/10 select-none">
        <span>{progress < 10 ? `00${progress}` : progress < 100 ? `0${progress}` : progress}%</span>
      </div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    </div>
  );
};

export default Preloader;