import { useMemo, useState } from 'react';
import { Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PARAGRAPHS = [
  'يُعدّ تصميم تجربة المستخدم العربية فناً يجمع بين وضوح الخط وتناسق المسافات وسلاسة القراءة من اليمين إلى اليسار، مما يمنح القارئ انطباعاً مريحاً واحترافياً منذ اللحظة الأولى.',
  'تساعد النصوص التجريبية الواقعية المصممين والمطورين على اختبار توازن البطاقات والعناوين والأزرار قبل اعتماد المحتوى النهائي، وتفادي مشاكل تداخل الأسطر أو قصر المساحات.',
  'في عالم المنتجات الرقمية الحديثة، تُعدّ السرعة والبساطة والخصوصية من أهم الركائز التي يبحث عنها المستخدم اليومي عند إنجاز مهامه عبر الويب دون تعقيد أو خطوات زائدة.',
  'يمكنك استخدام هذا النص الجاهز في نماذج فيجما أو صفحات الهبوط أو العروض التقديمية لتوضيح بنية المحتوى العربي بشكل طبيعي ومقروء بعيداً عن النصوص العشوائية غير المفهومة.',
  'إن بناء واجهات مرنة تدعم مختلف أحجام الشاشات يضمن وصول رسالتك بوضوح سواء كان الزائر يتصفح الموقع من هاتفه المحمول أو من شاشة مكتبية عريضة.',
];

export default function ArabicLorem() {
  const { lang, copyText } = useApp();
  const [mode, setMode] = useState<'paragraphs' | 'bullets' | 'headline'>('paragraphs');
  const [count, setCount] = useState(3);

  const output = useMemo(() => {
    if (mode === 'headline') {
      const titles = [
        'حلول رقمية مبتكرة لتسريع أعمالك اليومية',
        'تصميم عصري وتجربة استخدام سلسة بالكامل',
        'خصوصية تامة وأداء فائق مباشرة من متصفحك',
        'أدوات ذكية مصممة خصيصاً لصنّاع المحتوى العرب',
        'منصة متكاملة تجمع كل ما تحتاجه في مكان واحد',
      ];
      return Array.from({ length: count }, (_, i) => titles[i % titles.length]).join('\n');
    }
    if (mode === 'bullets') {
      return Array.from(
        { length: count },
        (_, i) => `• ${PARAGRAPHS[i % PARAGRAPHS.length].split('،')[0]}.`
      ).join('\n');
    }
    return Array.from({ length: count }, (_, i) => PARAGRAPHS[i % PARAGRAPHS.length]).join('\n\n');
  }, [mode, count]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'paragraphs', ar: 'فقرات', en: 'Paragraphs' },
              { id: 'bullets', ar: 'قائمة نقاط', en: 'Bullet List' },
              { id: 'headline', ar: 'عناوين واجهات', en: 'UI Headlines' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                mode === m.id
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {lang === 'ar' ? m.ar : m.en}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">
            {lang === 'ar' ? `العدد: ${count}` : `Count: ${count}`}
          </span>
          <input
            type="range"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-32 accent-teal-600"
          />
        </div>
      </div>

      <textarea
        value={output}
        readOnly
        rows={10}
        className="w-full rounded-xl border border-teal-500/30 bg-teal-50/20 p-4 text-sm leading-loose focus:outline-none dark:bg-teal-950/20"
      />

      <button
        type="button"
        onClick={() => copyText(output)}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
      >
        <Copy className="h-4 w-4" />
        <span>{lang === 'ar' ? 'نسخ النص التجريبي' : 'Copy Placeholder Text'}</span>
      </button>
    </div>
  );
}
