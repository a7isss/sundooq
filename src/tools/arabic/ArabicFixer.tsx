import { useMemo, useState } from 'react';
import ArabicReshaper from 'arabic-reshaper';
import { Copy, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function reverseArabicLine(line: string, preserveLtrRuns: boolean): string {
  const reshaped = ArabicReshaper.convertArabic(line);
  if (!preserveLtrRuns) {
    return Array.from(reshaped).reverse().join('');
  }
  // Keep Latin/number tokens in LTR order while reversing overall line for legacy apps
  const tokens = reshaped.split(/([A-Za-z0-9@._/:+-]+)/g).filter(Boolean);
  return tokens
    .reverse()
    .map((tok) => (/^[A-Za-z0-9@._/:+-]+$/.test(tok) ? tok : Array.from(tok).reverse().join('')))
    .join('');
}

export default function ArabicFixer() {
  const { lang, copyText } = useApp();
  const [input, setInput] = useState('مرحباً بك في صندوق الأدوات العربية 2026');
  const [preserveLtr, setPreserveLtr] = useState(true);

  const output = useMemo(() => {
    if (!input) return '';
    return input
      .split('\n')
      .map((line) => reverseArabicLine(line, preserveLtr))
      .join('\n');
  }, [input, preserveLtr]);

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-amber-500/30 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        {lang === 'ar'
          ? 'تُحوّل هذه الأداة النص العربي إلى أشكال الحروف المتصلة مع عكس الترتيب ليظهر بشكل صحيح عند لصقه في البرامج التي لا تدعم العربية (مثل إصدارات Photoshop أو Premiere أو الألعاب وبعض محررات الفيديو).'
          : 'Reshapes Arabic letters into presentation forms and reverses visual order so you can paste them cleanly into apps lacking RTL support (e.g., older Photoshop, Premiere, Unity, or video editors).'}
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
        <input
          type="checkbox"
          checked={preserveLtr}
          onChange={(e) => setPreserveLtr(e.target.checked)}
          className="h-4 w-4 rounded accent-teal-600"
        />
        <span>
          {lang === 'ar'
            ? 'الحفاظ على اتجاه الأرقام والكلمات الإنجليزية'
            : 'Preserve order of English words & numbers'}
        </span>
      </label>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'اكتب النص العربي الطبيعي' : 'Normal Arabic Text'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={7}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'النص الجاهز للصق في البرامج غير الداعمة' : 'Reshaped Output (Ready to Paste)'}
          </label>
          <textarea
            value={output}
            readOnly
            dir="ltr"
            rows={7}
            className="w-full rounded-xl border border-teal-500/30 bg-teal-50/30 p-3.5 text-sm focus:outline-none dark:bg-teal-950/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => copyText(output)}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <Copy className="h-4 w-4" />
          <span>{lang === 'ar' ? 'نسخ النص المُعالج' : 'Copy Fixed Text'}</span>
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
        </button>
      </div>
    </div>
  );
}
