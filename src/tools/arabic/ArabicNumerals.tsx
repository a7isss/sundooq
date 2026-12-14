import { useMemo, useState } from 'react';
import { Copy, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const EASTERN = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function toWestern(text: string): string {
  return text
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

function toEastern(text: string): string {
  return toWestern(text).replace(/[0-9]/g, (d) => EASTERN[Number(d)]);
}

export default function ArabicNumerals() {
  const { lang, copyText } = useApp();
  const [mode, setMode] = useState<'to-western' | 'to-eastern'>('to-western');
  const [input, setInput] = useState('إجمالي الفاتورة رقم ٤٥٨٩ هو ١,٢٥٠.٥٠ ريال في عام ٢٠٢٦.');

  const output = useMemo(() => {
    return mode === 'to-western' ? toWestern(input) : toEastern(input);
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('to-western')}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
            mode === 'to-western'
              ? 'bg-teal-600 text-white'
              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {lang === 'ar' ? '٠١٢٣ ← 0123 (إلى إنجليزية)' : '٠١٢٣ → 0123 (To Western)'}
        </button>
        <button
          type="button"
          onClick={() => setMode('to-eastern')}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
            mode === 'to-eastern'
              ? 'bg-teal-600 text-white'
              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {lang === 'ar' ? '0123 ← ٠١٢٣ (إلى عربية شرقية)' : '0123 → ٠١٢٣ (To Eastern Arabic)'}
        </button>
        <button
          type="button"
          onClick={() => {
            setInput(output);
            setMode((m) => (m === 'to-western' ? 'to-eastern' : 'to-western'));
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'عكس' : 'Swap'}</span>
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={7}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          placeholder={lang === 'ar' ? 'أدخل النص هنا...' : 'Enter text here...'}
        />
        <textarea
          value={output}
          readOnly
          rows={7}
          className="w-full rounded-xl border border-teal-500/30 bg-teal-50/30 p-3.5 text-sm focus:outline-none dark:bg-teal-950/20"
        />
      </div>

      <button
        type="button"
        onClick={() => copyText(output)}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
      >
        <Copy className="h-4 w-4" />
        <span>{lang === 'ar' ? 'نسخ النتيجة' : 'Copy Output'}</span>
      </button>
    </div>
  );
}
