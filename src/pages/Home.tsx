import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  MessageSquare, 
  Languages, 
  BookOpen, 
  Smile, 
  Sparkles,
  ArrowRight,
  Coffee,
  Zap,
  Gamepad2
} from 'lucide-react';

const FeatureCard = ({ 
  title, 
  desc, 
  icon: Icon, 
  color, 
  onClick,
  delay = 0 
}: { 
  title: string; 
  desc: string; 
  icon: any; 
  color: string;
  onClick: () => void;
  delay?: number;
}) => (
  <motion.button
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    onClick={onClick}
    className="group relative flex flex-col items-start p-6 bg-white border-2 border-transparent hover:border-yellow-400 rounded-3xl shadow-xl shadow-gray-200/50 transition-all hover:-translate-y-2 text-left"
  >
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-4 transform group-hover:rotate-12 transition-transform shadow-lg`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-600 transition-colors">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-6">{desc}</p>
    <div className="mt-auto flex items-center gap-2 text-sm font-bold text-yellow-500">
      Coba Sekarang <ArrowRight className="w-4 h-4" />
    </div>
  </motion.button>
);

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-yellow-400 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/30 backdrop-blur-md rounded-full text-black font-bold text-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Asisten Belajar Paling Lucu di Kampus</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-black leading-tight"
          >
            Bikin Belajar <br/> 
            <span className="text-white drop-shadow-md">Gak Ngebosenin!</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-black font-medium max-w-xl"
          >
            Hai! Aku <span className="underline decoration-white decoration-4 underline-offset-4">Studmart</span>. Aku siap jadi sahabat belajar kamu yang paling asik. Mau nanya tugas atau curhat soal dosen? Gass! 🚀
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-4 justify-center md:justify-start"
          >
            <button 
              onClick={() => navigate('/chat')}
              className="px-8 py-4 bg-black text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Cus Ngobrol! <MessageSquare className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-white text-black rounded-2xl font-bold hover:bg-yellow-50 transition-colors shadow-lg">
              Apa itu Studmart?
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', delay: 0.4 }}
          className="relative w-64 h-64 md:w-80 md:h-80"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl" />
          <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center border-8 border-white/50 shadow-2xl overflow-hidden">
             {/* Mascot Placeholder - We'll use an Emoji or SVG */}
             <div className="text-9xl transform hover:scale-110 transition-transform cursor-pointer">🐨</div>
          </div>
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-4 -right-4 w-16 h-16 bg-pink-400 rounded-2xl flex items-center justify-center shadow-lg -rotate-12"
          >
            <Coffee className="w-8 h-8 text-white" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
            className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-400 rounded-2xl flex items-center justify-center shadow-lg rotate-12"
          >
            <Zap className="w-8 h-8 text-white" />
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Stats/Mood */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-[2rem] shadow-lg border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Smile className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Mood Hari Ini</p>
            <p className="text-xl font-black">Lagi Semangat! 🔥</p>
          </div>
        </div>
        <div className="p-6 bg-white rounded-[2rem] shadow-lg border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Tugas Selesai</p>
            <p className="text-xl font-black">2 Matkul ✅</p>
          </div>
        </div>
        <div className="p-6 bg-white rounded-[2rem] shadow-lg border border-gray-100 flex items-center gap-4">
           <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <Gamepad2 className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Learning Streak</p>
            <p className="text-xl font-black">5 Hari 💎</p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black">Pilih Mode Belajarmu! 🔮</h2>
          <div className="h-1 bg-yellow-400 flex-1 mx-6 hidden md:block rounded-full opacity-30" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            title="Chat Nyantai" 
            desc="Tanya apa aja dari materi kuliah sampe masalah percintaan (eh?)."
            icon={MessageSquare}
            color="bg-pink-500"
            onClick={() => navigate('/chat')}
            delay={0.1}
          />
          <FeatureCard 
            title="Lingo Slang" 
            desc="Belajar bahasa baru pake kata-kata gaul biar gak kaku."
            icon={Languages}
            color="bg-blue-500"
            onClick={() => navigate('/language')}
            delay={0.2}
          />
          <FeatureCard 
            title="Bantu Tugas" 
            desc="Dapet clue & cara logis buat kelarin tugasmu sendiri. Gak pake instan!"
            icon={BookOpen}
            color="bg-purple-500"
            onClick={() => navigate('/tasks')}
            delay={0.3}
          />
          <FeatureCard 
            title="Mood Tracker" 
            desc="Abis belajar ngerasa apa? Catet biar mental health tetep terjaga."
            icon={Smile}
            color="bg-green-500"
            onClick={() => navigate('/mood')}
            delay={0.4}
          />
        </div>
      </div>

      {/* Daily Tip */}
      <section className="bg-blue-50 rounded-[2.5rem] p-8 border-2 border-dashed border-blue-200">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="text-5xl">💡</div>
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl font-black text-blue-900">Tips Studmart Hari Ini:</h4>
            <p className="text-blue-800 font-medium">"Kalo lagi pusing hafalan, coba bayangin materinya itu gosip artis. Dijamin lebih gampang nyangkut di otak! 😜"</p>
          </div>
        </div>
      </section>
    </div>
  );
};
