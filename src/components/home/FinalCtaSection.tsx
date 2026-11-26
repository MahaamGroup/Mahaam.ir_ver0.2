import React, { useEffect, useState } from 'react';
import { ArrowLeft, Compass, Shield } from 'lucide-react';
import { editorialMedia } from '../../content/editorialMedia';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

interface FinalCtaSectionProps {
  onNavigate: (path: string) => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onNavigate }) => {
  const [cta, setCta] = useState(() => siteCmsStore.getHomeModules().finalCta);

  useEffect(() => {
    const sync = () => setCta(siteCmsStore.getHomeModules().finalCta);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (cta?.isHidden || cta?.isDeleted) {
    return null;
  }

  return (
    <ParallaxImageBand
      imageSrc={cta.image || editorialMedia.ctaLounge.src}
      imageAlt={editorialMedia.ctaLounge.alt}
      scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
      className="text-white"
    >
      <div className="py-24 md:py-36 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
          <Compass className="w-4 h-4" />
          <span>{cta.kicker || 'شروع گفت‌وگو'}</span>
          <span aria-hidden="true" className="text-white/30">·</span>
          <span className="font-sans tracking-wider uppercase text-[11px] text-slate-300">
            {cta.kickerEn || 'Next Step'}
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
          {cta.title || 'فرصت‌های بین‌المللی خود را بررسی کنید'}
        </h2>

        <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">
          {cta.subtitle ||
            'بررسی فرصت‌ها با یک گفت‌وگوی تخصصی درباره شرایط، اهداف و ظرفیت‌های شما آغاز می‌شود.'}
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate(cta.primaryBtnUrl || '/contact#contact-form-section')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] active:scale-[0.98] rounded-xl shadow-xl shadow-[#3658B6]/25 transition-all duration-200 cursor-pointer"
          >
            <span>{cta.primaryBtnText || 'درخواست جلسه تخصصی'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(cta.secondaryBtnUrl || '/opportunities')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-all duration-200 cursor-pointer"
          >
            <span>{cta.secondaryBtnText || 'بررسی فرصت‌ها'}</span>
          </button>
        </div>

        <div className="pt-4 flex items-center justify-center gap-2 text-xs text-slate-300">
          <Shield className="w-4 h-4 text-[#6DA616]" />
          <span>{cta.securityNote || 'تمام درخواست‌ها و اطلاعات در چارچوب محرمانگی بررسی می‌شوند.'}</span>
        </div>
      </div>
    </ParallaxImageBand>
  );
};
