import { useMemo, useState } from 'react';
import { Copy, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function TashkeelCleaner() {
  const { lang, copyText } = useApp();
  const [input, setInput] = useState(
    'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — مَرْحَباً بِكُمْ فِي صُنْدُوقٍ للأدواتِ العَرَبِيَّــــةِ!'
  );
  const [removeTashkeel, setRemoveTashkeel] = useState(true);
  const [removeTatweel, setRemoveTatweel] = useState(true);
  const [normalizeAlef, setNormalizeAlef] = useState(false);
  const [normalizeTa, setNormalizeTa] = useState(false);
  const [normalizeYa, setNormalizeYa] = useState(false);
  const [cleanSpaces, setCleanSpaces] = useState(true);

  const output = useMemo(() => {
    let res = input;
    if (removeTashkeel) {
      res = res.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
    }
    if (removeTatweel) {
      res = res.replace(/\u0640+/g, '');
    }
    if (normalizeAlef) {
      res = res.replace(/[أإآٱ]/g, 'ا');
    }
    if (normalizeTa) {
      res = res.replace(/ة/g, 'ه');
    }
    if (normalizeYa) {
      res = res.replace(/ى/g, 'ي');
    }
    if (cleanSpaces) {
      res = res
        .replace(/[ \t]+/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }
    return res;
  }, [input, removeTashkeel, removeTatweel, normalizeAlef, normalizeTa, normalizeYa, cleanSpaces]);

  const removedCount = Math.max(0, input.length - output.length);

  const options = [
    {
      checked: removeTashkeel,
      set: setRemoveTashkeel,
      ar: 'إزالة التشكيل والحركات',
      en: 'Remove Tashkeel (diacritics)',
    },
    {
      checked: removeTatweel,
      set: setRemoveTatweel,
      ar: 'إزالة التطويل (ـ)',
      en: 'Remove Tatweel (ـ)',
    },
    {
      checked: cleanSpaces,
      set: setCleanSpaces,
      ar: 'تنظيف المسافات الزائدة',
      en: 'Collapse extra spaces',
    },
    {
      checked: normalizeAlef,
      set: setNormalizeAlef,
      ar: 'توحيد الألف (أ إ آ ← ا)',
      en: 'Normalize Alef (أ إ آ → ا)',
    },
    {
      checked: normalizeTa,
      set: setNormalizeTa,
      ar: 'توحيد التاء المربوطة (ة ← ه)',
      en: 'Normalize Ta Marbuta (ة → ه)',
    },
    {
      checked: normalizeYa,
      set: setNormalizeYa,
      ar: 'توحيد الألف المقصورة (ى ← ي)',
      en: 'Normalize Alef Maksura (ى → ي)',
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt) => (
          <label
            key={opt.en}
            className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm transition hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.set(e.target.checked)}
              className="h-4 w-4 rounded accent-teal-600"
            />
            <span className="text-slate-700 dark:text-slate-200">
              {lang === 'ar' ? opt.ar : opt.en}
            </span>
          </label>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'النص الأصلي' : 'Input Text'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar' ? 'النص بعد التنظيف' : 'Cleaned Output'}
            </span>
            <span className="text-teal-600 dark:text-teal-400">
              {lang === 'ar' ? `تمت إزالة ${removedCount} رمز` : `Removed ${removedCount} chars`}
            </span>
          </div>
          <textarea
            value={output}
            readOnly
            rows={8}
            className="w-full rounded-xl border border-teal-500/30 bg-teal-50/30 p-3.5 text-sm leading-relaxed focus:outline-none dark:bg-teal-950/20"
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
          <span>{lang === 'ar' ? 'نسخ النتيجة' : 'Copy Cleaned Text'}</span>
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
