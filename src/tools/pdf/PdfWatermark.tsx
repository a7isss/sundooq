import { useState } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import { Upload, Stamp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

async function renderTextStampPng(
  text: string,
  color: string,
  opacity: number
): Promise<Uint8Array> {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 240;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.font = 'bold 72px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const blob: Blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b!), 'image/png')
  );
  return new Uint8Array(await blob.arrayBuffer());
}

export default function PdfWatermark() {
  const { lang, toast } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('سري — للاستخدام الداخلي فقط');
  const [color, setColor] = useState('#dc2626');
  const [opacity, setOpacity] = useState(0.25);
  const [busy, setBusy] = useState(false);

  const handleApply = async () => {
    if (!file || !text.trim()) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const stampBytes = await renderTextStampPng(text.trim(), color, opacity);
      const stampImg = await doc.embedPng(stampBytes);

      doc.getPages().forEach((page) => {
        const { width, height } = page.getSize();
        const drawW = width * 0.75;
        const drawH = (stampImg.height / stampImg.width) * drawW;
        page.drawImage(stampImg, {
          x: (width - drawW) / 2,
          y: (height - drawH) / 2,
          width: drawW,
          height: drawH,
          rotate: degrees(30),
        });
      });

      const bytes = await doc.save();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `watermarked-${file.name}`;
      a.click();
      URL.revokeObjectURL(url);
      toast(lang === 'ar' ? 'تمت إضافة العلامة المائية بنجاح!' : 'Watermark applied & downloaded!', 'success');
    } catch {
      toast(lang === 'ar' ? 'تعذّر تعديل ملف PDF' : 'Could not watermark PDF', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file ? file.name : lang === 'ar' ? 'اختر ملف PDF لإضافة علامة مائية عربية أو إنجليزية' : 'Select a PDF to watermark'}
        </span>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'نص العلامة المائية (يدعم العربية بالكامل)' : 'Watermark Text (Full Arabic Support)'}
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="flex items-end gap-3">
          <div>
            <label className="mb-1.5 block text-xs text-slate-500">
              {lang === 'ar' ? 'اللون' : 'Color'}
            </label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-10 w-12 cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div className="flex-1">
            <label className="mb-1.5 block text-xs text-slate-500">
              {lang === 'ar' ? `الشفافية (${Math.round(opacity * 100)}%)` : `Opacity (${Math.round(opacity * 100)}%)`}
            </label>
            <input
              type="range"
              min={0.1}
              max={0.8}
              step={0.05}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleApply}
        disabled={!file || busy}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
      >
        <Stamp className="h-4 w-4" />
        <span>
          {busy
            ? lang === 'ar'
              ? 'جاري التطبيق...'
              : 'Applying...'
            : lang === 'ar'
            ? 'إضافة العلامة المائية وتحميل PDF'
            : 'Apply Watermark & Download'}
        </span>
      </button>
    </div>
  );
}
