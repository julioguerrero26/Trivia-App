import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Category, CulturalArea } from '../types';
import { Landmark, Sparkles, Utensils, Palette, ArrowRight, BookOpen, Trophy, Code2, Languages, BookMarked, Crown, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HomePageProps {
  onSelectArea: (area: CulturalArea) => void;
  onNavigate: (tab: string) => void;
}

const AREA_META: Record<
  CulturalArea,
  {
    title: string;
    tag: string;
    icon: any;
    cardBorder: string;
    cardBg: string;
    iconBg: string;
    iconColor: string;
    badgeStyle: string;
    buttonColor: string;
    desc: string;
  }
> = {
  historia: {
    title: 'Historia de México',
    tag: 'Cobalto Histórico',
    icon: Landmark,
    cardBorder: 'border-blue-200 hover:border-blue-500 hover:shadow-blue-500/10',
    cardBg: 'bg-gradient-to-b from-blue-50/90 to-white',
    iconBg: 'bg-blue-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-blue-100 text-blue-800 border-blue-200',
    buttonColor: 'text-blue-700 hover:text-blue-900',
    desc: 'Desde Mesoamérica, la Independencia de 1810 y la Revolución hasta el México contemporáneo.',
  },
  tradiciones: {
    title: 'Tradiciones y Costumbres',
    tag: 'Lila Festivo',
    icon: Sparkles,
    cardBorder: 'border-purple-200 hover:border-purple-500 hover:shadow-purple-500/10',
    cardBg: 'bg-gradient-to-b from-purple-50/90 to-white',
    iconBg: 'bg-purple-600',
    iconColor: 'text-white',
    badgeStyle: 'bg-purple-100 text-purple-800 border-purple-200',
    buttonColor: 'text-purple-700 hover:text-purple-900',
    desc: 'Día de Muertos, Guelaguetza oaxaqueña, leyendas y las fiestas populares de nuestras comunidades.',
  },
  gastronomia: {
    title: 'Gastronomía Mexicana',
    tag: 'Patrimonio Culinario',
    icon: Utensils,
    cardBorder: 'border-amber-200 hover:border-amber-500 hover:shadow-amber-500/10',
    cardBg: 'bg-gradient-to-b from-amber-50/70 to-white',
    iconBg: 'bg-amber-600',
    iconColor: 'text-white',
    badgeStyle: 'bg-amber-100 text-amber-800 border-amber-200',
    buttonColor: 'text-amber-800 hover:text-amber-950',
    desc: 'El valor sagrado del maíz, cacao, moles regionales y la cocina tradicional reconocida por la UNESCO.',
  },
  arte: {
    title: 'Arte y Expresión',
    tag: 'Lila & Violeta',
    icon: Palette,
    cardBorder: 'border-violet-200 hover:border-violet-500 hover:shadow-violet-500/10',
    cardBg: 'bg-gradient-to-b from-violet-50/90 to-white',
    iconBg: 'bg-violet-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-violet-100 text-violet-800 border-violet-200',
    buttonColor: 'text-violet-700 hover:text-violet-900',
    desc: 'Muralismo mexicano, textiles bordados, alfarería, alebrijes y literatura de nuestras regiones.',
  },
  programacion: {
    title: 'Programación y Software',
    tag: '👑 Exclusivo Admin',
    icon: Code2,
    cardBorder: 'border-cyan-200 hover:border-cyan-500 hover:shadow-cyan-500/10',
    cardBg: 'bg-gradient-to-b from-cyan-50/90 to-white',
    iconBg: 'bg-cyan-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    buttonColor: 'text-cyan-800 hover:text-cyan-950',
    desc: 'Complejidad algorítmica Big-O, principios SOLID, diseño arquitectónico y desarrollo web full-stack.',
  },
  ingles: {
    title: 'Inglés Avanzado',
    tag: '👑 Exclusivo Admin',
    icon: Languages,
    cardBorder: 'border-emerald-200 hover:border-emerald-500 hover:shadow-emerald-500/10',
    cardBg: 'bg-gradient-to-b from-emerald-50/90 to-white',
    iconBg: 'bg-emerald-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    buttonColor: 'text-emerald-800 hover:text-emerald-950',
    desc: 'Gramática avanzada C1/C2, modo subjuntivo, condicionales invertidas y modismos corporativos.',
  },
  teologia: {
    title: 'Teología e Historia Religiosa',
    tag: '👑 Exclusivo Admin',
    icon: BookMarked,
    cardBorder: 'border-rose-200 hover:border-rose-500 hover:shadow-rose-500/10',
    cardBg: 'bg-gradient-to-b from-rose-50/90 to-white',
    iconBg: 'bg-rose-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-rose-100 text-rose-900 border-rose-300',
    buttonColor: 'text-rose-800 hover:text-rose-950',
    desc: 'Lenguas bíblicas clásicas, primeros concilios ecuménicos, doctrina escolástica y filosofía.',
  },
  medicina: {
    title: 'Medicina y Ciencias Clínicas',
    tag: '👑 Exclusivo Admin',
    icon: Stethoscope,
    cardBorder: 'border-teal-200 hover:border-teal-500 hover:shadow-teal-500/10',
    cardBg: 'bg-gradient-to-b from-teal-50/90 to-white',
    iconBg: 'bg-teal-700',
    iconColor: 'text-white',
    badgeStyle: 'bg-teal-100 text-teal-900 border-teal-300',
    buttonColor: 'text-teal-800 hover:text-teal-950',
    desc: 'Fisiología cardiovascular, farmacología clínica, neuroanatomía y equilibrio ácido-base.',
  },
};

export const HomePage: React.FC<HomePageProps> = ({ onSelectArea, onNavigate }) => {
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.getCategories()
      .then(setCategories)
      .catch((err) => console.log('Categorías backend:', err));
  }, []);

  return (
    <div className="space-y-10 pb-20">
      {/* Hero Principal con Tonos Azules Cobalto y Lilas */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-indigo-50/60 to-purple-50/90 border-2 border-blue-200/80 p-8 sm:p-12 shadow-md shadow-blue-900/5">
        {/* Adornos de fondo sutiles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-200/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-200 text-purple-800 text-xs font-bold mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
            Software Educativo WebApp — Metodología de Ludificación
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
            Aprende la cultura de México mediante{' '}
            <span className="text-blue-700 underline decoration-purple-300 decoration-wavy underline-offset-4">
              trivias
            </span>{' '}
            y retos <span className="text-purple-600">lúdicos</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl font-medium">
            Diseñada especialmente para adolescentes y adultos. Consulta lecciones breves, resuelve cuestionarios interactivos, gana puntos y obtén insignias culturales mientras profundizas en nuestras raíces.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('quizzes')}
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-extrabold text-sm px-6 py-3 rounded-xl shadow-lg shadow-blue-700/25 transition-all"
            >
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>Resolver una Trivia</span>
            </button>

            <button
              onClick={() => onNavigate('lessons')}
              className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-800 border-2 border-purple-200 font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-all"
            >
              <BookOpen className="w-4 h-4 text-purple-600" />
              <span>Explorar Lecciones</span>
            </button>
          </div>
        </div>

        {/* Métricas con acentos cobalto y lila */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10 pt-8 border-t border-blue-200/70">
          <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-blue-200/80 shadow-xs">
            <span className="block text-2xl font-black text-blue-700">4 Áreas</span>
            <span className="text-xs text-slate-600 font-semibold">Historia, Tradición, Cocina y Arte</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-purple-200/80 shadow-xs">
            <span className="block text-2xl font-black text-purple-600">Insignias</span>
            <span className="text-xs text-slate-600 font-semibold">Recompensas por objetivos</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-indigo-200/80 shadow-xs">
            <span className="block text-2xl font-black text-indigo-700">Instantáneo</span>
            <span className="text-xs text-slate-600 font-semibold">Evaluación con retroalimentación</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span className="block text-2xl font-black text-slate-800">PWA</span>
            <span className="text-xs text-slate-600 font-semibold">Compatible con móvil y PC</span>
          </div>
        </div>
      </section>

      {/* Áreas Culturales Temáticas */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Módulos Culturales Temáticos
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Explora por cada área para ponerte a prueba o estudiar sus temas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(['historia', 'tradiciones', 'gastronomia', 'arte'] as CulturalArea[]).map((areaKey) => {
            const meta = AREA_META[areaKey];
            const Icon = meta.icon;
            const categoryData = categories.find((c) => c.area === areaKey);

            return (
              <div
                key={areaKey}
                onClick={() => onSelectArea(areaKey)}
                className={`group cursor-pointer rounded-2xl p-6 border-2 ${meta.cardBorder} ${meta.cardBg} shadow-sm transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${meta.badgeStyle}`}>
                      {meta.tag}
                    </span>
                    <div className={`w-9 h-9 rounded-xl ${meta.iconBg} ${meta.iconColor} flex items-center justify-center shadow-sm`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-800 transition-colors">
                    {categoryData?.name || meta.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-medium">
                    {categoryData?.description || meta.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">
                    {categoryData?._count?.quizzes ?? 1} cuestionario(s) activos
                  </span>
                  <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${meta.buttonColor} group-hover:translate-x-0.5 transition-transform`}>
                    <span>Entrar a la Trivia</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Módulos Especiales para Administradores */}
      {user?.role === 'administrador' && (
        <section className="space-y-6 pt-6 border-t-2 border-dashed border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 border border-purple-300 text-purple-900 text-xs font-bold mb-2">
                <Crown className="w-3.5 h-3.5 text-purple-700" />
                <span>Panel Especial: Privilegios de Administrador</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>Trivias de Programación, Inglés, Teología y Medicina</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Módulos de especialidad técnica, médica y humanista con acceso exclusivo para tu rol de administrador.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {(['programacion', 'ingles', 'teologia', 'medicina'] as CulturalArea[]).map((areaKey) => {
              const meta = AREA_META[areaKey];
              const Icon = meta.icon;
              const categoryData = categories.find((c) => c.area === areaKey);

              return (
                <div
                  key={areaKey}
                  onClick={() => onSelectArea(areaKey)}
                  className={`group cursor-pointer rounded-2xl p-6 border-2 ${meta.cardBorder} ${meta.cardBg} shadow-sm transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${meta.badgeStyle}`}>
                        {meta.tag}
                      </span>
                      <div className={`w-9 h-9 rounded-xl ${meta.iconBg} ${meta.iconColor} flex items-center justify-center shadow-sm`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-800 transition-colors">
                      {categoryData?.name || meta.title}
                    </h3>

                    <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                      {categoryData?.description || meta.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      {categoryData?._count?.quizzes ?? 1} cuestionario activo
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${meta.buttonColor} group-hover:translate-x-0.5 transition-transform`}>
                      <span>Entrar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
