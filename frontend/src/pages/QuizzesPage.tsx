import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Quiz, CulturalArea } from '../types';
import { Trophy, Clock, CheckCircle2, ChevronRight, HelpCircle, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface QuizzesPageProps {
  selectedArea?: CulturalArea | null;
  onSelectQuiz: (quizId: string) => void;
}

export const QuizzesPage: React.FC<QuizzesPageProps> = ({ selectedArea, onSelectQuiz }) => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'administrador';
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterArea, setFilterArea] = useState<string>(selectedArea || '');

  useEffect(() => {
    setLoading(true);
    api.getQuizzes(filterArea ? { area: filterArea } : undefined)
      .then((res) => setQuizzes(res.data || []))
      .catch((err) => console.log('Error cargando quizzes:', err))
      .finally(() => setLoading(false));
  }, [filterArea]);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Cuestionarios y Trivias</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Pon a prueba tu conocimiento y gana puntos para ascender de nivel
          </p>
        </div>

        {/* Filtros de área cultural con paleta cobalto/lila */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setFilterArea('')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterArea === '' ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-600 hover:text-blue-900'
            }`}
          >
            Todas
          </button>
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as CulturalArea[]).map((area) => (
            <button
              key={area}
              onClick={() => setFilterArea(area)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                filterArea === area ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-600 hover:text-blue-900'
              }`}
            >
              {area}
            </button>
          ))}
          {isAdmin && (
            <>
              {(['programacion', 'ingles', 'teologia', 'medicina'] as CulturalArea[]).map((area) => (
                <button
                  key={area}
                  onClick={() => setFilterArea(area)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all flex items-center gap-1 ${
                    filterArea === area
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                  }`}
                >
                  <Crown className="w-3 h-3 text-amber-500" />
                  <span>{area}</span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-400 font-medium text-sm">Cargando cuestionarios...</div>
      ) : quizzes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-purple-100 shadow-sm max-w-md mx-auto">
          <HelpCircle className="w-10 h-10 text-purple-400 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-800">No hay cuestionarios en esta sección</h3>
          <p className="text-xs text-slate-500 mt-1">
            Puedes cambiar de categoría o asegurarte de que el seed esté ejecutado en el backend.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl p-6 border-2 border-blue-100/90 shadow-sm hover:border-blue-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                      {quiz.area}
                    </span>
                    {quiz.isAdminOnly && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                        <Crown className="w-2.5 h-2.5 text-amber-600" />
                        Admin
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500 font-semibold capitalize">
                    Dificultad: {quiz.difficulty}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900">{quiz.title}</h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{quiz.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                  {quiz.timeLimit && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      {quiz.timeLimit} min
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    Aprobatorio: {quiz.passingScore}%
                  </span>
                </div>

                <button
                  onClick={() => onSelectQuiz(quiz.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-700/20 transition-all"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-300" />
                  <span>Comenzar</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
