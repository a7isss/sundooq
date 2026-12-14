import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Upload, Trash2, ArrowUp, ArrowDown, Download, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function PdfMerge() {
  const { lang, toast } = useApp();
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);

  const onFilesSelected = (list: FileList | null) => {
    if (!list) return;
    const pdfs = Array.from(list).filter((f) => f.type === 'application/pdf' || f.name.endsWith('.pdf'));
    if (pdfs.length === 0) {
      toast(lang === 'ar' ? 'يرجى اختيار ملفات PDF فقط' : 'Please select PDF files only', 'error');
      return;
    }
    setFiles((prev) => [...prev, ...pdfs]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const remove = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      toast(lang === 'ar' ? 'أضف ملفين PDF على الأقل للدمج' : 'Add at least 2 PDF files to merge', 'error');
      return;
    }
    setBusy(true);
    try {
      const merged = await PDFDocument.create();
      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save();
      const blob = new Blob([outBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sundooq-merged.pdf';
      a.click();
      URL.revokeObjectURL(url);
      toast(lang === 'ar' ? 'تم دمج الملفات وتحميل النتيجة بنجاح!' : 'PDFs merged & downloaded!', 'success');
    } catch {
      toast(
        lang === 'ar' ? 'تعذّر قراءة أحد ملفات PDF (قد يكون محمياً بكلمة مرور)' : 'Failed to read one of the PDFs',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-teal-500 hover:bg-teal-50/30 dark:border-slate-700 dark:bg-slate-950/50">
        <Upload className="h-9 w-9 text-teal-600 dark:text-teal-400" />
        <span className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
          {lang === 'ar' ? 'اضغط لاختيار ملفات PDF أو اسحبها هنا' : 'Click to select PDF files'}
        </span>
        <span className="mt-1 text-xs text-slate-500">
          {lang === 'ar' ? 'تتم المعالجة بالكامل داخل متصفحك' : 'Processed 100% locally in your browser'}
        </span>
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={(e) => onFilesSelected(e.target.files)}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="h-4 w-4 shrink-0 text-rose-500" />
                <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                  {f.name}
                </span>
                <span className="shrink-0 text-xs text-slate-400">
                  ({(f.size / 1024).toFixed(0)} KB)
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === files.length - 1}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-slate-800"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={handleMerge}
              disabled={busy || files.length < 2}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              <span>
                {busy
                  ? lang === 'ar'
                    ? 'جاري الدمج...'
                    : 'Merging...'
                  : lang === 'ar'
                  ? `دمج ${files.length} ملفات وتحميل PDF`
                  : `Merge ${files.length} PDFs`}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setFiles([])}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              {lang === 'ar' ? 'مسح الكل' : 'Clear All'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
