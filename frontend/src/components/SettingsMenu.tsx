import React, { useEffect, useRef, useState } from 'react';
import { Accessibility, Check, Globe2, RotateCcw, Settings, Type, X, ZapOff, AlignLeft, Contrast } from 'lucide-react';
import { FontSize, useSettings } from '../context/SettingsContext';
import type { Language } from '../i18n/translations';

const FONT_OPTIONS: { value: FontSize; labelKey: string; sample: string }[] = [
  { value: 'normal', labelKey: 'settings.fontNormal', sample: 'A' },
  { value: 'large', labelKey: 'settings.fontLarge', sample: 'A' },
  { value: 'xlarge', labelKey: 'settings.fontXLarge', sample: 'A' },
];

const LANGUAGE_OPTIONS: { value: Language; labelKey: string; short: string }[] = [
  { value: 'es', labelKey: 'settings.spanish', short: 'ES' },
  { value: 'en', labelKey: 'settings.english', short: 'EN' },
];

export const SettingsMenu: React.FC = () => {
  const { settings, language, setLanguage, updateSettings, resetSettings, t } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    panelRef.current?.focus();
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const toggleSetting = (key: 'highContrast' | 'reducedMotion' | 'readingSpacing') => {
    updateSettings({ [key]: !settings[key] });
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="ludika-settings-panel"
        aria-label={t('settings.open')}
        title={t('settings.open')}
        className={`p-2.5 rounded-xl border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ludika-primary ${
          isOpen
            ? 'bg-ludika-rose border-ludika-mauve text-ludika-plum'
            : 'bg-white border-ludika-line text-slate-500 hover:text-ludika-primary hover:bg-ludika-rose'
        }`}
      >
        <Settings className="w-4 h-4" aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          ref={panelRef}
          id="ludika-settings-panel"
          role="dialog"
          aria-modal="false"
          aria-label={t('settings.title')}
          tabIndex={-1}
          className="absolute right-0 top-full z-50 mt-2 max-h-[min(34rem,calc(100vh-6rem))] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border-2 border-ludika-line bg-white p-4 text-left shadow-2xl focus:outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ludika-rose text-ludika-primary border border-ludika-line">
                <Accessibility className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-ludika-night">{t('settings.title')}</h2>
                <p className="text-[11px] text-slate-500 mt-0.5">{t('settings.subtitle')}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={t('common.close')}
              className="rounded-lg p-1 text-slate-400 hover:bg-ludika-rose hover:text-ludika-plum transition"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <section className="mt-4 rounded-xl border border-ludika-line p-3">
            <div className="flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5 text-ludika-primary" aria-hidden="true" />
              <h3 className="text-xs font-bold text-ludika-night">{t('settings.language')}</h3>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">{t('settings.languageDesc')}</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5" role="group" aria-label={t('settings.language')}>
              {LANGUAGE_OPTIONS.map((option) => {
                const active = language === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setLanguage(option.value)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-ludika-primary bg-ludika-primary text-white shadow-sm'
                        : 'border-ludika-line bg-ludika-soft text-ludika-plum hover:bg-ludika-rose'
                    }`}
                  >
                    <span className="rounded bg-black/10 px-1 py-0.5 text-[9px] tracking-wide">
                      {option.short}
                    </span>
                    <span>{t(option.labelKey)}</span>
                    {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mt-3 rounded-xl border border-ludika-line p-3">
            <div className="flex items-center gap-2">
              <Accessibility className="h-3.5 w-3.5 text-ludika-primary" aria-hidden="true" />
              <h3 className="text-xs font-bold text-ludika-night">{t('settings.accessibility')}</h3>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">{t('settings.accessibilityDesc')}</p>

            <div className="mt-3">
              <div className="flex items-center gap-1.5">
                <Type className="h-3.5 w-3.5 text-ludika-mauve" aria-hidden="true" />
                <span className="text-[11px] font-bold text-ludika-plum">{t('settings.textSize')}</span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1" role="group" aria-label={t('settings.textSize')}>
                {FONT_OPTIONS.map((option) => {
                  const active = settings.fontSize === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateSettings({ fontSize: option.value })}
                      aria-pressed={active}
                      className={`rounded-lg border px-1.5 py-1 text-[10px] font-bold transition ${
                        active
                          ? 'border-ludika-primary bg-ludika-primary text-white'
                          : 'border-ludika-line bg-ludika-soft text-ludika-plum hover:bg-ludika-rose'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`block leading-none ${
                          option.value === 'normal' ? 'text-sm' : option.value === 'large' ? 'text-base' : 'text-xl'
                        }`}
                      >
                        {option.sample}
                      </span>
                      <span className="mt-0.5 block">{t(option.labelKey)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 space-y-1.5">
              <ToggleRow
                icon={<Contrast className="h-3.5 w-3.5 text-ludika-primary" aria-hidden="true" />}
                label={t('settings.highContrast')}
                description={t('settings.highContrastDesc')}
                checked={settings.highContrast}
                onChange={() => toggleSetting('highContrast')}
              />
              <ToggleRow
                icon={<ZapOff className="h-3.5 w-3.5 text-ludika-primary" aria-hidden="true" />}
                label={t('settings.reduceMotion')}
                description={t('settings.reduceMotionDesc')}
                checked={settings.reducedMotion}
                onChange={() => toggleSetting('reducedMotion')}
              />
              <ToggleRow
                icon={<AlignLeft className="h-3.5 w-3.5 text-ludika-primary" aria-hidden="true" />}
                label={t('settings.readingSpacing')}
                description={t('settings.readingSpacingDesc')}
                checked={settings.readingSpacing}
                onChange={() => toggleSetting('readingSpacing')}
              />
            </div>
          </section>

          <button
            type="button"
            onClick={resetSettings}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-ludika-line bg-ludika-soft px-3 py-2 text-[11px] font-bold text-ludika-plum transition hover:bg-ludika-rose"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('settings.reset')}</span>
          </button>
        </div>
      )}
    </div>
  );
};

interface ToggleRowProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}

const ToggleRow: React.FC<ToggleRowProps> = ({ icon, label, description, checked, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    className="flex w-full items-center justify-between gap-2 rounded-lg px-1.5 py-1.5 text-left transition hover:bg-ludika-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ludika-primary"
  >
    <span className="flex min-w-0 items-start gap-1.5">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[11px] font-bold text-ludika-plum leading-tight">{label}</span>
        <span className="block text-[10px] text-slate-500 leading-tight mt-0.5">{description}</span>
      </span>
    </span>
    <span
      aria-hidden="true"
      className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full border transition ${
        checked ? 'bg-ludika-primary border-ludika-primary' : 'bg-slate-200 border-slate-300'
      }`}
    >
      <span
        className={`inline-block h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-3.5' : 'translate-x-0.5'
        }`}
      />
    </span>
  </button>
);
