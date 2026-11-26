import React, { useEffect, useState } from 'react';
import { ArrowLeft, Stethoscope, Scale, Briefcase, Building2, GraduationCap, TrendingUp, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { AudienceItem } from '../../types';

interface AudienceSectionProps {
  onNavigate: (path: string) => void;
}

export const AudienceSection: React.FC<AudienceSectionProps> = ({ onNavigate }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [audiences, setAudiences] = useState<AudienceItem[]>(() =>
    siteCmsStore.getActiveAudiences()
  );
  const [headerMeta, setHeaderMeta] = useState(() =>
    siteCmsStore.getHomeModules().audienceHeader
  );
  const [sectionMeta, setSectionMeta] = useState(() =>
    siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'audiences_preview')
  );

  useEffect(() => {
    const sync = () => {
      setAudiences(siteCmsStore.getActiveAudiences());
      setHeaderMeta(siteCmsStore.getHomeModules().audienceHeader);
      setSectionMeta(
        siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'audiences_preview')
      );
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (
    headerMeta?.isHidden ||
    headerMeta?.isDeleted ||
    (sectionMeta && (sectionMeta.isVisible === false || sectionMeta.isHidden || sectionMeta.isDeleted)) ||
    audiences.length === 0
  ) {
    return null;
  }

  const getAudienceIcon = (id: string, active: boolean) => {
    const cls = `w-5 h-5 transition-colors ${active ? 'text-[#3658B6]' : 'text-[#0D5A63]'}`;
    switch (id) {
      case 'health':
        return <Stethoscope className={cls} />;
      case 'law':
        return <Scale className={cls} />;
      case 'management':
        return <Briefcase className={cls} />;
      case 'investors':
        return <TrendingUp className={cls} />;
      case 'business':
        return <Building2 className={cls} />;
      case 'specialists':
      default:
        return <GraduationCap className={cls} />;
    }
  };

  const safeIndex = selectedIndex < audiences.length ? selectedIndex : 0;
  const activeAudience = audiences[safeIndex] || audiences[0];

  return (
    <section
      id="audiences-spotlight"
      className="py-20 md:py-28 bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/35 text-right"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#BAC3CE]/40 pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <span>{headerMeta?.kicker || 'شناخت جایگاه و هویت حرفه‌ای'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                {headerMeta?.kickerEn || 'Audience Architecture'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340]">
              {sectionMeta?.title || headerMeta?.title || 'گروه مهام برای چه کسانی است؟'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl text-justify text-justify-inter-word">
            {sectionMeta?.subtitle ||
              headerMeta?.subtitle ||
              'کاربر باید سریع جایگاه و شرایط خود را در گروه بین‌المللی مهام پیدا کند؛ ما به جای تحمیل خدمات، بستر را متناسب با هویت حرفه‌ای شما تنظیم می‌کنیم.'}
          </p>
        </div>

        {/* Interactive Split Spotlight: Index List (Right) + Deep Spotlight Card (Left) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Selector List */}
          <div className="lg:col-span-5 divide-y divide-[#BAC3CE]/40 border-y border-[#BAC3CE]/40 flex flex-col justify-between">
            {audiences.map((aud, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={aud.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full py-5 px-4 text-right transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer relative ${
                    isSelected
                      ? 'bg-white shadow-sm'
                      : 'hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-[#3658B6]/10' : 'bg-[#EEF1F3]'
                      }`}
                    >
                      {getAudienceIcon(aud.id, isSelected)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-sans font-bold text-slate-400">
                          ۰{idx + 1}
                        </span>
                        <h3
                          className={`text-base font-bold transition-colors truncate ${
                            isSelected ? 'text-[#0C2340]' : 'text-slate-700'
                          }`}
                        >
                          {aud.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                        {aud.decisionStage}
                      </p>
                    </div>
                  </div>

                  <ArrowLeft
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'text-[#3658B6] -translate-x-1 opacity-100'
                        : 'text-slate-400 opacity-50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Audience Spotlight Panel */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#081525] text-white rounded-3xl p-7 sm:p-10 shadow-2xl border border-white/10 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAudience.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9FC9E8] border-b border-white/10 pb-4">
                    <span className="font-semibold">{activeAudience.decisionStage}</span>
                    <span className="font-sans tracking-wider text-[11px] text-slate-400 uppercase">
                      {activeAudience.slug} Profile
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {activeAudience.heroHeadline}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                    {activeAudience.heroDescription || activeAudience.heroSubheadline}
                  </p>

                  {/* Typographic Target Personas (Zero-Pill Rule) */}
                  <div className="pt-2 space-y-2">
                    <span className="text-[11px] font-semibold text-[#9FC9E8] block">
                      جامعه مخاطب این مسیر:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {activeAudience.targetPersonas.join(' · ')}
                    </p>
                  </div>

                  {/* Key Challenge Highlight */}
                  {activeAudience.challenges[0] && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                      <span className="text-[11px] font-semibold text-[#6DA616] block">
                        مسئله محوری: {activeAudience.challenges[0].title}
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                        {activeAudience.challenges[0].description}
                      </p>
                    </div>
                  )}
                </div>

                {/* Action Row inside Spotlight */}
                <div className="pt-6 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/audiences/${activeAudience.slug}`)}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-md transition-colors cursor-pointer"
                  >
                    <span>{`بررسی فرصت‌های ${activeAudience.shortTitle || activeAudience.title}`}</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact#contact-form-section')}
                    className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#9FC9E8] hover:text-white transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{activeAudience.primaryCtaText || 'درخواست جلسه تخصصی'}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
