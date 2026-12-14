import { useEffect, useState } from 'react';
import { Copy, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';

async function digestBuffer(algo: 'SHA-1' | 'SHA-256' | 'SHA-512', data: BufferSource): Promise<string> {
  const hashBuffer = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function HashGenerator() {
  const { lang, copyText } = useApp();
  const [text, setText] = useState('Sundooq — صندوق');
  const [fileName, setFileName] = useState('');
  const [hashes, setHashes] = useState({ sha1: '', sha256: '', sha512: '' });

  useEffect(() => {
    if (fileName) return;
    let cancelled = false;
    const data = new TextEncoder().encode(text);
    Promise.all([
      digestBuffer('SHA-1', data),
      digestBuffer('SHA-256', data),
      digestBuffer('SHA-512', data),
    ]).then(([sha1, sha256, sha512]) => {
      if (!cancelled) setHashes({ sha1, sha256, sha512 });
    });
    return () => {
      cancelled = true;
    };
  }, [text, fileName]);

  const onFile = async (f: File | null) => {
    if (!f) return;
    setFileName(f.name);
    const buf = await f.arrayBuffer();
    const [sha1, sha256, sha512] = await Promise.all([
      digestBuffer('SHA-1', buf),
      digestBuffer('SHA-256', buf),
      digestBuffer('SHA-512', buf),
    ]);
    setHashes({ sha1, sha256, sha512 });
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'أدخل نصاً لحساب البصمة' : 'Enter text to hash'}
          </label>
          <textarea
            value={text}
            onChange={(e) => {
              setFileName('');
              setText(e.target.value);
            }}
            rows={4}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
          <Upload className="h-7 w-7 text-teal-600 dark:text-teal-400" />
          <span className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            {fileName || (lang === 'ar' ? 'أو اختر ملفاً لحساب بصمته' : 'Or select a file')}
          </span>
          <input
            type="file"
            onChange={(e) => onFile(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-3">
        {(
          [
            { label: 'SHA-256', val: hashes.sha256 },
            { label: 'SHA-512', val: hashes.sha512 },
            { label: 'SHA-1', val: hashes.sha1 },
          ] as const
        ).map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="mb-1 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">
                {item.label}
              </span>
              <button
                type="button"
                onClick={() => copyText(item.val)}
                className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-teal-700"
              >
                <Copy className="h-3 w-3" />
                <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>
            <div dir="ltr" className="break-all font-mono text-xs text-slate-700 dark:text-slate-300">
              {item.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
