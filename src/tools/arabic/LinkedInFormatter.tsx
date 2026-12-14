import { useState } from 'react';
import { Copy, Smartphone, Monitor, RotateCcw, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SAMPLE_AR = `أطلقت اليوم مشروعي الجديد «صندوق» 🚀

لماذا بنيته؟
لأنني سئمت من مواقع تحويل الملفات المليئة بالإعلانات والتي تطلب رفع ملفاتك الخاصة إلى خوادم مجهولة.

ماذا يقدم صندوق؟
✅ أكثر من 20 أداة يومية مجانية
✅ يعمل 100% داخل متصفحك (0 KB تُرفع للخادم)
✅ مصمم للغة العربية أولاً

جرّبه الآن وأخبرني بأكثر أداة تحتاج إضافتها 👇
#تطوير_الويب #برمجة #أدوات_عربية`;

const SNIPPETS = [
  { labelAr: '• نقطة', labelEn: '• Bullet', text: '• ' },
  { labelAr: '✅ صح', labelEn: '✅ Check', text: '✅ ' },
  { labelAr: '📌 دبوس', labelEn: '📌 Pin', text: '📌 ' },
  { labelAr: '💡 فكرة', labelEn: '💡 Idea', text: '💡 ' },
  { labelAr: '👇 سهم', labelEn: '👇 Down', text: '👇' },
  { labelAr: 'فاصل أنيق', labelEn: 'Divider', text: '\n──────────\n' },
];

export default function LinkedInFormatter() {
  const { lang, copyText } = useApp();
  const [text, setText] = useState(SAMPLE_AR);
  const [device, setDevice] = useState<'mobile' | 'desktop'>('mobile');
  const [expanded, setExpanded] = useState(false);

  const charCount = text.length;
  const maxChars = 3000;
  const cutoffChars = device === 'mobile' ? 140 : 210;
  const lines = text.split('\n');
  const shouldTruncate = !expanded && (text.length > cutoffChars || lines.length > 3);

  const previewText = shouldTruncate
    ? lines.slice(0, 3).join('\n').slice(0, cutoffChars).trimEnd()
    : text;

  const insertSnippet = (snippet: string) => {
    setText((prev) => prev + snippet);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Editor */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {lang === 'ar' ? 'اكتب منشورك هنا' : 'Write your post'}
          </label>
          <span
            className={`text-xs font-mono font-semibold ${
              charCount > maxChars ? 'text-rose-600' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {charCount} / {maxChars}
          </span>
        </div>

        {/* Quick Snippets */}
        <div className="flex flex-wrap gap-1.5">
          {SNIPPETS.map((s) => (
            <button
              key={s.labelEn}
              type="button"
              onClick={() => insertSnippet(s.text)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-teal-500/40 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {lang === 'ar' ? s.labelAr : s.labelEn}
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-900 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          placeholder={lang === 'ar' ? 'ابدأ بكتابة منشور لينكدإن...' : 'Start writing your LinkedIn post...'}
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(text)}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-700"
          >
            <Copy className="h-4 w-4" />
            <span>{lang === 'ar' ? 'نسخ المنشور' : 'Copy Post'}</span>
          </button>
          <button
            type="button"
            onClick={() => setText('')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Sparkles className="h-4 w-4 text-teal-600" />
            {lang === 'ar' ? 'معاينة لينكدإن المباشرة' : 'Live LinkedIn Preview'}
          </span>
          <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
                device === 'mobile'
                  ? 'bg-white text-teal-700 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                  : 'text-slate-500'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'جوال' : 'Mobile'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice('desktop')}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ${
                device === 'desktop'
                  ? 'bg-white text-teal-700 shadow-xs dark:bg-slate-900 dark:text-teal-300'
                  : 'text-slate-500'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'كمبيوتر' : 'Desktop'}</span>
            </button>
          </div>
        </div>

        <div
          className={`mx-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all dark:border-slate-700 dark:bg-slate-950 ${
            device === 'mobile' ? 'max-w-sm' : 'w-full'
          }`}
        >
          {/* Fake LinkedIn Header */}
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-sky-600 text-sm font-bold text-white">
              AY
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'أحمد يونس' : 'Ahmad Younis'}
              </div>
              <div className="text-[11px] text-slate-500">
                {lang === 'ar' ? 'الآن • 🌐 عام' : 'Just now • 🌐 Public'}
              </div>
            </div>
          </div>

          {/* Post Body */}
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {previewText}
            {shouldTruncate && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="ms-1 font-semibold text-slate-500 hover:text-teal-600"
              >
                {lang === 'ar' ? '...عرض المزيد' : '...see more'}
              </button>
            )}
          </div>

          {expanded && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="mt-2 text-xs font-medium text-teal-600 hover:underline"
            >
              {lang === 'ar' ? 'طيّ المعاينة لاختبار الجملة الافتتاحية' : 'Collapse to test your hook'}
            </button>
          )}

          {/* Fake LinkedIn Footer */}
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800">
            <span>👍 {lang === 'ar' ? 'أعجبني' : 'Like'}</span>
            <span>💬 {lang === 'ar' ? 'تعليق' : 'Comment'}</span>
            <span>🔁 {lang === 'ar' ? 'إعادة نشر' : 'Repost'}</span>
            <span>📤 {lang === 'ar' ? 'إرسال' : 'Send'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
