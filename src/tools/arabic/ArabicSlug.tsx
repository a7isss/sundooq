import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ARABIC_TO_LATIN: Record<string, string> = {
  أ: 'a', إ: 'i', آ: 'aa', ا: 'a', ب: 'b', ت: 't', ث: 'th', ج: 'j',
  ح: 'h', خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh',
  ص: 's', ض: 'd', ط: 't', ظ: 'z', ع: 'a', غ: 'gh', ف: 'f', ق: 'q',
  ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h', ة: 'a', و: 'w', ؤ: 'w',
  ي: 'y', ى: 'a', ئ: 'y', ء: '',
};

export default function ArabicSlug() {
  const { lang, copyText } = useApp();
  const [title, setTitle] = useState('أفضل 10 أدوات عربية مجانية لصنّاع المحتوى على لينكدإن 2026');
  const [sep, setSep] = useState<'-' | '_'>('-');

  const { arabicSlug, latinSlug } = useMemo(() => {
    const clean = title
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .trim();

    const ar = clean
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, sep)
      .replace(new RegExp(`${sep}+`, 'g'), sep)
      .replace(new RegExp(`^${sep}|${sep}$`, 'g'), '');

    const lat = Array.from(clean.toLowerCase())
      .map((ch) => (ARABIC_TO_LATIN[ch] !== undefined ? ARABIC_TO_LATIN[ch] : ch))
      .join('')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, sep)
      .replace(new RegExp(`${sep}+`, 'g'), sep)
      .replace(new RegExp(`^${sep}|${sep}$`, 'g'), '');

    return { arabicSlug: ar, latinSlug: lat };
  }, [title, sep]);

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? 'عنوان المقال أو الصفحة' : 'Article or Page Title'}
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? 'الفاصل:' : 'Separator:'}
        </span>
        {(['-', '_'] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSep(s)}
            className={`rounded-lg px-3 py-1 font-mono font-bold ${
              sep === s
                ? 'bg-teal-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {lang === 'ar' ? 'رابط عربي نظيف (UTF-8 SEO)' : 'Clean Arabic UTF-8 Slug'}
            </span>
            <button
              type="button"
              onClick={() => copyText(arabicSlug)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-700"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
            </button>
          </div>
          <div className="break-all font-mono text-sm text-slate-900 dark:text-teal-300">
            /{arabicSlug}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {lang === 'ar' ? 'رابط لاتيني (Transliterated ASCII)' : 'Latin Transliterated Slug'}
            </span>
            <button
              type="button"
              onClick={() => copyText(latinSlug)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-700"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
            </button>
          </div>
          <div dir="ltr" className="break-all font-mono text-sm text-slate-900 dark:text-sky-300">
            /{latinSlug}
          </div>
        </div>
      </div>
    </div>
  );
}
