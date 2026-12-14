import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function WordCounter() {
  const { lang } = useApp();
  const [text, setText] = useState(
    'الكتابة الواضحة هي سر التواصل الفعّال. استخدم هذه الأداة لقياس طول مقالك أو منشورك ومعرفة الزمن المتوقع لقراءته.'
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed
      ? trimmed.split(/[.!?؟؛\n]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingSec = Math.ceil((words.length / 200) * 60);
    const speakingSec = Math.ceil((words.length / 130) * 60);

    const freq = new Map<string, number>();
    for (const w of words) {
      const clean = w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
      if (clean.length >= 2) freq.set(clean, (freq.get(clean) || 0) + 1);
    }
    const topWords = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);

    return {
      wordCount: words.length,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingSec,
      speakingSec,
      topWords,
    };
  }, [text]);

  const formatDuration = (sec: number) => {
    if (sec < 60) return lang === 'ar' ? `${sec} ثانية` : `${sec}s`;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return lang === 'ar' ? `${m} د ${s} ث` : `${m}m ${s}s`;
  };

  const cards = [
    { label: lang === 'ar' ? 'الكلمات' : 'Words', value: stats.wordCount },
    { label: lang === 'ar' ? 'الأحرف (مع المسافات)' : 'Chars (with spaces)', value: stats.charsWithSpaces },
    { label: lang === 'ar' ? 'الأحرف (بدون مسافات)' : 'Chars (no spaces)', value: stats.charsNoSpaces },
    { label: lang === 'ar' ? 'الجمل' : 'Sentences', value: stats.sentences },
    { label: lang === 'ar' ? 'الفقرات' : 'Paragraphs', value: stats.paragraphs },
    { label: lang === 'ar' ? 'وقت القراءة' : 'Reading Time', value: formatDuration(stats.readingSec) },
    { label: lang === 'ar' ? 'وقت التحدث' : 'Speaking Time', value: formatDuration(stats.speakingSec) },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="text-lg font-bold text-teal-600 dark:text-teal-400">{c.value}</div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{c.label}</div>
          </div>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={9}
        placeholder={lang === 'ar' ? 'ألصق أو اكتب النص هنا...' : 'Paste or type your text here...'}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        {stats.topWords.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-500">
              {lang === 'ar' ? 'الأكثر تكراراً:' : 'Top words:'}
            </span>
            {stats.topWords.map(([word, count]) => (
              <span
                key={word}
                className="rounded-lg bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {word} ({count})
              </span>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setText('')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'مسح النص' : 'Clear'}</span>
        </button>
      </div>
    </div>
  );
}
