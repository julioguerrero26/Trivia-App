import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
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

export const MainContent: React.FC = () => {
  const { user } = useAuth();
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
    <div className="min-h-screen flex flex-col bg-[#FFFCF5]">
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

      <footer className="bg-ludika-rose/60 border-t border-ludika-line py-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-semibold text-slate-700">
            Ludika · Cultura mexicana para aprender jugando
          </p>
          <p className="text-[11px] text-slate-400">
            Instituto Tecnológico Superior de Poza Rica (ITSPR) · React + NestJS + PostgreSQL
          </p>
        </div>
      </footer>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <MainContent />
    </AuthProvider>
  );
}

export default App;
