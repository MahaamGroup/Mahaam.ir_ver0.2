import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Quote } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsCeoMessageConfig } from '../../lib/siteCmsStore';

interface CeoMessageSectionProps {
  onNavigate?: (path: string) => void;
  variant?: 'ivory' | 'white';
  context?: 'home' | 'about';
}

export const CeoMessageSection: React.FC<CeoMessageSectionProps> = ({
  onNavigate,
  variant = 'ivory',
  context = 'about',
}) => {
  const [ceo, setCeo] = useState<CmsCeoMessageConfig>(() => siteCmsStore.getCeoMessage());
  const [ceoHomeHidden, setCeoHomeHidden] = useState<boolean>(
    () => siteCmsStore.getHomeModules().ceoHomeHidden !== false
  );

  useEffect(() => {
    const sync = () => {
      setCeo(siteCmsStore.getCeoMessage());
      setCeoHomeHidden(siteCmsStore.getHomeModules().ceoHomeHidden !== false);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (ceo.isHidden || ceo.isDeleted || (context === 'home' && ceoHomeHidden)) {
    return null;
  }

  const bgClass = variant === 'white' ? 'bg-white' : 'bg-[#F8F6F1]';

  return (
    <section
      id="ceo-message"
      className={`scroll-mt-32 py-24 md:py-32 ${bgClass} text-[#253244] border-b border-[#BAC3CE]/50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Frame Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-3xl p-3 sm:p-4 border border-[#BAC3CE]/50 shadow-xl space-y-3">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#081525] relative">
                <img
                  src={ceo.image || '/mahaam-assets/ceo-farshad-zamanpour.jpg'}
                  alt={`${ceo.name} — مدیرعامل گروه بین‌المللی مهام`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081525]/35 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="bg-[#081525] text-white rounded-2xl p-5 text-right space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {ceo.name}
                  </h3>
                  <span className="text-[11px] font-sans tracking-wider text-[#9FC9E8] uppercase">
                    {ceo.englishBadge || 'Managing Director'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {ceo.roleTitle}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Narrative Message Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-right space-y-6"
          >
            <div className="space-y-3 border-b border-[#BAC3CE]/50 pb-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Quote className="w-4 h-4 text-[#3658B6]" />
                <span>{ceo.kicker || 'پیام مدیرعامل'}</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                  {ceo.kickerEn || 'Leadership Perspective'}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340] leading-[1.3] text-balance">
                {ceo.headline}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-[1.95] text-justify text-justify-inter-word">
              {(ceo.paragraphs || []).map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-[#BAC3CE]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#0C2340]">
                  {ceo.signatureName || 'فرشاد زمان‌پور'}
                </div>
                <div className="text-xs text-slate-500">
                  {ceo.signatureRole || 'مدیرعامل گروه بین‌المللی مهام'}
                </div>
              </div>

              {onNavigate && ceo.ctaText && (
                <button
                  type="button"
                  onClick={() => onNavigate(ceo.ctaUrl || '/about')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0C2340] bg-white hover:bg-[#0C2340] hover:text-white border border-[#BAC3CE] hover:border-[#0C2340] rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <span>{ceo.ctaText}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
