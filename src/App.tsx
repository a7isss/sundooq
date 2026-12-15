import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { Search, ShieldCheck, Star, Sparkles, Clock, Zap, Lock } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { AboutModal } from './components/AboutModal';
import { ToolShell } from './components/ToolShell';
import { ToolIcon } from './components/ToolIcon';
import { CATEGORIES, TOOLS, getToolById } from './tools/registry';
import type { ToolCategoryId, ToolMeta } from './types/tool';

function getToolIdFromLocation(): string | null {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (path.startsWith('tool/')) {
    const id = path.slice(5);
    if (getToolById(id)) return id;
  }
  return null;
}

const ToolCard: React.FC<{ tool: ToolMeta; onOpen: (id: string) => void }> = ({ tool, onOpen }) => {
  const { lang, favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(tool.id);
  const category = CATEGORIES.find((c) => c.id === tool.category);

  return (
    <div
      onClick={() => onOpen(tool.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(tool.id);
        }
      }}
      className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:shadow-lg hover:shadow-teal-500/5 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-teal-500/40"
    >
      <div>
        <div className="mb-3.5 flex items-start justify-between gap-2">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${
              category?.accent || 'from-teal-500 to-sky-500'
            } text-white shadow-sm transition group-hover:scale-105`}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </div>

          <div className="flex items-center gap-1.5">
            {(tool.badgeAr || tool.badgeEn) && (
              <span className="rounded-full bg-teal-500/10 px-2 py-0.5 text-[11px] font-semibold text-teal-700 dark:bg-teal-500/20 dark:text-teal-300">
                {lang === 'ar' ? tool.badgeAr : tool.badgeEn}
              </span>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(tool.id);
              }}
              aria-label="Favorite"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-amber-500 dark:hover:bg-slate-800"
            >
              <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 transition group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-300">
          {lang === 'ar' ? tool.titleAr : tool.titleEn}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {lang === 'ar' ? tool.descAr : tool.descEn}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <span>{lang === 'ar' ? category?.labelAr : category?.labelEn}</span>
        <span className="font-semibold text-teal-600 opacity-0 transition group-hover:opacity-100 dark:text-teal-400">
          {lang === 'ar' ? 'فتح الأداة ←' : 'Open →'}
        </span>
      </div>
    </div>
  );
};

const MainApp: React.FC = () => {
  const { lang, favorites, recents, addRecent } = useApp();
  const [activeToolId, setActiveToolId] = useState<string | null>(() => getToolIdFromLocation());
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setActiveToolId(getToolIdFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openTool = (id: string) => {
    const tool = getToolById(id);
    if (!tool) return;
    setActiveToolId(id);
    addRecent(id);
    window.history.pushState({}, '', `/tool/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setActiveToolId(null);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTool = activeToolId ? getToolById(activeToolId) : undefined;
  const LazyToolComponent = useMemo(() => {
    if (!activeTool) return null;
    return React.lazy(activeTool.component);
  }, [activeTool]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS.filter((t) => {
      if (selectedCategory !== 'all' && t.category !== selectedCategory) return false;
      if (!q) return true;
      const hay = [t.titleAr, t.titleEn, t.descAr, t.descEn, ...t.keywords].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const favTools = useMemo(
    () => favorites.map((id) => getToolById(id)).filter((t): t is ToolMeta => Boolean(t)),
    [favorites]
  );

  const recentTools = useMemo(
    () => recents.map((id) => getToolById(id)).filter((t): t is ToolMeta => Boolean(t)),
    [recents]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        onHome={goHome}
        onOpenSearch={() => setPaletteOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
      />

      <main className="flex-1">
        {activeTool && LazyToolComponent ? (
          <ToolShell tool={activeTool} onBack={goHome}>
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-20 text-sm text-slate-500">
                  {lang === 'ar' ? 'جاري تحميل الأداة...' : 'Loading tool...'}
                </div>
              }
            >
              <LazyToolComponent />
            </Suspense>
          </ToolShell>
        ) : (
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white via-teal-50/40 to-sky-50/50 p-6 sm:p-10 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/30">
              <div className="relative z-10 max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold text-teal-700 dark:text-teal-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'ar'
                      ? `${TOOLS.length} أداة عربية مجانية — بدون تسجيل أو إعلانات`
                      : `${TOOLS.length} Free Arabic-First Tools — No Signup, No Ads`}
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                  {lang === 'ar' ? (
                    <>
                      صندوق أدواتك اليومية{' '}
                      <span className="bg-gradient-to-l from-teal-600 to-sky-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-sky-400">
                        بخصوصية 100%
                      </span>
                    </>
                  ) : (
                    <>
                      Your Arabic-First Toolkit,{' '}
                      <span className="bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-sky-400">
                        100% In-Browser
                      </span>
                    </>
                  )}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {lang === 'ar'
                    ? 'دمج وتقسيم وتدوير PDF، ضغط الصور والعلامة المائية، تنسيق منشورات لينكدإن، إصلاح النص العربي، تحويل هجري/ميلادي، حاسبة العمر، ورموز QR — كل شيء يُعالج محلياً على جهازك ولا يغادر متصفحك أبداً.'
                    : 'Merge, split & rotate PDFs, compress & watermark images, format LinkedIn posts, fix Arabic RTL text, convert Hijri dates, decode JWTs & generate QR codes — processed 100% locally on your device.'}
                </p>

                {/* Inline Search */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 start-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'ابحث عن أداة... (مثل: لينكدإن، PDF، ضغط صور، علامة مائية، هجري، JWT)'
                          : 'Filter tools... (e.g. LinkedIn, PDF, compress, watermark, Hijri, JWT)'
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-white py-3 ps-11 pe-4 text-sm text-slate-900 shadow-xs transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-950/80 dark:text-white"
                    />
                  </div>
                </div>

                {/* Trust Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    {lang === 'ar' ? 'لا يتم رفع ملفاتك لأي خادم' : 'Zero server uploads'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-amber-500" />
                    {lang === 'ar' ? 'سرعة فورية بلا انتظار' : 'Instant browser speed'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-4 w-4 text-sky-500" />
                    {lang === 'ar' ? 'يعمل حتى بدون حساب' : 'No account required'}
                  </span>
                </div>
              </div>
            </section>

            {/* Favorites & Recents */}
            {!searchQuery && selectedCategory === 'all' && (favTools.length > 0 || recentTools.length > 0) && (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {favTools.length > 0 && (
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span>{lang === 'ar' ? 'المفضلة' : 'Starred Tools'}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {favTools.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => openTool(t.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-500/40 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <ToolIcon name={t.icon} className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                          <span>{lang === 'ar' ? t.titleAr : t.titleEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {recentTools.length > 0 && (
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                      <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      <span>{lang === 'ar' ? 'استُخدمت مؤخراً' : 'Recently Used'}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recentTools.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => openTool(t.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-500/40 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <ToolIcon name={t.icon} className="h-3.5 w-3.5 text-slate-500" />
                          <span>{lang === 'ar' ? t.titleAr : t.titleEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Category Filter Pills */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === 'all'
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {lang === 'ar' ? `الكل (${TOOLS.length})` : `All (${TOOLS.length})`}
              </button>
              {CATEGORIES.map((cat) => {
                const count = TOOLS.filter((t) => t.category === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'ar' ? `${cat.labelAr} (${count})` : `${cat.labelEn} (${count})`}
                  </button>
                );
              })}
            </div>

            {/* Tools Grid */}
            <section className="mt-6">
              {filteredTools.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-slate-700">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {lang === 'ar'
                      ? 'لم نجد أداة مطابقة لبحثك. جرّب كلمة أخرى.'
                      : 'No tools match your search. Try another keyword.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} onOpen={openTool} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={openTool}
      />
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
