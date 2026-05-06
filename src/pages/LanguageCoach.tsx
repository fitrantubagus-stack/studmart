import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Languages, Send, Sparkles, Wand2 } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';
import { cn } from '../lib/utils';

export const LanguageCoach = () => {
  const [language, setLanguage] = useState('');
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!language || !query || isLoading) return;

    setIsLoading(true);
    setResponse('');

    const context = `Bahasa yang dipelajari: ${language}\nUser bertanya: ${query}`;
    const dummyMessages: Message[] = [{ id: '1', role: 'user', content: context, timestamp: Date.now() }];
    
    const result = await chatWithGemini(dummyMessages, 'language');
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center space-y-4">
        <div className="w-20 h-20 bg-blue-500 rounded-3xl flex items-center justify-center mx-auto shadow-xl rotate-3">
          <Languages className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-black text-blue-600">Lingo Slang Coach 🗣️</h1>
        <p className="text-gray-500 max-w-xl mx-auto font-medium">
          Mau belajar bahasa baru tapi gak mau kaku kayak buku text? Studmart kasih tau kata-kata gaulnya!
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form Selection */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-100 space-y-6 self-start"
        >
          <div className="space-y-2">
            <label className="text-sm font-black text-blue-400 uppercase tracking-wider">Bahasa Apa?</label>
            <input 
              type="text" 
              placeholder="Contoh: Korea, Jepang, Inggris..."
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-4 bg-blue-50 rounded-2xl border-2 border-transparent focus:border-blue-400 focus:bg-white outline-none transition-all font-bold placeholder:text-blue-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black text-blue-400 uppercase tracking-wider">Mau tau apa?</label>
            <textarea 
              placeholder="Contoh: Cara nyapa temen tongkrongan..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              rows={4}
              className="w-full p-4 bg-blue-50 rounded-2xl border-2 border-transparent focus:border-blue-400 focus:bg-white outline-none transition-all font-bold placeholder:text-blue-200 resize-none"
            />
          </div>

          <button 
            onClick={handleConsult}
            disabled={!language || !query || isLoading}
            className="w-full py-4 bg-blue-500 text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-600 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
          >
            {isLoading ? "Lagi Nyari Kamus Gaul..." : "Tanya Studmart! ✨"}
            {!isLoading && <Send className="w-5 h-5" />}
          </button>
        </motion.div>

        {/* Results */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {!response && !isLoading ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-blue-50/50 rounded-[2.5rem] border-2 border-dashed border-blue-100 p-12 flex flex-col items-center justify-center text-center space-y-4 h-full min-h-[300px]"
              >
                <div className="text-6xl grayscale opacity-30">🤔</div>
                <p className="text-blue-300 font-black text-lg">Belum ada pertanyaan nih. <br/> Yuk mulai belajar!</p>
              </motion.div>
            ) : isLoading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-50 space-y-4 animate-pulse"
              >
                <div className="h-4 bg-blue-100 rounded-full w-3/4" />
                <div className="h-4 bg-blue-100 rounded-full w-full" />
                <div className="h-4 bg-blue-100 rounded-full w-5/6" />
                <div className="flex items-center gap-2 mt-8">
                  <Wand2 className="w-6 h-6 text-blue-300 animate-spin" />
                  <span className="text-blue-300 font-bold">Studmart lagi cari slang paling kece...</span>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-100 space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Languages className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  <span className="text-xs font-black text-blue-400 uppercase tracking-widest">Studmart Beraksi:</span>
                </div>
                <div className="prose prose-blue prose-p:font-medium text-gray-700 whitespace-pre-wrap">
                  {response}
                </div>
                <div className="pt-6 border-t border-blue-50 flex items-center justify-between">
                  <span className="text-[10px] font-black text-blue-200 uppercase">Coach: Studmart ✨</span>
                  <div className="flex gap-2">
                     <button className="text-xs font-bold text-blue-500 hover:underline">Copy Slang</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
