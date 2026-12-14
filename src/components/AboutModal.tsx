import React from 'react';
import { X, ShieldCheck, Cpu, Globe, ExternalLink, Box } from 'lucide-react';
import { AUTHOR } from '../data/author';
import { useApp } from '../context/AppContext';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => {
  const { lang } = useApp();
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-600 text-white">
              <Box className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'عن صندوق (Sundooq)' : 'About Sundooq (صندوق)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'صندوق أدوات عربي مفتوح وبخصوصية كاملة'
                  : 'Arabic-First, Privacy-First Browser Toolkit'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {lang === 'ar'
            ? 'صندوق هو منصة أدوات يومية مصممة خصيصاً للمستخدم العربي وصنّاع المحتوى والمطورين. كل أداة تعمل بالكامل داخل متصفحك باستخدام تقنيات الويب الحديثة دون إرسال أي ملف أو نص إلى خادم خارجي.'
            : 'Sundooq is an Arabic-first everyday utility suite built for creators, professionals, and developers. Every tool runs 100% inside your browser using modern Web APIs — zero server uploads, zero signups, zero ads.'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <ShieldCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'خصوصية مطلقة' : 'Zero Uploads'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? '0 KB تُرفع للخادم' : '100% local processing'}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <Globe className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'عربي أصيل' : 'Native RTL'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'أدوات مصممة للغة العربية' : 'Built for Arabic workflows'}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <Cpu className="h-5 w-5 text-violet-600 dark:text-violet-400" />
            <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'أداء فائق' : 'Fast & Modern'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              React + Vite + TS
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? 'تطوير وبناء' : 'Built by'}
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? AUTHOR.nameAr : AUTHOR.nameEn}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? AUTHOR.roleAr : AUTHOR.roleEn}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={AUTHOR.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A66C2] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={AUTHOR.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 dark:bg-slate-700"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
