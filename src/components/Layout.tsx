import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Home, 
  MessageSquare, 
  Languages, 
  BookOpen, 
  Smile,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const NavItem = ({ to, icon, label, onClick }: NavItemProps) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => cn(
      "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200",
      "hover:bg-yellow-100 hover:scale-105 active:scale-95",
      isActive ? "bg-yellow-400 text-black font-bold shadow-lg shadow-yellow-200" : "text-gray-600"
    )}
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-[#FFFDF5] font-sans text-gray-900 overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-yellow-100 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleSidebar}
            className="p-2 hover:bg-yellow-50 rounded-xl transition-colors md:hidden"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6 text-yellow-600" />
          </button>
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform">
              <GraduationCap className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-black tracking-tight text-yellow-600">STUDMART</span>
          </NavLink>
        </div>

        <nav className="hidden md:flex items-center gap-2">
           <NavItem to="/" icon={<Home className="w-5 h-5" />} label="Home" />
           <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Chat" />
           <NavItem to="/language" icon={<Languages className="w-5 h-5" />} label="Lingo" />
           <NavItem to="/tasks" icon={<BookOpen className="w-5 h-5" />} label="Tugas" />
           <NavItem to="/mood" icon={<Smile className="w-5 h-5" />} label="Mood" />
        </nav>

        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: '-100%' }}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 bottom-0 w-72 bg-white z-[70] shadow-2xl p-6 flex flex-col md:hidden"
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-yellow-500" />
            <span className="text-2xl font-black text-yellow-600">Studmart</span>
          </div>
          <button onClick={toggleSidebar} className="p-2 hover:bg-red-50 rounded-full text-red-400 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <NavItem to="/" icon={<Home className="w-5 h-5" />} label="Beranda" onClick={toggleSidebar} />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Chat Studmart" onClick={toggleSidebar} />
          <NavItem to="/language" icon={<Languages className="w-5 h-5" />} label="Lingo Slang" onClick={toggleSidebar} />
          <NavItem to="/tasks" icon={<BookOpen className="w-5 h-5" />} label="Bantu Tugas" onClick={toggleSidebar} />
          <NavItem to="/mood" icon={<Smile className="w-5 h-5" />} label="Mood Tracker" onClick={toggleSidebar} />
        </div>

        <div className="mt-auto p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
          <p className="text-sm font-medium text-yellow-800">"Belajar itu seru, <br/> asalkan bareng Studmart! ✨"</p>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="pt-20 px-4 md:px-8 max-w-7xl mx-auto pb-12">
        {children}
      </main>
    </div>
  );
};
