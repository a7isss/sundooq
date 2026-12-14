import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type Mode = 'b64-enc' | 'b64-dec' | 'url-enc' | 'url-dec';

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function base64ToUtf8(b64: string): string {
  const bin = atob(b64.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function Base64Url() {
  const { lang, copyText } = useApp();
  const [mode, setMode] = useState<Mode>('b64-enc');
  const [input, setInput] = useState('مرحباً بك في صندوق | Sundooq');

  const { output, error } = useMemo(() => {
    try {
      if (mode === 'b64-enc') return { output: utf8ToBase64(input), error: '' };
      if (mode === 'b64-dec') return { output: base64ToUtf8(input), error: '' };
      if (mode === 'url-enc') return { output: encodeURIComponent(input), error: '' };
      return { output: decodeURIComponent(input), error: '' };
    } catch (e) {
      return { output: '', error: (e as Error).message };
    }
  }, [input, mode]);

  const modes: { id: Mode; ar: string; en: string }[] = [
    { id: 'b64-enc', ar: 'ترميز Base64', en: 'Base64 Encode' },
    { id: 'b64-dec', ar: 'فك Base64', en: 'Base64 Decode' },
    { id: 'url-enc', ar: 'ترميز URL', en: 'URL Encode' },
    { id: 'url-dec', ar: 'فك URL', en: 'URL Decode' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === m.id
                ? 'bg-teal-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {lang === 'ar' ? m.ar : m.en}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={7}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
        />
        <textarea
          value={error || output}
          readOnly
          dir={mode.endsWith('-enc') ? 'ltr' : undefined}
          rows={7}
          className={`w-full rounded-xl border p-3.5 font-mono text-xs focus:outline-none ${
            error
              ? 'border-rose-500/40 bg-rose-500/10 text-rose-600'
              : 'border-teal-500/30 bg-teal-50/30 dark:bg-teal-950/20'
          }`}
        />
      </div>

      <button
        type="button"
        disabled={!output}
        onClick={() => copyText(output)}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
      >
        <Copy className="h-4 w-4" />
        <span>{lang === 'ar' ? 'نسخ النتيجة' : 'Copy Output'}</span>
      </button>
    </div>
  );
}
