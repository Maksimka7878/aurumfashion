
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="bg-brand-white text-brand-black border-t border-brand-black py-24 md:py-32 relative overflow-hidden">
       <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-2xl">
             <span className="font-mono text-xs bg-brand-black text-white px-2 py-1 uppercase tracking-widest mb-6 inline-block">
                Restricted Access
             </span>
             <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.9] tracking-tighter">
                JOIN THE <br/> INNER CIRCLE
             </h2>
             <p className="font-mono text-sm md:text-base text-gray-600 mb-12 max-w-md leading-relaxed">
                Получите ранний доступ к дропам, закрытым распродажам и приглашения на показы.
                Это не рассылка. Это ключ.
             </p>

             <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="ENTER_EMAIL_ADDRESS" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-brand-black py-4 text-xl md:text-3xl font-mono uppercase focus:outline-none placeholder:text-gray-400 focus:border-brand-red transition-colors"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-black hover:text-brand-red transition-colors">
                   <ArrowRight size={32} />
                </button>
             </form>
             
             <div className="mt-4 flex gap-2">
                <div className="w-2 h-2 bg-brand-black animate-pulse" />
                <span className="font-mono text-[10px] uppercase">Secure Connection</span>
             </div>
          </div>
       </div>

       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-1/2 h-full hidden md:flex items-center justify-end opacity-5 overflow-hidden pointer-events-none">
          <h2 className="text-[20vw] font-black rotate-90 whitespace-nowrap">ACCESS</h2>
       </div>
    </section>
  );
};

export default Newsletter;
