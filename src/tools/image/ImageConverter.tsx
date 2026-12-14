import { useState } from 'react';
import { Upload, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type TargetFormat = 'image/webp' | 'image/png' | 'image/jpeg';

const EXT: Record<TargetFormat, string> = {
  'image/webp': 'webp',
  'image/png': 'png',
  'image/jpeg': 'jpg',
};

export default function ImageConverter() {
  const { lang, toast } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<TargetFormat>('image/webp');
  const [quality, setQuality] = useState(0.9);
  const [outUrl, setOutUrl] = useState('');
  const [outSize, setOutSize] = useState(0);

  const convert = async (f: File, fmt: TargetFormat, q: number) => {
    try {
      const bitmap = await createImageBitmap(f);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d')!;
      if (fmt === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(bitmap, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setOutSize(blob.size);
          setOutUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        fmt,
        q
      );
    } catch {
      toast(lang === 'ar' ? 'تعذّر تحويل الصورة' : 'Could not convert image', 'error');
    }
  };

  const onSelect = (f: File | null) => {
    if (!f) return;
    setFile(f);
    convert(f, format, quality);
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file ? file.name : lang === 'ar' ? 'اختر صورة لتحويل صيغتها' : 'Select an image to convert'}
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onSelect(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {file && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar' ? 'الصيغة المطلوبة:' : 'Target Format:'}
            </span>
            {(['image/webp', 'image/png', 'image/jpeg'] as TargetFormat[]).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => {
                  setFormat(fmt);
                  convert(file, fmt, quality);
                }}
                className={`rounded-xl px-4 py-1.5 font-mono text-xs font-bold uppercase ${
                  format === fmt
                    ? 'bg-teal-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {EXT[fmt]}
              </button>
            ))}
          </div>

          {format !== 'image/png' && (
            <div className="max-w-sm">
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>{lang === 'ar' ? 'الجودة' : 'Quality'}</span>
                <span className="font-mono">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={1}
                step={0.05}
                value={quality}
                onChange={(e) => {
                  const q = Number(e.target.value);
                  setQuality(q);
                  convert(file, format, q);
                }}
                className="w-full accent-teal-600"
              />
            </div>
          )}

          {outUrl && (
            <div className="flex flex-col items-center gap-4">
              <img
                src={outUrl}
                alt="Converted preview"
                className="max-h-72 rounded-xl border border-slate-200 object-contain dark:border-slate-800"
              />
              <div className="text-xs font-mono text-slate-500">
                {(outSize / 1024).toFixed(1)} KB (.{EXT[format]})
              </div>
              <a
                href={outUrl}
                download={`${file.name.replace(/\.[^.]+$/, '')}.${EXT[format]}`}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                <Download className="h-4 w-4" />
                <span>
                  {lang === 'ar'
                    ? `تحميل بصيغة ${EXT[format].toUpperCase()}`
                    : `Download ${EXT[format].toUpperCase()}`}
                </span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
