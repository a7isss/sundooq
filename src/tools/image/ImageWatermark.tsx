import { useEffect, useState } from 'react';
import { Upload, Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type Pos = 'center' | 'bottom-right' | 'bottom-left' | 'tiled';

export default function ImageWatermark() {
  const { lang } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('© صندوق | Sundooq');
  const [color, setColor] = useState('#ffffff');
  const [opacity, setOpacity] = useState(0.5);
  const [fontSize, setFontSize] = useState(42);
  const [position, setPosition] = useState<Pos>('bottom-right');
  const [outUrl, setOutUrl] = useState('');

  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    (async () => {
      const bmp = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = bmp.width;
      canvas.height = bmp.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(bmp, 0, 0);

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.font = `bold ${fontSize}px "IBM Plex Sans Arabic", "Segoe UI", sans-serif`;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 6;

      if (position === 'center') {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      } else if (position === 'bottom-right') {
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText(text, canvas.width - 28, canvas.height - 24);
      } else if (position === 'bottom-left') {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(text, 28, canvas.height - 24);
      } else {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const stepX = Math.max(260, fontSize * 7);
        const stepY = Math.max(160, fontSize * 4);
        for (let y = 0; y < canvas.height + stepY; y += stepY) {
          for (let x = 0; x < canvas.width + stepX; x += stepX) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(-Math.PI / 6);
            ctx.fillText(text, 0, 0);
            ctx.restore();
          }
        }
      }
      ctx.restore();

      canvas.toBlob((blob) => {
        if (!blob || cancelled) return;
        setOutUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
      }, 'image/png');
    })();

    return () => {
      cancelled = true;
    };
  }, [file, text, color, opacity, fontSize, position]);

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file ? file.name : lang === 'ar' ? 'اختر صورة لإضافة علامة مائية' : 'Select an image to watermark'}
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {file && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm sm:col-span-2 dark:border-slate-700 dark:bg-slate-950"
            />
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as Pos)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="bottom-right">{lang === 'ar' ? 'أسفل اليمين' : 'Bottom Right'}</option>
              <option value="bottom-left">{lang === 'ar' ? 'أسفل اليسار' : 'Bottom Left'}</option>
              <option value="center">{lang === 'ar' ? 'المنتصف' : 'Center'}</option>
              <option value="tiled">{lang === 'ar' ? 'مكرر على كامل الصورة' : 'Tiled Pattern'}</option>
            </select>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-9 w-10 cursor-pointer rounded"
              />
              <input
                type="range"
                min={0.15}
                max={1}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-500">
              {lang === 'ar' ? `حجم الخط: ${fontSize}px` : `Font Size: ${fontSize}px`}
            </span>
            <input
              type="range"
              min={16}
              max={120}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-48 accent-teal-600"
            />
          </div>

          {outUrl && (
            <div className="flex flex-col items-center gap-4">
              <img
                src={outUrl}
                alt="Watermarked preview"
                className="max-h-80 rounded-xl border border-slate-200 object-contain dark:border-slate-800"
              />
              <a
                href={outUrl}
                download={`watermarked-${file.name.replace(/\.[^.]+$/, '')}.png`}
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
