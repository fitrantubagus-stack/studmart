import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Search, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';
import { cn } from '../lib/utils';

export const TaskMaster = () => {
  const [task, setTask] = useState('');
  const [hints, setHints] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const getHelp = async () => {
    if (!task || isLoading) return;
    setIsLoading(true);
    setHints('');

    const context = `USER BUTUH BANTUAN TUGAS: "${task}". Berikan langkah-langkah logis dan konsep dasar tanpa jawaban akhir!`;
    const dummyMessages: Message[] = [{ id: '1', role: 'user', content: context, timestamp: Date.now() }];
    
    const result = await chatWithGemini(dummyMessages, 'task');
    setHints(result);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="flex flex-col items-center text-center space-y-4">
        <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-gray-900">Task Master Helper 📝</h1>
          <p className="text-purple-600 font-bold italic">"Gak ngasih jawaban, tapi ngasih pencerahan!"</p>
        </div>
      </header>

      <section className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-purple-100 flex flex-col items-center space-y-8">
        <div className="w-full max-w-2xl space-y-4">
          <div className="relative group">
            <textarea 
              placeholder="Paste soal tugasmu di sini... (Contoh: Cara ngerjain turunan parsial)"
              className="w-full p-6 bg-purple-50 rounded-[2rem] border-2 border-transparent focus:border-purple-400 focus:bg-white outline-none transition-all font-medium text-lg placeholder:text-purple-200 resize-none min-h-[150px] shadow-inner"
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <div className="absolute top-6 right-6">
              <Search className="w-6 h-6 text-purple-200 group-focus-within:text-purple-400 transition-colors" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button 
              onClick={getHelp}
              disabled={!task || isLoading}
              className="px-10 py-4 bg-purple-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-purple-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 flex items-center gap-3"
            >
              Cari Pencerahan ✨
            </button>
          </div>
        </div>

        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait">
            {!hints && !isLoading ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                 <div className="p-6 bg-purple-50 rounded-3xl flex items-center gap-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                    <p className="text-sm font-bold text-gray-600">Bebas Plagiasi karena ngerjain sendiri!</p>
                 </div>
                 <div className="p-6 bg-purple-50 rounded-3xl flex items-center gap-4">
                    <AlertCircle className="w-8 h-8 text-orange-500" />
                    <p className="text-sm font-bold text-gray-600">Studmart gak akan bocorin jawaban.</p>
                 </div>
              </motion.div>
            ) : isLoading ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center space-y-6 pt-12"
              >
                <div className="relative">
                   <div className="w-16 h-16 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin" />
                   <Lightbulb className="absolute inset-0 m-auto w-6 h-6 text-purple-400 animate-pulse" />
                </div>
                <p className="text-purple-400 font-black animate-bounce mt-4 uppercase tracking-widest text-sm">Studmart lagi baca buku...</p>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-yellow-50 p-8 rounded-[2.5rem] border-4 border-yellow-200 relative"
              >
                <div className="absolute -top-6 left-12 p-3 bg-yellow-400 rounded-2xl shadow-lg">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black text-yellow-800 mb-6">Pencerahan Datang! 🚀</h3>
                <div className="prose prose-yellow prose-p:font-bold text-yellow-900 leading-relaxed whitespace-pre-wrap">
                  {hints}
                </div>
                <div className="mt-8 pt-6 border-t border-yellow-200 flex items-center gap-4">
                   <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">🐨</div>
                   <p className="text-sm italic font-bold text-yellow-700">"Semangat ngerjainnya ya! Aku tau kamu pasti bisa!" - Studmart</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Encouragement Footer */}
      <footer className="text-center pb-8 opacity-50">
        <p className="font-bold text-gray-400">Psttt... Jangan lupa istirahat tiap 25 menit! ( ^.^)b</p>
      </footer>
    </div>
  );
};
