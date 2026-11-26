import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

interface ProblemSolutionSectionProps {
  onNavigate: (path: string) => void;
}

export const ProblemSolutionSection: React.FC<ProblemSolutionSectionProps> = ({ onNavigate }) => {
  const [sectionMeta, setSectionMeta] = useState(() =>
    siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'problem_solution')
  );
  const [homeModules, setHomeModules] = useState(() => siteCmsStore.getHomeModules());

  useEffect(() => {
    const sync = () => {
      setSectionMeta(
        siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'problem_solution')
      );
      setHomeModules(siteCmsStore.getHomeModules());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const meta = homeModules.problemMeta;
  const coreQuestions = (homeModules.problemQuestions || []).filter(
    (q) => !q.isHidden && !q.isDeleted
  );
  if (
    (sectionMeta && (sectionMeta.isVisible === false || sectionMeta.isHidden || sectionMeta.isDeleted)) ||
    coreQuestions.length === 0
  ) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 bg-[#EEF1F3] text-[#253244] border-b border-[#BAC3CE]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Right Sticky Column: Narrative Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 text-right">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <span>{meta?.kicker || 'مسئله بنیادین تصمیم'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                {meta?.kickerEn || 'Clarity First'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340] leading-snug">
              {sectionMeta?.title || 'مسئله‌ای که گروه مهام حل می‌کند'}
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed text-justify text-justify-inter-word">
              {sectionMeta?.subtitle ||
                'در بسیاری از تصمیم‌های مهم، مشکل اصلی کمبود اطلاعات نیست؛ بلکه نداشتن یک تصویر روشن از گزینه‌ها، شرایط و مسیر مناسب است.'}
            </p>

            <p className="text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {sectionMeta?.content ||
                'انبوه تبلیغات مهاجرتی، قوانین متغیر بین‌المللی و توصیه‌های تجربی دیگران معمولاً موجب سردرگمی می‌شود. گروه مهام کمک می‌کند این پرسش‌ها ساختارمند، علمی و با آرامش بررسی شوند.'}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate(meta?.ctaUrl || '/about')}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-semibold text-[#0C2340] bg-white hover:bg-[#0C2340] hover:text-white border border-[#BAC3CE] hover:border-[#0C2340] rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
              >
                <span>{meta?.ctaText || 'مطالعه نگرش و فلسفه گروه مهام'}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Left Column: Clean Hairline Architectural Rows */}
          <div className="lg:col-span-7 divide-y divide-[#BAC3CE]/55 border-y border-[#BAC3CE]/55">
            {coreQuestions.map((item, idx) => (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="py-7 sm:py-8 px-2 sm:px-4 text-right flex items-start gap-6 group hover:bg-white/45 transition-colors rounded-xl"
              >
                <span className="text-xl sm:text-2xl font-bold font-sans text-[#3658B6]/70 group-hover:text-[#3658B6] transition-colors shrink-0 tabular-nums pt-0.5">
                  {item.num}
                </span>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#0C2340] leading-snug">
                    {item.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {item.a}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
