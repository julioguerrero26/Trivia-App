import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
import { BookOpen, Trophy, LogIn, LogOut, Award, Shield } from 'lucide-react';
import { MexicanRibbon } from './MexicanMotifs';
import { SettingsMenu } from './SettingsMenu';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onOpenAuth }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useI18n();
  const isAdmin = user?.role === 'administrador';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-ludika-line">
      <MexicanRibbon />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 min-h-[72px] flex flex-wrap items-center justify-between gap-3 py-2.5">
        {/* Brand / Logo */}
        <div
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <img
            src="/images/ludika-logo.png"
            alt="Ludika"
            className="h-11 w-11 shrink-0 rounded-xl border border-ludika-line bg-ludika-rose object-cover shadow-sm transition-transform group-hover:scale-105"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-xl text-ludika-plum tracking-tight">
                Ludika
              </span>
              <span className="text-[10px] font-semibold tracking-wide bg-ludika-rose text-ludika-primary border border-ludika-line px-2 py-0.5 rounded-full">
                {t('nav.badge')}
              </span>
            </div>
            <span className="hidden sm:block text-[11px] text-ludika-mauve font-semibold -mt-0.5">
              {t('nav.tagline')}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav aria-label={t('nav.aria')} className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#00030E] p-1 sm:gap-2">
          <button
            onClick={() => setCurrentTab('home')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'home'
                ? 'bg-white text-ludika-primary shadow-sm'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {t('nav.home')}
          </button>

          <button
            onClick={() => setCurrentTab('lessons')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'lessons'
                ? 'bg-white text-ludika-primary shadow-sm'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t('nav.lessons')}</span>
          </button>

          <button
            onClick={() => setCurrentTab('quizzes')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentTab === 'quizzes'
                ? 'bg-white text-ludika-primary shadow-sm'
                : 'text-white/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('nav.quizzes')}</span>
          </button>

          {isAuthenticated && (
            <button
              onClick={() => setCurrentTab('progress')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                currentTab === 'progress'
                  ? 'bg-white text-ludika-primary shadow-sm'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{t('nav.progress')}</span>
            </button>
          )}
          {isAdmin && (
            <button
              onClick={() => setCurrentTab('admin')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                currentTab === 'admin' ? 'bg-white text-ludika-primary' : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>{t('nav.admin')}</span>
            </button>
          )}
        </nav>

        {/* User profile / Auth buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <SettingsMenu />
          {isAuthenticated ? (
            <div className="flex items-center gap-2.5">
              <div
                onClick={() => setCurrentTab('progress')}
                className="cursor-pointer flex items-center gap-2 pl-2 pr-3 py-1 bg-ludika-soft/80 hover:bg-ludika-rose border border-ludika-line rounded-full text-xs font-medium text-slate-800 shadow-sm transition"
              >
                <div className="w-6 h-6 rounded-full bg-ludika-primary text-white flex items-center justify-center font-bold text-[11px]">
                  {user?.firstName?.[0] || 'U'}
                </div>
                <span className="hidden md:inline font-bold text-ludika-night">{user?.firstName}</span>
                <span className="bg-ludika-rose text-ludika-plum text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border border-ludika-line">
                  {t(`role.${user?.role}`)}
                </span>
              </div>
              <button
                onClick={() => {
                  logout();
                  setCurrentTab('home');
                }}
                title={t('nav.logout')}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 bg-ludika-primary hover:bg-ludika-plum text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md shadow-ludika-primary/20 active:scale-95 transition"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{t('nav.login')}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
