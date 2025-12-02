import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Terminal, Loader2 } from 'lucide-react';
import { getStylistAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIStylistProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIStylist: React.FC<AIStylistProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'AURUM_AI v2.0 initialized.\nОжидаю параметры запроса...' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await getStylistAdvice(history, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
       <div 
        className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-brand-black w-full md:w-[600px] h-full shadow-2xl flex flex-col border-l border-white/10 font-mono animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="p-6 bg-brand-black border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3 text-brand-red">
            <Terminal size={20} />
            <span className="text-xs uppercase tracking-widest">Neural_Stylist_Interface</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar bg-black">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <span className="text-[10px] text-gray-600 mb-1 uppercase">
                {msg.role === 'user' ? 'USER_INPUT >' : 'SYSTEM_RESPONSE >'}
              </span>
              <div 
                className={`max-w-[90%] p-4 border ${
                  msg.role === 'user' 
                    ? 'border-white text-white' 
                    : 'border-brand-red text-brand-red bg-brand-red/5'
                }`}
              >
                {msg.text.split('\n').map((line, i) => (
                    <p key={i} className="mb-1 leading-relaxed text-sm">{line}</p>
                ))}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex flex-col items-start">
               <span className="text-[10px] text-gray-600 mb-1">PROCESSING ></span>
               <div className="flex items-center gap-2 text-brand-red animate-pulse">
                 <span className="w-2 h-4 bg-brand-red"></span>
                 <span className="text-xs">CALCULATING_OUTFIT...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10 bg-black">
          <div className="relative flex items-center gap-2">
            <span className="text-brand-red">{'>'}</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="ENTER_REQUEST..."
              className="w-full bg-transparent border-none text-white focus:ring-0 placeholder:text-gray-700 font-mono caret-brand-red"
              autoFocus
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStylist;