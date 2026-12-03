import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Lesson, CulturalArea } from '../types';
import { BookOpen, CheckCircle, ArrowLeft, Sparkles, Award, Crown, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LessonsPageProps {
  selectedArea?: CulturalArea | null;
  onOpenAuth: () => void;
}

export const LessonsPage: React.FC<LessonsPageProps> = ({ selectedArea, onOpenAuth }) => {
  const { user, isAuthenticated } = useAuth();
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
      setReadSuccess(`¡Completado! Sumaste +${res.pointsEarned} puntos a tu perfil.`);
      setTimeout(() => setReadSuccess(null), 4000);
    } catch (err: any) {
      setReadSuccess(err.message || 'Error al registrar lección');
    }
  };

  if (activeLesson) {
    return (
      <div className="max-w-3xl mx-auto py-6 space-y-6">
        <button
          onClick={() => setActiveLesson(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ludika-primary hover:text-ludika-plum transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al listado</span>
        </button>

        <article className="bg-white rounded-3xl p-6 sm:p-10 border border-ludika-line space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-lilac-100 text-lilac-800">
              {activeLesson.area}
            </span>
            <span className="text-xs text-slate-400 capitalize font-medium">
              Nivel: {activeLesson.difficulty}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-ludika-night leading-tight font-display">
            {activeLesson.title}
          </h1>

          {activeLesson.summary && (
            <div className="p-4 bg-cobalt-50/70 rounded-2xl border border-cobalt-100 text-xs sm:text-sm text-cobalt-900 font-medium">
              💡 <span className="font-bold">Resumen:</span> {activeLesson.summary}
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

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">¿Completaste la lectura?</span>
            <button
              onClick={() => handleMarkAsRead(activeLesson.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-cobalt-600 hover:bg-cobalt-700 active:scale-95 text-white text-xs font-bold rounded-xl shadow-subtle transition"
            >
              <CheckCircle className="w-4 h-4 text-lilac-200" />
              <span>Marcar como Leída (+5 pts)</span>
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-ludika-night tracking-tight">Lecciones culturales</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Lecturas breves para conocer las raíces, expresiones y sabores de México antes de poner a prueba tus conocimientos.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setFilterArea('')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterArea === '' ? 'bg-ludika-primary text-white' : 'bg-ludika-soft text-ludika-plum hover:bg-ludika-rose'
            }`}
          >
            Todas
          </button>
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as CulturalArea[]).map((area) => (
            <button
              key={area}
              onClick={() => setFilterArea(area)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
              filterArea === area ? 'bg-ludika-primary text-white' : 'bg-ludika-soft text-ludika-plum hover:bg-ludika-rose'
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
          <label className="relative block w-full lg:max-w-xs"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Buscar una lección" className="w-full rounded-xl border-ludika-line pl-9 text-sm focus:border-ludika-primary focus:ring-ludika-primary"/></label>
      </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-400 font-medium text-sm">Cargando lecciones...</div>
      ) : lessons.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-surface-border shadow-subtle max-w-md mx-auto">
          <BookOpen className="w-10 h-10 text-lilac-400 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-800">No hay lecciones disponibles</h3>
          <p className="text-xs text-slate-500 mt-1">Ejecuta el seed en el backend para poblar los temas de muestra.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {lessons.filter((lesson) => `${lesson.title} ${lesson.summary || ''} ${lesson.area}`.toLowerCase().includes(search.toLowerCase())).map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => setActiveLesson(lesson)}
              className="bg-white rounded-2xl p-6 border border-ludika-line hover:border-ludika-mauve transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lilac-100 text-lilac-800">
                    {lesson.area}
                  </span>
                  {lesson.isAdminOnly && (
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
                      <Crown className="w-2.5 h-2.5 text-amber-600" />
                      Admin
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-3 font-display">{lesson.title}</h3>
                <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                  {lesson.summary || lesson.content.substring(0, 110) + '...'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-cobalt-600">
                <span>Leer tema</span>
                <Award className="w-4 h-4 text-lilac-600" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
