import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

const PRESETS = [
  { labelAr: 'كلمات عربية', labelEn: 'Arabic Words', pattern: '[\\u0600-\\u06FF]+', flags: 'gu' },
  { labelAr: 'بريد إلكتروني', labelEn: 'Email', pattern: '[\\w.-]+@[\\w.-]+\\.[a-z]{2,}', flags: 'gi' },
  { labelAr: 'روابط URL', labelEn: 'URLs', pattern: 'https?:\\/\\/[^\\s]+', flags: 'gi' },
  { labelAr: 'جوال سعودي', labelEn: 'KSA Mobile', pattern: '(?:\\+966|0)5\\d{8}', flags: 'g' },
];

export default function RegexTester() {
  const { lang } = useApp();
  const [pattern, setPattern] = useState('[\\w.-]+@[\\w.-]+\\.[a-z]{2,}');
  const [flags, setFlags] = useState('gi');
  const [sample, setSample] = useState(
    'للتواصل: hello@sundooq.app أو support@example.com — جوال 0551234567 — https://sundooq-ar.netlify.app'
  );

  const { matches, error } = useMemo(() => {
    if (!pattern) return { matches: [] as string[], error: '' };
    try {
      const safeFlags = flags.includes('g') ? flags : flags + 'g';
      const re = new RegExp(pattern, safeFlags);
      const found: string[] = [];
      let m: RegExpExecArray | null;
      while ((m = re.exec(sample)) !== null) {
        found.push(m[0]);
        if (m[0] === '') re.lastIndex++;
        if (found.length > 200) break;
      }
      return { matches: found, error: '' };
    } catch (e) {
      return { matches: [] as string[], error: (e as Error).message };
    }
  }, [pattern, flags, sample]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.labelEn}
            type="button"
            onClick={() => {
              setPattern(p.pattern);
              setFlags(p.flags);
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-teal-500/40 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {lang === 'ar' ? p.labelAr : p.labelEn}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="sm:col-span-3">
          <label className="mb-1 block text-xs font-semibold text-slate-500">
            {lang === 'ar' ? 'التعبير النمطي (Pattern)' : 'Regex Pattern'}
          </label>
          <input
            dir="ltr"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-500">
            {lang === 'ar' ? 'الأعلام (Flags)' : 'Flags'}
          </label>
          <input
            dir="ltr"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      {error && (
        <div dir="ltr" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-600">
          {error}
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-500">
          {lang === 'ar' ? 'النص التجريبي' : 'Test String'}
        </label>
        <textarea
          rows={5}
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mb-2 text-xs font-bold text-teal-700 dark:text-teal-300">
          {lang === 'ar' ? `النتائج المطابقة (${matches.length})` : `Matches (${matches.length})`}
        </div>
        {matches.length === 0 ? (
          <div className="text-xs text-slate-500">
            {lang === 'ar' ? 'لا توجد مطابقات' : 'No matches found'}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {matches.map((m, i) => (
              <span
                key={i}
                dir="ltr"
                className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-teal-800 dark:text-teal-200"
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
