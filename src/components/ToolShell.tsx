import React from 'react';
import { ArrowRight, ArrowLeft, Star, ShieldCheck } from 'lucide-react';
import type { ToolMeta } from '../types/tool';
import { useApp } from '../context/AppContext';

interface ToolShellProps {
  tool: ToolMeta;
  onBack: () => void;
  children: React.ReactNode;
}

export const ToolShell: React.FC<ToolShellProps> = ({ tool, onBack, children }) => {
  const { lang, favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(tool.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition hover:border-teal-500/40 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-500/40 dark:hover:text-teal-300"
        >
          {lang === 'ar' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          <span>{lang === 'ar' ? 'كل الأدوات' : 'All Tools'}</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            {lang === 'ar' ? 'معالجة محلية 100% — بلا رفع' : '100% Local — Zero Upload'}
          </span>
          <button
            onClick={() => toggleFavorite(tool.id)}
            title={lang === 'ar' ? 'إضافة للمفضلة' : 'Toggle favorite'}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              isFav
                ? 'border-amber-400/50 bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span className="hidden sm:inline">
              {isFav
                ? lang === 'ar'
                  ? 'في المفضلة'
                  : 'Starred'
                : lang === 'ar'
                ? 'مفضلة'
                : 'Star'}
            </span>
          </button>
        </div>
      </div>

      {/* Tool Header */}
      <div className="no-print mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {lang === 'ar' ? tool.titleAr : tool.titleEn}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {lang === 'ar' ? tool.descAr : tool.descEn}
        </p>
      </div>

      {/* Tool Workspace */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/80">
        {children}
      </div>
    </div>
  );
};
