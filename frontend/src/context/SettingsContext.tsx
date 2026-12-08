import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations, Language } from '../i18n/translations';

export type FontSize = 'normal' | 'large' | 'xlarge';

export interface Settings {
  language: Language;
  fontSize: FontSize;
  highContrast: boolean;
  reducedMotion: boolean;
  readingSpacing: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  language: 'es',
  fontSize: 'normal',
  highContrast: false,
  reducedMotion: false,
  readingSpacing: false,
};

const STORAGE_KEY = 'ludika_settings';

function readStoredSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const stored = JSON.parse(raw) as Partial<Settings>;
    const language: Language = stored.language === 'en' ? 'en' : 'es';
    const fontSize: FontSize =
      stored.fontSize === 'large' || stored.fontSize === 'xlarge' ? stored.fontSize : 'normal';
    return {
      language,
      fontSize,
      highContrast: Boolean(stored.highContrast),
      reducedMotion: Boolean(stored.reducedMotion),
      readingSpacing: Boolean(stored.readingSpacing),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export type TranslationValues = Record<string, string | number>;

interface SettingsContextType {
  settings: Settings;
  language: Language;
  setLanguage: (language: Language) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetSettings: () => void;
  t: (key: string, values?: TranslationValues) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(readStoredSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage may be unavailable in private mode; preferences still apply for this session.
    }

    const root = document.documentElement;
    root.lang = settings.language;
    root.dataset.fontSize = settings.fontSize;
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal';
    root.dataset.motion = settings.reducedMotion ? 'reduced' : 'normal';
    root.dataset.spacing = settings.readingSpacing ? 'relaxed' : 'normal';
    document.title = translations[settings.language]['app.title'] || 'Ludika';
  }, [settings]);

  const setLanguage = useCallback((language: Language) => {
    setSettings((prev) => ({ ...prev, language }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const t = useCallback(
    (key: string, values?: TranslationValues) => {
      const text = translations[settings.language][key] ?? translations.es[key] ?? key;
      if (!values) return text;
      return text.replace(/\{(\w+)\}/g, (match, name) =>
        values[name] !== undefined ? String(values[name]) : match,
      );
    },
    [settings.language],
  );

  const contextValue = useMemo(
    () => ({ settings, language: settings.language, setLanguage, updateSettings, resetSettings, t }),
    [settings, setLanguage, updateSettings, resetSettings, t],
  );

  return <SettingsContext.Provider value={contextValue}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings debe usarse dentro de un SettingsProvider');
  }
  return context;
};

/** Convenience hook for components that only need translations. */
export const useI18n = () => {
  const { t, language } = useSettings();
  return { t, language };
};
