import { useState } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import { Upload, RotateCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PdfRotate() {
  const { lang, toast } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [busy, setBusy] = useState(false);

  const onFile = async (f: File | null) => {
    if (!f) return;
    try {
      const doc = await PDFDocument.load(await f.arrayBuffer());
      setFile(f);
      setPageCount(doc.getPageCount());
    } catch {
      toast(lang === 'ar' ? 'تعذّر قراءة ملف PDF' : 'Could not read PDF file', 'error');
    }
  };

  const handleRotate = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      doc.getPages().forEach((page) => {
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + angle) % 360));
      });
      const bytes = await doc.save();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rotated-${file.name}`;
      a.click();
      URL.revokeObjectURL(url);
      toast(lang === 'ar' ? 'تم تدوير الصفحات وتحميل الملف!' : 'PDF rotated & downloaded!', 'success');
    } catch {
      toast(lang === 'ar' ? 'حدث خطأ أثناء تدوير الملف' : 'Error rotating PDF', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file ? file.name : lang === 'ar' ? 'اختر ملف PDF لتدوير صفحاته' : 'Select a PDF to rotate'}
        </span>
        {pageCount > 0 && (
          <span className="mt-1 text-xs text-teal-600 dark:text-teal-400">
            {lang === 'ar' ? `${pageCount} صفحة` : `${pageCount} page(s)`}
          </span>
        )}
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => onFile(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {file && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar' ? 'زاوية التدوير:' : 'Rotation Angle:'}
            </span>
            {([90, 180, 270] as const).map((deg) => (
              <button
                key={deg}
                type="button"
                onClick={() => setAngle(deg)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                  angle === deg
                    ? 'bg-teal-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {deg}°
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleRotate}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
          >
            <RotateCw className="h-4 w-4" />
            <span>
              {busy
                ? lang === 'ar'
                  ? 'جاري المعالجة...'
                  : 'Rotating...'
                : lang === 'ar'
                ? 'تدوير وتحميل PDF'
                : 'Rotate & Download PDF'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
