import { useCallback, useEffect, useState } from 'react';
import { Copy, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PasswordGenerator() {
  const { lang, copyText } = useApp();
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [nums, setNums] = useState(true);
  const [syms, setSyms] = useState(true);
  const [password, setPassword] = useState('');

  const generate = useCallback(() => {
    let charset = '';
    if (upper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lower) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (nums) charset += '0123456789';
    if (syms) charset += '!@#$%^&*()-_=+[]{}';
    if (!charset) charset = 'abcdefghijklmnopqrstuvwxyz0123456789';

    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    let out = '';
    for (let i = 0; i < length; i++) {
      out += charset[arr[i] % charset.length];
    }
    setPassword(out);
  }, [length, upper, lower, nums, syms]);

  useEffect(() => {
    generate();
  }, [generate]);

  const strengthScore =
    (length >= 12 ? 1 : 0) +
    (length >= 16 ? 1 : 0) +
    (upper && lower ? 1 : 0) +
    (nums ? 1 : 0) +
    (syms ? 1 : 0);

  const strengthLabel =
    strengthScore >= 4
      ? lang === 'ar'
        ? 'قوية جداً'
        : 'Very Strong'
      : strengthScore >= 3
      ? lang === 'ar'
        ? 'جيدة'
        : 'Good'
      : lang === 'ar'
      ? 'ضعيفة'
      : 'Weak';

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-teal-500/30 bg-teal-500/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <code
          dir="ltr"
          className="break-all font-mono text-xl font-bold tracking-wider text-slate-900 dark:text-teal-300"
        >
          {password}
        </code>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={generate}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{lang === 'ar' ? 'توليد' : 'Regenerate'}</span>
          </button>
          <button
            type="button"
            onClick={() => copyText(password)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Copy className="h-4 w-4" />
            <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? `الطول: ${length} حرف` : `Length: ${length} chars`}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-semibold ${
            strengthScore >= 4
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : strengthScore >= 3
              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
          }`}
        >
          {strengthLabel}
        </span>
      </div>

      <input
        type="range"
        min={8}
        max={64}
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        className="w-full accent-teal-600"
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { checked: upper, set: setUpper, label: 'A-Z' },
          { checked: lower, set: setLower, label: 'a-z' },
          { checked: nums, set: setNums, label: '0-9' },
          { checked: syms, set: setSyms, label: '!@#$%' },
        ].map((o) => (
          <label
            key={o.label}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-800 dark:bg-slate-950"
          >
            <input
              type="checkbox"
              checked={o.checked}
              onChange={(e) => o.set(e.target.checked)}
              className="h-4 w-4 accent-teal-600"
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
