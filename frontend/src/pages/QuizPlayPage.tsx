import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Quiz, SubmitQuizResponse } from '../types';
import { Trophy, ArrowLeft, ArrowRight, Award, CheckCircle2, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface QuizPlayPageProps {
  quizId: string;
  onBack: () => void;
  onOpenAuth: () => void;
}

export const QuizPlayPage: React.FC<QuizPlayPageProps> = ({ quizId, onBack, onOpenAuth }) => {
  const { isAuthenticated, user } = useAuth();
  const progressKey = `ludika_quiz_progress_${user?.id || 'guest'}_${quizId}`;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(() => readQuizProgress(progressKey)?.currentIndex || 0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(() => readQuizProgress(progressKey)?.selectedAnswers || {});
  const [result, setResult] = useState<SubmitQuizResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState<number>(Date.now());
  const [error, setError] = useState<string | null>(null);

  // ── Síntesis de Voz (Text-to-Speech) ─────────────────────
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoPlayVoice, setAutoPlayVoice] = useState(false);

  useEffect(() => {
    if (result) {
      localStorage.removeItem(progressKey);
      return;
    }
    if (quiz) localStorage.setItem(progressKey, JSON.stringify({ quizId, currentIndex, selectedAnswers }));
  }, [quiz, quizId, currentIndex, selectedAnswers, result, progressKey]);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakCurrentQuestion = (targetQuestion = currentQuestion) => {
    if (!targetQuestion || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const isEnglish = quiz?.area === 'ingles';
    const lang = isEnglish ? 'en-US' : 'es-MX';

    const optionsText = (targetQuestion.options || [])
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        return isEnglish ? `Option ${letter}: ${opt.text}` : `Opción ${letter}: ${opt.text}`;
      })
      .join('. ');

    const fullText = isEnglish
      ? `Question: ${targetQuestion.text}. ${optionsText}`
      : `Pregunta: ${targetQuestion.text}. ${optionsText}`;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = lang;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    // Seleccionar una voz natural en el idioma deseado
    const voices = window.speechSynthesis.getVoices();
    const prefix = lang.slice(0, 2);
    const preferredVoice =
      voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith(prefix) &&
          (v.name.includes('Natural') ||
            v.name.includes('Google') ||
            v.name.includes('Mexico') ||
            v.name.includes('Paulina') ||
            v.name.includes('Samantha')),
      ) || voices.find((v) => v.lang.toLowerCase().startsWith(prefix));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const toggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakCurrentQuestion();
    }
  };

  // Limpieza al desmontar o salir
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Al cambiar de pregunta, detener audio previo o reproducir si autoPlayVoice está activo
  useEffect(() => {
    stopSpeaking();
    if (autoPlayVoice && currentQuestion) {
      const timer = setTimeout(() => {
        speakCurrentQuestion(currentQuestion);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, autoPlayVoice]);

  useEffect(() => {
    setLoading(true);
    api.getQuiz(quizId)
      .then(setQuiz)
      .catch((err) => setError(err.message || 'Error al cargar el cuestionario'))
      .finally(() => setLoading(false));
  }, [quizId]);

  if (loading) {
    return <div className="py-20 text-center text-slate-400 font-medium">Cargando preguntas de la trivia...</div>;
  }

  if (error || !quiz) {
    return (
      <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center max-w-md mx-auto my-12 shadow-sm">
        <p className="text-red-700 text-sm font-semibold">{error || 'Cuestionario no encontrado'}</p>
        <button
          onClick={onBack}
          className="mt-4 px-5 py-2 bg-ludika-primary hover:bg-ludika-plum text-white text-xs font-bold rounded-xl transition"
        >
          Volver
        </button>
      </div>
    );
  }

  const questions = quiz.questions || [];
  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (questionId: string, answerId: string) => {
    if (result) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      onOpenAuth();
      return;
    }

    stopSpeaking();
    setIsSubmitting(true);
    setError(null);

    const answersPayload = Object.entries(selectedAnswers).map(([questionId, answerId]) => ({
      questionId,
      answerId,
    }));

    const timeTaken = Math.round((Date.now() - startTime) / 1000);

    try {
      const res = await api.submitQuiz(quizId, {
        answers: answersPayload,
        timeTaken,
      });
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Error al enviar las respuestas');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Vista de Resultados Calificados ───────────────────────
  if (result) {
    const { summary } = result;
    return (
      <div className="max-w-xl mx-auto py-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-ludika-rose shadow-xl text-center">
          <div
            className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-5 ${
              summary.passed ? 'bg-ludika-rose text-ludika-primary' : 'bg-amber-100 text-amber-700'
            }`}
          >
            {summary.passed ? <Award className="w-8 h-8" /> : <Trophy className="w-8 h-8" />}
          </div>

          <span
            className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 ${
              summary.passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {summary.passed ? '¡Cuestionario Aprobado!' : 'Requiere Práctica'}
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{quiz.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Resultados calculados por el motor de evaluación</p>

          <div className="grid grid-cols-3 gap-3 my-8">
            <div className="bg-ludika-soft p-4 rounded-2xl border border-ludika-line">
              <span className="block text-2xl font-black text-ludika-primary">{summary.percentage}%</span>
              <span className="text-[11px] text-ludika-plum font-bold">Calificación</span>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
              <span className="block text-2xl font-black text-emerald-700">{summary.correctAnswers}</span>
              <span className="text-[11px] text-emerald-900 font-bold">Aciertos</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="block text-2xl font-black text-slate-700">{summary.wrongAnswers}</span>
              <span className="text-[11px] text-slate-600 font-bold">Errores</span>
            </div>
          </div>

          <div className="bg-ludika-soft p-4 rounded-2xl border border-ludika-line text-ludika-plum text-xs sm:text-sm font-semibold mb-8 flex items-center justify-center gap-2">
            <span>✨ Has acumulado</span>
            <span className="text-ludika-primary font-black text-base">+{summary.pointsEarned} puntos</span>
            <span>para tu nivel cultural.</span>
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => {
                setResult(null);
                setSelectedAnswers({});
                setCurrentIndex(0);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reintentar</span>
            </button>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition"
            >
              Volver a Cuestionarios
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Vista de Pregunta Interactiva ─────────────────────────
  return (
    <div className="max-w-2xl mx-auto py-6 space-y-6">
      {/* Header del Quiz */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Salir de la trivia</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlayVoice((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition ${
              autoPlayVoice
                ? 'bg-ludika-rose text-ludika-plum border-ludika-mauve shadow-sm'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
            title={autoPlayVoice ? 'Desactivar lectura automática de preguntas' : 'Activar lectura automática al avanzar'}
          >
            <Volume2 className="w-3.5 h-3.5 text-ludika-primary" />
            <span>Auto-voz: {autoPlayVoice ? 'Activada' : 'Desactivada'}</span>
          </button>

          <span className="text-xs font-bold text-ludika-plum bg-ludika-soft px-3 py-1 rounded-full border border-ludika-line">
            Pregunta {currentIndex + 1} de {questions.length}
          </span>
        </div>
      </div>

      {/* Barra de progreso en cobalto y lila */}
      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200">
        <div
          className="bg-gradient-to-r from-ludika-primary to-ludika-primary h-full transition-all duration-300 rounded-full"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Tarjeta de la Pregunta */}
      {currentQuestion && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-ludika-rose shadow-md space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSpeak}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition shadow-sm ${
                    isSpeaking
                      ? 'bg-rose-500 hover:bg-rose-600 text-white animate-pulse'
                      : 'bg-ludika-soft hover:bg-ludika-rose text-ludika-plum border border-ludika-line'
                  }`}
                  title={isSpeaking ? 'Detener lectura de voz' : 'Escuchar pregunta y opciones'}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Detener voz</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-ludika-primary" />
                      <span>Escuchar pregunta</span>
                    </>
                  )}
                </button>
                {isSpeaking && (
                  <span className="text-[11px] font-semibold text-ludika-primary animate-pulse">
                    🔊 Leyendo en voz alta...
                  </span>
                )}
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug font-display pt-1">
                {currentQuestion.text}
              </h2>
            </div>

            <span className="shrink-0 px-2.5 py-1 bg-ludika-rose text-ludika-plum text-xs font-bold rounded-lg border border-ludika-line">
              +{currentQuestion.points} pts
            </span>
          </div>

          {/* Opciones con selección estilizada en cobalto */}
          <div className="space-y-3 pt-2">
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentQuestion.id] === option.id;
              const letter = String.fromCharCode(65 + optIdx); // A, B, C, D

              return (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(currentQuestion.id, option.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-semibold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-ludika-soft border-ludika-primary text-ludika-night shadow-sm'
                      : 'border-slate-200 hover:border-ludika-mauve hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-ludika-primary text-white'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-xs sm:text-sm">{option.text}</span>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isSelected ? 'border-ludika-primary bg-ludika-primary' : 'border-slate-300'
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

          {/* Controles de navegación */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-slate-100 rounded-xl transition"
            >
              Anterior
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition-all"
              >
                <span>Siguiente</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition-all disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4 text-ludika-line" />
                <span>{isSubmitting ? 'Evaluando...' : 'Finalizar y Calificar'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

function readQuizProgress(key: string): { currentIndex: number; selectedAnswers: Record<string, string> } | null {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}
