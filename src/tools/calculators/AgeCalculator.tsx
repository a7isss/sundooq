import { useMemo, useState } from 'react';
import { toHijri } from 'hijri-converter';
import { useApp } from '../../context/AppContext';

export default function AgeCalculator() {
  const { lang } = useApp();
  const [birthDate, setBirthDate] = useState('1996-05-15');

  const result = useMemo(() => {
    const [y, m, d] = birthDate.split('-').map(Number);
    if (!y || !m || !d) return null;
    const birth = new Date(y, m - 1, d);
    const now = new Date();
    if (birth > now) return null;

    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));

    const nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < now) nextBday.setFullYear(now.getFullYear() + 1);
    const daysToNext = Math.ceil((nextBday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    // Hijri age
    const hBirth = toHijri(y, m, d);
    const hNow = toHijri(now.getFullYear(), now.getMonth() + 1, now.getDate());
    let hYears = hNow.hy - hBirth.hy;
    let hMonths = hNow.hm - hBirth.hm;
    if (hNow.hd < hBirth.hd) hMonths -= 1;
    if (hMonths < 0) {
      hYears -= 1;
      hMonths += 12;
    }

    return { years, months, days, totalDays, daysToNext, hYears, hMonths, hBirth };
  }, [birthDate]);

  return (
    <div className="space-y-6">
      <div className="max-w-xs">
        <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? 'تاريخ الميلاد (ميلادي)' : 'Date of Birth (Gregorian)'}
        </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      {result && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-teal-500/40 bg-teal-500/10 p-4">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {lang === 'ar' ? 'العمر بالميلادي' : 'Gregorian Age'}
            </div>
            <div className="mt-1.5 text-xl font-bold text-teal-700 dark:text-teal-300">
              {lang === 'ar'
                ? `${result.years} سنة و ${result.months} شهر و ${result.days} يوم`
                : `${result.years}y ${result.months}m ${result.days}d`}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-500/40 bg-sky-500/10 p-4">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {lang === 'ar' ? 'العمر بالهجري' : 'Hijri Age'}
            </div>
            <div className="mt-1.5 text-xl font-bold text-sky-700 dark:text-sky-300">
              {lang === 'ar'
                ? `${result.hYears} سنة و ${result.hMonths} شهر`
                : `${result.hYears}y ${result.hMonths}m`}
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              {result.hBirth.hy}/{result.hBirth.hm}/{result.hBirth.hd} هـ
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">
              {lang === 'ar' ? 'إجمالي الأيام التي عشتها' : 'Total Days Lived'}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
              {result.totalDays.toLocaleString('en-US')}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-xs text-slate-500">
              {lang === 'ar' ? 'متبقي على ميلادك القادم' : 'Next Birthday In'}
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
              {result.daysToNext} {lang === 'ar' ? 'يوم' : 'days'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
