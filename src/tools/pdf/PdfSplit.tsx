import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, Scissors } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function parsePageRanges(input: string, maxPages: number): number[] {
  const result = new Set<number>();
  const parts = input.split(',').map((s) => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-').map((s) => s.trim());
      const start = Math.max(1, parseInt(startStr, 10));
      const end = Math.min(maxPages, parseInt(endStr, 10));
      if (!isNaN(start) && !isNaN(end) && start <= end) {
        for (let p = start; p <= end; p++) result.add(p - 1);
      }
    } else {
      const num = parseInt(part, 10);
      if (!isNaN(num) && num >= 1 && num <= maxPages) result.add(num - 1);
    }
  }
  return Array.from(result).sort((a, b) => a - b);
}

export default function PdfSplit() {
  const { lang, toast } = useApp();
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [range, setRange] = useState('1-2');
  const [busy, setBusy] = useState(false);

  const onFileChange = async (f: File | null) => {
    if (!f) return;
    try {
      const bytes = await f.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      setFile(f);
      const count = doc.getPageCount();
      setPageCount(count);
      setRange(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      toast(lang === 'ar' ? 'تعذّر قراءة ملف PDF' : 'Could not read PDF file', 'error');
    }
  };

  const handleExtract = async () => {
    if (!file || pageCount === 0) return;
    const indices = parsePageRanges(range, pageCount);
    if (indices.length === 0) {
      toast(lang === 'ar' ? 'نطاق الصفحات غير صحيح' : 'Invalid page range', 'error');
      return;
    }
    setBusy(true);
    try {
      const src = await PDFDocument.load(await file.arrayBuffer());
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, indices);
      copied.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `extracted-${file.name}`;
      a.click();
      URL.revokeObjectURL(url);
      toast(
        lang === 'ar'
          ? `تم استخراج ${indices.length} صفحة بنجاح!`
          : `Extracted ${indices.length} page(s)!`,
        'success'
      );
    } catch {
      toast(lang === 'ar' ? 'حدث خطأ أثناء استخراج الصفحات' : 'Error extracting pages', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {file ? file.name : lang === 'ar' ? 'اختر ملف PDF لتقسيمه' : 'Select a PDF file to split'}
        </span>
        {pageCount > 0 && (
          <span className="mt-1 text-xs font-medium text-teal-600 dark:text-teal-400">
            {lang === 'ar' ? `عدد الصفحات: ${pageCount} صفحة` : `Total pages: ${pageCount}`}
          </span>
        )}
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {file && (
        <div className="space-y-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'ar'
                ? `الصفحات المطلوب استخراجها (من 1 إلى ${pageCount} — مثال: 1-3, 5)`
                : `Pages to extract (1 to ${pageCount} — e.g. 1-3, 5)`}
            </label>
            <input
              type="text"
              dir="ltr"
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="w-full max-w-md rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <button
            type="button"
            onClick={handleExtract}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
          >
            <Scissors className="h-4 w-4" />
            <span>
              {busy
                ? lang === 'ar'
                  ? 'جاري الاستخراج...'
                  : 'Extracting...'
                : lang === 'ar'
                ? 'استخراج وتحميل PDF'
                : 'Extract & Download PDF'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
