import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Trash2, Sparkles, Smile, Bot, User } from 'lucide-react';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';
import { cn } from '../lib/utils';

export const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Halooo! Aku Studmart, asisten belajar kamu yang paling gemoy! ✨ Ada yang bisa aku bantu hari ini? Mau nanya materi yang bikin pusing atau cuma mau sapa aku aja? ( ^.^)ノ',
      timestamp: Date.now(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await chatWithGemini([...messages, userMessage]);
    
    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  const clearChat = () => {
    if (window.confirm('Yakin mau bersihin chat kita? Nanti aku kangen lho... 🥺')) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: 'Halooo! Aku balik lagi! ✨ Yok lanjut belajarnya! (b^.^)b',
          timestamp: Date.now(),
        }
      ]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-160px)] flex flex-col bg-white rounded-[2.5rem] shadow-2xl border border-yellow-100 overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-yellow-50 bg-yellow-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shadow-md">
            <Smile className="w-6 h-6 text-black" />
          </div>
          <div>
            <h2 className="font-black text-yellow-700">Studmart Chat</h2>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Lagi Semangat!</span>
            </div>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
          title="Hapus Chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-start gap-3",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                m.role === 'user' ? "bg-blue-100 text-blue-600" : "bg-yellow-100 text-yellow-600"
              )}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              
              <div className={cn(
                "max-w-[80%] px-5 py-3 rounded-2xl shadow-sm relative group",
                m.role === 'user' 
                  ? "bg-blue-500 text-white rounded-tr-none font-medium" 
                  : "bg-gray-50 text-gray-800 rounded-tl-none border border-gray-100"
              )}>
                <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                <span className={cn(
                  "text-[9px] opacity-40 mt-1 block",
                  m.role === 'user' ? "text-right" : "text-left"
                )}>
                  {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shrink-0">
               <Bot className="w-5 h-5" />
            </div>
            <div className="bg-gray-50 border border-gray-100 px-5 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce" />
              <span className="text-xs font-bold text-yellow-600 ml-1">Studmart lagi mikir rangu...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-white border-t border-gray-50">
        <form 
          onSubmit={handleSend}
          className="relative flex items-center gap-2 bg-gray-50 rounded-2xl p-2 border border-gray-200 focus-within:border-yellow-400 focus-within:ring-2 focus-within:ring-yellow-100 transition-all shadow-inner"
        >
          <div className="pl-3">
             <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tanya materi, curhat, atau sapa aja..."
            disabled={isLoading}
            className="flex-1 bg-transparent border-none py-3 px-1 focus:ring-0 text-gray-700 font-medium placeholder:text-gray-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={cn(
              "p-3 rounded-xl transition-all shadow-md",
              input.trim() && !isLoading 
                ? "bg-yellow-400 text-black hover:scale-105 active:scale-95" 
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="text-[10px] text-center mt-3 text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          <span>Powered by Gemini</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full" />
          <span>Made for Mahasiswa</span>
        </p>
      </div>
    </div>
  );
};
