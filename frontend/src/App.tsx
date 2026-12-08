import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider, useI18n } from './context/SettingsContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { QuizzesPage } from './pages/QuizzesPage';
import { QuizPlayPage } from './pages/QuizPlayPage';
import { LessonsPage } from './pages/LessonsPage';
import { ProgressPage } from './pages/ProgressPage';
import { AdminPage } from './pages/AdminPage';
import { CulturalArea } from './types';
import { useAuth } from './context/AuthContext';
import { QuetzalcoatlCompanion } from './components/Quetzalcoatl';
import { GrecaDivider, MexicanRibbon } from './components/MexicanMotifs';

export const MainContent: React.FC = () => {
  const { user } = useAuth();
  const { t } = useI18n();
  const [currentTab, setCurrentTab] = useState<'home' | 'lessons' | 'quizzes' | 'progress' | 'quiz-play' | 'admin'>('home');
  const [selectedArea, setSelectedArea] = useState<CulturalArea | null>(null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const handleSelectArea = (area: CulturalArea) => {
    setSelectedArea(area);
    setCurrentTab('quizzes');
  };

  const handleSelectQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setCurrentTab('quiz-play');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF5] bg-mexico-pattern">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setSelectedArea(null);
          setCurrentTab(tab as any);
        }}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        {currentTab === 'home' && (
          <HomePage
            onSelectArea={handleSelectArea}
            onNavigate={(tab) => setCurrentTab(tab as any)}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {currentTab === 'quizzes' && (
          <QuizzesPage
            selectedArea={selectedArea}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {currentTab === 'quiz-play' && activeQuizId && (
          <QuizPlayPage
            quizId={activeQuizId}
            onBack={() => setCurrentTab('quizzes')}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === 'lessons' && (
          <LessonsPage
            selectedArea={selectedArea}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {currentTab === 'progress' && <ProgressPage />}
        {currentTab === 'admin' && user?.role === 'administrador' && <AdminPage />}
      </main>

      <footer className="bg-ludika-rose/70 border-t border-ludika-line mt-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-5 pb-7 text-center text-xs text-slate-600 space-y-3">
          <GrecaDivider label={t('footer.divider')} />
          <p className="font-semibold text-ludika-night">
            {t('footer.tagline')}
          </p>
          <p className="text-[11px] text-ludika-plum/80">
            {t('footer.school')}
          </p>
        </div>
        <MexicanRibbon />
      </footer>

      <QuetzalcoatlCompanion
        currentTab={currentTab}
        onNavigate={(tab) => {
          setSelectedArea(null);
          setCurrentTab(tab as any);
        }}
      />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <MainContent />
      </AuthProvider>
    </SettingsProvider>
  );
}

export default App;
