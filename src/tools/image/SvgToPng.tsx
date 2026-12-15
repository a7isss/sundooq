import { useState } from 'react';
import { Upload, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#0d9488"/>
  <path d="M32 14L48 23V41L32 50L16 41V23L32 14Z" stroke="white" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M16 23L32 32L48 23M32 32V50" stroke="white" stroke-width="3.5" stroke-linecap="round"/>
</svg>`;

export default function SvgToPng() {
  const { lang, toast } = useApp();
  const [svgCode, setSvgCode] = useState(SAMPLE_SVG);
  const [scale, setScale] = useState<1 | 2 | 4>(2);
  const [pngUrl, setPngUrl] = useState('');

  const onFile = async (f: File | null) => {
    if (!f) return;
    setSvgCode(await f.text());
  };

  const renderPng = () => {
    try {
      const svgBlob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        const w = (img.width || 512) * scale;
        const h = (img.height || 512) * scale;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => {
          if (!blob) return;
          setPngUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          toast(lang === 'ar' ? `تم التحويل (${w}×${h}px)!` : `Converted (${w}×${h}px)!`, 'success');
        }, 'image/png');
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        toast(lang === 'ar' ? 'كود SVG غير صالح' : 'Invalid SVG code', 'error');
      };
      img.src = url;
    } catch {
      toast(lang === 'ar' ? 'تعذّر تحويل SVG' : 'Failed to convert SVG', 'error');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <Upload className="h-4 w-4 text-teal-600" />
          <span>{lang === 'ar' ? 'رفع ملف SVG' : 'Upload .svg File'}</span>
          <input
            type="file"
            accept=".svg,image/svg+xml"
            onChange={(e) => onFile(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500">{lang === 'ar' ? 'الدقة:' : 'Scale:'}</span>
          {([1, 2, 4] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              className={`rounded-lg px-3 py-1 font-mono font-bold ${
                scale === s
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <textarea
        dir="ltr"
        value={svgCode}
        onChange={(e) => setSvgCode(e.target.value)}
        rows={8}
        spellCheck={false}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={renderPng}
          className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          {lang === 'ar' ? 'تحويل إلى PNG' : 'Convert to PNG'}
        </button>

        {pngUrl && (
          <a
            href={pngUrl}
            download={`sundooq-${scale}x.png`}
            className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-teal-700 hover:bg-teal-500/20 dark:text-teal-300"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'ar' ? 'تحميل PNG' : 'Download PNG'}</span>
          </a>
        )}
      </div>

      {pngUrl && (
        <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
          <img src={pngUrl} alt="Rendered PNG" className="max-h-64 object-contain" />
        </div>
      )}
    </div>
  );
}
