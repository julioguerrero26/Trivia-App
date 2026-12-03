import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { UserProgress } from '../types';
import { useAuth } from '../context/AuthContext';
import { Trophy, Flame, Award, BookOpen, CheckCircle, Medal } from 'lucide-react';

export const ProgressPage: React.FC = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getMyProgress().catch(() => null),
      api.getLeaderboard().catch(() => []),
    ])
      .then(([progData, leadData]) => {
        if (progData) setProgress(progData);
        if (leadData) setLeaderboard(leadData);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-ludika-night tracking-tight font-display">
            Mi progreso
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Hola, {user?.firstName}. Aquí puedes ver lo que has aprendido y tus próximos logros.
          </p>
        </div>

        <span className="self-start sm:self-auto px-3.5 py-1 bg-ludika-rose border border-ludika-line text-ludika-plum text-xs font-bold rounded-full uppercase tracking-wider">
          Rol: {user?.role}
        </span>
      </div>

      {/* Resumen personal */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Nivel Actual - Cobalto */}
        <div className="bg-ludika-soft text-ludika-plum p-6 rounded-2xl border border-ludika-line">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ludika-primary">Puntos acumulados</span>
            <div className="w-8 h-8 rounded-xl bg-white text-ludika-primary flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black font-display">
            {progress?.totalPoints ?? 0} XP
          </div>
          <p className="text-xs font-semibold text-ludika-rose mt-2">
            Nivel {progress?.currentLevel ?? 1}
          </p>
        </div>

        {/* Racha Cultural - Lila */}
        <div className="bg-white p-6 rounded-2xl border border-ludika-line">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ludika-primary">Racha actual</span>
            <div className="w-8 h-8 rounded-xl bg-ludika-soft text-ludika-primary flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black font-display">
            {progress?.currentStreak ?? 0} <span className="text-base font-bold text-slate-500">días</span>
          </div>
          <p className="text-xs font-semibold text-ludika-rose mt-2">
            Récord de {progress?.longestStreak ?? 0} días
          </p>
        </div>

        {/* Trivias Aprobadas */}
        <div className="bg-white p-6 rounded-2xl border border-ludika-line">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Trivias Aprobadas</span>
            <div className="w-8 h-8 rounded-xl bg-ludika-soft text-ludika-primary flex items-center justify-center">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-ludika-plum font-display">
            {progress?.quizzesCompleted ?? 0}
          </div>
          <p className="text-xs font-semibold text-slate-500 mt-2">Cuestionarios superados</p>
        </div>

        {/* Lecciones Leídas */}
        <div className="bg-white p-6 rounded-2xl border border-ludika-line">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Temas Estudiados</span>
            <div className="w-8 h-8 rounded-xl bg-ludika-soft text-ludika-primary flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-ludika-plum font-display">
            {progress?.lessonsRead ?? 0}
          </div>
          <p className="text-xs font-semibold text-slate-500 mt-2">Lecciones leídas</p>
        </div>
      </div>

      {/* Insignias Desbloqueadas */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-ludika-line">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-ludika-night tracking-tight font-display">
            Insignias obtenidas
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Logros obtenidos por participación y conocimiento cultural demostrado
          </p>
        </div>

        {progress?.badges && progress.badges.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {progress.badges.map((ub: any) => (
              <div
                key={ub.id || ub.badge.id}
                className="p-4 rounded-2xl bg-gradient-to-b from-ludika-soft to-white border-2 border-ludika-line text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-ludika-primary text-white flex items-center justify-center text-xl shadow-md mb-3">
                  🏅
                </div>
                <h4 className="text-xs font-bold text-slate-900">{ub.badge.name}</h4>
                <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-tight">
                  {ub.badge.description}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-ludika-soft/50 rounded-2xl border-2 border-dashed border-ludika-line">
            <Medal className="w-8 h-8 text-ludika-mauve mx-auto mb-2" />
            <p className="text-xs font-bold text-purple-950">Sin insignias desbloqueadas todavía</p>
            <p className="text-[11px] text-ludika-primary mt-0.5">
              Completa un cuestionario cultural para obtener tu primera insignia ("Primer Paso").
            </p>
          </div>
        )}
      </section>

      {/* Clasificación (Leaderboard) */}
      <section className="bg-white rounded-2xl p-6 sm:p-8 border border-ludika-line">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-ludika-night tracking-tight font-display">
              Tabla de Clasificación
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Puntajes más destacados de la plataforma</p>
          </div>
          <div className="w-8 h-8 rounded-xl bg-ludika-soft text-ludika-primary flex items-center justify-center">
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {leaderboard.length > 0 ? (
            leaderboard.map((player) => (
              <div key={player.userId} className="py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 text-center text-xs font-black ${player.rank === 1
                      ? 'text-amber-500 text-sm'
                      : player.rank === 2
                        ? 'text-slate-400 text-sm'
                        : player.rank === 3
                          ? 'text-amber-700 text-sm'
                          : 'text-slate-400'
                      }`}
                  >
                    #{player.rank}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-ludika-rose text-ludika-plum flex items-center justify-center font-bold text-xs">
                    {player.displayName?.[0] || 'U'}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900">{player.displayName}</span>
                    <span className="text-[10px] text-slate-400 block -mt-0.5">@{player.username}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-ludika-primary">{player.totalPoints} pts</span>
                  <span className="text-[10px] text-ludika-primary font-bold block">Nivel {player.currentLevel}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-6 text-center text-xs text-slate-400">
              Aún no hay puntuaciones registradas en el ranking.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
