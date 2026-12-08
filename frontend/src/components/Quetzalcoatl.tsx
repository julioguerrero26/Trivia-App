import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Sparkles, Volume2, VolumeX, MessageCircle, Compass, BookOpen, X, Send, RotateCcw, Loader2 } from 'lucide-react';
import { PiedraDelSolWatermark } from './MexicanMotifs';
import { Quetzalcoatl } from './QuetzalcoatlMascot';
import { useI18n } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import {
  QUETZAL_FACTS,
  QUETZAL_WORDS,
  QUETZAL_HERO_INTRO,
  QUETZAL_TAB_GREETINGS,
} from '../i18n/quetzalContent';
import type { QuetzalMessage, QuetzalMood } from '../i18n/quetzalContent';
import { answerQuetzalQuestion, getQuickQuestions } from '../i18n/quetzalChat';

export { Quetzalcoatl };
export type { QuetzalMood } from '../i18n/quetzalContent';

function speakText(
  text: string,
  onStart: () => void,
  onEnd: () => void,
  language: 'es' | 'en' = 'es',
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const targetLang = language === 'en' ? 'en-US' : 'es-MX';
  utter.lang = targetLang;
  utter.rate = 1.15;
  const voices = window.speechSynthesis.getVoices();
  const preferredVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(language));
  if (preferredVoice) utter.voice = preferredVoice;
  utter.onstart = onStart;
  utter.onend = onEnd;
  utter.onerror = onEnd;
  window.speechSynthesis.speak(utter);
}

interface InteractiveQuetzalcoatlHeroProps {
  onStartQuiz?: () => void;
  onExploreLessons?: () => void;
}

/**
 * Sección interactiva principal de Quetzalcóatl para el Hero de Inicio.
 */
