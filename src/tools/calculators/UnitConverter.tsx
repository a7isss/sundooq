import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

type GroupId = 'length' | 'weight' | 'temp' | 'data';

interface UnitDef {
  id: string;
  ar: string;
  en: string;
  factor: number; // to base unit (unused for temp)
}

const GROUPS: Record<GroupId, { ar: string; en: string; units: UnitDef[] }> = {
  length: {
    ar: 'الطول',
    en: 'Length',
    units: [
      { id: 'm', ar: 'متر (m)', en: 'Meter (m)', factor: 1 },
      { id: 'km', ar: 'كيلومتر (km)', en: 'Kilometer (km)', factor: 1000 },
      { id: 'cm', ar: 'سنتيمتر (cm)', en: 'Centimeter (cm)', factor: 0.01 },
      { id: 'mi', ar: 'ميل (mi)', en: 'Mile (mi)', factor: 1609.344 },
      { id: 'ft', ar: 'قدم (ft)', en: 'Foot (ft)', factor: 0.3048 },
      { id: 'in', ar: 'بوصة (in)', en: 'Inch (in)', factor: 0.0254 },
    ],
  },
  weight: {
    ar: 'الوزن',
    en: 'Weight',
    units: [
      { id: 'kg', ar: 'كيلوجرام (kg)', en: 'Kilogram (kg)', factor: 1 },
      { id: 'g', ar: 'جرام (g)', en: 'Gram (g)', factor: 0.001 },
      { id: 'lb', ar: 'رطل (lb)', en: 'Pound (lb)', factor: 0.45359237 },
      { id: 'oz', ar: 'أونصة (oz)', en: 'Ounce (oz)', factor: 0.0283495 },
      { id: 'ton', ar: 'طن (t)', en: 'Metric Ton (t)', factor: 1000 },
    ],
  },
  temp: {
    ar: 'الحرارة',
    en: 'Temperature',
    units: [
      { id: 'c', ar: 'مئوية (°C)', en: 'Celsius (°C)', factor: 1 },
      { id: 'f', ar: 'فهرنهايت (°F)', en: 'Fahrenheit (°F)', factor: 1 },
      { id: 'k', ar: 'كلفن (K)', en: 'Kelvin (K)', factor: 1 },
    ],
  },
  data: {
    ar: 'حجم البيانات',
    en: 'Digital Storage',
    units: [
      { id: 'kb', ar: 'كيلوبايت (KB)', en: 'Kilobyte (KB)', factor: 1024 },
      { id: 'mb', ar: 'ميجابايت (MB)', en: 'Megabyte (MB)', factor: 1024 ** 2 },
      { id: 'gb', ar: 'جيجابايت (GB)', en: 'Gigabyte (GB)', factor: 1024 ** 3 },
      { id: 'tb', ar: 'تيرابايت (TB)', en: 'Terabyte (TB)', factor: 1024 ** 4 },
      { id: 'b', ar: 'بايت (B)', en: 'Byte (B)', factor: 1 },
    ],
  },
};

function convertTemp(val: number, from: string, to: string): number {
  let c = val;
  if (from === 'f') c = ((val - 32) * 5) / 9;
  else if (from === 'k') c = val - 273.15;

  if (to === 'f') return (c * 9) / 5 + 32;
  if (to === 'k') return c + 273.15;
  return c;
}

export default function UnitConverter() {
  const { lang } = useApp();
  const [group, setGroup] = useState<GroupId>('length');
  const [value, setValue] = useState<number>(100);
  const [fromId, setFromId] = useState('m');
  const [toId, setToId] = useState('ft');

  const units = GROUPS[group].units;

  const changeGroup = (g: GroupId) => {
    setGroup(g);
    setFromId(GROUPS[g].units[0].id);
    setToId(GROUPS[g].units[1].id);
  };

  const result = useMemo(() => {
    if (group === 'temp') return convertTemp(value, fromId, toId);
    const f = units.find((u) => u.id === fromId)?.factor ?? 1;
    const t = units.find((u) => u.id === toId)?.factor ?? 1;
    return (value * f) / t;
  }, [group, value, fromId, toId, units]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(GROUPS) as GroupId[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => changeGroup(g)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              group === g
                ? 'bg-teal-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {lang === 'ar' ? GROUPS[g].ar : GROUPS[g].en}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'القيمة' : 'Value'}
          </label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-base font-bold dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'من' : 'From'}
          </label>
          <select
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {lang === 'ar' ? u.ar : u.en}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'إلى' : 'To'}
          </label>
          <select
            value={toId}
            onChange={(e) => setToId(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {lang === 'ar' ? u.ar : u.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-teal-500/40 bg-teal-500/10 p-5 text-center">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          {lang === 'ar' ? 'النتيجة' : 'Converted Result'}
        </div>
        <div dir="ltr" className="mt-1 font-mono text-3xl font-extrabold text-teal-700 dark:text-teal-300">
          {Number.isInteger(result) ? result : result.toFixed(4).replace(/\.?0+$/, '')}{' '}
          <span className="text-base font-semibold uppercase">{toId}</span>
        </div>
      </div>
    </div>
  );
}
