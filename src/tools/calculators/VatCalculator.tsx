import { useState } from 'react';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PRESETS = [
  { labelAr: 'السعودية 15%', labelEn: 'KSA 15%', rate: 15 },
  { labelAr: 'الإمارات 5%', labelEn: 'UAE 5%', rate: 5 },
  { labelAr: 'مصر 14%', labelEn: 'Egypt 14%', rate: 14 },
  { labelAr: 'البحرين 10%', labelEn: 'Bahrain 10%', rate: 10 },
  { labelAr: 'عُمان 5%', labelEn: 'Oman 5%', rate: 5 },
];

export default function VatCalculator() {
  const { lang, copyText } = useApp();
  const [amount, setAmount] = useState<number>(1000);
  const [rate, setRate] = useState<number>(15);
  const [mode, setMode] = useState<'add' | 'extract'>('add');

  const net = mode === 'add' ? amount : amount / (1 + rate / 100);
  const vat = mode === 'add' ? (amount * rate) / 100 : amount - net;
  const total = mode === 'add' ? amount + vat : amount;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.labelEn}
            type="button"
            onClick={() => setRate(p.rate)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
              rate === p.rate
                ? 'bg-teal-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {lang === 'ar' ? p.labelAr : p.labelEn}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'المبلغ' : 'Amount'}
          </label>
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-base font-bold dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'نسبة الضريبة (%)' : 'VAT Rate (%)'}
          </label>
          <input
            type="number"
            min={0}
            max={100}
            step="0.5"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-base font-bold dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? 'نوع الحساب' : 'Calculation Mode'}
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('add')}
              className={`rounded-xl py-2.5 text-xs font-semibold ${
                mode === 'add'
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {lang === 'ar' ? 'إضافة الضريبة' : 'Add VAT'}
            </button>
            <button
              type="button"
              onClick={() => setMode('extract')}
              className={`rounded-xl py-2.5 text-xs font-semibold ${
                mode === 'extract'
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {lang === 'ar' ? 'استخراج الضريبة' : 'Extract VAT'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: lang === 'ar' ? 'المبلغ قبل الضريبة' : 'Net Amount', val: net },
          { label: lang === 'ar' ? `قيمة الضريبة (${rate}%)` : `VAT (${rate}%)`, val: vat },
          { label: lang === 'ar' ? 'الإجمالي شامل الضريبة' : 'Total (Incl. VAT)', val: total, primary: true },
        ].map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-4 ${
              card.primary
                ? 'border-teal-500/40 bg-teal-500/10'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60'
            }`}
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{card.label}</div>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                {card.val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <button
                type="button"
                onClick={() => copyText(card.val.toFixed(2))}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/60 hover:text-teal-600 dark:hover:bg-slate-800"
              >
                <Copy className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
