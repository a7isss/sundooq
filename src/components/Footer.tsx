import React from 'react';
import { ShieldCheck, ExternalLink, Heart } from 'lucide-react';
import { AUTHOR } from '../data/author';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { lang } = useApp();

  return (
    <footer className="no-print mt-16 border-t border-slate-200/80 bg-white/60 py-8 dark:border-slate-800/80 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1 font-medium text-teal-700 dark:text-teal-400">
            <ShieldCheck className="h-4 w-4" />
            {lang === 'ar' ? '100% داخل متصفحك — ملفاتك لا تغادر جهازك' : '100% Client-Side — Files never leave your device'}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            {lang === 'ar' ? 'صُنع بـ' : 'Built with'}
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            {lang === 'ar' ? `بواسطة ${AUTHOR.nameAr}` : `by ${AUTHOR.nameEn}`}
          </span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <a
            href={AUTHOR.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-700 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={AUTHOR.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-700 transition hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};
