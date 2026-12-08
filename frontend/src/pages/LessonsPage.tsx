import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Lesson, CulturalArea } from '../types';
import { BookOpen, CheckCircle, ArrowLeft, Sparkles, Award, Crown, Search, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
import { getCulturalVisual, GrecaDivider } from '../components/MexicanMotifs';
import { Quetzalcoatl } from '../components/Quetzalcoatl';

interface LessonsPageProps {
  selectedArea?: CulturalArea | null;
  onOpenAuth: () => void;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({ selectedArea, onOpenAuth }) => {
  const { user, isAuthenticated } = useAuth();
  const { t, language } = useI18n();
  const isAdmin = user?.role === 'administrador';
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [filterArea, setFilterArea] = useState<string>(selectedArea || '');
  const [readSuccess, setReadSuccess] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    api.getLessons(filterArea ? { area: filterArea } : undefined)
      .then((res) => setLessons(res.data || []))
      .catch((err) => console.log('Error cargando lecciones:', err))
      .finally(() => setLoading(false));
  }, [filterArea]);

  const handleMarkAsRead = async (lessonId: string) => {
    if (!isAuthenticated) {
      onOpenAuth();
      return;
    }

    try {
      const res = await api.markLessonAsRead(lessonId);
      setReadSuccess(t('lessons.completed', { points: res.pointsEarned }));
      setTimeout(() => setReadSuccess(null), 4000);
    } catch (err: any) {
      setReadSuccess(err.message || t('lessons.readError'));
    }
  };

  if (activeLesson) {
    const visual = !activeLesson.isAdminOnly ? getCulturalVisual(activeLesson.area, activeLesson.id, language) : null;

    return (
      <div className="max-w-3xl mx-auto py-6 space-y-6">
        <button
          onClick={() => setActiveLesson(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ludika-primary hover:text-ludika-plum transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('lessons.back')}</span>
        </button>

        <article className="bg-white rounded-3xl overflow-hidden border border-ludika-line shadow-sm">
          {visual && (
            <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-ludika-rose">
              <img src={visual.image} alt={visual.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#202A24]/80 via-[#202A24]/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ludika-night backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-ludika-mauve" />
                  {visual.region}
                </span>
                <span className="rounded-full bg-ludika-primary/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {visual.badge}
                </span>
              </div>
            </div>
          )}

          <div className="p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-ludika-rose text-ludika-plum border border-ludika-line">
                {t(`area.${activeLesson.area}`)}
              </span>
              <span className="text-xs text-slate-500 capitalize font-medium">
                {t('lessons.level', { level: t(`difficulty.${activeLesson.difficulty}`) })}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-ludika-night leading-tight font-display">
              {activeLesson.title}
            </h1>

            {activeLesson.summary && (
              <div className="p-4 bg-ludika-soft rounded-2xl border border-ludika-line text-xs sm:text-sm text-ludika-plum font-medium flex items-start gap-3">
                <Quetzalcoatl className="w-10 shrink-0" animated={false} mood="wise" />
                <div>
                  <span className="font-bold text-ludika-night block mb-0.5">{t('lessons.summaryTitle')}</span>
                  {activeLesson.summary}
                </div>
              </div>
            )}

            <div className="text-ludika-plum text-base sm:text-lg leading-8 whitespace-pre-line space-y-4">
              {activeLesson.content}
            </div>

            {readSuccess && (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{readSuccess}</span>
              </div>
            )}

            <div className="pt-6 border-t border-ludika-line flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 font-medium">{t('lessons.readQuestion')}</span>
              <button
                onClick={() => handleMarkAsRead(activeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-sm transition"
              >
                <CheckCircle className="w-4 h-4 text-ludika-rose" />
                <span>{t('lessons.markRead')}</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-ludika-line bg-[#F8F1E2] p-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-ludika-mauve">
              {t('lessons.kicker')}
            </span>
            <h1 className="font-display text-3xl font-bold text-ludika-night tracking-tight mt-1">
              {t('lessons.title')}
            </h1>
            <p className="text-sm sm:text-base text-ludika-plum mt-1.5 max-w-2xl">
              {t('lessons.desc')}
            </p>
          </div>
          <Quetzalcoatl className="w-24 shrink-0 hidden sm:block" mood="wise" />
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setFilterArea('')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterArea === '' ? 'bg-ludika-primary text-white' : 'bg-ludika-soft text-ludika-plum border border-ludika-line hover:bg-ludika-rose'
              }`}
            >
              {t('common.all')}
            </button>
            {(['historia', 'tradiciones', 'gastronomia', 'arte'] as CulturalArea[]).map((area) => (
              <button
                key={area}
                onClick={() => setFilterArea(area)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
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
          <label className="relative block w-full lg:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('lessons.searchPlaceholder')}
              className="w-full rounded-xl border border-ludika-line bg-white py-2 pl-9 pr-3 text-sm focus:border-ludika-primary focus:ring-ludika-primary"
            />
          </label>
        </div>
      </div>

      <GrecaDivider />

      {loading ? (
        <div className="text-center py-16 text-slate-400 font-medium text-sm">{t('lessons.loading')}</div>
      ) : lessons.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-ludika-line shadow-sm max-w-md mx-auto">
          <BookOpen className="w-10 h-10 text-ludika-mauve mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-800">{t('lessons.emptyTitle')}</h3>
          <p className="text-xs text-slate-500 mt-1">{t('lessons.emptyDesc')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons
            .filter((lesson) => `${lesson.title} ${lesson.summary || ''} ${lesson.area}`.toLowerCase().includes(search.toLowerCase()))
            .map((lesson) => {
              const visual = !lesson.isAdminOnly ? getCulturalVisual(lesson.area, lesson.id, language) : null;
              return (
                <div
                  key={lesson.id}
                  onClick={() => setActiveLesson(lesson)}
                  className="group bg-white rounded-2xl overflow-hidden border border-ludika-line hover:border-ludika-mauve hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {visual ? (
                      <div className="relative h-40 w-full overflow-hidden bg-ludika-rose">
                        <img
                          src={visual.image}
                          alt={visual.alt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#202A24]/70 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-ludika-night backdrop-blur-sm">
                          <MapPin className="h-2.5 w-2.5 text-ludika-mauve" />
                          {visual.region}
                        </span>
                      </div>
                    ) : (
                      <div className="h-3 bg-gradient-to-r from-amber-500 to-amber-700" />
                    )}

                    <div className="p-5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-ludika-rose text-ludika-plum border border-ludika-line">
                          {t(`area.${lesson.area}`)}
                        </span>
                        {lesson.isAdminOnly && (
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                            <Crown className="w-2.5 h-2.5 text-amber-600" />
                            {t('common.admin')}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-ludika-night mt-3 font-display group-hover:text-ludika-primary transition-colors">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {lesson.summary || lesson.content.substring(0, 110) + '...'}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-ludika-line/60 bg-ludika-soft/50 flex items-center justify-between text-xs font-bold text-ludika-primary">
                    <span>{t('lessons.readFull')}</span>
                    <Award className="w-4 h-4 text-ludika-mauve" />
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};
