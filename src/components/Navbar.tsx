import React from 'react';
import { Search, Moon, Sun, Languages, Info, ShieldCheck, Box } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  onHome: () => void;
  onOpenSearch: () => void;
  onOpenAbout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onHome, onOpenSearch, onOpenAbout }) => {
  const { lang, toggleLang, dark, toggleDark } = useApp();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          onClick={onHome}
          className="group flex items-center gap-2.5 text-start focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-600 text-white shadow-md shadow-teal-500/20 transition group-hover:scale-105">
            <Box className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                {lang === 'ar' ? 'صندوق' : 'Sundooq'}
              </span>
              <span className="hidden rounded-md bg-teal-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-teal-700 sm:inline dark:text-teal-300">
                {lang === 'ar' ? 'عربي أولاً' : 'Arabic-First'}
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
              {lang === 'ar' ? 'أدواتك اليومية بخصوصية 100%' : '100% Client-Side Utility Suite'}
            </p>
          </div>
        </button>

        {/* Center Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden flex-1 max-w-md items-center justify-between rounded-xl border border-slate-200 bg-slate-100/70 px-3.5 py-2 text-sm text-slate-500 transition hover:border-teal-500/40 hover:bg-white md:flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80"
        >
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4 text-slate-400" />
            <span>{lang === 'ar' ? 'ابحث عن أي أداة... (PDF، لينكدإن، QR)' : 'Search any tool... (PDF, LinkedIn, QR)'}</span>
          </span>
          <kbd className="rounded-md border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
            Ctrl K
          </kbd>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div
            title={
              lang === 'ar'
                ? 'جميع الأدوات تعمل محلياً داخل متصفحك — 0 KB تُرفع للخادم'
                : 'All tools run locally in your browser — 0 KB uploaded'
            }
            className="hidden items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 xl:flex dark:text-emerald-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? '0 KB للخادم' : '0 KB Uploaded'}</span>
          </div>

          <button
            onClick={onOpenSearch}
            aria-label="Search"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 md:hidden dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            onClick={toggleLang}
            title={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Languages className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={onOpenAbout}
            title={lang === 'ar' ? 'عن صندوق' : 'About Sundooq'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
