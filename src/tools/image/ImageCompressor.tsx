import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { Upload, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ImageCompressor() {
  const { lang, toast } = useApp();
  const [original, setOriginal] = useState<File | null>(null);
  const [compressed, setCompressed] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [quality, setQuality] = useState<number>(0.75);
  const [maxWidth, setMaxWidth] = useState<number>(1920);
  const [busy, setBusy] = useState(false);

  const runCompress = async (file: File, q: number, maxW: number) => {
    setBusy(true);
    try {
      const out = await imageCompression(file, {
        maxSizeMB: 5,
        maxWidthOrHeight: maxW,
        initialQuality: q,
        useWebWorker: true,
      });
      setCompressed(out);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(out);
      });
    } catch {
      toast(lang === 'ar' ? 'تعذّر ضغط الصورة' : 'Could not compress image', 'error');
    } finally {
      setBusy(false);
    }
  };

  const onFileChange = (file: File | null) => {
    if (!file) return;
    setOriginal(file);
    runCompress(file, quality, maxWidth);
  };

  const savedPercent =
    original && compressed
      ? Math.max(0, Math.round((1 - compressed.size / original.size) * 100))
      : 0;

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {original ? original.name : lang === 'ar' ? 'اختر صورة لضغطها' : 'Select an image to compress'}
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {original && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>{lang === 'ar' ? 'الجودة' : 'Quality'}</span>
                <span className="font-mono">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={quality}
                onChange={(e) => {
                  const q = Number(e.target.value);
                  setQuality(q);
                  runCompress(original, q, maxWidth);
                }}
                className="w-full accent-teal-600"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>{lang === 'ar' ? 'أقصى عرض/ارتفاع (px)' : 'Max Width/Height (px)'}</span>
                <span className="font-mono">{maxWidth}px</span>
              </div>
              <input
                type="range"
                min={480}
                max={3840}
                step={160}
                value={maxWidth}
                onChange={(e) => {
                  const mw = Number(e.target.value);
                  setMaxWidth(mw);
                  runCompress(original, quality, mw);
                }}
                className="w-full accent-teal-600"
              />
            </div>
          </div>

          {compressed && (
            <div className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-center">
                <div className="text-xs text-slate-500">{lang === 'ar' ? 'الحجم الأصلي' : 'Original'}</div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-800 dark:text-slate-200">
                  {(original.size / 1024).toFixed(1)} KB
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-500">{lang === 'ar' ? 'بعد الضغط' : 'Compressed'}</div>
                <div className="mt-1 font-mono text-lg font-bold text-teal-600 dark:text-teal-400">
                  {busy ? '...' : `${(compressed.size / 1024).toFixed(1)} KB`}
                </div>
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-500">{lang === 'ar' ? 'التوفير' : 'Saved'}</div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                  -{savedPercent}%
                </div>
              </div>
            </div>
          )}

          {previewUrl && (
            <div className="flex flex-col items-center gap-4">
              <img
                src={previewUrl}
                alt="Compressed preview"
                className="max-h-72 rounded-xl border border-slate-200 object-contain dark:border-slate-800"
              />
              <a
                href={previewUrl}
                download={`compressed-${original.name}`}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                <Download className="h-4 w-4" />
                <span>{lang === 'ar' ? 'تحميل الصورة المضغوطة' : 'Download Compressed Image'}</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
