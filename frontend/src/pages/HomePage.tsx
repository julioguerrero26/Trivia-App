import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { CulturalArea, Quiz } from '../types';
import { Landmark, Sparkles, Utensils, Palette, ArrowRight, MapPin, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { InteractiveQuetzalcoatlHero, Quetzalcoatl } from '../components/Quetzalcoatl';
import {
  PapelPicadoBanner,
  GrecaDivider,
  getCulturalVisual,
  MEXICO_GALLERY_HIGHLIGHTS,
} from '../components/MexicanMotifs';

interface HomePageProps {
  onSelectArea: (area: CulturalArea) => void;
  onNavigate: (tab: string) => void;
  onSelectQuiz: (quizId: string) => void;
}

const AREA_META: Record<
  Extract<CulturalArea, 'historia' | 'tradiciones' | 'gastronomia' | 'arte'>,
  { title: string; icon: any; desc: string }
> = {
  historia: {
    title: 'Historia de México',
    icon: Landmark,
    desc: 'Recorre las etapas clave desde las culturas mesoamericanas hasta el México actual.',
  },
  tradiciones: {
    title: 'Tradiciones Vivas',
    icon: Sparkles,
    desc: 'Conoce festividades, rituales y costumbres que dan identidad a cada región.',
  },
  gastronomia: {
    title: 'Gastronomía Patrimonio',
    icon: Utensils,
    desc: 'Descubre ingredientes ancestrales, platillos típicos y sabores patrimonio de la humanidad.',
  },
  arte: {
    title: 'Arte y Artesanías',
    icon: Palette,
    desc: 'Aprecia el muralismo, los alebrijes, la Talavera, la música y la arquitectura mexicana.',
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
    try {
      saved = savedKey ? JSON.parse(localStorage.getItem(savedKey) || 'null') : null;
    } catch {
      saved = null;
    }
    if (saved?.quizId) {
      api
        .getQuiz(saved.quizId)
        .then((quiz) => {
          setFeaturedQuiz(quiz);
          setSavedQuestion(saved!.currentIndex + 1);
        })
        .catch(() => {
          api.getQuizzes().then((res) => setFeaturedQuiz(res.data?.[0] || null));
        });
    } else {
      api
        .getQuizzes()
        .then((res) => setFeaturedQuiz(res.data?.[0] || null))
        .catch(() => setFeaturedQuiz(null));
    }
  }, [user?.id]);

  const featuredVisual = featuredQuiz ? getCulturalVisual(featuredQuiz.area, featuredQuiz.id) : null;

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Principal con Papel Picado y Quetzalcóatl Interactivo */}
      <section className="relative overflow-hidden rounded-3xl border border-ludika-line bg-[#F8F1E2] shadow-sm">
        <PapelPicadoBanner className="pt-1" />

        <div aria-hidden="true" className="absolute -left-14 -bottom-16 h-64 w-64 rounded-full border-[22px] border-[#E7D9BD]/45" />

        <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-6 pb-9 pt-4 sm:px-10 sm:pb-12 md:grid-cols-[1.15fr_.85fr]">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-ludika-line bg-white/85 px-3.5 py-1 text-xs font-bold uppercase tracking-[.14em] text-ludika-primary shadow-sm">
              <Sparkles size={14} className="text-ludika-mauve" /> Aprende México jugando
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ludika-night sm:text-5xl">
              México tiene mil historias.{' '}
              <span className="text-ludika-primary">¿Cuál descubrirás hoy?</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-ludika-plum sm:text-lg">
              Viaja por las pirámides, las ofrendas de cempasúchil, los sabores del mole y la magia de nuestros pueblos.{' '}
              <strong className="font-semibold text-ludika-night">Quetzalcóatl</strong> te guía en cada reto.
            </p>

            {/* Tira visual miniatura de México */}
            <div className="mt-5 flex items-center justify-center md:justify-start gap-3">
              <div className="flex -space-x-2.5">
                {['/images/mexico-historia.jpg', '/images/mexico-tradiciones.jpg', '/images/mexico-gastronomia.jpg', '/images/mexico-arte.jpg'].map(
                  (src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt="Postales de cultura mexicana"
                      className="h-10 w-10 rounded-full border-2 border-[#FFFCF5] object-cover shadow-sm"
                    />
                  ),
                )}
              </div>
              <span className="text-xs font-semibold text-ludika-plum">
                Historia · Tradiciones · Gastronomía · Arte
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <button
                onClick={() => onNavigate('quizzes')}
                className="inline-flex items-center gap-2 rounded-xl bg-ludika-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-ludika-primary/20 transition hover:bg-ludika-plum active:scale-95"
              >
                <span>Ir a cuestionarios</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('lessons')}
                className="rounded-xl border border-ludika-line bg-white/85 px-5 py-3 text-sm font-semibold text-ludika-night transition hover:bg-white"
              >
                Explorar lecciones
              </button>
            </div>
          </div>

          <InteractiveQuetzalcoatlHero onStartQuiz={() => onNavigate('quizzes')} />
        </div>
      </section>

      {/* Reto recomendado con foto mexicana + Quetzalcóatl */}
      {featuredQuiz && featuredVisual && (
        <section
          aria-label="Retomar cuestionario"
          className="grid overflow-hidden rounded-2xl border border-ludika-line bg-ludika-soft shadow-sm md:grid-cols-[1.25fr_.75fr]"
        >
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[.14em] text-ludika-primary">
                {savedQuestion ? 'Retoma tu cuestionario' : 'Reto recomendado de hoy'}
              </span>
              <span className="rounded-full bg-ludika-rose px-2.5 py-0.5 text-[10px] font-bold text-ludika-mauve border border-ludika-line">
                {featuredVisual.region}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ludika-night">{featuredQuiz.title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-ludika-plum">{featuredQuiz.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onSelectQuiz(featuredQuiz.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-ludika-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-ludika-plum transition active:scale-95"
              >
                {savedQuestion ? 'Continuar' : 'Comenzar'} <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-slate-600 font-medium">
                {savedQuestion
                  ? `Pregunta ${savedQuestion} de ${featuredQuiz._count?.questions || featuredQuiz.questions?.length || '?'}`
                  : `${featuredQuiz._count?.questions || featuredQuiz.questions?.length || '—'} preguntas · ${featuredQuiz.difficulty}`}
              </span>
            </div>
          </div>

          <div className="relative min-h-[200px] overflow-hidden bg-ludika-rose">
            <img
              src={featuredVisual.image}
              alt={featuredVisual.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17483D]/85 via-[#17483D]/25 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 rounded-xl bg-white/92 p-2.5 backdrop-blur-sm border border-ludika-line">
              <Quetzalcoatl className="w-11 shrink-0" animated={false} mood="encouraging" />
              <p className="text-xs font-bold text-ludika-plum leading-snug">
                ¡Vamos por ese reto sobre México!
              </p>
            </div>
          </div>
        </section>
      )}

      <GrecaDivider label="Explora por área cultural" />

      {/* Áreas culturales principales con fotografía real */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ludika-night">
              Áreas culturales de México
            </h2>
            <p className="mt-1 text-sm text-ludika-plum">
              Elige una temática y descubre cuestionarios ilustrados sobre nuestro patrimonio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as const).map((areaKey) => {
            const meta = AREA_META[areaKey];
            const visual = getCulturalVisual(areaKey);
            const Icon = meta.icon;
            return (
              <article
                key={areaKey}
                role="button"
                tabIndex={0}
                onClick={() => onSelectArea(areaKey)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectArea(areaKey);
                  }
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-ludika-line bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-ludika-mauve hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ludika-primary"
              >
                {/* Fotografía del área */}
                <div className="relative h-44 w-full overflow-hidden bg-ludika-rose">
                  <img
                    src={visual.image}
                    alt={visual.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#202A24]/75 via-[#202A24]/15 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-ludika-night shadow-sm backdrop-blur-sm">
                    <MapPin className="h-3 w-3 text-ludika-mauve" />
                    <span>{visual.region}</span>
                  </div>
                  <span className="absolute bottom-3 left-3 rounded-full bg-ludika-primary/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {visual.badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ludika-rose text-ludika-primary border border-ludika-line">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ludika-night">{meta.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-ludika-plum">{meta.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ludika-primary group-hover:text-ludika-plum">
                        Ver cuestionarios <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <GrecaDivider label="Postales de México" />

      {/* Galería visual interactiva: Postales de México */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ludika-night flex items-center gap-2">
              <Camera className="h-5 w-5 text-ludika-mauve" />
              <span>Descubre México en imágenes</span>
            </h2>
            <p className="mt-1 text-sm text-ludika-plum">
              Haz clic en cualquier postal para explorar cuestionarios de esa tradición o región.
            </p>
          </div>
          <button
            onClick={() => onNavigate('lessons')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-ludika-line bg-white px-4 py-2 text-xs font-bold text-ludika-primary hover:bg-ludika-rose transition"
          >
            <span>Leer lecciones</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {MEXICO_GALLERY_HIGHLIGHTS.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onSelectArea(item.area)}
              className="group relative overflow-hidden rounded-2xl border border-ludika-line bg-ludika-night text-left shadow-sm transition hover:-translate-y-1 hover:border-ludika-mauve hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ludika-primary"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.region}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#172821]/90 via-[#172821]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E4A447]">
                  {item.region}
                </span>
                <span className="block font-display text-sm font-bold text-white leading-tight mt-0.5">
                  {item.title}
                </span>
                <span className="block text-[11px] text-white/80 leading-tight mt-0.5">{item.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
