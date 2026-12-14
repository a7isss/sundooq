import { useState } from 'react';
import { Copy, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SAMPLE = `{
  "app": "صندوق | Sundooq",
  "privacy": "100% Client-Side",
  "author": "Ahmad Younis",
  "tools": 22,
  "rtl": true
}`;

export default function JsonFormatter() {
  const { lang, copyText } = useApp();
  const [input, setInput] = useState(SAMPLE);
  const [indent, setIndent] = useState(2);
  const [error, setError] = useState('');

  const format = (spaces: number) => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed, null, spaces));
      setError('');
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed));
      setError('');
    } catch (e) {
      setError((e as Error).message);
    }
  };

  let isValid = false;
  try {
    JSON.parse(input);
    isValid = true;
  } catch {
    isValid = false;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => format(indent)}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            {lang === 'ar' ? 'تنسيق (Pretty)' : 'Format (Pretty)'}
          </button>
          <button
            type="button"
            onClick={minify}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {lang === 'ar' ? 'ضغط (Minify)' : 'Minify'}
          </button>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value={2}>{lang === 'ar' ? 'مسافتين' : '2 Spaces'}</option>
            <option value={4}>{lang === 'ar' ? '4 مسافات' : '4 Spaces'}</option>
          </select>
          <button
            type="button"
            onClick={() => copyText(input)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
          </button>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            isValid
              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {isValid ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
          <span>{isValid ? 'Valid JSON' : 'Invalid JSON'}</span>
        </div>
      </div>

      {error && (
        <div dir="ltr" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}

      <textarea
        dir="ltr"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError('');
        }}
        rows={14}
        spellCheck={false}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      />
    </div>
  );
}
