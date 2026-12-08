import React, { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';
import { Quiz, SubmitQuizResponse } from '../types';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
import { Quetzalcoatl } from '../components/Quetzalcoatl';
import { getCulturalVisual } from '../components/MexicanMotifs';

interface QuizPlayPageProps {
  quizId: string;
  onBack: () => void;
  onOpenAuth: () => void;
}

const CHEER_KEYS = ['quiz.cheer.0', 'quiz.cheer.1', 'quiz.cheer.2', 'quiz.cheer.3'];

// Pistas de nombre para preferir voces neuronales/naturales sobre las sintéticas.
const VOICE_NAME_HINTS = [
  'natural',
  'neural',
  'google',
  'microsoft',
  'claude',
  'lessac',
  'paulina',
  'samantha',
  'mexico',
  'es_mx',
];

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | undefined {
  const target = lang.toLowerCase();
  const primary = target.slice(0, 2);
  let best: SpeechSynthesisVoice | undefined;
  let bestScore = Number.NEGATIVE_INFINITY;

  for (const voice of voices) {
    const vLang = (voice.lang || '').toLowerCase();
    if (vLang !== primary && !vLang.startsWith(`${primary}-`)) continue;

    let score = vLang === target ? 100 : vLang.startsWith(`${primary}-`) ? 40 : 20;
    // Firefox puede exponer la voz mexicana como es-419; es la misma que es-MX.
    if (target === 'es-mx' && vLang === 'es-419') score += 30;

    const name = voice.name.toLowerCase();
    if (VOICE_NAME_HINTS.some((hint) => name.includes(hint))) score += 25;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

export const QuizPlayPage: React.FC<QuizPlayPageProps> = ({ quizId, onBack, onOpenAuth }) => {
  const { isAuthenticated, user } = useAuth();
  const { t, language } = useI18n();
  const progressKey = `ludika_quiz_progress_${user?.id || 'guest'}_${quizId}`;
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(() => readQuizProgress(progressKey)?.currentIndex || 0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(() => readQuizProgress(progressKey)?.selectedAnswers || {});
  const [result, setResult] = useState<SubmitQuizResponse | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState<number>(Date.now());
  const [error, setError] = useState<string | null>(null);

  // Interactividad con Quetzalcóatl durante la trivia
  const [mascotHop, setMascotHop] = useState(false);
  const [cheerIdx, setCheerIdx] = useState(0);

  // ── Síntesis de Voz (Text-to-Speech) ─────────────────────
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoPlayVoice, setAutoPlayVoice] = useState(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Firefox carga las voces de speech-dispatcher de forma asíncrona.
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
  }, []);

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
        return t('quiz.speech.option', { letter, text: opt.text });
      })
      .join('. ');

    const fullText = `${t('quiz.speech.question', { text: targetQuestion.text })} ${optionsText}`;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = lang;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
    const preferredVoice = pickBestVoice(voices, lang);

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

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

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
      .catch((err) => setError(err.message || t('quiz.loadError')))
      .finally(() => setLoading(false));
  }, [quizId]);

  const triggerMascotHop = () => {
    setMascotHop(true);
    setCheerIdx((prev) => (prev + 1) % CHEER_KEYS.length);
    setTimeout(() => setMascotHop(false), 650);
  };

  if (loading) {
    return <div className="py-20 text-center text-slate-400 font-medium">{t('quiz.loading')}</div>;
  }

  if (error || !quiz) {
    return (
      <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center max-w-md mx-auto my-12 shadow-sm">
        <p className="text-red-700 text-sm font-semibold">{error || t('quiz.notFound')}</p>
        <button
          onClick={onBack}
          className="mt-4 px-5 py-2 bg-ludika-primary hover:bg-ludika-plum text-white text-xs font-bold rounded-xl transition"
        >
          {t('quiz.back')}
        </button>
      </div>
    );
  }

  const questions = quiz.questions || [];
  const currentQuestion = questions[currentIndex];
  const hasSelectedCurrent = currentQuestion ? Boolean(selectedAnswers[currentQuestion.id]) : false;
  const visual = !quiz.isAdminOnly ? getCulturalVisual(quiz.area, quiz.id, language) : null;

  const handleSelectOption = (questionId: string, answerId: string) => {
    if (result) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
    triggerMascotHop();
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
      setShowReview(false);
    } catch (err: any) {
      setError(err.message || t('quiz.submitError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Vista de Resultados Calificados ───────────────────────
  if (result) {
    const { summary } = result;
    const reviewItems = result.review ?? [];
    const wrongReviewItems = reviewItems.filter((item) => !item.isCorrect);

    return (
      <div className="max-w-xl mx-auto py-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-ludika-rose shadow-xl text-center">
          <div className="mx-auto w-36 mb-2">
            <Quetzalcoatl
              className="w-full"
              mood={summary.passed ? 'excited' : 'encouraging'}
              isHopping={mascotHop}
              onClick={triggerMascotHop}
              title={t('quiz.mascotTitle')}
            />
          </div>

          <span
            className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 ${
              summary.passed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'
            }`}
          >
            {summary.passed ? t('quiz.result.passed') : t('quiz.result.failed')}
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">{quiz.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {summary.passed
              ? t('quiz.result.passedDesc')
              : t('quiz.result.failedDesc')}
          </p>

          <div className="grid grid-cols-3 gap-3 my-8">
            <div className="bg-ludika-soft p-4 rounded-2xl border border-ludika-line">
              <span className="block text-2xl font-black text-ludika-primary">{summary.percentage}%</span>
              <span className="text-[11px] text-ludika-plum font-bold">{t('quiz.result.grade')}</span>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
              <span className="block text-2xl font-black text-emerald-700">{summary.correctAnswers}</span>
              <span className="text-[11px] text-emerald-900 font-bold">{t('quiz.result.correct')}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="block text-2xl font-black text-slate-700">{summary.wrongAnswers}</span>
              <span className="text-[11px] text-slate-600 font-bold">{t('quiz.result.wrong')}</span>
            </div>
          </div>

          <div className="bg-ludika-soft p-4 rounded-2xl border border-ludika-line text-ludika-plum text-xs sm:text-sm font-semibold mb-8 flex items-center justify-center gap-2">
            <span>{t('quiz.result.earned1')}</span>
            <span className="text-ludika-primary font-black text-base">{t('quiz.result.earned2', { points: summary.pointsEarned })}</span>
            <span>{t('quiz.result.earned3')}</span>
          </div>

          {wrongReviewItems.length > 0 && (
            <button
              onClick={() => setShowReview((prev) => !prev)}
              className="w-full mb-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ludika-soft border-2 border-ludika-mauve text-ludika-plum text-xs sm:text-sm font-bold hover:bg-ludika-rose transition"
            >
              <BookOpen className="w-4 h-4 text-ludika-primary" />
              <span>
                {showReview
                  ? t('quiz.result.hideWrong')
                  : t('quiz.result.showWrong', { count: wrongReviewItems.length })}
              </span>
            </button>
          )}

          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => {
                setResult(null);
                setSelectedAnswers({});
                setCurrentIndex(0);
                setShowReview(false);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('quiz.result.retry')}</span>
            </button>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition"
            >
              {t('quiz.result.backQuizzes')}
            </button>
          </div>
        </div>

        {/* Repaso de respuestas incorrectas con lectura explicativa */}
        {showReview && wrongReviewItems.length > 0 && (
          <div className="mt-6 bg-white rounded-3xl p-6 sm:p-8 border-2 border-ludika-line shadow-md text-left">
            <div className="flex items-start gap-3 mb-1">
              <div className="shrink-0 w-10 h-10 rounded-2xl bg-ludika-soft border border-ludika-line flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-ludika-primary" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 font-display">
                  {t('quiz.review.title')}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('quiz.review.desc')}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {wrongReviewItems.map((item) => {
                const questionNumber =
                  questions.findIndex((q) => q.id === item.questionId) + 1 || '—';
                const explanation =
                  item.explanation ||
                  t('quiz.review.fallbackExplanation', {
                    answer: item.correctAnswer || t('quiz.review.fallbackAnswer'),
                  });

                return (
                  <article
                    key={item.questionId}
                    className="rounded-2xl border border-ludika-line bg-[#FFFBF3] p-4 sm:p-5"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ludika-mauve">
                      {t('quiz.review.question', { number: questionNumber })}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                      {item.questionText}
                    </h4>

                    <div className="mt-3 space-y-2">
                      <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 p-2.5">
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-red-700">
                            {t('quiz.review.yourAnswer')}
                          </span>
                          <span className="text-xs font-semibold text-red-800">
                            {item.selectedAnswer || t('quiz.review.unanswered')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                            {t('quiz.review.correctAnswer')}
                          </span>
                          <span className="text-xs font-semibold text-emerald-900">
                            {item.correctAnswer || t('quiz.review.unavailable')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-start gap-2 rounded-xl bg-white border border-ludika-line p-3">
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-ludika-mauve mb-0.5">
                          {t('quiz.review.why')}
                        </span>
                        <p className="text-xs text-slate-700 leading-relaxed">{explanation}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── Vista de Pregunta Interactiva ─────────────────────────
  return (
    <div className="max-w-2xl mx-auto py-6 space-y-5">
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
          <span>{t('quiz.exit')}</span>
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
            title={autoPlayVoice ? t('quiz.autoVoiceOn') : t('quiz.autoVoiceOff')}
          >
            <Volume2 className="w-3.5 h-3.5 text-ludika-primary" />
            <span>{t('quiz.autoVoice', { state: autoPlayVoice ? t('quiz.on') : t('quiz.off') })}</span>
          </button>

          <span className="text-xs font-bold text-ludika-plum bg-ludika-soft px-3 py-1 rounded-full border border-ludika-line">
            {t('quiz.questionOf', { current: currentIndex + 1, total: questions.length })}
          </span>
        </div>
      </div>

      {/* Compañero Quetzalcóatl interactivo + mini banner de tema */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-ludika-line bg-[#F8F1E2] px-4 py-2.5">
        <div className="flex items-center gap-3">
          <Quetzalcoatl
            className="w-14 shrink-0"
            mood={hasSelectedCurrent ? 'happy' : 'curious'}
            isHopping={mascotHop}
            isSpeaking={isSpeaking}
            onClick={triggerMascotHop}
            title={t('quiz.mascotTitle')}
          />
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-ludika-mauve">
              {t('quiz.companionTag')}
            </span>
            <p className="text-xs font-semibold text-ludika-night">
              {hasSelectedCurrent ? t(CHEER_KEYS[cheerIdx]) : t('quiz.chooseAnswer')}
            </p>
          </div>
        </div>
        {visual && (
          <img
            src={visual.image}
            alt={visual.alt}
            className="hidden sm:block h-11 w-16 rounded-lg object-cover border border-ludika-line"
          />
        )}
      </div>

      {/* Barra de progreso */}
      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200">
        <div
          className="bg-gradient-to-r from-ludika-primary to-ludika-mauve h-full transition-all duration-300 rounded-full"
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
                  title={isSpeaking ? t('quiz.stopVoiceTitle') : t('quiz.listenTitle')}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>{t('quiz.stop')}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-ludika-primary" />
                      <span>{t('quiz.listenQuestion')}</span>
                    </>
                  )}
                </button>
                {isSpeaking && (
                  <span className="text-[11px] font-semibold text-ludika-primary animate-pulse">
                    {t('quiz.reading')}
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

          <div className="space-y-3 pt-2">
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentQuestion.id] === option.id;
              const letter = String.fromCharCode(65 + optIdx);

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

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-slate-100 rounded-xl transition"
            >
              {t('quiz.prev')}
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition-all"
              >
                <span>{t('quiz.next')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-ludika-primary hover:bg-ludika-plum active:scale-95 text-white text-xs font-bold rounded-xl shadow-md shadow-ludika-primary/20 transition-all disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4 text-ludika-line" />
                <span>{isSubmitting ? t('quiz.grading') : t('quiz.finish')}</span>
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
