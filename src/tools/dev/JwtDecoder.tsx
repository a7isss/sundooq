import { useMemo, useState } from 'react';
import { Copy, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFobWFkIFlvdW5pcyIsImFwcCI6IlN1bmRvb3EiLCJpYXQiOjE3MzQyMDAwMDB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

function decodeBase64Url(part: string): string {
  const pad = part.length % 4 === 0 ? '' : '='.repeat(4 - (part.length % 4));
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function JwtDecoder() {
  const { lang, copyText } = useApp();
  const [token, setToken] = useState(SAMPLE_JWT);

  const parsed = useMemo(() => {
    try {
      const parts = token.trim().split('.');
      if (parts.length < 2) throw new Error('Invalid JWT format (expected 3 dot-separated parts)');
      const header = JSON.parse(decodeBase64Url(parts[0]));
      const payload = JSON.parse(decodeBase64Url(parts[1]));
      const exp = typeof payload.exp === 'number' ? new Date(payload.exp * 1000) : null;
      const isExpired = exp ? exp.getTime() < Date.now() : false;
      return { header, payload, exp, isExpired, error: '' };
    } catch (e) {
      return { header: null, payload: null, exp: null, isExpired: false, error: (e as Error).message };
    }
  }, [token]);

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? 'ألصق رمز JWT (يُفك محلياً بالكامل ولا يُرسل لأي خادم)' : 'Paste JWT Token (decoded 100% locally)'}
        </label>
        <textarea
          dir="ltr"
          rows={4}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          spellCheck={false}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs break-all focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      {parsed.error ? (
        <div dir="ltr" className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-600 dark:text-rose-300">
          {parsed.error}
        </div>
      ) : (
        <div className="space-y-4">
          {parsed.exp && (
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold ${
                parsed.isExpired
                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {parsed.isExpired
                  ? lang === 'ar'
                    ? 'منتهي الصلاحية'
                    : 'Expired'
                  : lang === 'ar'
                  ? 'ساري المفعول'
                  : 'Active'}{' '}
                ({parsed.exp.toLocaleString()})
              </span>
            </div>
          )}

          <div className="grid gap-4 lg:grid-cols-2">
            {[
              { title: 'Header', data: parsed.header },
              { title: 'Payload', data: parsed.payload },
            ].map((box) => {
              const pretty = JSON.stringify(box.data, null, 2);
              return (
                <div
                  key={box.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-teal-600 dark:text-teal-400">
                      {box.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(pretty)}
                      className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-teal-700"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre dir="ltr" className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
                    {pretty}
                  </pre>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
