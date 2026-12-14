import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
  const a = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = luminance(hexToRgb(hex1));
  const l2 = luminance(hexToRgb(hex2));
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

export default function ColorStudio() {
  const { lang, copyText } = useApp();
  const [fg, setFg] = useState('#ffffff');
  const [bg, setBg] = useState('#0f766e');
  const [grad1, setGrad1] = useState('#0d9488');
  const [grad2, setGrad2] = useState('#0284c7');
  const [angle, setAngle] = useState(135);

  const ratio = useMemo(() => contrastRatio(fg, bg), [fg, bg]);
  const cssGrad = `linear-gradient(${angle}deg, ${grad1}, ${grad2})`;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Contrast Checker */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'فاحص تباين الألوان (WCAG)' : 'WCAG Contrast Checker'}
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <label className="mb-1.5 block text-xs text-slate-500">
              {lang === 'ar' ? 'لون النص' : 'Text Color'}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent"
              />
              <input
                type="text"
                dir="ltr"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <label className="mb-1.5 block text-xs text-slate-500">
              {lang === 'ar' ? 'لون الخلفية' : 'Background'}
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent"
              />
              <input
                type="text"
                dir="ltr"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>
        </div>

        <div
          style={{ backgroundColor: bg, color: fg }}
          className="rounded-2xl p-6 text-center shadow-inner"
        >
          <div className="text-xl font-bold">
            {lang === 'ar' ? 'نص عربي واضح وسهل القراءة' : 'Crisp & Accessible Typography'}
          </div>
          <div className="mt-1 text-xs opacity-90">
            {lang === 'ar' ? 'نسبة التباين الحالية:' : 'Contrast Ratio:'}{' '}
            <span className="font-mono font-bold">{ratio.toFixed(2)}:1</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          {[
            { label: 'AA Large', pass: ratio >= 3 },
            { label: 'AA Normal', pass: ratio >= 4.5 },
            { label: 'AAA', pass: ratio >= 7 },
          ].map((b) => (
            <div
              key={b.label}
              className={`rounded-xl border p-2 font-semibold ${
                b.pass
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {b.label}: {b.pass ? '✓' : '✗'}
            </div>
          ))}
        </div>
      </div>

      {/* Gradient Generator */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'مولّد تدرجات CSS' : 'CSS Gradient Generator'}
        </h2>

        <div
          style={{ background: cssGrad }}
          className="h-36 w-full rounded-2xl shadow-md"
        />

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-500">
              {lang === 'ar' ? 'اللون 1' : 'Color 1'}
            </label>
            <input
              type="color"
              value={grad1}
              onChange={(e) => setGrad1(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-500">
              {lang === 'ar' ? 'اللون 2' : 'Color 2'}
            </label>
            <input
              type="color"
              value={grad2}
              onChange={(e) => setGrad2(e.target.value)}
              className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-500">
              {lang === 'ar' ? `الزاوية (${angle}°)` : `Angle (${angle}°)`}
            </label>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="mt-2.5 w-full accent-teal-600"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
          <code dir="ltr" className="truncate text-xs text-slate-700 dark:text-teal-300">
            background: {cssGrad};
          </code>
          <button
            type="button"
            onClick={() => copyText(`background: ${cssGrad};`)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
