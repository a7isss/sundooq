import { useState } from 'react';
import { Upload, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PRESETS = [
  { labelAr: 'غلاف لينكدإن', labelEn: 'LinkedIn Banner', w: 1584, h: 396 },
  { labelAr: 'منشور لينكدإن', labelEn: 'LinkedIn Post', w: 1200, h: 627 },
  { labelAr: 'مربع إنستغرام', labelEn: 'Instagram Square', w: 1080, h: 1080 },
  { labelAr: 'ستوري / ريلز', labelEn: 'Story / Reels', w: 1080, h: 1920 },
  { labelAr: 'منشور إكس (X)', labelEn: 'X / Twitter Post', w: 1600, h: 900 },
];

export default function ImageResizer() {
  const { lang, toast } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(627);
  const [lockRatio, setLockRatio] = useState(true);
  const [outUrl, setOutUrl] = useState('');

  const onSelect = async (f: File | null) => {
    if (!f) return;
    try {
      const bmp = await createImageBitmap(f);
      setFile(f);
      setOrigW(bmp.width);
      setOrigH(bmp.height);
      setWidth(bmp.width);
      setHeight(bmp.height);
      setOutUrl('');
    } catch {
      toast(lang === 'ar' ? 'تعذّر فتح الصورة' : 'Failed to load image', 'error');
    }
  };

  const handleWidth = (w: number) => {
    setWidth(w);
    if (lockRatio && origW > 0) {
      setHeight(Math.max(1, Math.round((w * origH) / origW)));
    }
  };

  const handleHeight = (h: number) => {
    setHeight(h);
    if (lockRatio && origH > 0) {
      setWidth(Math.max(1, Math.round((h * origW) / origH)));
    }
  };

  const applyResize = async () => {
    if (!file || width <= 0 || height <= 0) return;
    const bmp = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(bmp, 0, 0, width, height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      setOutUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(blob);
      });
      toast(lang === 'ar' ? 'تم تعديل أبعاد الصورة!' : 'Image resized!', 'success');
    }, 'image/png');
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file
            ? `${file.name} (${origW}×${origH})`
            : lang === 'ar'
            ? 'اختر صورة لتعديل أبعادها'
            : 'Select an image to resize'}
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
          {/* Social Presets */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar' ? 'مقاسات جاهزة للسوشيال ميديا:' : 'Social Media Presets:'}
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.labelEn}
                  type="button"
                  onClick={() => {
                    setLockRatio(false);
                    setWidth(p.w);
                    setHeight(p.h);
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-500/40 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {lang === 'ar' ? p.labelAr : p.labelEn}{' '}
                  <span className="font-mono text-[10px] text-slate-400">
                    ({p.w}×{p.h})
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="mb-1 block text-xs text-slate-500">
                {lang === 'ar' ? 'العرض (px)' : 'Width (px)'}
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => handleWidth(Number(e.target.value) || 0)}
                className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-500">
                {lang === 'ar' ? 'الارتفاع (px)' : 'Height (px)'}
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => handleHeight(Number(e.target.value) || 0)}
                className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <label className="mb-2 inline-flex cursor-pointer items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={lockRatio}
                onChange={(e) => setLockRatio(e.target.checked)}
                className="h-4 w-4 accent-teal-600"
              />
              <span>{lang === 'ar' ? 'قفل النسبة' : 'Lock ratio'}</span>
            </label>
            <button
              type="button"
              onClick={applyResize}
              className="rounded-xl bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              {lang === 'ar' ? 'تطبيق الأبعاد' : 'Resize'}
            </button>
          </div>

          {outUrl && (
            <div className="flex flex-col items-center gap-3 pt-2">
              <img
                src={outUrl}
                alt="Resized preview"
                className="max-h-72 rounded-xl border border-slate-200 object-contain dark:border-slate-800"
              />
              <a
                href={outUrl}
                download={`resized-${width}x${height}.png`}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
              >
                <Download className="h-4 w-4" />
                <span>{lang === 'ar' ? 'تحميل الصورة' : 'Download Image'}</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
