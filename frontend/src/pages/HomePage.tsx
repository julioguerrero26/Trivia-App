import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { CulturalArea, Quiz } from '../types';
import { Landmark, Sparkles, Utensils, Palette, ArrowRight, MapPin, Camera, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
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
  { titleKey: string; icon: any; descKey: string }
> = {
  historia: {
    titleKey: 'area.historia.title',
    icon: Landmark,
    descKey: 'area.historia.desc',
  },
  tradiciones: {
    titleKey: 'area.tradiciones.title',
    icon: Sparkles,
    descKey: 'area.tradiciones.desc',
  },
  gastronomia: {
    titleKey: 'area.gastronomia.title',
    icon: Utensils,
    descKey: 'area.gastronomia.desc',
  },
  arte: {
    titleKey: 'area.arte.title',
    icon: Palette,
    descKey: 'area.arte.desc',
  },
};

type GalleryItem = (typeof MEXICO_GALLERY_HIGHLIGHTS)[number] & {
  title: string;
  subtitle: string;
  region: string;
};

export const HomePage: React.FC<HomePageProps> = ({ onSelectArea, onNavigate, onSelectQuiz }) => {
  const { user } = useAuth();
  const { t, language } = useI18n();
  const [featuredQuiz, setFeaturedQuiz] = useState<Quiz | null>(null);
  const [savedQuestion, setSavedQuestion] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedImage]);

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

  const featuredVisual = featuredQuiz ? getCulturalVisual(featuredQuiz.area, featuredQuiz.id, language) : null;

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Principal con Papel Picado y Quetzalcóatl Interactivo */}
      <section className="relative overflow-hidden rounded-3xl border border-ludika-line bg-[#F8F1E2] shadow-sm">
        <PapelPicadoBanner className="pt-1" />

        <div aria-hidden="true" className="absolute -left-14 -bottom-16 h-64 w-64 rounded-full border-[22px] border-[#E7D9BD]/45" />

        <div className="relative mx-auto grid max-w-5xl items-center gap-8 px-6 pb-9 pt-4 sm:px-10 sm:pb-12 md:grid-cols-[1.15fr_.85fr]">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-ludika-line bg-white/85 px-3.5 py-1 text-xs font-bold uppercase tracking-[.14em] text-ludika-primary shadow-sm">
              <Sparkles size={14} className="text-ludika-mauve" /> {t('home.hero.badge')}
            </span>

            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-ludika-night sm:text-5xl">
              {t('home.hero.title1')}{' '}
              <span className="text-ludika-primary">{t('home.hero.title2')}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-ludika-plum sm:text-lg">
              {t('home.hero.desc')}{' '}
              <strong className="font-semibold text-ludika-night">Quetzalcóatl</strong> {t('home.hero.descAfter')}
            </p>

            {/* Tira visual miniatura de México */}
            <div className="mt-5 flex items-center justify-center md:justify-start gap-3">
              <div className="flex -space-x-2.5">
                {['/images/mexico-historia.jpg', '/images/mexico-tradiciones.jpg', '/images/mexico-gastronomia.jpg', '/images/mexico-arte.jpg'].map(
                  (src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={t('home.hero.postcardsAlt')}
                      className="h-10 w-10 rounded-full border-2 border-[#FFFCF5] object-cover shadow-sm"
                    />
                  ),
                )}
              </div>
              <span className="text-xs font-semibold text-ludika-plum">
                {t('home.hero.areasStrip')}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <button
                onClick={() => onNavigate('quizzes')}
                className="inline-flex items-center gap-2 rounded-xl bg-ludika-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-ludika-primary/20 transition hover:bg-ludika-plum active:scale-95"
              >
                <span>{t('home.hero.goQuizzes')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('lessons')}
                className="rounded-xl border border-ludika-line bg-white/85 px-5 py-3 text-sm font-semibold text-ludika-night transition hover:bg-white"
              >
                {t('home.hero.exploreLessons')}
              </button>
            </div>
          </div>

          <InteractiveQuetzalcoatlHero onStartQuiz={() => onNavigate('quizzes')} />
        </div>
      </section>

      {/* Reto recomendado con foto mexicana + Quetzalcóatl */}
      {featuredQuiz && featuredVisual && (
        <section
          aria-label={t('home.aria.resume')}
          className="grid overflow-hidden rounded-2xl border border-ludika-line bg-ludika-soft shadow-sm md:grid-cols-[1.25fr_.75fr]"
        >
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[.14em] text-ludika-primary">
                {savedQuestion ? t('home.featured.resume') : t('home.featured.today')}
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
                {savedQuestion ? t('home.featured.continue') : t('home.featured.start')} <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-slate-600 font-medium">
                {savedQuestion
                  ? t('home.featured.questionOf', {
                      current: savedQuestion,
                      total: featuredQuiz._count?.questions || featuredQuiz.questions?.length || '?',
                    })
                  : t('home.featured.questions', {
                      count: featuredQuiz._count?.questions || featuredQuiz.questions?.length || '—',
                      difficulty: t(`difficulty.${featuredQuiz.difficulty}`),
                    })}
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
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 rounded-xl bg-white/95 p-2.5 backdrop-blur-sm border border-ludika-line">
              <Quetzalcoatl className="w-11 shrink-0" animated={false} mood="encouraging" />
              <p className="text-xs font-bold text-ludika-plum leading-snug">
                {t('home.featured.cheer')}
              </p>
            </div>
          </div>
        </section>
      )}

      <GrecaDivider label={t('home.exploreDivider')} />

      {/* Áreas culturales principales con fotografía real */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ludika-night">
              {t('home.areas.title')}
            </h2>
            <p className="mt-1 text-sm text-ludika-plum">
              {t('home.areas.desc')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as const).map((areaKey) => {
            const meta = AREA_META[areaKey];
            const visual = getCulturalVisual(areaKey, undefined, language);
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
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-ludika-night shadow-sm backdrop-blur-sm">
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
                      <h3 className="font-display text-xl font-semibold text-ludika-night">{t(meta.titleKey)}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-ludika-plum">{t(meta.descKey)}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ludika-primary group-hover:text-ludika-plum">
                        {t('home.areas.view')} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <GrecaDivider label={t('home.gallery.divider')} />

      {/* Galería visual interactiva: Postales de México */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ludika-night flex items-center gap-2">
              <Camera className="h-5 w-5 text-ludika-mauve" />
              <span>{t('home.gallery.title')}</span>
            </h2>
            <p className="mt-1 text-sm text-ludika-plum">
              {t('home.gallery.desc')}
            </p>
          </div>
          <button
            onClick={() => onNavigate('lessons')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-ludika-line bg-white px-4 py-2 text-xs font-bold text-ludika-primary hover:bg-ludika-rose transition"
          >
            <span>{t('home.gallery.read')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {MEXICO_GALLERY_HIGHLIGHTS.map((item) => {
            const title = t(`motifs.gallery.${item.key}.title`);
            const subtitle = t(`motifs.gallery.${item.key}.subtitle`);
            const region = t(`motifs.gallery.${item.key}.region`);
            return (
            <button
              key={item.key}
              type="button"
              onClick={() => setSelectedImage({ ...item, title, subtitle, region })}
              className="group relative overflow-hidden rounded-2xl border border-ludika-line bg-ludika-night text-left shadow-sm transition hover:-translate-y-1 hover:border-ludika-mauve hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ludika-primary"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={`${title} — ${region}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#172821]/90 via-[#172821]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#E4A447]">
                  {region}
                </span>
                <span className="block font-display text-sm font-bold text-white leading-tight mt-0.5">
                  {title}
                </span>
                <span className="block text-[11px] text-white/80 leading-tight mt-0.5">{subtitle}</span>
              </div>
            </button>
            );
          })}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2B28]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-ludika-night shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label={t('common.close')}
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedImage.image}
              alt={`${selectedImage.title} — ${selectedImage.region}`}
              className="max-h-[78vh] w-full object-contain bg-black/30"
            />
            <div className="flex flex-col gap-3 border-t border-white/10 bg-[#1A2B27] px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#E4A447]">
                  {selectedImage.region}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">{selectedImage.title}</h3>
                <p className="mt-0.5 text-sm text-white/75">{selectedImage.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const area = selectedImage.area;
                  setSelectedImage(null);
                  onSelectArea(area);
                }}
                className="inline-flex items-center gap-2 self-start rounded-xl bg-[#E4A447] px-4 py-2 text-sm font-semibold text-[#2B1A14] transition hover:brightness-105"
              >
                <span>{t('home.areas.view')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
