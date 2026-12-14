import { useMemo, useState } from 'react';
import { toHijri, toGregorian } from 'hijri-converter';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const HIJRI_MONTHS_AR = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
  'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة',
];

const HIJRI_MONTHS_EN = [
  'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah',
  'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah',
];

export default function HijriConverter() {
  const { lang, copyText } = useApp();
  const today = new Date();
  const initH = toHijri(today.getFullYear(), today.getMonth() + 1, today.getDate());

  const [gregDate, setGregDate] = useState(today.toISOString().slice(0, 10));
  const [hy, setHy] = useState(initH.hy);
  const [hm, setHm] = useState(initH.hm);
  const [hd, setHd] = useState(initH.hd);

  const hijriFromGreg = useMemo(() => {
    const [y, m, d] = gregDate.split('-').map(Number);
    if (!y || !m || !d) return null;
    try {
      const h = toHijri(y, m, d);
      return {
        ...h,
        formattedAr: `${h.hd} ${HIJRI_MONTHS_AR[h.hm - 1]} ${h.hy} هـ`,
        formattedEn: `${h.hd} ${HIJRI_MONTHS_EN[h.hm - 1]} ${h.hy} AH`,
        iso: `${h.hy}-${String(h.hm).padStart(2, '0')}-${String(h.hd).padStart(2, '0')}`,
      };
    } catch {
      return null;
    }
  }, [gregDate]);

  const gregFromHijri = useMemo(() => {
    try {
      const g = toGregorian(hy, hm, hd);
      const dt = new Date(g.gy, g.gm - 1, g.gd);
      return {
        ...g,
        formattedAr: dt.toLocaleDateString('ar-SA', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        formattedEn: dt.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        iso: `${g.gy}-${String(g.gm).padStart(2, '0')}-${String(g.gd).padStart(2, '0')}`,
      };
    } catch {
      return null;
    }
  }, [hy, hm, hd]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Gregorian -> Hijri */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'من ميلادي إلى هجري' : 'Gregorian → Hijri'}
        </h2>
        <input
          type="date"
          value={gregDate}
          onChange={(e) => setGregDate(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        {hijriFromGreg && (
          <div className="rounded-xl border border-teal-500/30 bg-teal-500/10 p-4">
            <div className="text-lg font-bold text-teal-800 dark:text-teal-300">
              {lang === 'ar' ? hijriFromGreg.formattedAr : hijriFromGreg.formattedEn}
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono">{hijriFromGreg.iso}</span>
              <button
                type="button"
                onClick={() =>
                  copyText(lang === 'ar' ? hijriFromGreg.formattedAr : hijriFromGreg.formattedEn)
                }
                className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-300"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hijri -> Gregorian */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/50">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'من هجري إلى ميلادي' : 'Hijri → Gregorian'}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">
              {lang === 'ar' ? 'اليوم' : 'Day'}
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={hd}
              onChange={(e) => setHd(Number(e.target.value) || 1)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">
              {lang === 'ar' ? 'الشهر' : 'Month'}
            </label>
            <select
              value={hm}
              onChange={(e) => setHm(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            >
              {HIJRI_MONTHS_AR.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {idx + 1} - {lang === 'ar' ? m : HIJRI_MONTHS_EN[idx]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-slate-500">
              {lang === 'ar' ? 'السنة' : 'Year'}
            </label>
            <input
              type="number"
              min={1356}
              max={1500}
              value={hy}
              onChange={(e) => setHy(Number(e.target.value) || 1447)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        </div>

        {gregFromHijri && (
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
            <div className="text-lg font-bold text-sky-800 dark:text-sky-300">
              {lang === 'ar' ? gregFromHijri.formattedAr : gregFromHijri.formattedEn}
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono">{gregFromHijri.iso}</span>
              <button
                type="button"
                onClick={() =>
                  copyText(lang === 'ar' ? gregFromHijri.formattedAr : gregFromHijri.formattedEn)
                }
                className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline dark:text-sky-300"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
