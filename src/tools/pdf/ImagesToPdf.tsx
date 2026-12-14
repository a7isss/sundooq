import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, Download, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

async function fileToPngBytes(file: File): Promise<Uint8Array> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(bitmap, 0, 0);
  const blob: Blob = await new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b!), 'image/png')
  );
  return new Uint8Array(await blob.arrayBuffer());
}

export default function ImagesToPdf() {
  const { lang, toast } = useApp();
  const [files, setFiles] = useState<File[]>([]);
  const [pageMode, setPageMode] = useState<'a4' | 'fit'>('a4');
  const [busy, setBusy] = useState(false);

  const onSelect = (list: FileList | null) => {
    if (!list) return;
    const imgs = Array.from(list).filter((f) => f.type.startsWith('image/'));
    setFiles((prev) => [...prev, ...imgs]);
  };

  const handleConvert = async () => {
    if (files.length === 0) return;
    setBusy(true);
    try {
      const pdf = await PDFDocument.create();
      for (const file of files) {
        let embedded;
        if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
          embedded = await pdf.embedJpg(await file.arrayBuffer());
        } else if (file.type === 'image/png') {
          embedded = await pdf.embedPng(await file.arrayBuffer());
        } else {
          const pngBytes = await fileToPngBytes(file);
          embedded = await pdf.embedPng(pngBytes);
        }

        if (pageMode === 'fit') {
          const page = pdf.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
        } else {
          const A4_W = 595.28;
          const A4_H = 841.89;
          const margin = 24;
          const page = pdf.addPage([A4_W, A4_H]);
          const scale = Math.min(
            (A4_W - margin * 2) / embedded.width,
            (A4_H - margin * 2) / embedded.height
          );
          const w = embedded.width * scale;
          const h = embedded.height * scale;
          page.drawImage(embedded, {
            x: (A4_W - w) / 2,
            y: (A4_H - h) / 2,
            width: w,
            height: h,
          });
        }
      }
      const outBytes = await pdf.save();
      const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sundooq-images.pdf';
      a.click();
      URL.revokeObjectURL(url);
      toast(lang === 'ar' ? 'تم إنشاء ملف PDF بنجاح!' : 'PDF created & downloaded!', 'success');
    } catch {
      toast(lang === 'ar' ? 'حدث خطأ أثناء تحويل الصور' : 'Error converting images', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {lang === 'ar' ? 'اختر الصور (JPG / PNG / WebP)' : 'Select Images (JPG / PNG / WebP)'}
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => onSelect(e.target.files)}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar' ? 'حجم الصفحة:' : 'Page Size:'}
            </span>
            <button
              type="button"
              onClick={() => setPageMode('a4')}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                pageMode === 'a4'
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              A4
            </button>
            <button
              type="button"
              onClick={() => setPageMode('fit')}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                pageMode === 'fit'
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {lang === 'ar' ? 'ملائم لحجم الصورة' : 'Fit to Image'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {files.map((f, i) => (
              <div
                key={`${f.name}-${i}`}
                className="relative rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="truncate text-xs font-medium text-slate-700 dark:text-slate-300">
                  {i + 1}. {f.name}
                </div>
                <button
                  type="button"
                  onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] text-rose-500 hover:underline"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>{lang === 'ar' ? 'حذف' : 'Remove'}</span>
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleConvert}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>
              {busy
                ? lang === 'ar'
                  ? 'جاري الإنشاء...'
                  : 'Generating...'
                : lang === 'ar'
                ? `تحويل ${files.length} صور إلى PDF`
                : `Convert ${files.length} Images to PDF`}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
