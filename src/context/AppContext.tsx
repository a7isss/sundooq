import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Lang } from '../types/tool';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  dark: boolean;
  toggleDark: () => void;
  favorites: string[];
  toggleFavorite: (toolId: string) => void;
  recents: string[];
  addRecent: (toolId: string) => void;
  toast: (message: string, type?: 'success' | 'error' | 'info') => void;
  copyText: (text: string, label?: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('sundooq_lang');
    return saved === 'en' ? 'en' : 'ar';
  });

  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('sundooq_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('sundooq_favs') || '[]');
    } catch {
      return [];
    }
  });

  const [recents, setRecents] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('sundooq_recents') || '[]');
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('sundooq_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('sundooq_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')), []);
  const toggleDark = useCallback(() => setDark((prev) => !prev), []);

  const toggleFavorite = useCallback((toolId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [toolId, ...prev];
      localStorage.setItem('sundooq_favs', JSON.stringify(next));
      return next;
    });
  }, []);

  const addRecent = useCallback((toolId: string) => {
    setRecents((prev) => {
      const next = [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 6);
      localStorage.setItem('sundooq_recents', JSON.stringify(next));
      return next;
    });
  }, []);

  const toast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const copyText = useCallback(
    async (text: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(text);
        toast(
          label || (lang === 'ar' ? 'تم النسخ إلى الحافظة' : 'Copied to clipboard'),
          'success'
        );
      } catch {
        toast(lang === 'ar' ? 'تعذّر النسخ تلقائياً' : 'Could not copy automatically', 'error');
      }
    },
    [lang, toast]
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        dark,
        toggleDark,
        favorites,
        toggleFavorite,
        recents,
        addRecent,
        toast,
        copyText,
      }}
    >
      {children}
      {/* Toast Stack */}
      <div className="no-print fixed bottom-5 start-5 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-2.5 text-sm font-medium shadow-lg border backdrop-blur-md transition-all ${
              t.type === 'error'
                ? 'bg-rose-600/95 text-white border-rose-500'
                : t.type === 'info'
                ? 'bg-slate-800/95 text-white border-slate-700'
                : 'bg-teal-600/95 text-white border-teal-500'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
