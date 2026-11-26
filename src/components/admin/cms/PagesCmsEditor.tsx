import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  ArrowUp, 
  ArrowDown, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  Eye, 
  SplitSquareVertical, 
  Layers, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  Maximize2,
  Minimize2,
  Info,
  EyeOff,
  Upload,
  AlertTriangle,
  X,
} from 'lucide-react';
import { 
  siteCmsStore, 
  CmsPageContent, 
  CmsSection, 
  CmsSectionCard, 
  CMS_UPDATED_EVENT 
} from '../../../lib/siteCmsStore';
import { PageModuleContentEditor } from './PageModuleContentEditor';

const nowFa = () => new Date().toLocaleDateString('fa-IR');

const compressHeroPhoto = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خطا در خواندن تصویر'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('فرمت تصویر معتبر نیست'));
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const r = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * r);
          height = Math.round(height * r);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('خطا در پردازش'));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
};

interface PagesCmsEditorProps {
  onNavigate: (path: string) => void;
}

export const PagesCmsEditor: React.FC<PagesCmsEditorProps> = ({ onNavigate }) => {
  const [selectedPageSlug, setSelectedPageSlug] = useState<string>('home');
  const [pageContent, setPageContent] = useState<CmsPageContent>(() => 
    siteCmsStore.getPageContent('home')
  );
  const [showLivePreview, setShowLivePreview] = useState<boolean>(true);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [heroExpanded, setHeroExpanded] = useState<boolean>(false);

  // Active section editing index
  const [activeSectionIdx, setActiveSectionIdx] = useState<number>(0);

  // Card modal
  const [showCardModal, setShowCardModal] = useState<boolean>(false);
  const [cardModalSectionIdx, setCardModalSectionIdx] = useState<number>(0);
  const [editingCardIdx, setEditingCardIdx] = useState<number | null>(null);
  const [cardForm, setCardForm] = useState<Partial<CmsSectionCard>>({});

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    window.setTimeout(() => setFeedbackMsg(null), 3200);
  };

  useEffect(() => {
    const handleUpdate = () => {
      setPageContent(siteCmsStore.getPageContent(selectedPageSlug));
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleUpdate);
  }, [selectedPageSlug]);

  const handleSelectPage = (slug: string) => {
    setSelectedPageSlug(slug);
    setPageContent(siteCmsStore.getPageContent(slug));
    setActiveSectionIdx(0);
    setConfirmKey(null);
  };

  const commitPage = (next: CmsPageContent, msg?: string) => {
    setPageContent(next);
    siteCmsStore.updatePageContent(selectedPageSlug, next);
    if (msg) showToast(msg);
  };

  const handleSavePage = () => {
    commitPage(pageContent, 'محتوا و چیدمان صفحه با موفقیت به‌روزرسانی شد.');
  };

  const handleReset = () => {
    const defState = siteCmsStore.resetToFactoryDefaults();
    const defPage = defState.pages[selectedPageSlug];
    if (defPage) {
      setPageContent(defPage);
    }
    setConfirmKey(null);
    showToast('محتوای صفحه به حالت پیش‌فرض بازنشانی شد.');
  };

  // Section operations
  const activeSections = pageContent.sections.filter((s) => !s.isDeleted);

  const handleAddSection = () => {
    const newSec: CmsSection = {
      id: `sec_${Date.now()}`,
      title: 'بخش محتوایی جدید',
      subtitle: 'توضیحات و اهداف کلیدی این بخش را بنویسید.',
      bgStyle: 'white',
      badge: 'ویژه',
      alignment: 'justify',
      isVisible: true,
      cards: [
        {
          id: `card_${Date.now()}`,
          title: 'کارت عنوان نخست',
          description: 'متن توضیحی کارت را وارد کنید.',
          linkUrl: '/contact',
          linkText: 'کسب اطلاعات بیشتر'
        }
      ]
    };
    const updated = {
      ...pageContent,
      sections: [...pageContent.sections, newSec]
    };
    commitPage(updated, 'بخش محتوایی جدید اضافه شد.');
    setActiveSectionIdx(updated.sections.length - 1);
  };

  const handleToggleHideSection = (secId: string) => {
    const updated = {
      ...pageContent,
      sections: pageContent.sections.map((s) =>
        s.id === secId ? { ...s, isHidden: !s.isHidden } : s
      ),
    };
    commitPage(updated, 'وضعیت نمایش بخش به‌روزرسانی شد.');
  };

  const handleSoftDeleteSection = (secId: string) => {
    const updated = {
      ...pageContent,
      sections: pageContent.sections.map((s) =>
        s.id === secId ? { ...s, isDeleted: true, deletedAt: nowFa() } : s
      ),
    };
    commitPage(updated, 'بخش به سطل آشغال منتقل شد و از بخش بازیابی قابل بازگشت است.');
    setConfirmKey(null);
    setActiveSectionIdx(0);
  };

  const handleMoveSection = (idx: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= pageContent.sections.length) return;
    const sections = [...pageContent.sections];
    const temp = sections[idx];
    sections[idx] = sections[targetIdx];
    sections[targetIdx] = temp;
    const updated = { ...pageContent, sections };
    setPageContent(updated);
    siteCmsStore.updatePageContent(selectedPageSlug, updated);
    setActiveSectionIdx(targetIdx);
  };

  // Card operations
  const handleOpenAddCard = (secIdx: number) => {
    setCardModalSectionIdx(secIdx);
    setEditingCardIdx(null);
    setCardForm({
      title: 'کارت جدید',
      subtitle: '',
      description: 'توضیحات تفصیلی این کارت...',
      linkUrl: '',
      linkText: '',
      badge: ''
    });
    setShowCardModal(true);
  };

  const handleOpenEditCard = (secIdx: number, cardIdx: number) => {
    setCardModalSectionIdx(secIdx);
    setEditingCardIdx(cardIdx);
    const targetCard = pageContent.sections[secIdx].cards?.[cardIdx] || {};
    setCardForm({ ...targetCard });
    setShowCardModal(true);
  };

  const handleSaveCardModal = (e: React.FormEvent) => {
    e.preventDefault();
    const sec = pageContent.sections[cardModalSectionIdx];
    const cards = sec.cards ? [...sec.cards] : [];

    if (editingCardIdx !== null) {
      cards[editingCardIdx] = { ...cards[editingCardIdx], ...cardForm } as CmsSectionCard;
    } else {
      const newCard: CmsSectionCard = {
        id: `card_${Date.now()}`,
        title: cardForm.title || '',
        subtitle: cardForm.subtitle,
        description: cardForm.description || '',
        linkUrl: cardForm.linkUrl,
        linkText: cardForm.linkText,
        badge: cardForm.badge
      };
      cards.push(newCard);
    }

    const updatedSections = [...pageContent.sections];
    updatedSections[cardModalSectionIdx] = { ...sec, cards };
    const updated = { ...pageContent, sections: updatedSections };
    setPageContent(updated);
    siteCmsStore.updatePageContent(selectedPageSlug, updated);
    setShowCardModal(false);
  };

  const handleToggleHideCard = (secId: string, cardId: string) => {
    const updatedSections = pageContent.sections.map((s) => {
      if (s.id !== secId || !s.cards) return s;
      return {
        ...s,
        cards: s.cards.map((c) => (c.id === cardId ? { ...c, isHidden: !c.isHidden } : c)),
      };
    });
    commitPage({ ...pageContent, sections: updatedSections });
  };

  const handleSoftDeleteCard = (secId: string, cardId: string) => {
    const updatedSections = pageContent.sections.map((s) => {
      if (s.id !== secId || !s.cards) return s;
      return {
        ...s,
        cards: s.cards.map((c) =>
          c.id === cardId ? { ...c, isDeleted: true, deletedAt: nowFa() } : c
        ),
      };
    });
    commitPage({ ...pageContent, sections: updatedSections }, 'کارت به سطل آشغال منتقل شد.');
  };

  const currentSection = activeSections[activeSectionIdx] || activeSections[0] || null;
  const currentRawSectionIdx = currentSection
    ? pageContent.sections.findIndex((s) => s.id === currentSection.id)
    : -1;

  const availablePages = [
    { slug: 'home', label: 'صفحه اصلی (Home)' },
    { slug: 'audiences', label: 'مخاطبان هدف (Audiences)' },
    { slug: 'opportunities', label: 'فرصت‌های بین‌المللی (Opportunities)' },
    { slug: 'programs', label: 'حوزه‌های تخصصی (Programs)' },
    { slug: 'network', label: 'شبکه بین‌المللی (Network)' },
    { slug: 'target-markets', label: 'بازارهای هدف (Target Markets)' },
    { slug: 'collaboration-process', label: 'فرآیند همکاری (Process)' },
    { slug: 'experiences', label: 'تجربه‌های بین‌المللی' },
    { slug: 'about', label: 'درباره گروه مهام (About)' },
    { slug: 'contact', label: 'ارتباط با ما (Contact)' },
    { slug: 'journeys', label: 'مسیرهای ۴گانه (آرشیو/مخفی)' },
    { slug: 'international-services', label: 'خدمات بین‌الملل (آرشیو/مخفی)' },
    { slug: 'decision-engine', label: 'موتور ارزیابی (آرشیو/مخفی)' },
    { slug: 'insights', label: 'بینش‌ها و مقالات (آرشیو/مخفی)' },
    { slug: 'faq', label: 'سوالات متداول (FAQ)' },
    { slug: 'privacy', label: 'سیاست حریم خصوصی (Privacy)' },
    { slug: 'terms', label: 'شرایط و ضوابط (Terms)' },
  ];

  return (
    <div className="space-y-8 text-right font-sans">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-8 h-8 rounded-xl bg-[#3658B6]/10 text-[#3658B6] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
              سیستم مدیریت محتوا و سکشن‌های صفحات (CMS)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl text-justify text-justify-inter-word leading-relaxed">
            مشاهده صفحات، ویرایش چیدمان و ترتیب سکشن‌ها و باکس‌ها، تنظیم تیترها، زیرتیترها، متون بدنه و کارت‌های تعاملی با پیش‌نمایش زنده در کنار صفحه.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowLivePreview(!showLivePreview)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              showLivePreview
                ? 'bg-blue-50 border-[#3658B6] text-[#3658B6]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <SplitSquareVertical className="w-4 h-4" />
            <span>{showLivePreview ? 'پنهان‌سازی پیش‌نمایش' : 'نمایش پیش‌نمایش زنده'}</span>
          </button>

          {confirmKey === 'reset-all' ? (
            <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              <span className="text-[11px] font-semibold text-rose-900">بازنشانی؟</span>
              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
              >
                بله
              </button>
              <button
                type="button"
                onClick={() => setConfirmKey(null)}
                className="px-2 py-0.5 rounded-lg bg-white text-slate-600 text-[11px] border border-slate-200 cursor-pointer"
              >
                لغو
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmKey('reset-all')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازنشانی صفحه</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSavePage}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره تغییرات صفحه</span>
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center justify-between gap-2 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
          <button type="button" onClick={() => setFeedbackMsg(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Page Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200">
        {availablePages.map((page) => (
          <button
            key={page.slug}
            type="button"
            onClick={() => handleSelectPage(page.slug)}
            className={`px-4 py-2 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap ${
              selectedPageSlug === page.slug
                ? 'bg-[#0C2340] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {page.label}
          </button>
        ))}
      </div>

      {/* Page Metadata & Hero Banner Editor */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-[#0C2340] mb-1">عنوان صفحه (Title / SEO):</label>
            <input
              type="text"
              value={pageContent.pageTitle || pageContent.title || ''}
              onChange={(e) => {
                commitPage({ ...pageContent, pageTitle: e.target.value, title: e.target.value });
              }}
              className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#0C2340] mb-1">توضیحات سئو (Meta Description):</label>
            <input
              type="text"
              value={pageContent.metaDescription || ''}
              onChange={(e) => {
                commitPage({ ...pageContent, metaDescription: e.target.value });
              }}
              className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
            />
          </div>
        </div>

        {/* Hero Controls Bar */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setHeroExpanded(!heroExpanded)}
            className="text-xs font-bold text-[#0C2340] flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#3658B6]" />
            <span>ویرایش بنر و تیتر بالای صفحه (Hero Section)</span>
            <span className="text-[11px] font-normal text-slate-500">
              ({heroExpanded ? 'بستن' : 'باز کردن تنظیمات Hero'})
            </span>
          </button>

          {pageContent.heroDeleted ? (
            <button
              type="button"
              onClick={() => siteCmsStore.restoreCmsEntry(`hero:${selectedPageSlug}`)}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              بازیابی بخش Hero
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  commitPage(
                    { ...pageContent, heroVisible: pageContent.heroVisible === false },
                    pageContent.heroVisible === false ? 'بخش Hero در صفحه نمایش داده شد.' : 'بخش Hero از صفحه مخفی شد.'
                  )
                }
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  pageContent.heroVisible === false
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {pageContent.heroVisible === false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{pageContent.heroVisible === false ? 'نمایش Hero' : 'مخفی‌سازی Hero'}</span>
              </button>

              {confirmKey === 'hero-del' ? (
                <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <button
                    type="button"
                    onClick={() => {
                      commitPage(
                        { ...pageContent, heroDeleted: true, heroDeletedAt: nowFa() },
                        'بخش Hero به سطل آشغال منتقل شد.'
                      );
                      setConfirmKey(null);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                  >
                    تأیید حذف Hero
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmKey(null)}
                    className="px-1.5 py-0.5 rounded-lg bg-white text-slate-600 text-[11px] cursor-pointer"
                  >
                    لغو
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmKey('hero-del')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>حذف Hero</span>
                </button>
              )}
            </div>
          )}
        </div>

        {heroExpanded && !pageContent.heroDeleted && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">برچسب فارسی (Kicker):</label>
              <input
                type="text"
                value={pageContent.heroKicker || ''}
                onChange={(e) => commitPage({ ...pageContent, heroKicker: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">برچسب انگلیسی (Kicker En):</label>
              <input
                type="text"
                dir="ltr"
                value={pageContent.heroKickerEn || ''}
                onChange={(e) => commitPage({ ...pageContent, heroKickerEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-left"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">تیتر اصلی بنر بالای صفحه (Hero Title):</label>
              <input
                type="text"
                value={pageContent.heroTitle || ''}
                onChange={(e) => commitPage({ ...pageContent, heroTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">زیرتیتر / توضیح بنر (Hero Subtitle):</label>
              <textarea
                rows={2}
                value={pageContent.heroSubtitle || ''}
                onChange={(e) => commitPage({ ...pageContent, heroSubtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">تصویر پس‌زمینه Hero:</label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  dir="ltr"
                  value={pageContent.heroImage || ''}
                  onChange={(e) => commitPage({ ...pageContent, heroImage: e.target.value })}
                  placeholder="/images/... یا تصویر بارگذاری‌شده"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-left"
                />
                <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#EEF1F3] hover:bg-[#BAC3CE]/50 text-[#0C2340] font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>آپلود تصویر</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      try {
                        const url = await compressHeroPhoto(f);
                        commitPage({ ...pageContent, heroImage: url }, 'تصویر بنر Hero به‌روزرسانی شد.');
                      } catch {
                        showToast('خطا در پردازش تصویر انتخاب شده.');
                      }
                    }}
                  />
                </label>
              </div>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">متن دکمه اول (Primary CTA):</label>
              <input
                type="text"
                value={pageContent.heroButtonPrimaryText || ''}
                onChange={(e) => commitPage({ ...pageContent, heroButtonPrimaryText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">لینک دکمه اول:</label>
              <input
                type="text"
                dir="ltr"
                value={pageContent.heroButtonPrimaryUrl || ''}
                onChange={(e) => commitPage({ ...pageContent, heroButtonPrimaryUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-left"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">متن دکمه دوم (Secondary CTA):</label>
              <input
                type="text"
                value={pageContent.heroButtonSecondaryText || ''}
                onChange={(e) => commitPage({ ...pageContent, heroButtonSecondaryText: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">لینک دکمه دوم:</label>
              <input
                type="text"
                dir="ltr"
                value={pageContent.heroButtonSecondaryUrl || ''}
                onChange={(e) => commitPage({ ...pageContent, heroButtonSecondaryUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-left"
              />
            </div>
          </div>
        )}
      </div>

      {/* Built-in Page Modules & Collections Editor */}
      <PageModuleContentEditor pageSlug={selectedPageSlug} onFeedback={showToast} />

      {/* Main Split: Sections Editor (left or full) vs Live Preview (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Editor Column */}
        <div className={showLivePreview ? 'lg:col-span-6 space-y-6' : 'lg:col-span-12 space-y-6'}>
          
          {/* Sections list navigator */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">سکشن‌های سفارشی اضافه‌شده ({activeSections.length})</h3>
              </div>

              <button
                type="button"
                onClick={handleAddSection}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-[#3658B6] hover:bg-blue-100 rounded-xl text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>افزودن سکشن سفارشی</span>
              </button>
            </div>

            {activeSections.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">هنوز سکشن سفارشی به این صفحه اضافه نشده است.</p>
            ) : (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {activeSections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveSectionIdx(idx)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                      activeSectionIdx === idx
                        ? 'bg-[#0C2340] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-lg bg-white/20 flex items-center justify-center text-[10px] font-mono">
                      {idx + 1}
                    </span>
                    <span>{sec.title}</span>
                    {sec.isHidden && <span className="text-[10px] opacity-75">(پنهان)</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Current Section Form */}
          {currentSection && currentRawSectionIdx >= 0 && (
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#3658B6] text-white flex items-center justify-center text-xs font-mono font-bold">
                    {activeSectionIdx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-[#0C2340]">تنظیمات سکشن سفارشی #{activeSectionIdx + 1}</h4>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={currentRawSectionIdx === 0}
                    onClick={() => handleMoveSection(currentRawSectionIdx, 'up')}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                    title="جابجایی سکشن به بالا"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    disabled={currentRawSectionIdx === pageContent.sections.length - 1}
                    onClick={() => handleMoveSection(currentRawSectionIdx, 'down')}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                    title="جابجایی سکشن به پایین"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleHideSection(currentSection.id)}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    title={currentSection.isHidden ? 'نمایش سکشن' : 'مخفی‌سازی سکشن'}
                  >
                    {currentSection.isHidden ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>

                  {confirmKey === `sec-${currentSection.id}` ? (
                    <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg">
                      <button
                        type="button"
                        onClick={() => handleSoftDeleteSection(currentSection.id)}
                        className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                      >
                        حذف به سطل آشغال
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmKey(null)}
                        className="text-[10px] text-slate-600 cursor-pointer"
                      >
                        لغو
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmKey(`sec-${currentSection.id}`)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                      title="حذف سکشن (قابل بازیابی)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">تیتر اصلی سکشن:</label>
                  <input
                    type="text"
                    value={currentSection.title}
                    onChange={(e) => {
                      const updatedSections = [...pageContent.sections];
                      updatedSections[currentRawSectionIdx] = { ...currentSection, title: e.target.value };
                      commitPage({ ...pageContent, sections: updatedSections });
                    }}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">زیرتیتر / متن توضیحی سکشن:</label>
                  <textarea
                    rows={2}
                    value={currentSection.subtitle || ''}
                    onChange={(e) => {
                      const updatedSections = [...pageContent.sections];
                      updatedSections[currentRawSectionIdx] = { ...currentSection, subtitle: e.target.value };
                      commitPage({ ...pageContent, sections: updatedSections });
                    }}
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">بج بالای تیتر:</label>
                    <input
                      type="text"
                      value={currentSection.badge || ''}
                      onChange={(e) => {
                        const updatedSections = [...pageContent.sections];
                        updatedSections[currentRawSectionIdx] = { ...currentSection, badge: e.target.value };
                        const updated = { ...pageContent, sections: updatedSections };
                        setPageContent(updated);
                        siteCmsStore.updatePageContent(selectedPageSlug, updated);
                      }}
                      placeholder="مثال: رویکرد راهبردی"
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">رنگ پس‌زمینه سکشن:</label>
                    <select
                      value={currentSection.bgStyle}
                      onChange={(e) => {
                        const updatedSections = [...pageContent.sections];
                        updatedSections[currentRawSectionIdx] = {
                          ...currentSection,
                          bgStyle: e.target.value as CmsSection['bgStyle']
                        };
                        const updated = { ...pageContent, sections: updatedSections };
                        setPageContent(updated);
                        siteCmsStore.updatePageContent(selectedPageSlug, updated);
                      }}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none bg-white"
                    >
                      <option value="white">سفید خالص (White)</option>
                      <option value="canvas">کرم / استخوانی (Canvas)</option>
                      <option value="navy">سرمه‌ای فاخر (Navy Deep)</option>
                      <option value="surface">سطح ملایم (Surface)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">چیدمان متن‌ها:</label>
                    <select
                      value={currentSection.alignment}
                      onChange={(e) => {
                        const updatedSections = [...pageContent.sections];
                        updatedSections[currentRawSectionIdx] = {
                          ...currentSection,
                          alignment: e.target.value as CmsSection['alignment']
                        };
                        const updated = { ...pageContent, sections: updatedSections };
                        setPageContent(updated);
                        siteCmsStore.updatePageContent(selectedPageSlug, updated);
                      }}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none bg-white"
                    >
                      <option value="justify">هم‌تراز کامل (Justify)</option>
                      <option value="right">راست‌چین (Right)</option>
                      <option value="center">وسط‌چین (Center)</option>
                    </select>
                  </div>
                </div>

                {/* Section Cards */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0C2340]">
                      باکس‌ها و کارت‌های محتوایی این سکشن ({currentSection.cards?.length || 0})
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenAddCard(currentRawSectionIdx)}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-[#3658B6] hover:bg-blue-100 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>افزودن کارت</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {(currentSection.cards || [])
                      .filter((c) => !c.isDeleted)
                      .map((card) => {
                        const rawCardIdx = (currentSection.cards || []).findIndex(
                          (x) => x.id === card.id
                        );
                        return (
                          <div
                            key={card.id}
                            className={`p-3.5 rounded-2xl border flex items-start justify-between gap-3 text-xs ${
                              card.isHidden
                                ? 'bg-amber-50/40 border-amber-200'
                                : 'bg-slate-50 border-slate-200/70'
                            }`}
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#0C2340]">
                                  {card.title} {card.isHidden ? '(پنهان)' : ''}
                                </span>
                                {card.badge && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-lg bg-blue-50 text-[#3658B6]">
                                    {card.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-slate-500 line-clamp-2 leading-relaxed text-justify text-justify-inter-word">
                                {card.description}
                              </p>
                              {card.linkUrl && (
                                <span className="text-[10px] text-[#3658B6] font-mono dir-ltr inline-block">
                                  {card.linkUrl}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleHideCard(currentSection.id, card.id)}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-white cursor-pointer"
                                title={card.isHidden ? 'نمایش کارت' : 'مخفی‌سازی کارت'}
                              >
                                {card.isHidden ? (
                                  <Eye className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                  <EyeOff className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenEditCard(currentRawSectionIdx, rawCardIdx)}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-[#3658B6] hover:bg-white cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSoftDeleteCard(currentSection.id, card.id)}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 hover:bg-white cursor-pointer"
                                title="انتقال کارت به سطل آشغال"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Live Preview Column */}
        {showLivePreview && (
          <div className="lg:col-span-6 space-y-4 sticky top-28">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#3658B6]" />
                  <h3 className="text-sm font-bold text-[#0C2340]">پیش‌نمایش زنده صفحه</h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(selectedPageSlug === 'home' ? '/' : `/${selectedPageSlug}`)}
                  className="inline-flex items-center gap-1 text-xs text-[#3658B6] hover:underline cursor-pointer font-semibold"
                >
                  <span>باز کردن صفحه در سایت</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              {/* Simulated Page Render Frame */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8F6F1] p-5 max-h-[700px] overflow-y-auto space-y-6 text-right">
                <div className="bg-[#0C2340] text-white p-4 rounded-xl text-center space-y-1">
                  <h2 className="text-sm font-bold">{pageContent.heroTitle || pageContent.pageTitle || pageContent.title}</h2>
                  <p className="text-[11px] text-[#9FC9E8] line-clamp-2">{pageContent.heroSubtitle || pageContent.metaDescription}</p>
                </div>

                {activeSections
                  .filter((s) => !s.isHidden && s.isVisible !== false)
                  .map((sec, sIdx) => (
                    <div
                      key={sec.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        sec.bgStyle === 'navy'
                          ? 'bg-[#0C2340] text-white border-slate-800'
                          : sec.bgStyle === 'canvas'
                          ? 'bg-[#F8F6F1] text-[#253244] border-slate-300/60'
                          : 'bg-white text-[#253244] border-slate-200 shadow-xs'
                      } ${activeSectionIdx === sIdx ? 'ring-2 ring-[#3658B6]' : ''}`}
                    >
                      {sec.badge && (
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg inline-block mb-2 ${
                          sec.bgStyle === 'navy' ? 'bg-white/10 text-[#9FC9E8]' : 'bg-blue-50 text-[#3658B6]'
                        }`}>
                          {sec.badge}
                        </span>
                      )}

                      <h3 className={`text-sm sm:text-base font-bold mb-1 ${
                        sec.bgStyle === 'navy' ? 'text-white' : 'text-[#0C2340]'
                      } ${
                        sec.alignment === 'center' ? 'text-center' : ''
                      }`}>
                        {sec.title}
                      </h3>

                      {sec.subtitle && (
                        <p className={`text-xs mb-4 leading-relaxed ${
                          sec.bgStyle === 'navy' ? 'text-slate-300' : 'text-slate-600'
                        } ${
                          sec.alignment === 'justify' ? 'text-justify text-justify-inter-word' : ''
                        } ${
                          sec.alignment === 'center' ? 'text-center' : ''
                        }`}>
                          {sec.subtitle}
                        </p>
                      )}

                      {sec.cards && sec.cards.filter((c) => !c.isHidden && !c.isDeleted).length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {sec.cards
                            .filter((c) => !c.isHidden && !c.isDeleted)
                            .map((card) => (
                              <div
                                key={card.id}
                                className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                                  sec.bgStyle === 'navy'
                                    ? 'bg-white/10 border-white/10 text-white'
                                    : 'bg-slate-50 border-slate-200/70 text-slate-800'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-xs">{card.title}</span>
                                  {card.badge && (
                                    <span className="text-[9px] px-1.5 py-0.5 rounded-lg bg-blue-500/20 text-blue-300 font-bold">
                                      {card.badge}
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] leading-relaxed text-slate-500 line-clamp-3 text-justify text-justify-inter-word">
                                  {card.description}
                                </p>
                                {card.linkText && (
                                  <span className="text-[10px] text-[#3658B6] font-semibold block pt-1">
                                    {card.linkText} ←
                                  </span>
                                )}
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL: ADD / EDIT CARD */}
      {showCardModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95">
            <h4 className="text-sm font-bold text-[#0C2340]">
              {editingCardIdx !== null ? 'ویرایش کارت محتوایی' : 'افزودن کارت محتوایی جدید'}
            </h4>

            <form onSubmit={handleSaveCardModal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان کارت:</label>
                <input
                  type="text"
                  required
                  value={cardForm.title || ''}
                  onChange={(e) => setCardForm({ ...cardForm, title: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیحات کارت:</label>
                <textarea
                  rows={3}
                  required
                  value={cardForm.description || ''}
                  onChange={(e) => setCardForm({ ...cardForm, description: e.target.value })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">آدرس لینک (اختیاری):</label>
                  <input
                    type="text"
                    value={cardForm.linkUrl || ''}
                    onChange={(e) => setCardForm({ ...cardForm, linkUrl: e.target.value })}
                    placeholder="/contact"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none dir-ltr text-left font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">متن لینک (اختیاری):</label>
                  <input
                    type="text"
                    value={cardForm.linkText || ''}
                    onChange={(e) => setCardForm({ ...cardForm, linkText: e.target.value })}
                    placeholder="مطالعه بیشتر"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">بج کوچک (اختیاری):</label>
                <input
                  type="text"
                  value={cardForm.badge || ''}
                  onChange={(e) => setCardForm({ ...cardForm, badge: e.target.value })}
                  placeholder="مثال: اولویت بالا / انحصاری"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCardModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
                >
                  ذخیره کارت
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
