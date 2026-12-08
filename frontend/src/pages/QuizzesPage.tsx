import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Quiz, CulturalArea } from '../types';
import { Trophy, Clock, CheckCircle2, ChevronRight, HelpCircle, Crown, Search, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
import { getCulturalVisual, GrecaDivider } from '../components/MexicanMotifs';
import { Quetzalcoatl } from '../components/Quetzalcoatl';

interface QuizzesPageProps {
  selectedArea?: CulturalArea | null;
  onSelectQuiz: (quizId: string) => void;
}

export const QuizzesPage: React.FC<QuizzesPageProps> = ({ selectedArea, onSelectQuiz }) => {
  const { user } = useAuth();
  const { t, language } = useI18n();
  const isAdmin = user?.role === 'administrador';
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterArea, setFilterArea] = useState<string>(selectedArea || '');
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    api.getQuizzes(filterArea ? { area: filterArea } : undefined)
      .then((res) => setQuizzes(res.data || []))
      .catch((err) => console.log('Error cargando quizzes:', err))
      .finally(() => setLoading(false));
  }, [filterArea]);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-ludika-line bg-[#F8F1E2] p-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-ludika-mauve">
            {t('quizzes.kicker')}
          </span>
          <h1 className="font-display text-3xl font-bold text-ludika-night tracking-tight mt-1">
            {t('quizzes.title')}
          </h1>
          <p className="text-sm sm:text-base text-ludika-plum mt-1.5">
            {t('quizzes.desc')}
          </p>
        </div>
        <Quetzalcoatl className="w-24 shrink-0 hidden sm:block" mood="excited" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setFilterArea('')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterArea === '' ? 'bg-ludika-primary text-white' : 'bg-ludika-soft text-ludika-plum border border-ludika-line hover:bg-ludika-rose'
            }`}
          >
            {t('common.all')}
          </button>
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as CulturalArea[]).map((area) => (
            <button
              key={area}
              onClick={() => setFilterArea(area)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                filterArea === area ? 'bg-ludika-primary text-white' : 'bg-ludika-soft text-ludika-plum border border-ludika-line hover:bg-ludika-rose'
              }`}
            >
              {t(`area.${area}`)}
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
                  <span>{t(`area.${area}`)}</span>
                </button>
              ))}
            </>
          )}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('quizzes.searchPlaceholder')}
            className="w-full rounded-xl border border-ludika-line bg-white py-2 pl-9 pr-3 text-sm focus:border-ludika-primary focus:ring-ludika-primary"
          />
        </label>
      </div>

      <GrecaDivider />

      {loading ? (
        <div className="text-center py-16 text-slate-400 font-medium text-sm">{t('quizzes.loading')}</div>
      ) : quizzes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border-2 border-ludika-rose shadow-sm max-w-md mx-auto">
          <HelpCircle className="w-10 h-10 text-ludika-mauve mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-800">{t('quizzes.emptyTitle')}</h3>
          <p className="text-xs text-slate-500 mt-1">
            {t('quizzes.emptyDesc')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {quizzes
            .filter((quiz) => `${quiz.title} ${quiz.description} ${quiz.area}`.toLowerCase().includes(search.toLowerCase()))
            .map((quiz) => {
              const visual = !quiz.isAdminOnly ? getCulturalVisual(quiz.area, quiz.id, language) : null;
              return (
                <div
                  key={quiz.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-ludika-line hover:border-ludika-mauve hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {visual ? (
                      <div className="relative h-36 w-full overflow-hidden bg-ludika-rose">
                        <img
                          src={visual.image}
                          alt={visual.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#202A24]/75 via-[#202A24]/15 to-transparent" />
                        <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-ludika-night backdrop-blur-sm">
                            <MapPin className="h-2.5 w-2.5 text-ludika-mauve" />
                            {visual.region}
                          </span>
                          <span className="rounded-full bg-[#202A24]/75 px-2.5 py-0.5 text-[10px] font-bold capitalize text-white backdrop-blur-sm">
                            {t('quizzes.difficulty', { level: t(`difficulty.${quiz.difficulty}`) })}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-3 bg-gradient-to-r from-amber-500 to-amber-700" />
                    )}

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-ludika-rose text-ludika-plum border border-ludika-line">
                            {t(`area.${quiz.area}`)}
                          </span>
                          {quiz.isAdminOnly && (
                            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                              <Crown className="w-2.5 h-2.5 text-amber-600" />
                              {t('quizzes.adminBadge')}
                            </span>
                          )}
                        </div>
                        {!visual && (
                          <span className="text-xs text-slate-500 font-semibold capitalize">
                            {t('quizzes.difficulty', { level: t(`difficulty.${quiz.difficulty}`) })}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-ludika-night font-display">{quiz.title}</h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{quiz.description}</p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-ludika-line/60 bg-ludika-soft/45 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-600 font-medium">
                      {quiz.timeLimit && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-ludika-mauve" />
                          {quiz.timeLimit} {t('common.min')}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-ludika-primary" />
                        {t('quizzes.passing', { score: quiz.passingScore })}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectQuiz(quiz.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition-all"
                    >
                      <Trophy className="w-3.5 h-3.5 text-amber-300" />
                      <span>{t('quizzes.start')}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};
