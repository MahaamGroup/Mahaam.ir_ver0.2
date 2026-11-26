import React, { useEffect, useState } from 'react';
import { Eye, BarChart3, Compass, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

interface ApproachSectionProps {
  onNavigate: (path: string) => void;
}

export const ApproachSection: React.FC<ApproachSectionProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [sectionMeta, setSectionMeta] = useState(() =>
    siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'four_steps')
  );
  const [homeModules, setHomeModules] = useState(() => siteCmsStore.getHomeModules());

  useEffect(() => {
    const sync = () => {
      setSectionMeta(
        siteCmsStore.getPageContent('home').sections.find((s) => s.sectionKey === 'four_steps')
      );
      setHomeModules(siteCmsStore.getHomeModules());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const meta = homeModules.approachMeta;
  const steps = (homeModules.approachSteps || []).filter((s) => !s.isHidden && !s.isDeleted);

  if (
    (sectionMeta && (sectionMeta.isVisible === false || sectionMeta.isHidden || sectionMeta.isDeleted)) ||
    steps.length === 0
  ) {
    return null;
  }

  const getStepIcon = (idx: number) => {
    switch (idx % 4) {
      case 0:
        return <Eye className="w-4 h-4" />;
      case 1:
        return <BarChart3 className="w-4 h-4" />;
      case 2:
        return <Compass className="w-4 h-4" />;
      default:
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const safeStepIdx = activeStep < steps.length ? activeStep : 0;
  const currentStep = steps[safeStepIdx] || steps[0];

  return (
    <section className="py-20 md:py-28 bg-[#0C2340] text-white border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8 text-right">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
              <span>{meta?.kicker || 'متدولوژی ۴ مرحله‌ای'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-400">
                {meta?.kickerEn || 'Mahaam Method'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              {sectionMeta?.title || 'رویکرد گروه مهام؛ چهار گام تا تصمیم آگاهانه'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl text-justify text-justify-inter-word">
            {sectionMeta?.subtitle ||
              'تفاوت رویکرد گروه مهام در این است که هرگز پیش از شناخت و تحلیل عمیق، نسخه‌ای صادر نمی‌شود.'}
          </p>
        </div>

        {/* Interactive Step Tabs with Framer Motion layoutId */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {steps.map((step, idx) => {
            const isActive = safeStepIdx === idx;
            return (
              <button
                key={step.id || step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className="relative p-4 sm:p-5 rounded-2xl text-right transition-colors cursor-pointer border border-white/10 hover:border-white/25 overflow-hidden bg-white/[0.03]"
              >
                {isActive && (
                  <motion.div
                    layoutId="approach-active-step-bg"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 bg-white/10 border border-[#9FC9E8]/60 rounded-2xl pointer-events-none"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between mb-3">
                  <span
                    className={`text-sm font-bold font-sans tabular-nums ${
                      isActive ? 'text-[#9FC9E8]' : 'text-slate-400'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#3658B6] text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {getStepIcon(idx)}
                  </div>
                </div>

                <div className="relative z-10">
                  <span className="block text-sm font-bold text-white mb-0.5">
                    {step.title}
                  </span>
                  <span className="text-[11px] text-slate-300 block">{step.short}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Active Showcase Split with Bespoke Editorial Photograph */}
        <div className="bg-[#081525] rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Step Narrative Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 text-right flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id || currentStep.num}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold font-sans text-[#9FC9E8] tabular-nums">
                      {currentStep.num}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {currentStep.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                    {currentStep.desc}
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <span className="text-xs font-semibold text-[#9FC9E8] block pt-2">
                      محورهای اجرایی این مرحله:
                    </span>
                    {currentStep.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                        <span className="text-[#6DA616] font-bold shrink-0">·</span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-slate-400">
                  آماده‌اید ارزیابی شرایط خود را از گام اول آغاز کنید؟
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(meta?.ctaUrl || '/decision-engine')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{meta?.ctaText || 'شروع فرآیند شناخت من'}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Bespoke Architectural Photography Inset Column */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#0C2340] border-t lg:border-t-0 lg:border-r border-white/10 overflow-hidden">
              <img
                src={currentStep.image || editorialMedia.approachAtrium.src}
                alt={currentStep.title || editorialMedia.approachAtrium.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081525] via-[#081525]/35 to-transparent" />
              <div className="absolute bottom-5 right-5 left-5 p-4 rounded-2xl bg-[#081525]/85 backdrop-blur-md border border-white/10 text-right">
                <span className="text-[11px] font-semibold text-[#9FC9E8] block mb-1">
                  معماری تصمیم‌گیری گروه مهام
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {currentStep.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
