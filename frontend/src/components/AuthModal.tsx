import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/SettingsContext';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  const { t } = useI18n();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isRegister) {
        await register({ email, username, password, firstName, lastName });
      } else {
        await login({ email, password });
      }
      onClose();
    } catch (err: any) {
      setError(err.message || t('auth.error'));
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = async (demoEmail: string) => {
    setError(null);
    setIsLoading(true);
    try {
      await login({ email: demoEmail, password: 'Admin1234!' });
      onClose();
    } catch (err: any) {
      setError(err.message || t('auth.demoError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative border border-surface-border">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <span className="text-[10px] font-bold uppercase tracking-wider text-lilac-700 bg-lilac-50 border border-lilac-200/80 px-2.5 py-0.5 rounded-full inline-block mb-2">
            {t('auth.kicker')}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
            {isRegister ? t('auth.registerTitle') : t('auth.loginTitle')}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isRegister
              ? t('auth.registerDesc')
              : t('auth.loginDesc')}
          </p>
        </div>

        {/* Accesos rápidos de prueba (Seed Data) en Cobalto & Lila */}
        {!isRegister && (
          <div className="mb-6 p-3.5 bg-cobalt-50/60 rounded-2xl border border-cobalt-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cobalt-900 mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-cobalt-600" />
              <span>{t('auth.demo')}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickLogin('alumno@triviaapp.com')}
                className="px-2 py-1.5 bg-white hover:bg-cobalt-50 text-[11px] font-bold text-cobalt-800 rounded-xl border border-cobalt-200 shadow-sm transition active:scale-95"
              >
                👤 {t('auth.student')}
              </button>
              <button
                type="button"
                onClick={() => quickLogin('maestro@triviaapp.com')}
                className="px-2 py-1.5 bg-white hover:bg-lilac-50 text-[11px] font-bold text-lilac-800 rounded-xl border border-lilac-200 shadow-sm transition active:scale-95"
              >
                🎓 {t('auth.teacher')}
              </button>
              <button
                type="button"
                onClick={() => quickLogin('admin@triviaapp.com')}
                className="px-2 py-1.5 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-800 rounded-xl border border-slate-300 shadow-sm transition active:scale-95"
              >
                ⚡ {t('auth.admin')}
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">{t('auth.firstName')}</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={t('auth.firstNamePlaceholder')}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-cobalt-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">{t('auth.lastName')}</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={t('auth.lastNamePlaceholder')}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-cobalt-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">{t('auth.username')}</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t('auth.usernamePlaceholder')}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-cobalt-500 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">{t('auth.email')}</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alumno@triviaapp.com"
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-cobalt-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">{t('auth.password')}</label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-cobalt-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-cobalt-600 hover:bg-cobalt-700 active:scale-95 disabled:opacity-50 text-white font-bold py-2.5 rounded-xl shadow-subtle transition text-xs sm:text-sm mt-2"
          >
            {isLoading ? t('auth.verifying') : isRegister ? t('auth.submitRegister') : t('auth.submitLogin')}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError(null);
            }}
            className="text-xs font-bold text-cobalt-700 hover:text-lilac-700 transition"
          >
            {isRegister ? t('auth.switchToLogin') : t('auth.switchToRegister')}
          </button>
        </div>
      </div>
    </div>
  );
};
