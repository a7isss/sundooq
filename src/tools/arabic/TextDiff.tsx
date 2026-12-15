import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface DiffLine {
  type: 'same' | 'added' | 'removed';
  text: string;
}

function computeLineDiff(aText: string, bText: string): DiffLine[] {
  const a = aText.split('\n');
  const b = bText.split('\n');
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
      else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: 'removed', text: a[i] });
      i++;
    } else {
      out.push({ type: 'added', text: b[j] });
      j++;
    }
  }
  while (i < m) out.push({ type: 'removed', text: a[i++] });
  while (j < n) out.push({ type: 'added', text: b[j++] });
  return out;
}

export default function TextDiff() {
  const { lang } = useApp();
  const [original, setOriginal] = useState(
    'مرحباً بك في صندوق\nهذه النسخة الأولى من النص\nتعمل جميع الأدوات داخل المتصفح'
  );
  const [modified, setModified] = useState(
    'مرحباً بك في صندوق\nهذه النسخة المُحدّثة من النص\nتعمل جميع الأدوات داخل المتصفح\nوبخصوصية 100% دون رفع ملفات'
  );

  const diff = useMemo(() => computeLineDiff(original, modified), [original, modified]);
  const addedCount = diff.filter((d) => d.type === 'added').length;
  const removedCount = diff.filter((d) => d.type === 'removed').length;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'النص الأصلي' : 'Original Text'}
          </label>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            rows={7}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'النص المُعدّل' : 'Modified Text'}
          </label>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            rows={7}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-emerald-700 dark:text-emerald-300">
            +{addedCount} {lang === 'ar' ? 'إضافة' : 'added'}
          </span>
          <span className="rounded-lg bg-rose-500/15 px-2.5 py-1 text-rose-700 dark:text-rose-300">
            -{removedCount} {lang === 'ar' ? 'حذف' : 'removed'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setOriginal('');
            setModified('');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        {diff.map((line, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 px-4 py-2 text-sm ${
              line.type === 'added'
                ? 'bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                : line.type === 'removed'
                ? 'bg-rose-500/15 text-rose-900 line-through dark:text-rose-200'
                : 'bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300'
            }`}
          >
            <span className="w-4 shrink-0 select-none font-mono font-bold">
              {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
            </span>
            <span className="whitespace-pre-wrap">{line.text || ' '}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