export const InteractiveQuetzalcoatlHero: React.FC<InteractiveQuetzalcoatlHeroProps> = ({
  onStartQuiz,
}) => {
  const { t, language } = useI18n();
  const [message, setMessage] = useState<QuetzalMessage>(QUETZAL_HERO_INTRO[language]);
  const [factIdx, setFactIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [interactions, setInteractions] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setMessage(QUETZAL_HERO_INTRO[language]);
  }, [language]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const triggerHop = useCallback(() => {
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 680);
  }, []);

  const showNextFact = useCallback(() => {
    const facts = QUETZAL_FACTS[language];
    const next = facts[factIdx % facts.length];
    setFactIdx((prev) => prev + 1);
    setMessage(next);
    setInteractions((n) => n + 1);
    triggerHop();
  }, [factIdx, language, triggerHop]);

  const showNextNahuatl = useCallback(() => {
    const words = QUETZAL_WORDS[language];
    const next = words[wordIdx % words.length];
    setWordIdx((prev) => prev + 1);
    setMessage(next);
    setInteractions((n) => n + 1);
    triggerHop();
  }, [wordIdx, language, triggerHop]);

  const handleMascotClick = () => {
    if (interactions % 2 === 0) {
      showNextFact();
    } else {
      showNextNahuatl();
    }
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }
    const full = message.subtext ? `${message.text}. ${message.subtext}` : message.text;
    speakText(
      full,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      language,
    );
  };

  return (
    <div className="relative mx-auto flex w-full max-w-sm flex-col items-center">
      {/* Fondo de Piedra del Sol girando suavemente */}
      <div className="relative flex items-center justify-center w-64 h-56 sm:w-72 sm:h-64">
        <PiedraDelSolWatermark className="animate-sun-spin absolute inset-0 m-auto h-60 w-60 text-[#C66A45]/20" />
        <div className="absolute inset-8 rounded-full bg-[#E4A447]/25 blur-2xl" />

        <Quetzalcoatl
          className="relative z-10 w-60 sm:w-64 drop-shadow-md transition-transform hover:scale-105"
          mood={message.mood}
          isHopping={isHopping}
          isSpeaking={isSpeaking}
          onClick={handleMascotClick}
          title={t('quetzal.interactTitle')}
        />

        {interactions === 0 && (
          <span className="pointer-events-none absolute left-0 top-1 z-20 inline-flex items-center gap-1 rounded-full border border-ludika-line bg-white/90 px-2 py-0.5 text-[10px] font-bold text-ludika-primary shadow-sm">
            <Sparkles className="h-3 w-3 text-ludika-mauve" aria-hidden="true" />
            {t('quetzal.tapToFly')}
          </span>
        )}

        {interactions > 0 && (
          <span className="absolute right-2 top-2 z-20 rounded-full border border-ludika-line bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-ludika-primary shadow-sm">
            ✨ {interactions} {interactions === 1 ? t('quetzal.tip') : t('quetzal.tips')}
          </span>
        )}
      </div>

      {/* Globo de diálogo interactivo */}
      <div className="relative z-20 -mt-2 w-full rounded-2xl border border-ludika-line bg-white/95 p-4 shadow-md backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-ludika-rose px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ludika-primary border border-ludika-line">
            <Sparkles className="h-3 w-3 text-ludika-mauve" />
            {message.tag}
          </span>
          <button
            type="button"
            onClick={handleToggleSpeak}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              isSpeaking
                ? 'bg-ludika-mauve text-white'
                : 'bg-ludika-soft text-ludika-plum hover:bg-ludika-rose border border-ludika-line'
            }`}
            title={isSpeaking ? t('quetzal.stopTitle') : t('quetzal.listenTitle')}
          >
            {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-ludika-primary" />}
            <span>{isSpeaking ? t('quetzal.stop') : t('quetzal.hear')}</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm font-bold text-ludika-night leading-snug">{message.text}</p>
        {message.subtext && (
          <p className="mt-1 text-[11px] sm:text-xs text-ludika-plum leading-relaxed">{message.subtext}</p>
        )}

        {/* Controles interactivos */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-ludika-line/70">
          <button
            type="button"
            onClick={showNextFact}
            className="inline-flex items-center gap-1 rounded-lg bg-ludika-soft hover:bg-ludika-rose border border-ludika-line px-2.5 py-1.5 text-[11px] font-bold text-ludika-plum transition active:scale-95"
          >
            <Compass className="h-3 w-3 text-ludika-primary" />
            <span>{t('quetzal.anotherFact')}</span>
          </button>
          <button
            type="button"
            onClick={showNextNahuatl}
            className="inline-flex items-center gap-1 rounded-lg bg-ludika-soft hover:bg-ludika-rose border border-ludika-line px-2.5 py-1.5 text-[11px] font-bold text-ludika-plum transition active:scale-95"
          >
            <BookOpen className="h-3 w-3 text-ludika-mauve" />
            <span>{t('quetzal.nahuatl')}</span>
          </button>
          {onStartQuiz && (
            <button
              type="button"
              onClick={onStartQuiz}
              className="ml-auto inline-flex items-center gap-1 rounded-lg bg-ludika-primary hover:bg-ludika-plum px-2.5 py-1.5 text-[11px] font-bold text-white transition active:scale-95"
            >
              <span>{t('quetzal.challenge')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface QuetzalcoatlCompanionProps {
  currentTab: string;
  onNavigate?: (tab: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  subtext?: string;
  mood?: QuetzalMood;
  suggestions?: string[];
}

let chatMessageCounter = 0;
const nextChatMessageId = () => `quetzal-msg-${++chatMessageCounter}`;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Compañero flotante interactivo de Quetzalcóatl disponible en toda la aplicación.
 * Ahora incluye un chat funcional para preguntarle sobre México y sobre Ludika.
 */
export const QuetzalcoatlCompanion: React.FC<QuetzalcoatlCompanionProps> = ({ currentTab, onNavigate }) => {
  const { t, language } = useI18n();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const greetingForTab = useCallback(() => {
    const greetings = QUETZAL_TAB_GREETINGS[language];
    const greeting = greetings[currentTab] || greetings.home;
    return {
      id: nextChatMessageId(),
      role: 'assistant' as const,
      text: greeting.text,
      subtext: greeting.subtext,
      mood: greeting.mood,
    };
  }, [currentTab, language]);

  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  // Start a fresh conversation when the user changes section or language.
  useEffect(() => {
    setMessages([greetingForTab()]);
    setInput('');
    setThinking(false);
    cancelSpeech();
  }, [greetingForTab, cancelSpeech]);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, thinking, isOpen]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSend = useCallback(
    async (raw?: string) => {
      const text = (raw ?? input).trim();
      if (!text || thinking) return;

      setMessages((prev) => [...prev, { id: nextChatMessageId(), role: 'user', text }]);
      setInput('');
      setThinking(true);

      // Small pause so the assistant feels like it is reading the question.
      await wait(350);

      const answer = answerQuetzalQuestion(text, language, {
        userName: user?.firstName,
        currentTab,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: nextChatMessageId(),
          role: 'assistant',
          text: answer.text,
          subtext: answer.subtext,
          mood: answer.mood,
          suggestions: answer.suggestions,
        },
      ]);
      setThinking(false);
      setIsHopping(true);
      setTimeout(() => setIsHopping(false), 650);
    },
    [currentTab, input, language, thinking, user?.firstName],
  );

  const handleCycleTip = () => {
    const pool = [...QUETZAL_FACTS[language], ...QUETZAL_WORDS[language]];
    const picked = pool[cursor % pool.length];
    setCursor((c) => c + 1);
    setMessages((prev) => [
      ...prev,
      {
        id: nextChatMessageId(),
        role: 'assistant',
        text: picked.text,
        subtext: picked.subtext,
        mood: picked.mood,
        suggestions: getQuickQuestions(language),
      },
    ]);
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 650);
  };

  const handleNewChat = () => {
    setMessages([greetingForTab()]);
    setInput('');
    setThinking(false);
    cancelSpeech();
  };

  const handleClose = () => {
    setIsOpen(false);
    cancelSpeech();
  };

  const handleSpeakMessage = (message: ChatMessage) => {
    if (speakingId === message.id) {
      cancelSpeech();
      return;
    }
    const full = message.subtext ? `${message.text}. ${message.subtext}` : message.text;
    speakText(
      full,
      () => setSpeakingId(message.id),
      () => setSpeakingId((current) => (current === message.id ? null : current)),
      language,
    );
  };

  const lastAssistant = [...messages].reverse().find((message) => message.role === 'assistant');
  const headerMood: QuetzalMood = lastAssistant?.mood || 'idle';
  const suggestions = lastAssistant?.suggestions || getQuickQuestions(language);
  const quickQuestions = suggestions.slice(0, 4);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="flex max-h-[min(36rem,calc(100vh-6rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-2 border-ludika-line bg-[#FFFCF5] shadow-2xl">
          <div className="flex items-start justify-between gap-2 border-b border-ludika-line p-4 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ludika-line bg-ludika-rose p-1">
                <Quetzalcoatl
                  className="w-10"
                  mood={headerMood}
                  isHopping={isHopping}
                  isSpeaking={speakingId !== null}
                  onClick={handleCycleTip}
                  animated
                />
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-ludika-mauve">
                  {QUETZAL_TAB_GREETINGS[language].home.tag}
                </span>
                <span className="font-display text-xs font-bold text-ludika-night">Quetzalcóatl</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-ludika-rose hover:text-ludika-plum"
              aria-label={t('quetzal.closeAssistant')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="min-h-[9rem] flex-1 space-y-2.5 overflow-y-auto p-4 pt-3"
            aria-live="polite"
            aria-label={t('quetzal.talk')}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                    message.role === 'user'
                      ? 'rounded-br-sm bg-ludika-primary text-white'
                      : 'rounded-bl-sm border border-ludika-line bg-white text-ludika-night'
                  }`}
                >
                  <p className={message.role === 'user' ? 'font-medium' : 'font-semibold'}>{message.text}</p>
                  {message.subtext && (
                    <p
                      className={`mt-1 text-[11px] ${
                        message.role === 'user' ? 'text-white/80' : 'text-ludika-plum'
                      }`}
                    >
                      {message.subtext}
                    </p>
                  )}
                  {message.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => handleSpeakMessage(message)}
                      className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-ludika-soft px-1.5 py-0.5 text-[10px] font-bold text-ludika-plum transition hover:bg-ludika-rose"
                      aria-label={
                        speakingId === message.id ? t('quetzal.stopTitle') : t('quetzal.listenTitle')
                      }
                    >
                      {speakingId === message.id ? (
                        <VolumeX className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-3 w-3 text-ludika-primary" aria-hidden="true" />
                      )}
                      {speakingId === message.id ? t('quetzal.stop') : t('quetzal.hear')}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-ludika-line bg-white px-3 py-2 text-[11px] font-semibold text-ludika-plum">
                  <Loader2 className="h-3 w-3 animate-spin text-ludika-primary" aria-hidden="true" />
                  {t('quetzal.thinking')}
                </div>
              </div>
            )}
          </div>

          {!thinking && quickQuestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-ludika-line px-4 py-2.5">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => void handleSend(question)}
                  className="rounded-full border border-ludika-line bg-white px-2.5 py-1 text-[10px] font-bold text-ludika-plum transition hover:bg-ludika-rose"
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-1.5 border-t border-ludika-line bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t('quetzal.chatPlaceholder')}
              aria-label={t('quetzal.chatPlaceholder')}
              maxLength={240}
              className="min-w-0 flex-1 rounded-xl border border-ludika-line bg-ludika-soft/60 px-3 py-2 text-xs text-ludika-night placeholder:text-slate-400 focus:border-ludika-primary focus:outline-none focus:ring-1 focus:ring-ludika-primary"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label={t('quetzal.send')}
              title={t('quetzal.send')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ludika-primary text-white transition hover:bg-ludika-plum disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="flex items-center gap-1.5 border-t border-ludika-line bg-ludika-soft/50 px-3 py-2">
            <button
              type="button"
              onClick={handleCycleTip}
              className="inline-flex items-center gap-1 rounded-lg border border-ludika-line bg-white px-2 py-1 text-[10px] font-bold text-ludika-plum transition hover:bg-ludika-rose"
            >
              <Sparkles className="h-3 w-3 text-[#E4A447]" aria-hidden="true" />
              {t('quetzal.factOrNahuatl')}
            </button>
            <button
              type="button"
              onClick={handleNewChat}
              className="inline-flex items-center gap-1 rounded-lg border border-ludika-line bg-white px-2 py-1 text-[10px] font-bold text-ludika-plum transition hover:bg-ludika-rose"
            >
              <RotateCcw className="h-3 w-3 text-ludika-mauve" aria-hidden="true" />
              {t('quetzal.newChat')}
            </button>
            {onNavigate && currentTab !== 'quizzes' && (
              <button
                type="button"
                onClick={() => {
                  onNavigate('quizzes');
                  setIsOpen(false);
                }}
                className="ml-auto inline-flex items-center gap-1 rounded-lg bg-ludika-primary px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-ludika-plum"
              >
                {t('quetzal.goTrivias')}
              </button>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsHopping(true);
          setTimeout(() => setIsHopping(false), 650);
        }}
        className="group flex items-center gap-2 rounded-full border-2 border-ludika-line bg-white/95 pl-2 pr-3.5 py-1.5 shadow-lg transition-all hover:border-ludika-mauve hover:shadow-xl active:scale-95"
        aria-label={t('quetzal.talk')}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ludika-line bg-ludika-rose">
          <Quetzalcoatl className="w-9" mood={isOpen ? 'happy' : 'idle'} isHopping={isHopping} animated />
        </div>
        <div className="hidden text-left sm:block">
          <span className="block text-[11px] font-bold leading-tight text-ludika-night">Quetzalcóatl</span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-ludika-primary">
            <MessageCircle className="h-2.5 w-2.5" />
            {isOpen ? t('quetzal.hideGuide') : t('quetzal.askMe')}
          </span>
        </div>
      </button>
    </div>
  );
};
