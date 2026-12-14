import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ZakatCalculator() {
  const { lang } = useApp();
  const [goldPricePerGram, setGoldPricePerGram] = useState(340);
  const [cash, setCash] = useState(50000);
  const [goldGrams, setGoldGrams] = useState(0);
  const [investments, setInvestments] = useState(0);
  const [debts, setDebts] = useState(0);

  const nisab = 85 * goldPricePerGram;
  const totalAssets = cash + goldGrams * goldPricePerGram + investments;
  const netZakatable = Math.max(0, totalAssets - debts);
  const isEligible = netZakatable >= nisab && nisab > 0;
  const zakatDue = isEligible ? netZakatable * 0.025 : 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            label: lang === 'ar' ? 'سعر جرام الذهب عيار 24' : '24K Gold Price / gram',
            val: goldPricePerGram,
            set: setGoldPricePerGram,
          },
          {
            label: lang === 'ar' ? 'النقد والرصيد البنكي' : 'Cash & Bank Savings',
            val: cash,
            set: setCash,
          },
          {
            label: lang === 'ar' ? 'الذهب المدّخر (بالجرام)' : 'Gold Held (grams)',
            val: goldGrams,
            set: setGoldGrams,
          },
          {
            label: lang === 'ar' ? 'الأسهم وعروض التجارة' : 'Stocks & Trade Assets',
            val: investments,
            set: setInvestments,
          },
          {
            label: lang === 'ar' ? 'الديون المستحقة عليك (تُخصم)' : 'Short-term Debts (deducted)',
            val: debts,
            set: setDebts,
          },
        ].map((f) => (
          <div key={f.label}>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
              {f.label}
            </label>
            <input
              type="number"
              min={0}
              value={f.val}
              onChange={(e) => f.set(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm font-semibold dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="text-xs text-slate-500">
            {lang === 'ar' ? 'نصاب الزكاة (85 جرام ذهب)' : 'Nisab (85g Gold)'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">
            {nisab.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="text-xs text-slate-500">
            {lang === 'ar' ? 'صافي المال الخاضع للزكاة' : 'Net Zakatable Wealth'}
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-white">
            {netZakatable.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 ${
            isEligible
              ? 'border-teal-500/40 bg-teal-500/10'
              : 'border-amber-500/30 bg-amber-500/10'
          }`}
        >
          <div className="text-xs text-slate-600 dark:text-slate-300">
            {lang === 'ar' ? 'الزكاة الواجبة (2.5%)' : 'Zakat Due (2.5%)'}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-teal-700 dark:text-teal-300">
            {zakatDue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {isEligible
              ? lang === 'ar'
                ? 'بلغ المال النصاب (تجب الزكاة إذا حال عليه الحول)'
                : 'Above Nisab (due after 1 lunar year)'
              : lang === 'ar'
              ? 'أقل من النصاب — لا تجب الزكاة'
              : 'Below Nisab — no Zakat due'}
          </div>
        </div>
      </div>
    </div>
  );
}
