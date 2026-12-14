import { useState } from 'react';
import { Plus, Trash2, Printer } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface LineItem {
  id: number;
  desc: string;
  qty: number;
  price: number;
}

const CURRENCIES = [
  { code: 'SAR', labelAr: 'ريال سعودي (ر.س)', labelEn: 'SAR' },
  { code: 'AED', labelAr: 'درهم إماراتي (د.إ)', labelEn: 'AED' },
  { code: 'EGP', labelAr: 'جنيه مصري (ج.م)', labelEn: 'EGP' },
  { code: 'KWD', labelAr: 'دينار كويتي (د.ك)', labelEn: 'KWD' },
  { code: 'USD', labelAr: 'دولار أمريكي ($)', labelEn: 'USD' },
];

export default function ArabicInvoice() {
  const { lang } = useApp();
  const [seller, setSeller] = useState('مؤسسة صندوق للحلول الرقمية');
  const [sellerVat, setSellerVat] = useState('300000000000003');
  const [client, setClient] = useState('شركة النور للتجارة');
  const [invoiceNo, setInvoiceNo] = useState('INV-2026-001');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [currency, setCurrency] = useState('SAR');
  const [vatRate, setVatRate] = useState(15);
  const [notes, setNotes] = useState('شكراً لتعاملكم معنا. يُرجى السداد خلال 14 يوماً.');
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, desc: 'تصميم وتطوير واجهة موقع إلكتروني', qty: 1, price: 3500 },
    { id: 2, desc: 'استضافة وإعداد النطاق لمدة سنة', qty: 1, price: 500 },
  ]);

  const subtotal = items.reduce((sum, it) => sum + it.qty * it.price, 0);
  const vatAmount = (subtotal * vatRate) / 100;
  const total = subtotal + vatAmount;

  const updateItem = (id: number, field: keyof Omit<LineItem, 'id'>, value: string | number) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  };

  const addItem = () => {
    setItems((prev) => [...prev, { id: Date.now(), desc: '', qty: 1, price: 0 }]);
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-900"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {lang === 'ar' ? c.labelAr : c.labelEn}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500">{lang === 'ar' ? 'الضريبة %:' : 'VAT %:'}</span>
            {[0, 5, 14, 15].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setVatRate(r)}
                className={`rounded-lg px-2 py-1 font-semibold ${
                  vatRate === r
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700"
        >
          <Printer className="h-4 w-4" />
          <span>{lang === 'ar' ? 'طباعة / حفظ كـ PDF' : 'Print / Save as PDF'}</span>
        </button>
      </div>

      {/* Printable Invoice Sheet */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="space-y-1.5">
            <span className="inline-block rounded-lg bg-teal-600 px-3 py-1 text-xs font-bold text-white">
              {lang === 'ar' ? 'فاتورة ضريبية' : 'TAX INVOICE'}
            </span>
            <input
              value={seller}
              onChange={(e) => setSeller(e.target.value)}
              className="block w-full bg-transparent text-xl font-bold text-slate-900 focus:outline-none dark:text-white"
            />
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>{lang === 'ar' ? 'الرقم الضريبي:' : 'VAT No:'}</span>
              <input
                value={sellerVat}
                onChange={(e) => setSellerVat(e.target.value)}
                dir="ltr"
                className="bg-transparent font-mono focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">{lang === 'ar' ? 'رقم الفاتورة:' : 'Invoice #:'}</span>
              <input
                value={invoiceNo}
                onChange={(e) => setInvoiceNo(e.target.value)}
                dir="ltr"
                className="rounded border border-slate-200 px-2 py-0.5 font-mono font-semibold dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">{lang === 'ar' ? 'التاريخ:' : 'Date:'}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded border border-slate-200 px-2 py-0.5 font-mono dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500">{lang === 'ar' ? 'العميل:' : 'Bill To:'}</span>
              <input
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="rounded border border-slate-200 px-2 py-0.5 font-semibold dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800">
                <th className="py-2 text-start">{lang === 'ar' ? 'الوصف' : 'Description'}</th>
                <th className="w-20 py-2 text-center">{lang === 'ar' ? 'الكمية' : 'Qty'}</th>
                <th className="w-28 py-2 text-center">{lang === 'ar' ? 'السعر' : 'Unit Price'}</th>
                <th className="w-28 py-2 text-end">{lang === 'ar' ? 'الإجمالي' : 'Total'}</th>
                <th className="no-print w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="py-2.5">
                    <input
                      value={item.desc}
                      onChange={(e) => updateItem(item.id, 'desc', e.target.value)}
                      placeholder={lang === 'ar' ? 'وصف البند...' : 'Item description...'}
                      className="w-full bg-transparent focus:outline-none"
                    />
                  </td>
                  <td className="py-2.5 text-center">
                    <input
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value) || 0)}
                      className="w-16 rounded border border-slate-200 px-2 py-1 text-center font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                  </td>
                  <td className="py-2.5 text-center">
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, 'price', Number(e.target.value) || 0)}
                      className="w-24 rounded border border-slate-200 px-2 py-1 text-center font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                  </td>
                  <td className="py-2.5 text-end font-mono font-semibold">
                    {(item.qty * item.price).toFixed(2)}
                  </td>
                  <td className="no-print py-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-rose-500 hover:opacity-75"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={addItem}
          className="no-print mt-3 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-teal-500 hover:text-teal-600 dark:border-slate-700 dark:text-slate-300"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'إضافة بند جديد' : 'Add Line Item'}</span>
        </button>

        {/* Totals */}
        <div className="mt-6 flex flex-col items-end gap-1.5 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
          <div className="flex w-64 justify-between text-slate-600 dark:text-slate-400">
            <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
            <span className="font-mono">
              {subtotal.toFixed(2)} {currency}
            </span>
          </div>
          <div className="flex w-64 justify-between text-slate-600 dark:text-slate-400">
            <span>
              {lang === 'ar' ? `ضريبة القيمة المضافة (${vatRate}%)` : `VAT (${vatRate}%)`}
            </span>
            <span className="font-mono">
              {vatAmount.toFixed(2)} {currency}
            </span>
          </div>
          <div className="mt-1 flex w-64 justify-between border-t border-slate-200 pt-2 text-base font-bold text-teal-700 dark:border-slate-700 dark:text-teal-400">
            <span>{lang === 'ar' ? 'الإجمالي المستحق' : 'Total Due'}</span>
            <span className="font-mono">
              {total.toFixed(2)} {currency}
            </span>
          </div>
        </div>

        {/* Notes */}
        <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
          <input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
