import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Trophy, Sparkles, LogIn, LogOut, Award } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenAuth }) => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-700/20 group-hover:scale-105 transition-all">
            <Sparkles className="w-5 h-5 text-purple-200" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-xl text-blue-950 tracking-tight">
                Cultura<span className="text-purple-600">Viva</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full">
                Trivia
              </span>
            </div>
            <span className="hidden sm:block text-[11px] text-slate-500 font-medium -mt-0.5">
              Patrimonio & Cultura de México
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-2 bg-slate-100/80 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setCurrentTab('home')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'home'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-900 hover:bg-white/60'
            }`}
          >
            Inicio
          </button>

          <button
            onClick={() => setCurrentTab('lessons')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'lessons'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-900 hover:bg-white/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lecciones</span>
          </button>

          <button
            onClick={() => setCurrentTab('quizzes')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'quizzes'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-blue-900 hover:bg-white/60'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>Cuestionarios</span>
          </button>

          {isAuthenticated && (
            <button
              onClick={() => setCurrentTab('progress')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentTab === 'progress'
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-blue-900 hover:bg-white/60'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Mi Progreso</span>
            </button>
          )}
        </nav>

        {/* User profile / Auth buttons */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2.5">
              <div 
                onClick={() => setCurrentTab('progress')}
                className="cursor-pointer flex items-center gap-2 pl-2 pr-3 py-1 bg-blue-50/80 hover:bg-blue-100 border border-blue-200 rounded-full text-xs font-medium text-slate-800 shadow-sm transition"
              >
                <div className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-[11px]">
                  {user?.firstName?.[0] || 'U'}
                </div>
                <span className="hidden md:inline font-bold text-blue-950">{user?.firstName}</span>
                <span className="bg-purple-100 text-purple-800 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-purple-200">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={logout}
                title="Cerrar sesión"
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-blue-700/20 active:scale-95 transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Iniciar Sesión</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
