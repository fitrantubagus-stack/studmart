import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smile, Frown, Meh, HeartPulse, Sparkles, MessageCircleHeart } from 'lucide-react';
import { cn } from '../lib/utils';

type MoodType = 'happy' | 'meh' | 'tired' | 'sad' | 'excited';

interface MoodOption {
  type: MoodType;
  emoji: string;
  label: string;
  color: string;
  bg: string;
}

const MOODS: MoodOption[] = [
  { type: 'excited', emoji: '🤩', label: 'Semangat!', color: 'text-orange-600', bg: 'bg-orange-100' },
  { type: 'happy', emoji: '😊', label: 'Senang', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { type: 'meh', emoji: '😐', label: 'Biasa Aja', color: 'text-gray-600', bg: 'bg-gray-100' },
  { type: 'tired', emoji: '😴', label: 'Ngantuk', color: 'text-blue-600', bg: 'bg-blue-100' },
  { type: 'sad', emoji: '🥺', label: 'Sedih', color: 'text-purple-600', bg: 'bg-purple-100' },
];

export const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [note, setNote] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (!selectedMood) return;
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-black text-gray-900 flex items-center justify-center gap-3">
          Mood Tracker <HeartPulse className="w-10 h-10 text-red-500 animate-pulse" />
        </h1>
        <p className="text-gray-500 font-medium italic">Gimana perasaanmu abis belajar bareng Studmart? ✨</p>
      </header>

      <section className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-3xl shadow-gray-200/50 border border-gray-100 space-y-10">
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-4">
             <div className="h-px bg-gray-100 flex-1" />
             <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Pilih Kondisimu</span>
             <div className="h-px bg-gray-100 flex-1" />
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {MOODS.map((mood) => (
              <button
                key={mood.type}
                onClick={() => setSelectedMood(mood.type)}
                className={cn(
                  "flex flex-col items-center gap-3 p-6 rounded-3xl transition-all duration-300",
                  selectedMood === mood.type 
                    ? `${mood.bg} ${mood.color} scale-110 shadow-lg ring-4 ring-white` 
                    : "bg-gray-50 text-gray-400 hover:bg-gray-100 grayscale opacity-60"
                )}
              >
                <span className="text-4xl">{mood.emoji}</span>
                <span className="text-sm font-black whitespace-nowrap">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
           <div className="flex items-center gap-2 px-2">
              <MessageCircleHeart className="w-5 h-5 text-pink-400" />
              <label className="font-black text-gray-700 text-sm">Ada yang mau diungkapin? (Opsional)</label>
           </div>
           <textarea 
            placeholder="Tulis apa aja yang ada di pikiranmu..."
            className="w-full p-6 bg-gray-50 rounded-[2rem] border-2 border-transparent focus:border-red-200 focus:bg-white outline-none transition-all font-medium text-lg placeholder:text-gray-300 resize-none min-h-[120px]"
            value={note}
            onChange={(e) => setNote(e.target.value)}
           />
        </div>

        <button 
          onClick={handleSave}
          disabled={!selectedMood}
          className={cn(
            "w-full py-5 rounded-[2rem] font-black text-xl transition-all flex items-center justify-center gap-3 shadow-xl",
            selectedMood 
              ? "bg-gradient-to-r from-red-400 to-pink-500 text-white hover:scale-[1.02] active:scale-[0.98]" 
              : "bg-gray-100 text-gray-300 cursor-not-allowed"
          )}
        >
          {isSaved ? "Tercatat! 💝" : "Simpan Hari Ini"}
          {!isSaved && <Sparkles className="w-6 h-6" />}
        </button>
      </section>

      <AnimatePresence>
        {isSaved && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-green-500 text-white p-6 rounded-3xl shadow-xl flex items-center justify-center text-center font-bold"
          >
             "Kerennn! Pokoknya kamu udah usaha yang terbaik hari ini. <br/> Bangga banget sama kamu! ( ^.^)b" - Studmart
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-pink-50 rounded-3xl flex flex-col items-center text-center space-y-2 border border-pink-100">
           <span className="text-3xl">☕</span>
           <p className="text-pink-800 font-bold text-sm">Minum air yang cukup ya!</p>
        </div>
        <div className="p-6 bg-blue-50 rounded-3xl flex flex-col items-center text-center space-y-2 border border-blue-100">
           <span className="text-3xl">🪑</span>
           <p className="text-blue-800 font-bold text-sm">Regangan badan bentar...</p>
        </div>
      </div>
    </div>
  );
};
