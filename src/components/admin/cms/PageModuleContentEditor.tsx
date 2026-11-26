import React, { useState, useEffect } from 'react';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsCeoMessageConfig,
  CmsHomeModulesConfig,
  CmsAboutPageContent,
  CmsContactPageContent,
  CmsLegalPagesConfig,
  CmsDecisionEngineConfig,
} from '../../../lib/siteCmsStore';
import { InternationalServiceItem } from '../../../content/internationalServices';
import {
  AudienceItem,
  JourneyItem,
  ExperienceStory,
  InsightArticle,
  FAQItem,
  OpportunityServiceItem,
  SpecializedProgramItem,
} from '../../../types';
import { TargetMarketsContent } from '../../../content/targetMarkets';
import { CollaborationProcessContent } from '../../../content/collaborationProcess';
import { InternationalNetworkContent } from '../../../content/internationalNetwork';
import {
  Eye,
  EyeOff,
  Trash2,
  Plus,
  Upload,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

interface PageModuleContentEditorProps {
  pageSlug: string;
  onFeedback?: (message: string) => void;
}

const compressImageFile = (
  file: File,
  mode: 'photo' | 'logo' = 'photo'
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خطا در خواندن فایل تصویر'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('فرمت تصویر معتبر نیست'));
      img.onload = () => {
        const maxDim = mode === 'photo' ? 1100 : 360;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('خطا در پردازش تصویر'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const out =
          mode === 'photo'
            ? canvas.toDataURL('image/jpeg', 0.82)
            : canvas.toDataURL('image/png');
        resolve(out);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
};

const nowFa = () => new Date().toLocaleDateString('fa-IR');

const VisibilityControls: React.FC<{
  isHidden?: boolean;
  confirmDeleteKey: string;
  activeConfirm: string | null;
  setActiveConfirm: (v: string | null) => void;
  onToggleHide: () => void;
  onSoftDelete: () => void;
  label?: string;
}> = ({
  isHidden,
  confirmDeleteKey,
  activeConfirm,
  setActiveConfirm,
  onToggleHide,
  onSoftDelete,
  label = 'آیتم',
}) => {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {isHidden && (
        <span className="px-2 py-1 rounded-lg bg-amber-100 text-amber-800 text-[11px] font-semibold">
          پنهان شده در سایت
        </span>
      )}
      <button
        type="button"
        onClick={onToggleHide}
        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors cursor-pointer ${
          isHidden
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
        }`}
        title={isHidden ? `نمایش ${label} در سایت` : `مخفی‌سازی ${label} از سایت`}
      >
        {isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        <span>{isHidden ? 'نمایش در سایت' : 'مخفی کردن'}</span>
      </button>

      {activeConfirm === confirmDeleteKey ? (
        <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl">
          <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
          <button
            type="button"
            onClick={() => {
              onSoftDelete();
              setActiveConfirm(null);
            }}
            className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
          >
            حذف به سطل آشغال
          </button>
          <button
            type="button"
            onClick={() => setActiveConfirm(null)}
            className="px-1.5 py-0.5 rounded-lg bg-white text-slate-600 text-[11px] border border-slate-200 cursor-pointer"
          >
            لغو
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setActiveConfirm(confirmDeleteKey)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold text-rose-600 bg-rose-50/70 hover:bg-rose-100 border border-rose-200/70 transition-colors cursor-pointer"
          title={`انتقال ${label} به سطل آشغال`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>حذف</span>
        </button>
      )}
    </div>
  );
};

export const PageModuleContentEditor: React.FC<PageModuleContentEditorProps> = ({
  pageSlug,
  onFeedback,
}) => {
  const [ceo, setCeo] = useState<CmsCeoMessageConfig>(() => siteCmsStore.getCeoMessage());
  const [services, setServices] = useState<InternationalServiceItem[]>(() =>
    siteCmsStore.getInternationalServices()
  );
  const [homeModules, setHomeModules] = useState<CmsHomeModulesConfig>(() =>
    siteCmsStore.getHomeModules()
  );
  const [about, setAbout] = useState<CmsAboutPageContent>(() =>
    siteCmsStore.getAboutPageContent()
  );
  const [contact, setContact] = useState<CmsContactPageContent>(() =>
    siteCmsStore.getContactPageContent()
  );
  const [audiences, setAudiences] = useState<AudienceItem[]>(() =>
    siteCmsStore.getAudiences()
  );
  const [journeys, setJourneys] = useState<JourneyItem[]>(() =>
    siteCmsStore.getJourneys()
  );
  const [experiences, setExperiences] = useState<ExperienceStory[]>(() =>
    siteCmsStore.getExperiences()
  );
  const [insights, setInsights] = useState<InsightArticle[]>(() =>
    siteCmsStore.getInsights()
  );
  const [faqs, setFaqs] = useState<FAQItem[]>(() => siteCmsStore.getFaqs());
  const [legal, setLegal] = useState<CmsLegalPagesConfig>(() =>
    siteCmsStore.getLegalPages()
  );
  const [engineCfg, setEngineCfg] = useState<CmsDecisionEngineConfig>(() =>
    siteCmsStore.getDecisionEngineConfig()
  );
  const [opportunities, setOpportunities] = useState<OpportunityServiceItem[]>(() =>
    siteCmsStore.getOpportunities()
  );
  const [specializedPrograms, setSpecializedPrograms] = useState<SpecializedProgramItem[]>(() =>
    siteCmsStore.getSpecializedPrograms()
  );
  const [targetMarkets, setTargetMarkets] = useState<TargetMarketsContent>(() =>
    siteCmsStore.getTargetMarketsContent()
  );
  const [collabProcess, setCollabProcess] = useState<CollaborationProcessContent>(() =>
    siteCmsStore.getCollaborationProcessContent()
  );
  const [intlNetwork, setIntlNetwork] = useState<InternationalNetworkContent>(() =>
    siteCmsStore.getInternationalNetworkContent()
  );

  const [homeSubTab, setHomeSubTab] = useState<'ceo' | 'intl' | 'modules'>('modules');
  const [activeConfirm, setActiveConfirm] = useState<string | null>(null);
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setCeo(siteCmsStore.getCeoMessage());
      setServices(siteCmsStore.getInternationalServices());
      setHomeModules(siteCmsStore.getHomeModules());
      setAbout(siteCmsStore.getAboutPageContent());
      setContact(siteCmsStore.getContactPageContent());
      setAudiences(siteCmsStore.getAudiences());
      setJourneys(siteCmsStore.getJourneys());
      setExperiences(siteCmsStore.getExperiences());
      setInsights(siteCmsStore.getInsights());
      setFaqs(siteCmsStore.getFaqs());
      setLegal(siteCmsStore.getLegalPages());
      setEngineCfg(siteCmsStore.getDecisionEngineConfig());
      setOpportunities(siteCmsStore.getOpportunities());
      setSpecializedPrograms(siteCmsStore.getSpecializedPrograms());
      setTargetMarkets(siteCmsStore.getTargetMarketsContent());
      setCollabProcess(siteCmsStore.getCollaborationProcessContent());
      setIntlNetwork(siteCmsStore.getInternationalNetworkContent());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const notify = (msg: string, res?: { ok: boolean; error?: string }) => {
    if (res && !res.ok) {
      setLocalError(res.error || 'خطا در ذخیره‌سازی');
      return;
    }
    setLocalError(null);
    onFeedback?.(msg);
  };

  const commitCeo = (next: CmsCeoMessageConfig, msg = 'پیام مدیرعامل ذخیره شد.') => {
    setCeo(next);
    notify(msg, siteCmsStore.updateCeoMessage(next));
  };

  const commitServices = (
    next: InternationalServiceItem[],
    msg = 'خدمات بین‌الملل به‌روزرسانی شد.'
  ) => {
    setServices(next);
    notify(msg, siteCmsStore.updateInternationalServices(next));
  };

  const commitHomeModules = (
    next: CmsHomeModulesConfig,
    msg = 'ماژول صفحه اصلی ذخیره شد.'
  ) => {
    setHomeModules(next);
    notify(msg, siteCmsStore.updateHomeModules(next));
  };

  const commitAbout = (next: CmsAboutPageContent, msg = 'محتوای صفحه درباره مهام ذخیره شد.') => {
    setAbout(next);
    notify(msg, siteCmsStore.updateAboutPageContent(next));
  };

  const commitContact = (
    next: CmsContactPageContent,
    msg = 'محتوای صفحه ارتباط با ما ذخیره شد.'
  ) => {
    setContact(next);
    notify(msg, siteCmsStore.updateContactPageContent(next));
  };

  const commitAudiences = (next: AudienceItem[], msg = 'گروه‌های مخاطب به‌روزرسانی شد.') => {
    setAudiences(next);
    notify(msg, siteCmsStore.updateAudiences(next));
  };

  const commitJourneys = (next: JourneyItem[], msg = 'مسیرهای ۴گانه به‌روزرسانی شد.') => {
    setJourneys(next);
    notify(msg, siteCmsStore.updateJourneys(next));
  };

  const commitExperiences = (
    next: ExperienceStory[],
    msg = 'تجربه‌های تصمیم‌سازی به‌روزرسانی شد.'
  ) => {
    setExperiences(next);
    notify(msg, siteCmsStore.updateExperiences(next));
  };

  const commitInsights = (next: InsightArticle[], msg = 'مقالات بینش‌ها به‌روزرسانی شد.') => {
    setInsights(next);
    notify(msg, siteCmsStore.updateInsights(next));
  };

  const commitFaqs = (next: FAQItem[], msg = 'پرسش‌های متداول به‌روزرسانی شد.') => {
    setFaqs(next);
    notify(msg, siteCmsStore.updateFaqs(next));
  };

  const commitLegal = (next: CmsLegalPagesConfig, msg = 'بندهای حقوقی به‌روزرسانی شد.') => {
    setLegal(next);
    notify(msg, siteCmsStore.updateLegalPages(next));
  };

  const commitEngine = (
    next: CmsDecisionEngineConfig,
    msg = 'تنظیمات موتور ارزیابی ذخیره شد.'
  ) => {
    setEngineCfg(next);
    notify(msg, siteCmsStore.updateDecisionEngineConfig(next));
  };

  const commitOpportunities = (
    next: OpportunityServiceItem[],
    msg = 'فرصت‌های بین‌المللی به‌روزرسانی شد.'
  ) => {
    setOpportunities(next);
    notify(msg, siteCmsStore.updateOpportunities(next));
  };

  const commitSpecializedPrograms = (
    next: SpecializedProgramItem[],
    msg = 'حوزه‌های تخصصی بین‌المللی به‌روزرسانی شد.'
  ) => {
    setSpecializedPrograms(next);
    notify(msg, siteCmsStore.updateSpecializedPrograms(next));
  };

  const commitTargetMarkets = (
    next: TargetMarketsContent,
    msg = 'محتوای بازارهای هدف ذخیره شد.'
  ) => {
    setTargetMarkets(next);
    notify(msg, siteCmsStore.updateTargetMarketsContent(next));
  };

  const commitCollabProcess = (
    next: CollaborationProcessContent,
    msg = 'محتوای فرآیند همکاری ذخیره شد.'
  ) => {
    setCollabProcess(next);
    notify(msg, siteCmsStore.updateCollaborationProcessContent(next));
  };

  const commitIntlNetwork = (
    next: InternationalNetworkContent,
    msg = 'محتوای شبکه بین‌المللی ذخیره شد.'
  ) => {
    setIntlNetwork(next);
    notify(msg, siteCmsStore.updateInternationalNetworkContent(next));
  };

  const handleUploadImage = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void
  ) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 'photo');
      onDone(dataUrl);
    } catch (err: any) {
      setLocalError(err?.message || 'خطا در فشرده‌سازی تصویر');
    }
  };

  const renderServicesEditor = () => {
    const visibleServices = services.filter((s) => !s.isDeleted);
    const addNewService = () => {
      const idx = visibleServices.length + 1;
      const newItem: InternationalServiceItem = {
        id: `intl-${Date.now()}`,
        slug: `intl-service-${Date.now()}`,
        number: idx < 10 ? `۰${idx}` : `${idx}`,
        shortTitle: 'خدمت جدید بین‌المللی',
        title: 'عنوان کامل خدمت بین‌المللی جدید',
        englishKicker: 'International Advisory Service',
        summary: 'خلاصه معرفی خدمت در کارت‌های صفحه اصلی.',
        description: 'شرح کامل فرآیند، دستاوردها و همراهی تخصصی گروه بین‌المللی مهام در این خدمت.',
        highlights: ['ارزیابی اولیه و تطبیق شرایط', 'برنامه‌ریزی اجرایی و همراهی حقوقی'],
        targetAudience: 'مدیران، سرمایه‌گذاران و متخصصان',
        ctaLabel: 'درخواست ارزیابی این خدمت',
        image: visibleServices[0]?.image || '',
      };
      commitServices([...services, newItem], 'خدمت بین‌المللی جدید اضافه شد.');
      setExpandedKey(`srv-${newItem.id}`);
    };

    const moveService = (srvId: string, dir: -1 | 1) => {
      const idx = services.findIndex((s) => s.id === srvId);
      const targetIdx = idx + dir;
      if (idx < 0 || targetIdx < 0 || targetIdx >= services.length) return;
      const copy = [...services];
      const [removed] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, removed);
      commitServices(copy, 'ترتیب خدمات بین‌الملل تغییر یافت.');
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-[#0C2340]">
              خدمات ۴گانه حوزه بین‌الملل ({visibleServices.length} مورد فعال/پنهان)
            </h4>
            <p className="text-xs text-slate-500">
              این موارد در بخش خدمات بین‌الملل صفحه اصلی و صفحه اختصاصی خدمات بین‌الملل نمایش داده می‌شوند.
            </p>
          </div>
          <button
            type="button"
            onClick={addNewService}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن خدمت جدید</span>
          </button>
        </div>

        <div className="space-y-3">
          {visibleServices.map((srv, idx) => {
            const isOpen = expandedKey === `srv-${srv.id}`;
            return (
              <div
                key={srv.id}
                className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedKey(isOpen ? null : `srv-${srv.id}`)}
                    className="flex items-center gap-2.5 text-right cursor-pointer"
                  >
                    <span className="px-2 py-1 rounded-lg bg-[#EEF1F3] text-[#0C2340] text-xs font-bold tabular-nums">
                      {srv.number || idx + 1}
                    </span>
                    <div>
                      <span className="text-sm font-bold text-[#0C2340] block">
                        {srv.shortTitle}
                      </span>
                      <span className="text-[11px] text-slate-500">{srv.title}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveService(srv.id, -1)}
                      className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer"
                      title="انتقال به بالا"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveService(srv.id, 1)}
                      className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer"
                      title="انتقال به پایین"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <VisibilityControls
                      isHidden={srv.isHidden}
                      confirmDeleteKey={`srv-${srv.id}`}
                      activeConfirm={activeConfirm}
                      setActiveConfirm={setActiveConfirm}
                      onToggleHide={() =>
                        commitServices(
                          services.map((x) =>
                            x.id === srv.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                          srv.isHidden ? 'خدمت در سایت فعال شد.' : 'خدمت از دید کاربران پنهان شد.'
                        )
                      }
                      onSoftDelete={() =>
                        commitServices(
                          services.map((x) =>
                            x.id === srv.id
                              ? { ...x, isDeleted: true, deletedAt: nowFa() }
                              : x
                          ),
                          'خدمت به سطل آشغال منتقل شد و قابل بازیابی است.'
                        )
                      }
                      label="خدمت"
                    />
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">شماره ردیف</label>
                      <input
                        type="text"
                        value={srv.number}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, number: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">عنوان کوتاه (منو و تب)</label>
                      <input
                        type="text"
                        value={srv.shortTitle}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, shortTitle: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">عنوان کامل</label>
                      <input
                        type="text"
                        value={srv.title}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, title: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">زیرعنوان انگلیسی (Kicker)</label>
                      <input
                        type="text"
                        dir="ltr"
                        value={srv.englishKicker}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, englishKicker: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none text-left"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">متن دکمه CTA</label>
                      <input
                        type="text"
                        value={srv.ctaLabel}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, ctaLabel: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">خلاصه کوتاه</label>
                      <textarea
                        rows={2}
                        value={srv.summary}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, summary: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">شرح تفصیلی</label>
                      <textarea
                        rows={4}
                        value={srv.description}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, description: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">
                        نکات کلیدی و دستاوردها (هر خط یک مورد)
                      </label>
                      <textarea
                        rows={3}
                        value={(srv.highlights || []).join('\n')}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id
                                ? {
                                    ...x,
                                    highlights: e.target.value
                                      .split('\n')
                                      .map((l) => l.trim())
                                      .filter(Boolean),
                                  }
                                : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">مخاطبان هدف</label>
                      <input
                        type="text"
                        value={srv.targetAudience}
                        onChange={(e) =>
                          commitServices(
                            services.map((x) =>
                              x.id === srv.id ? { ...x, targetAudience: e.target.value } : x
                            )
                          )
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">تصویر خدمت</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          dir="ltr"
                          value={srv.image}
                          onChange={(e) =>
                            commitServices(
                              services.map((x) =>
                                x.id === srv.id ? { ...x, image: e.target.value } : x
                              )
                            )
                          }
                          placeholder="/images/... یا تصویر بارگذاری‌شده"
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none text-left"
                        />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#EEF1F3] hover:bg-[#BAC3CE]/50 text-[#0C2340] font-semibold cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <span>آپلود</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadImage(e.target.files?.[0], (url) =>
                                commitServices(
                                  services.map((x) =>
                                    x.id === srv.id ? { ...x, image: url } : x
                                  ),
                                  'تصویر خدمت بارگذاری و ذخیره شد.'
                                )
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCeoEditor = () => {
    if (ceo.isDeleted) {
      return (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-xs text-amber-900 space-y-2">
          <p className="font-bold">بخش پیام مدیرعامل در سطل آشغال قرار دارد.</p>
          <p>برای بازگرداندن آن از تب «سطل آشغال &gt; محتوای سایت» اقدام کنید یا روی دکمه بازیابی کلیک نمایید:</p>
          <button
            type="button"
            onClick={() => siteCmsStore.restoreCmsEntry('ceo:main')}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold cursor-pointer"
          >
            بازیابی فوری بخش پیام مدیرعامل
          </button>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-5 space-y-4 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h4 className="text-sm font-bold text-[#0C2340]">بخش پیام مدیرعامل و پرتره رسمی</h4>
            <p className="text-slate-500">در صفحه اصلی و صفحه درباره گروه مهام نمایش داده می‌شود.</p>
          </div>
          <VisibilityControls
            isHidden={ceo.isHidden}
            confirmDeleteKey="ceo-main"
            activeConfirm={activeConfirm}
            setActiveConfirm={setActiveConfirm}
            onToggleHide={() =>
              commitCeo(
                { ...ceo, isHidden: !ceo.isHidden },
                ceo.isHidden ? 'پیام مدیرعامل در سایت نمایان شد.' : 'پیام مدیرعامل پنهان شد.'
              )
            }
            onSoftDelete={() =>
              commitCeo(
                { ...ceo, isDeleted: true, deletedAt: nowFa() },
                'بخش پیام مدیرعامل به سطل آشغال منتقل شد.'
              )
            }
            label="پیام مدیرعامل"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">برچسب فارسی (Kicker)</label>
            <input
              type="text"
              value={ceo.kicker}
              onChange={(e) => commitCeo({ ...ceo, kicker: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">برچسب انگلیسی</label>
            <input
              type="text"
              dir="ltr"
              value={ceo.kickerEn}
              onChange={(e) => commitCeo({ ...ceo, kickerEn: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none text-left"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">تیتر اصلی پیام</label>
            <input
              type="text"
              value={ceo.headline}
              onChange={(e) => commitCeo({ ...ceo, headline: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">نام مدیرعامل</label>
            <input
              type="text"
              value={ceo.name}
              onChange={(e) => commitCeo({ ...ceo, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">سمت رسمی</label>
            <input
              type="text"
              value={ceo.roleTitle}
              onChange={(e) => commitCeo({ ...ceo, roleTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">نام در امضا</label>
            <input
              type="text"
              value={ceo.signatureName}
              onChange={(e) => commitCeo({ ...ceo, signatureName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">سمت در امضا</label>
            <input
              type="text"
              value={ceo.signatureRole}
              onChange={(e) => commitCeo({ ...ceo, signatureRole: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">متن دکمه CTA</label>
            <input
              type="text"
              value={ceo.ctaText}
              onChange={(e) => commitCeo({ ...ceo, ctaText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">لینک دکمه CTA</label>
            <input
              type="text"
              dir="ltr"
              value={ceo.ctaUrl}
              onChange={(e) => commitCeo({ ...ceo, ctaUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none text-left"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">تصویر پرتره مدیرعامل</label>
            <div className="flex flex-wrap items-center gap-3">
              {ceo.image && (
                <img
                  src={ceo.image}
                  alt={ceo.name}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              )}
              <input
                type="text"
                dir="ltr"
                value={ceo.image}
                onChange={(e) => commitCeo({ ...ceo, image: e.target.value })}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none text-left"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EEF1F3] hover:bg-[#BAC3CE]/50 text-[#0C2340] font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>آپلود تصویر جدید</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUploadImage(e.target.files?.[0], (url) =>
                      commitCeo({ ...ceo, image: url }, 'تصویر مدیرعامل به‌روزرسانی شد.')
                    )
                  }
                />
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="font-semibold text-slate-700">پاراگراف‌های متن پیام مدیرعامل</label>
            <button
              type="button"
              onClick={() =>
                commitCeo({
                  ...ceo,
                  paragraphs: [...ceo.paragraphs, 'پاراگراف جدید متن پیام...'],
                })
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EEF1F3] text-[#0C2340] font-semibold cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>افزودن پاراگراف</span>
            </button>
          </div>
          {ceo.paragraphs.map((p, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={3}
                value={p}
                onChange={(e) => {
                  const next = [...ceo.paragraphs];
                  next[idx] = e.target.value;
                  commitCeo({ ...ceo, paragraphs: next });
                }}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
              />
              {ceo.paragraphs.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    commitCeo({
                      ...ceo,
                      paragraphs: ceo.paragraphs.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                  title="حذف پاراگراف"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderHomeModulesEditor = () => {
    const hm = homeModules;
    const renderHeaderBlock = (
      keyName:
        | 'audienceHeader'
        | 'journeyHeader'
        | 'intlServicesHeader'
        | 'credibilityOverview',
      label: string
    ) => {
      const blk: any = hm[keyName];
      if (blk.isDeleted) return null;
      return (
        <div key={keyName} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-bold text-[#0C2340]">{label}</h5>
            <VisibilityControls
              isHidden={blk.isHidden}
              confirmDeleteKey={`hm-${keyName}`}
              activeConfirm={activeConfirm}
              setActiveConfirm={setActiveConfirm}
              onToggleHide={() =>
                commitHomeModules({
                  ...hm,
                  [keyName]: { ...blk, isHidden: !blk.isHidden },
                })
              }
              onSoftDelete={() =>
                commitHomeModules({
                  ...hm,
                  [keyName]: { ...blk, isDeleted: true, deletedAt: nowFa() },
                })
              }
              label={label}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <input
              type="text"
              placeholder="برچسب فارسی"
              value={blk.kicker || ''}
              onChange={(e) =>
                commitHomeModules({ ...hm, [keyName]: { ...blk, kicker: e.target.value } })
              }
              className="px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              dir="ltr"
              placeholder="English Kicker"
              value={blk.kickerEn || ''}
              onChange={(e) =>
                commitHomeModules({ ...hm, [keyName]: { ...blk, kickerEn: e.target.value } })
              }
              className="px-3 py-2 rounded-xl border border-slate-200 text-left"
            />
            <input
              type="text"
              placeholder="تیتر بخش"
              value={blk.title || ''}
              onChange={(e) =>
                commitHomeModules({ ...hm, [keyName]: { ...blk, title: e.target.value } })
              }
              className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
            />
            <textarea
              rows={2}
              placeholder="زیرعنوان توضیحی"
              value={blk.subtitle || ''}
              onChange={(e) =>
                commitHomeModules({ ...hm, [keyName]: { ...blk, subtitle: e.target.value } })
              }
              className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      );
    };

    const activeQuestions = hm.problemQuestions.filter((q) => !q.isDeleted);
    const activeSteps = hm.approachSteps.filter((s) => !s.isDeleted);
    const activePillars = hm.whyMahaam.pillars.filter((p) => !p.isDeleted);
    const activeOppCards = (hm.opportunityAreasHeader?.cards || []).filter((c) => !c.isDeleted);
    const activeExpNetCols = (hm.experienceNetworkSection?.columns || []).filter((c) => !c.isDeleted);

    return (
      <div className="space-y-4 text-xs">
        {/* Global CEO visibility on Home */}
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="font-bold text-[#0C2340]">نمایش بخش پیام مدیرعامل در صفحه اصلی</h5>
            <p className="text-[11px] text-slate-500">
              در نسخه ۴.۰ این بخش در صفحه «درباره مهام» فعال و در صفحه اصلی مخفی شده است؛ در صورت تمایل می‌توانید دوباره در صفحه اصلی نمایش دهید.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-[#0C2340]">
            <input
              type="checkbox"
              checked={!hm.ceoHomeHidden}
              onChange={(e) =>
                commitHomeModules(
                  { ...hm, ceoHomeHidden: !e.target.checked },
                  e.target.checked
                    ? 'بخش پیام مدیرعامل در صفحه اصلی نمایش داده شد.'
                    : 'بخش پیام مدیرعامل در صفحه اصلی مخفی شد.'
                )
              }
            />
            <span>نمایش پیام مدیرعامل در صفحه اصلی</span>
          </label>
        </div>

        {/* v4 Positioning Section */}
        {hm.positioningSection && !hm.positioningSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش جایگاه‌سازی و تعریف مهام (بخش دوم صفحه اصلی)</h5>
              <VisibilityControls
                isHidden={hm.positioningSection.isHidden}
                confirmDeleteKey="hm-positioning"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    positioningSection: {
                      ...hm.positioningSection,
                      isHidden: !hm.positioningSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    positioningSection: {
                      ...hm.positioningSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.positioningSection.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  positioningSection: { ...hm.positioningSection, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={2}
              value={hm.positioningSection.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  positioningSection: { ...hm.positioningSection, subtitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={hm.positioningSection.ctaText}
                onChange={(e) =>
                  commitHomeModules({
                    ...hm,
                    positioningSection: { ...hm.positioningSection, ctaText: e.target.value },
                  })
                }
                placeholder="متن لینک"
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                dir="ltr"
                value={hm.positioningSection.ctaUrl}
                onChange={(e) =>
                  commitHomeModules({
                    ...hm,
                    positioningSection: { ...hm.positioningSection, ctaUrl: e.target.value },
                  })
                }
                placeholder="آدرس لینک"
                className="px-3 py-2 rounded-xl border border-slate-200 text-left"
              />
            </div>
          </div>
        )}

        {/* v4 Opportunity Areas Section */}
        {hm.opportunityAreasHeader && !hm.opportunityAreasHeader.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">
                بخش فرصت‌های بین‌المللی صفحه اصلی ({activeOppCards.length} کارت)
              </h5>
              <VisibilityControls
                isHidden={hm.opportunityAreasHeader.isHidden}
                confirmDeleteKey="hm-oppAreas"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    opportunityAreasHeader: {
                      ...hm.opportunityAreasHeader,
                      isHidden: !hm.opportunityAreasHeader.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    opportunityAreasHeader: {
                      ...hm.opportunityAreasHeader,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.opportunityAreasHeader.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  opportunityAreasHeader: { ...hm.opportunityAreasHeader, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={2}
              value={hm.opportunityAreasHeader.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  opportunityAreasHeader: { ...hm.opportunityAreasHeader, subtitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <div className="space-y-2">
              {activeOppCards.map((card) => (
                <div key={card.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) =>
                        commitHomeModules({
                          ...hm,
                          opportunityAreasHeader: {
                            ...hm.opportunityAreasHeader,
                            cards: hm.opportunityAreasHeader.cards.map((x) =>
                              x.id === card.id ? { ...x, title: e.target.value } : x
                            ),
                          },
                        })
                      }
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                    />
                    <VisibilityControls
                      isHidden={card.isHidden}
                      confirmDeleteKey={`oppcard-${card.id}`}
                      activeConfirm={activeConfirm}
                      setActiveConfirm={setActiveConfirm}
                      onToggleHide={() =>
                        commitHomeModules({
                          ...hm,
                          opportunityAreasHeader: {
                            ...hm.opportunityAreasHeader,
                            cards: hm.opportunityAreasHeader.cards.map((x) =>
                              x.id === card.id ? { ...x, isHidden: !x.isHidden } : x
                            ),
                          },
                        })
                      }
                      onSoftDelete={() =>
                        commitHomeModules({
                          ...hm,
                          opportunityAreasHeader: {
                            ...hm.opportunityAreasHeader,
                            cards: hm.opportunityAreasHeader.cards.map((x) =>
                              x.id === card.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                            ),
                          },
                        })
                      }
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) =>
                      commitHomeModules({
                        ...hm,
                        opportunityAreasHeader: {
                          ...hm.opportunityAreasHeader,
                          cards: hm.opportunityAreasHeader.cards.map((x) =>
                            x.id === card.id ? { ...x, description: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* v4 Experience & Network Section */}
        {hm.experienceNetworkSection && !hm.experienceNetworkSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">
                بخش «بر پایه تجربه و شبکه بین‌المللی» ({activeExpNetCols.length} ستون)
              </h5>
              <VisibilityControls
                isHidden={hm.experienceNetworkSection.isHidden}
                confirmDeleteKey="hm-expNetwork"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    experienceNetworkSection: {
                      ...hm.experienceNetworkSection,
                      isHidden: !hm.experienceNetworkSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    experienceNetworkSection: {
                      ...hm.experienceNetworkSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.experienceNetworkSection.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  experienceNetworkSection: {
                    ...hm.experienceNetworkSection,
                    title: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={2}
              value={hm.experienceNetworkSection.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  experienceNetworkSection: {
                    ...hm.experienceNetworkSection,
                    subtitle: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            {activeExpNetCols.map((col) => (
              <div key={col.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={col.title}
                    onChange={(e) =>
                      commitHomeModules({
                        ...hm,
                        experienceNetworkSection: {
                          ...hm.experienceNetworkSection,
                          columns: hm.experienceNetworkSection.columns.map((x) =>
                            x.id === col.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={col.isHidden}
                    confirmDeleteKey={`expnet-${col.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitHomeModules({
                        ...hm,
                        experienceNetworkSection: {
                          ...hm.experienceNetworkSection,
                          columns: hm.experienceNetworkSection.columns.map((x) =>
                            x.id === col.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitHomeModules({
                        ...hm,
                        experienceNetworkSection: {
                          ...hm.experienceNetworkSection,
                          columns: hm.experienceNetworkSection.columns.map((x) =>
                            x.id === col.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={col.description}
                  onChange={(e) =>
                    commitHomeModules({
                      ...hm,
                      experienceNetworkSection: {
                        ...hm.experienceNetworkSection,
                        columns: hm.experienceNetworkSection.columns.map((x) =>
                          x.id === col.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* v4 Programs & Selected Experiences Home Sections */}
        {hm.programsHomeSection && !hm.programsHomeSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش معرفی برنامه‌های تخصصی در صفحه اصلی</h5>
              <VisibilityControls
                isHidden={hm.programsHomeSection.isHidden}
                confirmDeleteKey="hm-progHome"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    programsHomeSection: {
                      ...hm.programsHomeSection,
                      isHidden: !hm.programsHomeSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    programsHomeSection: {
                      ...hm.programsHomeSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.programsHomeSection.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  programsHomeSection: { ...hm.programsHomeSection, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={2}
              value={hm.programsHomeSection.description}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  programsHomeSection: { ...hm.programsHomeSection, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        )}

        {hm.selectedExperiencesSection && !hm.selectedExperiencesSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش تجربه‌های منتخب در صفحه اصلی</h5>
              <VisibilityControls
                isHidden={hm.selectedExperiencesSection.isHidden}
                confirmDeleteKey="hm-selExp"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    selectedExperiencesSection: {
                      ...hm.selectedExperiencesSection,
                      isHidden: !hm.selectedExperiencesSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    selectedExperiencesSection: {
                      ...hm.selectedExperiencesSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.selectedExperiencesSection.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  selectedExperiencesSection: {
                    ...hm.selectedExperiencesSection,
                    title: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={2}
              value={hm.selectedExperiencesSection.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  selectedExperiencesSection: {
                    ...hm.selectedExperiencesSection,
                    subtitle: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        )}

        {renderHeaderBlock('audienceHeader', 'بخش مخاطبان صفحه اصلی')}

        {/* Problem Questions */}
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-bold text-[#0C2340]">بخش مسئله‌شناسی و پرسش‌های تصمیم ({activeQuestions.length})</h5>
            <button
              type="button"
              onClick={() =>
                commitHomeModules({
                  ...hm,
                  problemQuestions: [
                    ...hm.problemQuestions,
                    {
                      id: `pq-${Date.now()}`,
                      num: `۰${activeQuestions.length + 1}`,
                      q: 'پرسش جدید تصمیم‌گیرنده',
                      a: 'پاسخ و توضیح رویکرد گروه مهام',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>افزودن پرسش</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              type="text"
              value={hm.problemMeta.kicker}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  problemMeta: { ...hm.problemMeta, kicker: e.target.value },
                })
              }
              placeholder="کیکر فارسی"
              className="px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              value={hm.problemMeta.ctaText}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  problemMeta: { ...hm.problemMeta, ctaText: e.target.value },
                })
              }
              placeholder="متن دکمه"
              className="px-3 py-2 rounded-xl border border-slate-200"
            />
            <input
              type="text"
              dir="ltr"
              value={hm.problemMeta.ctaUrl}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  problemMeta: { ...hm.problemMeta, ctaUrl: e.target.value },
                })
              }
              placeholder="مسیر دکمه"
              className="px-3 py-2 rounded-xl border border-slate-200 text-left"
            />
          </div>

          <div className="space-y-2.5">
            {activeQuestions.map((pq) => (
              <div key={pq.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={pq.q}
                    onChange={(e) =>
                      commitHomeModules({
                        ...hm,
                        problemQuestions: hm.problemQuestions.map((x) =>
                          x.id === pq.id ? { ...x, q: e.target.value } : x
                        ),
                      })
                    }
                    className="flex-1 min-w-[220px] px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={pq.isHidden}
                    confirmDeleteKey={`pq-${pq.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitHomeModules({
                        ...hm,
                        problemQuestions: hm.problemQuestions.map((x) =>
                          x.id === pq.id ? { ...x, isHidden: !x.isHidden } : x
                        ),
                      })
                    }
                    onSoftDelete={() =>
                      commitHomeModules({
                        ...hm,
                        problemQuestions: hm.problemQuestions.map((x) =>
                          x.id === pq.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                        ),
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={pq.a}
                  onChange={(e) =>
                    commitHomeModules({
                      ...hm,
                      problemQuestions: hm.problemQuestions.map((x) =>
                        x.id === pq.id ? { ...x, a: e.target.value } : x
                      ),
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Approach Steps */}
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-bold text-[#0C2340]">بخش رویکرد گروه مهام — گام‌ها ({activeSteps.length})</h5>
            <button
              type="button"
              onClick={() =>
                commitHomeModules({
                  ...hm,
                  approachSteps: [
                    ...hm.approachSteps,
                    {
                      id: `ap-${Date.now()}`,
                      num: `۰${activeSteps.length + 1}`,
                      title: 'گام جدید رویکرد',
                      short: 'گام جدید',
                      desc: 'توضیح اصلی گام',
                      details: ['نکته اجرایی ۱'],
                      caption: 'توضیح تصویر گام',
                    },
                  ],
                })
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>افزودن گام</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {activeSteps.map((st) => (
              <div key={st.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="text"
                      value={st.num}
                      onChange={(e) =>
                        commitHomeModules({
                          ...hm,
                          approachSteps: hm.approachSteps.map((x) =>
                            x.id === st.id ? { ...x, num: e.target.value } : x
                          ),
                        })
                      }
                      className="w-16 px-2 py-1.5 rounded-lg bg-white border border-slate-200 text-center font-bold"
                    />
                    <input
                      type="text"
                      value={st.title}
                      onChange={(e) =>
                        commitHomeModules({
                          ...hm,
                          approachSteps: hm.approachSteps.map((x) =>
                            x.id === st.id ? { ...x, title: e.target.value } : x
                          ),
                        })
                      }
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                    />
                  </div>
                  <VisibilityControls
                    isHidden={st.isHidden}
                    confirmDeleteKey={`ap-${st.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitHomeModules({
                        ...hm,
                        approachSteps: hm.approachSteps.map((x) =>
                          x.id === st.id ? { ...x, isHidden: !x.isHidden } : x
                        ),
                      })
                    }
                    onSoftDelete={() =>
                      commitHomeModules({
                        ...hm,
                        approachSteps: hm.approachSteps.map((x) =>
                          x.id === st.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                        ),
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={st.desc}
                  onChange={(e) =>
                    commitHomeModules({
                      ...hm,
                      approachSteps: hm.approachSteps.map((x) =>
                        x.id === st.id ? { ...x, desc: e.target.value } : x
                      ),
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={st.image || ''}
                    placeholder="مسیر تصویر گام"
                    onChange={(e) =>
                      commitHomeModules({
                        ...hm,
                        approachSteps: hm.approachSteps.map((x) =>
                          x.id === st.id ? { ...x, image: e.target.value } : x
                        ),
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-left"
                  />
                  <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 cursor-pointer font-semibold">
                    <Upload className="w-3 h-3" />
                    <span>آپلود تصویر</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleUploadImage(e.target.files?.[0], (url) =>
                          commitHomeModules({
                            ...hm,
                            approachSteps: hm.approachSteps.map((x) =>
                              x.id === st.id ? { ...x, image: url } : x
                            ),
                          })
                        )
                      }
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {renderHeaderBlock('journeyHeader', 'بخش مسیرهای ۴گانه صفحه اصلی')}
        {renderHeaderBlock('intlServicesHeader', 'بخش معرفی خدمات بین‌الملل صفحه اصلی')}

        {/* Why Mahaam Pillars */}
        {!hm.whyMahaam.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش «چرا مهام؟» و ستون‌های مزیت رقابتی</h5>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    commitHomeModules({
                      ...hm,
                      whyMahaam: {
                        ...hm.whyMahaam,
                        pillars: [
                          ...hm.whyMahaam.pillars,
                          {
                            id: `whypil-${Date.now()}`,
                            num: `۰${activePillars.length + 1}`,
                            title: 'مزیت جدید',
                            desc: 'شرح مزیت رقابتی',
                            linkText: 'مشاهده بیشتر',
                            linkUrl: '/about',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>افزودن ستون</span>
                </button>
                <VisibilityControls
                  isHidden={hm.whyMahaam.isHidden}
                  confirmDeleteKey="hm-whyMahaam"
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitHomeModules({
                      ...hm,
                      whyMahaam: { ...hm.whyMahaam, isHidden: !hm.whyMahaam.isHidden },
                    })
                  }
                  onSoftDelete={() =>
                    commitHomeModules({
                      ...hm,
                      whyMahaam: { ...hm.whyMahaam, isDeleted: true, deletedAt: nowFa() },
                    })
                  }
                />
              </div>
            </div>
            <input
              type="text"
              value={hm.whyMahaam.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  whyMahaam: { ...hm.whyMahaam, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <div className="space-y-2">
              {activePillars.map((pil) => (
                <div key={pil.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      value={pil.title}
                      onChange={(e) =>
                        commitHomeModules({
                          ...hm,
                          whyMahaam: {
                            ...hm.whyMahaam,
                            pillars: hm.whyMahaam.pillars.map((x) =>
                              x.id === pil.id ? { ...x, title: e.target.value } : x
                            ),
                          },
                        })
                      }
                      className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                    />
                    <VisibilityControls
                      isHidden={pil.isHidden}
                      confirmDeleteKey={`whypil-${pil.id}`}
                      activeConfirm={activeConfirm}
                      setActiveConfirm={setActiveConfirm}
                      onToggleHide={() =>
                        commitHomeModules({
                          ...hm,
                          whyMahaam: {
                            ...hm.whyMahaam,
                            pillars: hm.whyMahaam.pillars.map((x) =>
                              x.id === pil.id ? { ...x, isHidden: !x.isHidden } : x
                            ),
                          },
                        })
                      }
                      onSoftDelete={() =>
                        commitHomeModules({
                          ...hm,
                          whyMahaam: {
                            ...hm.whyMahaam,
                            pillars: hm.whyMahaam.pillars.map((x) =>
                              x.id === pil.id
                                ? { ...x, isDeleted: true, deletedAt: nowFa() }
                                : x
                            ),
                          },
                        })
                      }
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={pil.desc}
                    onChange={(e) =>
                      commitHomeModules({
                        ...hm,
                        whyMahaam: {
                          ...hm.whyMahaam,
                          pillars: hm.whyMahaam.pillars.map((x) =>
                            x.id === pil.id ? { ...x, desc: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {renderHeaderBlock('credibilityOverview', 'بخش خلاصه اعتبار و مجوزها در صفحه اصلی')}

        {/* Lead Magnet */}
        {!hm.leadMagnet.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش چک‌لیست تصمیم‌گیری (Lead Magnet)</h5>
              <VisibilityControls
                isHidden={hm.leadMagnet.isHidden}
                confirmDeleteKey="hm-leadMagnet"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    leadMagnet: { ...hm.leadMagnet, isHidden: !hm.leadMagnet.isHidden },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    leadMagnet: { ...hm.leadMagnet, isDeleted: true, deletedAt: nowFa() },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.leadMagnet.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  leadMagnet: { ...hm.leadMagnet, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <textarea
              rows={2}
              value={hm.leadMagnet.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  leadMagnet: { ...hm.leadMagnet, subtitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <textarea
              rows={3}
              value={hm.leadMagnet.bullets.join('\n')}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  leadMagnet: {
                    ...hm.leadMagnet,
                    bullets: e.target.value.split('\n').filter(Boolean),
                  },
                })
              }
              placeholder="موارد لیست (هر خط یک مورد)"
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        )}

        {/* Home FAQ Header */}
        {!hm.homeFaq.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش سوالات متداول صفحه اصلی</h5>
              <VisibilityControls
                isHidden={hm.homeFaq.isHidden}
                confirmDeleteKey="hm-homeFaq"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    homeFaq: { ...hm.homeFaq, isHidden: !hm.homeFaq.isHidden },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    homeFaq: { ...hm.homeFaq, isDeleted: true, deletedAt: nowFa() },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.homeFaq.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  homeFaq: { ...hm.homeFaq, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        )}

        {/* Final CTA */}
        {!hm.finalCta.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش فراخوان نهایی (Final CTA)</h5>
              <VisibilityControls
                isHidden={hm.finalCta.isHidden}
                confirmDeleteKey="hm-finalCta"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitHomeModules({
                    ...hm,
                    finalCta: { ...hm.finalCta, isHidden: !hm.finalCta.isHidden },
                  })
                }
                onSoftDelete={() =>
                  commitHomeModules({
                    ...hm,
                    finalCta: { ...hm.finalCta, isDeleted: true, deletedAt: nowFa() },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={hm.finalCta.title}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  finalCta: { ...hm.finalCta, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <textarea
              rows={2}
              value={hm.finalCta.subtitle}
              onChange={(e) =>
                commitHomeModules({
                  ...hm,
                  finalCta: { ...hm.finalCta, subtitle: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={hm.finalCta.primaryBtnText}
                onChange={(e) =>
                  commitHomeModules({
                    ...hm,
                    finalCta: { ...hm.finalCta, primaryBtnText: e.target.value },
                  })
                }
                placeholder="دکمه اصلی"
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
              <input
                type="text"
                value={hm.finalCta.secondaryBtnText}
                onChange={(e) =>
                  commitHomeModules({
                    ...hm,
                    finalCta: { ...hm.finalCta, secondaryBtnText: e.target.value },
                  })
                }
                placeholder="دکمه دوم"
                className="px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                dir="ltr"
                value={hm.finalCta.image || ''}
                placeholder="مسیر تصویر پس‌زمینه"
                onChange={(e) =>
                  commitHomeModules({
                    ...hm,
                    finalCta: { ...hm.finalCta, image: e.target.value },
                  })
                }
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-left"
              />
              <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#EEF1F3] cursor-pointer font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>آپلود تصویر</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUploadImage(e.target.files?.[0], (url) =>
                      commitHomeModules({
                        ...hm,
                        finalCta: { ...hm.finalCta, image: url },
                      })
                    )
                  }
                />
              </label>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderAboutEditor = () => {
    const activePrinciples = about.principlesSection.items.filter((i) => !i.isDeleted);
    const activeProjects = about.trackRecord.projects.filter((i) => !i.isDeleted);
    const activeHowSteps = about.howMahaamWorks.steps.filter((i) => !i.isDeleted);
    const activePillars = about.trustAndCredibility.pillars.filter((i) => !i.isDeleted);

    return (
      <div className="space-y-4 text-xs">
        {/* Global About Toggles */}
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0C2340]">
            <input
              type="checkbox"
              checked={!about.countersBarHidden}
              onChange={(e) =>
                commitAbout({ ...about, countersBarHidden: !e.target.checked })
              }
              className="rounded"
            />
            <span>نمایش نوار شمارنده‌های آماری بالای صفحه</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0C2340]">
            <input
              type="checkbox"
              checked={about.ceoSectionVisibleOnAbout !== false}
              onChange={(e) =>
                commitAbout({ ...about, ceoSectionVisibleOnAbout: e.target.checked })
              }
              className="rounded"
            />
            <span>نمایش بخش پیام مدیرعامل در صفحه درباره مهام</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0C2340]">
            <input
              type="checkbox"
              checked={about.portfolioVisibleOnAbout !== false}
              onChange={(e) =>
                commitAbout({ ...about, portfolioVisibleOnAbout: e.target.checked })
              }
              className="rounded"
            />
            <span>نمایش کارنامه مستند و اسناد اعتبار</span>
          </label>
        </div>

        {/* Origin */}
        {!about.origin.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش خاستگاه و فلسفه مهام</h5>
              <VisibilityControls
                isHidden={about.origin.isHidden}
                confirmDeleteKey="about-origin"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitAbout({
                    ...about,
                    origin: { ...about.origin, isHidden: !about.origin.isHidden },
                  })
                }
                onSoftDelete={() =>
                  commitAbout({
                    ...about,
                    origin: { ...about.origin, isDeleted: true, deletedAt: nowFa() },
                  })
                }
              />
            </div>
            <input
              type="text"
              value={about.origin.title}
              onChange={(e) =>
                commitAbout({ ...about, origin: { ...about.origin, title: e.target.value } })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={3}
              value={about.origin.description}
              onChange={(e) =>
                commitAbout({
                  ...about,
                  origin: { ...about.origin, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        )}

        {/* Principles */}
        {!about.principlesSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش اصول بنیادین مهام ({activePrinciples.length})</h5>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    commitAbout({
                      ...about,
                      principlesSection: {
                        ...about.principlesSection,
                        items: [
                          ...about.principlesSection.items,
                          {
                            id: `abprin-${Date.now()}`,
                            title: 'اصل جدید',
                            description: 'شرح اصل',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>افزودن اصل</span>
                </button>
                <VisibilityControls
                  isHidden={about.principlesSection.isHidden}
                  confirmDeleteKey="about-principles"
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitAbout({
                      ...about,
                      principlesSection: {
                        ...about.principlesSection,
                        isHidden: !about.principlesSection.isHidden,
                      },
                    })
                  }
                  onSoftDelete={() =>
                    commitAbout({
                      ...about,
                      principlesSection: {
                        ...about.principlesSection,
                        isDeleted: true,
                        deletedAt: nowFa(),
                      },
                    })
                  }
                />
              </div>
            </div>
            {activePrinciples.map((pr) => (
              <div key={pr.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={pr.title}
                    onChange={(e) =>
                      commitAbout({
                        ...about,
                        principlesSection: {
                          ...about.principlesSection,
                          items: about.principlesSection.items.map((x) =>
                            x.id === pr.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={pr.isHidden}
                    confirmDeleteKey={`abprin-${pr.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitAbout({
                        ...about,
                        principlesSection: {
                          ...about.principlesSection,
                          items: about.principlesSection.items.map((x) =>
                            x.id === pr.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitAbout({
                        ...about,
                        principlesSection: {
                          ...about.principlesSection,
                          items: about.principlesSection.items.map((x) =>
                            x.id === pr.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={pr.description}
                  onChange={(e) =>
                    commitAbout({
                      ...about,
                      principlesSection: {
                        ...about.principlesSection,
                        items: about.principlesSection.items.map((x) =>
                          x.id === pr.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* Track Record */}
        {!about.trackRecord.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش کارنامه اجرایی و تجربه‌های شاخص ({activeProjects.length})</h5>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    commitAbout({
                      ...about,
                      trackRecord: {
                        ...about.trackRecord,
                        projects: [
                          ...about.trackRecord.projects,
                          {
                            id: `abproj-${Date.now()}`,
                            title: 'تجربه اجرایی جدید',
                            stats: '۱۴۰۳–۱۴۰۴',
                            destinations: 'مقصد بین‌المللی',
                            desc: 'شرح دستاورد',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>افزودن مورد</span>
                </button>
                <VisibilityControls
                  isHidden={about.trackRecord.isHidden}
                  confirmDeleteKey="about-trackRecord"
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitAbout({
                      ...about,
                      trackRecord: { ...about.trackRecord, isHidden: !about.trackRecord.isHidden },
                    })
                  }
                  onSoftDelete={() =>
                    commitAbout({
                      ...about,
                      trackRecord: { ...about.trackRecord, isDeleted: true, deletedAt: nowFa() },
                    })
                  }
                />
              </div>
            </div>
            {activeProjects.map((pj) => (
              <div key={pj.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={pj.title}
                    onChange={(e) =>
                      commitAbout({
                        ...about,
                        trackRecord: {
                          ...about.trackRecord,
                          projects: about.trackRecord.projects.map((x) =>
                            x.id === pj.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={pj.isHidden}
                    confirmDeleteKey={`abproj-${pj.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitAbout({
                        ...about,
                        trackRecord: {
                          ...about.trackRecord,
                          projects: about.trackRecord.projects.map((x) =>
                            x.id === pj.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitAbout({
                        ...about,
                        trackRecord: {
                          ...about.trackRecord,
                          projects: about.trackRecord.projects.map((x) =>
                            x.id === pj.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={pj.desc}
                  onChange={(e) =>
                    commitAbout({
                      ...about,
                      trackRecord: {
                        ...about.trackRecord,
                        projects: about.trackRecord.projects.map((x) =>
                          x.id === pj.id ? { ...x, desc: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* How Mahaam Works */}
        {!about.howMahaamWorks.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش مراحل کار مهام ({activeHowSteps.length})</h5>
              <VisibilityControls
                isHidden={about.howMahaamWorks.isHidden}
                confirmDeleteKey="about-howWorks"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitAbout({
                    ...about,
                    howMahaamWorks: {
                      ...about.howMahaamWorks,
                      isHidden: !about.howMahaamWorks.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitAbout({
                    ...about,
                    howMahaamWorks: {
                      ...about.howMahaamWorks,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            {activeHowSteps.map((st) => (
              <div key={st.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={st.title}
                    onChange={(e) =>
                      commitAbout({
                        ...about,
                        howMahaamWorks: {
                          ...about.howMahaamWorks,
                          steps: about.howMahaamWorks.steps.map((x) =>
                            x.id === st.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={st.isHidden}
                    confirmDeleteKey={`abstep-${st.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitAbout({
                        ...about,
                        howMahaamWorks: {
                          ...about.howMahaamWorks,
                          steps: about.howMahaamWorks.steps.map((x) =>
                            x.id === st.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitAbout({
                        ...about,
                        howMahaamWorks: {
                          ...about.howMahaamWorks,
                          steps: about.howMahaamWorks.steps.map((x) =>
                            x.id === st.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={st.description}
                  onChange={(e) =>
                    commitAbout({
                      ...about,
                      howMahaamWorks: {
                        ...about.howMahaamWorks,
                        steps: about.howMahaamWorks.steps.map((x) =>
                          x.id === st.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* Trust Pillars + Bottom CTA */}
        {!about.trustAndCredibility.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">ستون‌های اعتماد و شفافیت ({activePillars.length})</h5>
              <VisibilityControls
                isHidden={about.trustAndCredibility.isHidden}
                confirmDeleteKey="about-trust"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitAbout({
                    ...about,
                    trustAndCredibility: {
                      ...about.trustAndCredibility,
                      isHidden: !about.trustAndCredibility.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitAbout({
                    ...about,
                    trustAndCredibility: {
                      ...about.trustAndCredibility,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            {activePillars.map((pl) => (
              <div key={pl.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={pl.title}
                    onChange={(e) =>
                      commitAbout({
                        ...about,
                        trustAndCredibility: {
                          ...about.trustAndCredibility,
                          pillars: about.trustAndCredibility.pillars.map((x) =>
                            x.id === pl.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={pl.isHidden}
                    confirmDeleteKey={`abpil-${pl.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitAbout({
                        ...about,
                        trustAndCredibility: {
                          ...about.trustAndCredibility,
                          pillars: about.trustAndCredibility.pillars.map((x) =>
                            x.id === pl.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitAbout({
                        ...about,
                        trustAndCredibility: {
                          ...about.trustAndCredibility,
                          pillars: about.trustAndCredibility.pillars.map((x) =>
                            x.id === pl.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={pl.description}
                  onChange={(e) =>
                    commitAbout({
                      ...about,
                      trustAndCredibility: {
                        ...about.trustAndCredibility,
                        pillars: about.trustAndCredibility.pillars.map((x) =>
                          x.id === pl.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderAudiencesEditor = () => {
    const list = audiences.filter((a) => !a.isDeleted);
    const addItem = () => {
      const next: AudienceItem = {
        id: `aud-${Date.now()}`,
        slug: `audience-${Date.now()}`,
        title: 'گروه مخاطب جدید',
        shortTitle: 'مخاطب جدید',
        heroHeadline: 'تیتر صفحه اختصاصی گروه مخاطب',
        heroSubheadline: 'زیرعنوان توضیحی',
        heroDescription: 'شرح کامل نیازها و مسیرهای گروه مهام برای این دسته از مخاطبان.',
        targetPersonas: ['مدیران ارشد', 'کارآفرینان'],
        decisionStage: 'مرحله شناخت و ارزیابی',
        conversionObjective: 'آشنایی با مسیر متناسب',
        primaryCtaText: 'ارزیابی شرایط',
        secondaryCtaText: 'گفتگو با تیم تخصصی',
        challengesTitle: 'چالش‌های رایج',
        challenges: [{ title: 'ابهام در مقررات مقصد', description: 'نیاز به ارزیابی دقیق پیش از اقدام' }],
        approachTitle: 'رویکرد مهام',
        approachSteps: [{ title: 'گام اول', description: 'تحلیل مستند شرایط فعلی' }],
        relevantJourneys: [],
        faqs: [],
        finalCta: {
          headline: 'آماده تصمیم‌گیری آگاهانه هستید؟',
          description: 'درخواست ارزیابی اختصاصی ثبت نمایید.',
          buttonText: 'شروع ارزیابی',
        },
      };
      commitAudiences([...audiences, next], 'گروه مخاطب جدید اضافه شد.');
      setExpandedKey(`aud-${next.id}`);
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">مدیریت گروه‌های مخاطب ({list.length})</h4>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن گروه مخاطب</span>
          </button>
        </div>

        {list.map((item) => {
          const isOpen = expandedKey === `aud-${item.id}`;
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `aud-${item.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] cursor-pointer"
                >
                  <span>{item.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({item.slug})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={item.isHidden}
                  confirmDeleteKey={`aud-${item.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitAudiences(
                      audiences.map((x) =>
                        x.id === item.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitAudiences(
                      audiences.map((x) =>
                        x.id === item.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>

              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="عنوان"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.shortTitle}
                    placeholder="عنوان کوتاه"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, shortTitle: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    value={item.slug}
                    placeholder="slug"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, slug: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 text-left"
                  />
                  <input
                    type="text"
                    value={item.decisionStage}
                    placeholder="مرحله تصمیم"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, decisionStage: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.heroHeadline}
                    placeholder="تیتر هدر صفحه اختصاصی"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, heroHeadline: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={item.heroDescription}
                    placeholder="توضیحات کامل"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id ? { ...x, heroDescription: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={(item.targetPersonas || []).join('\n')}
                    placeholder="مخاطبان کلیدی (هر خط یک مورد)"
                    onChange={(e) =>
                      commitAudiences(
                        audiences.map((x) =>
                          x.id === item.id
                            ? {
                                ...x,
                                targetPersonas: e.target.value.split('\n').filter(Boolean),
                              }
                            : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderJourneysEditor = () => {
    const list = journeys.filter((j) => !j.isDeleted);
    const addItem = () => {
      const next: JourneyItem = {
        id: `jrn-${Date.now()}`,
        slug: `journey-${Date.now()}`,
        title: 'مسیر جدید همراهی مهام',
        shortTitle: 'مسیر جدید',
        stageBadge: 'مسیر تخصصی',
        heroHeadline: 'تیتر صفحه مسیر جدید',
        heroSubheadline: 'زیرعنوان توضیحی مسیر',
        heroDescription: 'توضیح جامع اهداف و ساختار اجرایی مسیر.',
        targetAudience: 'مدیران، سرمایه‌گذاران و متخصصان',
        decisionStage: 'مرحله برنامه‌ریزی و اجرا',
        primaryCtaText: 'درخواست ارزیابی مسیر',
        secondaryCtaText: 'مشاوره مستقیم',
        overviewTitle: 'چرا این مسیر طراحی شده است؟',
        overviewDescription: 'توضیح مرور کلی مسیر و دستاوردهای آن.',
        steps: [{ stepNumber: '۰۱', title: 'ارزیابی اولیه', description: 'بررسی سوابق و مدارک' }],
        suitability: { suitableFor: ['متقاضیان دارای آمادگی پایه'], considerations: [] },
        expectedOutcomes: ['نقشه راه شفاف و عملیاتی'],
        faqs: [],
        finalCta: {
          headline: 'شروع مسیر',
          description: 'فرم ارزیابی را تکمیل نمایید.',
          buttonText: 'ارزیابی شرایط',
        },
      };
      commitJourneys([...journeys, next], 'مسیر جدید اضافه شد.');
      setExpandedKey(`jrn-${next.id}`);
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">مدیریت مسیرهای ۴گانه ({list.length})</h4>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن مسیر</span>
          </button>
        </div>

        {list.map((item) => {
          const isOpen = expandedKey === `jrn-${item.id}`;
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `jrn-${item.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] cursor-pointer"
                >
                  <span>{item.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({item.stageBadge})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={item.isHidden}
                  confirmDeleteKey={`jrn-${item.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitJourneys(
                      journeys.map((x) =>
                        x.id === item.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitJourneys(
                      journeys.map((x) =>
                        x.id === item.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>

              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="عنوان"
                    onChange={(e) =>
                      commitJourneys(
                        journeys.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x))
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.stageBadge}
                    placeholder="برچسب مرحله"
                    onChange={(e) =>
                      commitJourneys(
                        journeys.map((x) =>
                          x.id === item.id ? { ...x, stageBadge: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.heroHeadline}
                    placeholder="تیتر صفحه اختصاصی مسیر"
                    onChange={(e) =>
                      commitJourneys(
                        journeys.map((x) =>
                          x.id === item.id ? { ...x, heroHeadline: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={item.heroDescription}
                    placeholder="توضیحات صفحه اختصاصی"
                    onChange={(e) =>
                      commitJourneys(
                        journeys.map((x) =>
                          x.id === item.id ? { ...x, heroDescription: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={(item.expectedOutcomes || []).join('\n')}
                    placeholder="دستاوردهای مورد انتظار (هر خط یک مورد)"
                    onChange={(e) =>
                      commitJourneys(
                        journeys.map((x) =>
                          x.id === item.id
                            ? {
                                ...x,
                                expectedOutcomes: e.target.value.split('\n').filter(Boolean),
                              }
                            : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderExperiencesEditor = () => {
    const list = experiences.filter((e) => !e.isDeleted);
    const addItem = () => {
      const next: ExperienceStory = {
        id: `exp-${Date.now()}`,
        slug: `exp-${Date.now()}`,
        field: 'پزشکی / مدیریت',
        persona: 'پزشک متخصص',
        title: 'عنوان تجربه واقعی جدید',
        initialSituation: 'موقعیت و دغدغه اولیه متقاضی',
        explorationPhase: 'گام‌های بررسی و تطبیق شرایط',
        decisionMade: 'تصمیم نهایی اتخاذ شده',
        keyOutcome: 'نتیجه و دستاورد کلیدی',
        reflection: 'بازتاب تجربی و درس‌آموخته مسیر',
      };
      commitExperiences([...experiences, next], 'پرونده تجربه جدید اضافه شد.');
      setExpandedKey(`exp-${next.id}`);
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">مدیریت تجربه‌ها و روایت‌های تصمیم ({list.length})</h4>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن تجربه جدید</span>
          </button>
        </div>

        {list.map((item) => {
          const isOpen = expandedKey === `exp-${item.id}`;
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `exp-${item.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] cursor-pointer"
                >
                  <span>{item.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({item.persona})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={item.isHidden}
                  confirmDeleteKey={`exp-${item.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitExperiences(
                      experiences.map((x) =>
                        x.id === item.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitExperiences(
                      experiences.map((x) =>
                        x.id === item.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>

              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="عنوان پرونده"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.persona}
                    placeholder="پرسونا"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, persona: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.field}
                    placeholder="حوزه تخصصی"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, field: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.initialSituation}
                    placeholder="موقعیت اولیه"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, initialSituation: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.decisionMade}
                    placeholder="تصمیم اتخاذ شده"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, decisionMade: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.reflection}
                    placeholder="درس‌آموخته کلیدی"
                    onChange={(e) =>
                      commitExperiences(
                        experiences.map((x) =>
                          x.id === item.id ? { ...x, reflection: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderInsightsEditor = () => {
    const list = insights.filter((i) => !i.isDeleted);
    const addItem = () => {
      const next: InsightArticle = {
        id: `ins-${Date.now()}`,
        slug: `insight-${Date.now()}`,
        title: 'عنوان تحلیل راهبردی جدید',
        excerpt: 'خلاصه مقاله و محور اصلی تحلیل.',
        category: 'تحلیل راهبردی',
        readTime: '۵ دقیقه مطالعه',
        publishDate: nowFa(),
        author: 'تحریریه راهبردی گروه مهام',
        keyTakeaways: ['نکته کلیدی اول'],
        content: ['متن پاراگراف اول مقاله تحلیلی...'],
      };
      commitInsights([next, ...insights], 'مقاله تحلیلی جدید اضافه شد.');
      setExpandedKey(`ins-${next.id}`);
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">مدیریت مقالات و یادداشت‌های تحلیلی ({list.length})</h4>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن مقاله جدید</span>
          </button>
        </div>

        {list.map((art) => {
          const isOpen = expandedKey === `ins-${art.id}`;
          return (
            <div key={art.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `ins-${art.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] text-right cursor-pointer"
                >
                  <span>{art.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({art.category})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={art.isHidden}
                  confirmDeleteKey={`ins-${art.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitInsights(
                      insights.map((x) =>
                        x.id === art.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitInsights(
                      insights.map((x) =>
                        x.id === art.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>

              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={art.title}
                    placeholder="عنوان مقاله"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={art.category}
                    placeholder="دسته‌بندی"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id ? { ...x, category: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={art.readTime}
                    placeholder="زمان مطالعه"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id ? { ...x, readTime: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={art.excerpt}
                    placeholder="چکیده مقاله"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id ? { ...x, excerpt: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={(art.keyTakeaways || []).join('\n')}
                    placeholder="نکات کلیدی (هر خط یک مورد)"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id
                            ? {
                                ...x,
                                keyTakeaways: e.target.value.split('\n').filter(Boolean),
                              }
                            : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={6}
                    value={(art.content || []).join('\n\n')}
                    placeholder="متن کامل مقاله (پاراگراف‌ها با یک خط خالی جدا شوند)"
                    onChange={(e) =>
                      commitInsights(
                        insights.map((x) =>
                          x.id === art.id
                            ? {
                                ...x,
                                content: e.target.value
                                  .split(/\n{2,}/)
                                  .map((p) => p.trim())
                                  .filter(Boolean),
                              }
                            : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderFaqsEditor = () => {
    const list = faqs.filter((f) => !f.isDeleted);
    const addItem = () => {
      const next: FAQItem = {
        id: `faq-${Date.now()}`,
        category: 'general',
        question: 'پرسش متداول جدید؟',
        answer: 'پاسخ کامل و شفاف گروه بین‌المللی مهام.',
      };
      commitFaqs([next, ...faqs], 'پرسش متداول جدید اضافه شد.');
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">مدیریت پرسش‌های متداول ({list.length})</h4>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن پرسش جدید</span>
          </button>
        </div>

        {list.map((fq) => (
          <div key={fq.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <select
                value={fq.category}
                onChange={(e) =>
                  commitFaqs(
                    faqs.map((x) =>
                      x.id === fq.id
                        ? { ...x, category: e.target.value as FAQItem['category'] }
                        : x
                    )
                  )
                }
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#F8F6F1]"
              >
                <option value="general">کلیات</option>
                <option value="audiences">مخاطبان</option>
                <option value="journeys">مسیرها</option>
                <option value="decision">ارزیابی شرایط</option>
                <option value="contact">تماس</option>
              </select>
              <VisibilityControls
                isHidden={fq.isHidden}
                confirmDeleteKey={`faq-${fq.id}`}
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitFaqs(
                    faqs.map((x) => (x.id === fq.id ? { ...x, isHidden: !x.isHidden } : x))
                  )
                }
                onSoftDelete={() =>
                  commitFaqs(
                    faqs.map((x) =>
                      x.id === fq.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                    )
                  )
                }
              />
            </div>
            <input
              type="text"
              value={fq.question}
              onChange={(e) =>
                commitFaqs(
                  faqs.map((x) => (x.id === fq.id ? { ...x, question: e.target.value } : x))
                )
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
            />
            <textarea
              rows={3}
              value={fq.answer}
              onChange={(e) =>
                commitFaqs(
                  faqs.map((x) => (x.id === fq.id ? { ...x, answer: e.target.value } : x))
                )
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        ))}
      </div>
    );
  };

  const renderContactEditor = () => {
    const activeIntents = contact.intentsSection.items.filter((i) => !i.isDeleted);
    const activeSteps = contact.afterStepsSection.steps.filter((s) => !s.isDeleted);
    const activeFaqs = contact.faqsSection.items.filter((f) => !f.isDeleted);

    return (
      <div className="space-y-4 text-xs">
        {/* Intents */}
        {!contact.intentsSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">بخش کارت‌های مسیر ارتباط ({activeIntents.length})</h5>
              <VisibilityControls
                isHidden={contact.intentsSection.isHidden}
                confirmDeleteKey="ct-intents"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitContact({
                    ...contact,
                    intentsSection: {
                      ...contact.intentsSection,
                      isHidden: !contact.intentsSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitContact({
                    ...contact,
                    intentsSection: {
                      ...contact.intentsSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            {activeIntents.map((it) => (
              <div key={it.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={it.title}
                    onChange={(e) =>
                      commitContact({
                        ...contact,
                        intentsSection: {
                          ...contact.intentsSection,
                          items: contact.intentsSection.items.map((x) =>
                            x.id === it.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={it.isHidden}
                    confirmDeleteKey={`ctintent-${it.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitContact({
                        ...contact,
                        intentsSection: {
                          ...contact.intentsSection,
                          items: contact.intentsSection.items.map((x) =>
                            x.id === it.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitContact({
                        ...contact,
                        intentsSection: {
                          ...contact.intentsSection,
                          items: contact.intentsSection.items.map((x) =>
                            x.id === it.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={it.description}
                  onChange={(e) =>
                    commitContact({
                      ...contact,
                      intentsSection: {
                        ...contact.intentsSection,
                        items: contact.intentsSection.items.map((x) =>
                          x.id === it.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* After steps */}
        {!contact.afterStepsSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">مراحل پس از ارسال پیام ({activeSteps.length})</h5>
              <VisibilityControls
                isHidden={contact.afterStepsSection.isHidden}
                confirmDeleteKey="ct-after"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitContact({
                    ...contact,
                    afterStepsSection: {
                      ...contact.afterStepsSection,
                      isHidden: !contact.afterStepsSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitContact({
                    ...contact,
                    afterStepsSection: {
                      ...contact.afterStepsSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            {activeSteps.map((st) => (
              <div key={st.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={st.title}
                    onChange={(e) =>
                      commitContact({
                        ...contact,
                        afterStepsSection: {
                          ...contact.afterStepsSection,
                          steps: contact.afterStepsSection.steps.map((x) =>
                            x.id === st.id ? { ...x, title: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={st.isHidden}
                    confirmDeleteKey={`ctstep-${st.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitContact({
                        ...contact,
                        afterStepsSection: {
                          ...contact.afterStepsSection,
                          steps: contact.afterStepsSection.steps.map((x) =>
                            x.id === st.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitContact({
                        ...contact,
                        afterStepsSection: {
                          ...contact.afterStepsSection,
                          steps: contact.afterStepsSection.steps.map((x) =>
                            x.id === st.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={st.description}
                  onChange={(e) =>
                    commitContact({
                      ...contact,
                      afterStepsSection: {
                        ...contact.afterStepsSection,
                        steps: contact.afterStepsSection.steps.map((x) =>
                          x.id === st.id ? { ...x, description: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}

        {/* Contact FAQs */}
        {!contact.faqsSection.isDeleted && (
          <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="font-bold text-[#0C2340]">سوالات متداول صفحه تماس ({activeFaqs.length})</h5>
              <VisibilityControls
                isHidden={contact.faqsSection.isHidden}
                confirmDeleteKey="ct-faqs"
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitContact({
                    ...contact,
                    faqsSection: {
                      ...contact.faqsSection,
                      isHidden: !contact.faqsSection.isHidden,
                    },
                  })
                }
                onSoftDelete={() =>
                  commitContact({
                    ...contact,
                    faqsSection: {
                      ...contact.faqsSection,
                      isDeleted: true,
                      deletedAt: nowFa(),
                    },
                  })
                }
              />
            </div>
            {activeFaqs.map((fq) => (
              <div key={fq.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    type="text"
                    value={fq.question}
                    onChange={(e) =>
                      commitContact({
                        ...contact,
                        faqsSection: {
                          ...contact.faqsSection,
                          items: contact.faqsSection.items.map((x) =>
                            x.id === fq.id ? { ...x, question: e.target.value } : x
                          ),
                        },
                      })
                    }
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                  />
                  <VisibilityControls
                    isHidden={fq.isHidden}
                    confirmDeleteKey={`ctfaq-${fq.id}`}
                    activeConfirm={activeConfirm}
                    setActiveConfirm={setActiveConfirm}
                    onToggleHide={() =>
                      commitContact({
                        ...contact,
                        faqsSection: {
                          ...contact.faqsSection,
                          items: contact.faqsSection.items.map((x) =>
                            x.id === fq.id ? { ...x, isHidden: !x.isHidden } : x
                          ),
                        },
                      })
                    }
                    onSoftDelete={() =>
                      commitContact({
                        ...contact,
                        faqsSection: {
                          ...contact.faqsSection,
                          items: contact.faqsSection.items.map((x) =>
                            x.id === fq.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                          ),
                        },
                      })
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  value={fq.answer}
                  onChange={(e) =>
                    commitContact({
                      ...contact,
                      faqsSection: {
                        ...contact.faqsSection,
                        items: contact.faqsSection.items.map((x) =>
                          x.id === fq.id ? { ...x, answer: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderLegalEditor = (type: 'privacy' | 'terms') => {
    const clauses = legal[type].clauses.filter((c) => !c.isDeleted);
    const addClause = () => {
      const next = {
        id: `${type === 'privacy' ? 'legp' : 'legt'}-${Date.now()}`,
        title: 'بند حقوقی جدید',
        body: 'متن کامل بند...',
      };
      commitLegal(
        {
          ...legal,
          [type]: {
            clauses: [...legal[type].clauses, next],
          },
        },
        'بند حقوقی جدید اضافه شد.'
      );
    };

    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">
            بندهای {type === 'privacy' ? 'حفظ حریم خصوصی و محرمانگی' : 'شرایط و ضوابط استفاده'} ({clauses.length})
          </h4>
          <button
            type="button"
            onClick={addClause}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>افزودن بند جدید</span>
          </button>
        </div>

        {clauses.map((cl) => (
          <div key={cl.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <input
                type="text"
                value={cl.title}
                onChange={(e) =>
                  commitLegal({
                    ...legal,
                    [type]: {
                      clauses: legal[type].clauses.map((x) =>
                        x.id === cl.id ? { ...x, title: e.target.value } : x
                      ),
                    },
                  })
                }
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 font-semibold"
              />
              <VisibilityControls
                isHidden={cl.isHidden}
                confirmDeleteKey={`leg-${cl.id}`}
                activeConfirm={activeConfirm}
                setActiveConfirm={setActiveConfirm}
                onToggleHide={() =>
                  commitLegal({
                    ...legal,
                    [type]: {
                      clauses: legal[type].clauses.map((x) =>
                        x.id === cl.id ? { ...x, isHidden: !x.isHidden } : x
                      ),
                    },
                  })
                }
                onSoftDelete={() =>
                  commitLegal({
                    ...legal,
                    [type]: {
                      clauses: legal[type].clauses.map((x) =>
                        x.id === cl.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      ),
                    },
                  })
                }
              />
            </div>
            <textarea
              rows={3}
              value={cl.body}
              onChange={(e) =>
                commitLegal({
                  ...legal,
                  [type]: {
                    clauses: legal[type].clauses.map((x) =>
                      x.id === cl.id ? { ...x, body: e.target.value } : x
                    ),
                  },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        ))}
      </div>
    );
  };

  const renderDecisionEngineEditor = () => {
    return (
      <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-5 space-y-3 text-xs">
        <h4 className="text-sm font-bold text-[#0C2340]">تنظیمات و متون موتور ارزیابی تصمیم</h4>
        <div className="flex flex-wrap items-center gap-5 pt-1">
          <label className="flex items-center gap-2 cursor-pointer font-semibold">
            <input
              type="checkbox"
              checked={engineCfg.introVisible !== false}
              onChange={(e) =>
                commitEngine({ ...engineCfg, introVisible: e.target.checked })
              }
            />
            <span>نمایش صفحه مقدمه پیش از پرسشنامه</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer font-semibold">
            <input
              type="checkbox"
              checked={engineCfg.matrixVisible !== false}
              onChange={(e) =>
                commitEngine({ ...engineCfg, matrixVisible: e.target.checked })
              }
            />
            <span>نمایش دکمه و جدول ماتریس تطبیق تصمیم</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">یادداشت زمان تکمیل</label>
            <input
              type="text"
              value={engineCfg.durationNote}
              onChange={(e) => commitEngine({ ...engineCfg, durationNote: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">متن دکمه شروع ارزیابی</label>
            <input
              type="text"
              value={engineCfg.startButtonText}
              onChange={(e) => commitEngine({ ...engineCfg, startButtonText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">تیتر صفحه مقدمه</label>
            <input
              type="text"
              value={engineCfg.introTitle}
              onChange={(e) => commitEngine({ ...engineCfg, introTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">توضیح صفحه مقدمه</label>
            <textarea
              rows={3}
              value={engineCfg.introDescription}
              onChange={(e) =>
                commitEngine({ ...engineCfg, introDescription: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">
              نکات معرفی ارزیابی (هر خط یک مورد)
            </label>
            <textarea
              rows={3}
              value={(engineCfg.introBullets || []).join('\n')}
              onChange={(e) =>
                commitEngine({
                  ...engineCfg,
                  introBullets: e.target.value.split('\n').filter(Boolean),
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderOpportunitiesEditor = () => {
    const list = opportunities.filter((o) => !o.isDeleted);
    return (
      <div className="space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-[#0C2340]">
            مدیریت فرصت‌های بین‌المللی ({list.length} خدمت)
          </h4>
        </div>
        {list.map((item) => {
          const isOpen = expandedKey === `opp-${item.id}`;
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `opp-${item.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] cursor-pointer"
                >
                  <span>{item.shortTitle || item.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({item.slug})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={item.isHidden}
                  confirmDeleteKey={`opp-${item.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitOpportunities(
                      opportunities.map((x) =>
                        x.id === item.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitOpportunities(
                      opportunities.map((x) =>
                        x.id === item.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>

              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="عنوان خدمت"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 font-semibold"
                  />
                  <input
                    type="text"
                    value={item.shortTitle}
                    placeholder="عنوان کوتاه"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, shortTitle: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    value={item.heroHeadline}
                    placeholder="تیتر بالای صفحه"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, heroHeadline: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.heroSubheadline}
                    placeholder="توضیح بالای صفحه"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, heroSubheadline: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={item.contextDescription}
                    placeholder="توضیح زمینه نیاز و فرصت"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, contextDescription: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.roleDescription}
                    placeholder="توضیح نقش گروه مهام"
                    onChange={(e) =>
                      commitOpportunities(
                        opportunities.map((x) =>
                          x.id === item.id ? { ...x, roleDescription: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderProgramsEditor = () => {
    const list = specializedPrograms.filter((p) => !p.isDeleted);
    return (
      <div className="space-y-3 text-xs">
        <h4 className="text-sm font-bold text-[#0C2340]">
          مدیریت حوزه‌های تخصصی ({list.length} برنامه)
        </h4>
        {list.map((item) => {
          const isOpen = expandedKey === `prog-${item.id}`;
          return (
            <div key={item.id} className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedKey(isOpen ? null : `prog-${item.id}`)}
                  className="flex items-center gap-2 font-bold text-sm text-[#0C2340] cursor-pointer"
                >
                  <span>{item.title}</span>
                  <span className="text-[11px] font-normal text-slate-400">({item.slug})</span>
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                <VisibilityControls
                  isHidden={item.isHidden}
                  confirmDeleteKey={`prog-${item.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitSpecializedPrograms(
                      specializedPrograms.map((x) =>
                        x.id === item.id ? { ...x, isHidden: !x.isHidden } : x
                      )
                    )
                  }
                  onSoftDelete={() =>
                    commitSpecializedPrograms(
                      specializedPrograms.map((x) =>
                        x.id === item.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      )
                    )
                  }
                />
              </div>
              {isOpen && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={item.title}
                    placeholder="عنوان"
                    onChange={(e) =>
                      commitSpecializedPrograms(
                        specializedPrograms.map((x) =>
                          x.id === item.id ? { ...x, title: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 font-semibold"
                  />
                  <input
                    type="text"
                    value={item.heroHeadline}
                    placeholder="تیتر Hero"
                    onChange={(e) =>
                      commitSpecializedPrograms(
                        specializedPrograms.map((x) =>
                          x.id === item.id ? { ...x, heroHeadline: e.target.value } : x
                        )
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={2}
                    value={item.heroSubheadline}
                    placeholder="زیرتیتر Hero"
                    onChange={(e) =>
                      commitSpecializedPrograms(
                        specializedPrograms.map((x) =>
                          x.id === item.id ? { ...x, heroSubheadline: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                  <textarea
                    rows={3}
                    value={item.contextDescription}
                    placeholder="توضیحات کلی برنامه"
                    onChange={(e) =>
                      commitSpecializedPrograms(
                        specializedPrograms.map((x) =>
                          x.id === item.id ? { ...x, contextDescription: e.target.value } : x
                        )
                      )
                    }
                    className="md:col-span-2 px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderTargetMarketsEditor = () => {
    const regions = (targetMarkets.regions || []).filter((r) => !r.isDeleted);
    return (
      <div className="space-y-4 text-xs">
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
          <h5 className="font-bold text-[#0C2340]">مقدمه صفحه بازارهای هدف</h5>
          <input
            type="text"
            value={targetMarkets.intro.title}
            onChange={(e) =>
              commitTargetMarkets({
                ...targetMarkets,
                intro: { ...targetMarkets.intro, title: e.target.value },
              })
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
          />
          <textarea
            rows={2}
            value={targetMarkets.intro.description}
            onChange={(e) =>
              commitTargetMarkets({
                ...targetMarkets,
                intro: { ...targetMarkets.intro, description: e.target.value },
              })
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-200"
          />
        </div>
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
          <h5 className="font-bold text-[#0C2340]">مناطق جغرافیایی ({regions.length})</h5>
          {regions.map((reg) => (
            <div key={reg.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  value={reg.title}
                  onChange={(e) =>
                    commitTargetMarkets({
                      ...targetMarkets,
                      regions: targetMarkets.regions.map((x) =>
                        x.id === reg.id ? { ...x, title: e.target.value } : x
                      ),
                    })
                  }
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                />
                <VisibilityControls
                  isHidden={reg.isHidden}
                  confirmDeleteKey={`tmarket-${reg.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitTargetMarkets({
                      ...targetMarkets,
                      regions: targetMarkets.regions.map((x) =>
                        x.id === reg.id ? { ...x, isHidden: !x.isHidden } : x
                      ),
                    })
                  }
                  onSoftDelete={() =>
                    commitTargetMarkets({
                      ...targetMarkets,
                      regions: targetMarkets.regions.map((x) =>
                        x.id === reg.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      ),
                    })
                  }
                />
              </div>
              <textarea
                rows={2}
                value={reg.description}
                onChange={(e) =>
                  commitTargetMarkets({
                    ...targetMarkets,
                    regions: targetMarkets.regions.map((x) =>
                      x.id === reg.id ? { ...x, description: e.target.value } : x
                    ),
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCollabProcessEditor = () => {
    const steps = (collabProcess.stepsSection?.steps || []).filter((s) => !s.isDeleted);
    return (
      <div className="space-y-4 text-xs">
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
          <h5 className="font-bold text-[#0C2340]">مراحل فرآیند همکاری ({steps.length})</h5>
          {steps.map((st) => (
            <div key={st.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  value={st.title}
                  onChange={(e) =>
                    commitCollabProcess({
                      ...collabProcess,
                      stepsSection: {
                        ...collabProcess.stepsSection,
                        steps: collabProcess.stepsSection.steps.map((x) =>
                          x.id === st.id ? { ...x, title: e.target.value } : x
                        ),
                      },
                    })
                  }
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                />
                <VisibilityControls
                  isHidden={st.isHidden}
                  confirmDeleteKey={`cproc-${st.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitCollabProcess({
                      ...collabProcess,
                      stepsSection: {
                        ...collabProcess.stepsSection,
                        steps: collabProcess.stepsSection.steps.map((x) =>
                          x.id === st.id ? { ...x, isHidden: !x.isHidden } : x
                        ),
                      },
                    })
                  }
                  onSoftDelete={() =>
                    commitCollabProcess({
                      ...collabProcess,
                      stepsSection: {
                        ...collabProcess.stepsSection,
                        steps: collabProcess.stepsSection.steps.map((x) =>
                          x.id === st.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                        ),
                      },
                    })
                  }
                />
              </div>
              <textarea
                rows={2}
                value={st.description}
                onChange={(e) =>
                  commitCollabProcess({
                    ...collabProcess,
                    stepsSection: {
                      ...collabProcess.stepsSection,
                      steps: collabProcess.stepsSection.steps.map((x) =>
                        x.id === st.id ? { ...x, description: e.target.value } : x
                      ),
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderNetworkEditor = () => {
    const areas = (intlNetwork.connectionAreas || []).filter((a) => !a.isDeleted);
    return (
      <div className="space-y-4 text-xs">
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-2.5">
          <h5 className="font-bold text-[#0C2340]">نقش شبکه بین‌المللی</h5>
          <input
            type="text"
            value={intlNetwork.infrastructureSection.title}
            onChange={(e) =>
              commitIntlNetwork({
                ...intlNetwork,
                infrastructureSection: {
                  ...intlNetwork.infrastructureSection,
                  title: e.target.value,
                },
              })
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-200 font-semibold"
          />
          <textarea
            rows={2}
            value={intlNetwork.infrastructureSection.description}
            onChange={(e) =>
              commitIntlNetwork({
                ...intlNetwork,
                infrastructureSection: {
                  ...intlNetwork.infrastructureSection,
                  description: e.target.value,
                },
              })
            }
            className="w-full px-3 py-2 rounded-xl border border-slate-200"
          />
        </div>
        <div className="bg-white rounded-2xl border border-[#BAC3CE]/50 p-4 space-y-3">
          <h5 className="font-bold text-[#0C2340]">حوزه‌های ارتباطی شبکه ({areas.length})</h5>
          {areas.map((area) => (
            <div key={area.id} className="p-3 rounded-xl bg-[#F8F6F1] border border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  value={area.title}
                  onChange={(e) =>
                    commitIntlNetwork({
                      ...intlNetwork,
                      connectionAreas: intlNetwork.connectionAreas.map((x) =>
                        x.id === area.id ? { ...x, title: e.target.value } : x
                      ),
                    })
                  }
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold"
                />
                <VisibilityControls
                  isHidden={area.isHidden}
                  confirmDeleteKey={`netarea-${area.id}`}
                  activeConfirm={activeConfirm}
                  setActiveConfirm={setActiveConfirm}
                  onToggleHide={() =>
                    commitIntlNetwork({
                      ...intlNetwork,
                      connectionAreas: intlNetwork.connectionAreas.map((x) =>
                        x.id === area.id ? { ...x, isHidden: !x.isHidden } : x
                      ),
                    })
                  }
                  onSoftDelete={() =>
                    commitIntlNetwork({
                      ...intlNetwork,
                      connectionAreas: intlNetwork.connectionAreas.map((x) =>
                        x.id === area.id ? { ...x, isDeleted: true, deletedAt: nowFa() } : x
                      ),
                    })
                  }
                />
              </div>
              <textarea
                rows={2}
                value={area.description}
                onChange={(e) =>
                  commitIntlNetwork({
                    ...intlNetwork,
                    connectionAreas: intlNetwork.connectionAreas.map((x) =>
                      x.id === area.id ? { ...x, description: e.target.value } : x
                    ),
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#EEF1F3]/60 rounded-3xl p-4 sm:p-6 border border-[#BAC3CE]/60 space-y-4 text-right">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#3658B6]" />
          <h3 className="text-sm sm:text-base font-bold text-[#0C2340]">
            مدیریت بخش‌های اختصاصی این صفحه (ویرایش، مخفی‌سازی و حذف با قابلیت بازیابی)
          </h3>
        </div>
      </div>

      {localError && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
          {localError}
        </div>
      )}

      {pageSlug === 'home' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 border-b border-[#BAC3CE]/50 pb-3">
            {[
              { id: 'modules', label: 'ماژول‌های صفحه اصلی (فعلی و آرشیو)' },
              { id: 'ceo', label: 'پیام مدیرعامل و پرتره' },
              { id: 'intl', label: 'خدمات ۴گانه بین‌الملل (آرشیو)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setHomeSubTab(t.id as 'ceo' | 'intl' | 'modules')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  homeSubTab === t.id
                    ? 'bg-[#0C2340] text-white'
                    : 'bg-white text-slate-700 border border-[#BAC3CE]/50 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {homeSubTab === 'ceo' && renderCeoEditor()}
          {homeSubTab === 'intl' && renderServicesEditor()}
          {homeSubTab === 'modules' && renderHomeModulesEditor()}
        </div>
      )}

      {pageSlug === 'about' && renderAboutEditor()}
      {pageSlug === 'opportunities' && renderOpportunitiesEditor()}
      {pageSlug === 'programs' && renderProgramsEditor()}
      {pageSlug === 'network' && renderNetworkEditor()}
      {pageSlug === 'target-markets' && renderTargetMarketsEditor()}
      {pageSlug === 'collaboration-process' && renderCollabProcessEditor()}
      {pageSlug === 'international-services' && renderServicesEditor()}
      {pageSlug === 'audiences' && renderAudiencesEditor()}
      {pageSlug === 'journeys' && renderJourneysEditor()}
      {pageSlug === 'experiences' && renderExperiencesEditor()}
      {pageSlug === 'insights' && renderInsightsEditor()}
      {pageSlug === 'faq' && renderFaqsEditor()}
      {pageSlug === 'contact' && renderContactEditor()}
      {pageSlug === 'privacy' && renderLegalEditor('privacy')}
      {pageSlug === 'terms' && renderLegalEditor('terms')}
      {pageSlug === 'decision-engine' && renderDecisionEngineEditor()}
    </div>
  );
};
