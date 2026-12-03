import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { CulturalArea, Quiz } from '../types';
import { Landmark, Sparkles, Utensils, Palette, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Quetzalcoatl } from '../components/Quetzalcoatl';

interface HomePageProps {
  onSelectArea: (area: CulturalArea) => void;
  onNavigate: (tab: string) => void;
  onSelectQuiz: (quizId: string) => void;
}

const AREA_META: Record<Extract<CulturalArea, 'historia' | 'tradiciones' | 'gastronomia' | 'arte'>, { title: string; icon: any; desc: string }> = {
  historia: {
    title: 'Historia',
    icon: Landmark,
    desc: 'Recorre las etapas clave desde las culturas originarias hasta el México actual.',
  },
  tradiciones: {
    title: 'Tradiciones',
    icon: Sparkles,
    desc: 'Conoce festividades, rituales y costumbres que dan identidad a cada región.',
  },
  gastronomia: {
    title: 'Gastronomía',
    icon: Utensils,
    desc: 'Descubre ingredientes ancestrales, platillos típicos y sabores patrimonio del país.',
  },
  arte: {
    title: 'Arte',
    icon: Palette,
    desc: 'Aprecia el muralismo, la arquitectura, la música y las artesanías mexicanas.',
  },

};

export const HomePage: React.FC<HomePageProps> = ({ onSelectArea, onNavigate, onSelectQuiz }) => {
  const { user } = useAuth();
  const [featuredQuiz, setFeaturedQuiz] = useState<Quiz | null>(null);
  const [savedQuestion, setSavedQuestion] = useState<number | null>(null);


  useEffect(() => {
    const prefix = `ludika_quiz_progress_${user?.id || 'guest'}_`;
    const savedKey = Object.keys(localStorage).find((key) => key.startsWith(prefix));
    let saved: { quizId: string; currentIndex: number } | null = null;
    try { saved = savedKey ? JSON.parse(localStorage.getItem(savedKey) || 'null') : null; } catch { saved = null; }
    if (saved?.quizId) {
      api.getQuiz(saved.quizId).then((quiz) => { setFeaturedQuiz(quiz); setSavedQuestion(saved.currentIndex + 1); }).catch(() => {
        api.getQuizzes().then((res) => setFeaturedQuiz(res.data?.[0] || null));
      });
    } else {
      api.getQuizzes().then((res) => setFeaturedQuiz(res.data?.[0] || null)).catch(() => setFeaturedQuiz(null));
    }
  }, [user?.id]);

  return (
    <div className="space-y-10 pb-20">
      <section className="relative overflow-hidden rounded-3xl border border-ludika-line bg-[#F8F1E2] px-6 py-9 sm:px-10 sm:py-12">
        <div aria-hidden="true" className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[24px] border-[#E7D9BD]/40" />
        <div className="relative mx-auto grid max-w-5xl items-center gap-5 md:grid-cols-[1.2fr_.8fr]">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-ludika-line bg-white/70 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-ludika-primary"><Sparkles size={14}/> Aprende jugando</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ludika-night sm:text-5xl">México tiene mil historias. ¿Cuál descubrirás hoy?</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-ludika-plum sm:text-lg">Explora historia, tradiciones, gastronomía y arte con retos y lecciones breves. Quetzalcóatl te acompaña en el camino.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <button onClick={() => onNavigate('quizzes')} className="rounded-xl bg-ludika-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-ludika-plum">Ir a cuestionarios</button>
              <button onClick={() => onNavigate('lessons')} className="rounded-xl border border-ludika-line bg-white/70 px-5 py-3 text-sm font-semibold text-ludika-night transition hover:bg-white">Explorar lecciones</button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs">
            <div className="absolute inset-5 rounded-full bg-[#E4A447]/20 blur-2xl" />
            <Quetzalcoatl className="relative w-full drop-shadow-sm" />
            <div className="mx-auto -mt-2 w-fit rounded-full border border-ludika-line bg-white/90 px-4 py-2 text-center shadow-sm">
              <span className="block text-sm font-bold text-ludika-plum">¡Hola, soy Quetzalcóatl!</span>
              <span className="block text-xs text-ludika-primary">Tu guía por la cultura de México</span>
            </div>
          </div>
        </div>
      </section>

      {featuredQuiz && <section aria-label="Retomar cuestionario" className="grid overflow-hidden rounded-2xl border border-ludika-line bg-ludika-soft md:grid-cols-[1.2fr_.8fr]">
        <div className="p-6 sm:p-8"><span className="text-xs font-semibold uppercase tracking-[.14em] text-ludika-primary">{savedQuestion ? 'Retoma tu cuestionario' : 'Reto recomendado'}</span><h2 className="mt-3 font-display text-2xl font-semibold text-ludika-night">{featuredQuiz.title}</h2><p className="mt-2 max-w-xl text-sm leading-6 text-ludika-plum">{featuredQuiz.description}</p><div className="mt-5 flex flex-wrap items-center gap-4"><button onClick={() => onSelectQuiz(featuredQuiz.id)} className="inline-flex items-center gap-2 rounded-xl bg-ludika-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-ludika-plum">{savedQuestion ? 'Continuar' : 'Comenzar'} <ArrowRight className="h-4 w-4"/></button><span className="text-xs text-slate-600">{savedQuestion ? `Pregunta ${savedQuestion} de ${featuredQuiz._count?.questions || featuredQuiz.questions?.length || '?'}` : `${featuredQuiz._count?.questions || featuredQuiz.questions?.length || '—'} preguntas · ${featuredQuiz.difficulty}`}</span></div></div>
        <div className="hidden items-center justify-center bg-ludika-rose p-5 md:flex"><div className="w-52"><Quetzalcoatl className="w-full"/><p className="-mt-1 text-center text-xs font-semibold text-ludika-plum">¡Vamos por ese reto!</p></div></div>
      </section>}

      <section className="space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ludika-night">Áreas culturales principales</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as const).map((areaKey) => {
            const meta = AREA_META[areaKey];
            const Icon = meta.icon;
            return <article key={areaKey} role="button" tabIndex={0} onClick={() => onSelectArea(areaKey)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectArea(areaKey); } }} className="group cursor-pointer rounded-2xl border border-ludika-line bg-white p-6 transition-colors hover:border-ludika-mauve focus-visible:outline focus-visible:outline-2 focus-visible:outline-ludika-primary">
              <div className="flex items-start gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ludika-rose text-ludika-primary"><Icon size={22}/></span><div><h3 className="font-display text-xl font-semibold text-ludika-night">{meta.title}</h3><p className="mt-2 text-sm leading-6 text-ludika-plum">{meta.desc}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ludika-primary group-hover:text-ludika-plum">Ver cuestionarios <ArrowRight size={16}/></span></div></div>
            </article>;
          })}
        </div>
      </section>
    </div>
  );
};
