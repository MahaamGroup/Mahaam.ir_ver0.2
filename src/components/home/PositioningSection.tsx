import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { editorialMedia } from '../../content/editorialMedia';

interface PositioningSectionProps {
  onNavigate: (path: string) => void;
}

export const PositioningSection: React.FC<PositioningSectionProps> = ({ onNavigate }) => {
  const [section, setSection] = useState(() => siteCmsStore.getHomeModules().positioningSection);

  useEffect(() => {
    const sync = () => setSection(siteCmsStore.getHomeModules().positioningSection);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (!section || section.isHidden || section.isDeleted) {
    return null;
  }

  return (
    <section
      id="positioning-section"
      className="py-20 md:py-28 bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-right space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Compass className="w-4 h-4 text-[#3658B6]" />
              <span>{section.kicker || 'توسعه فرصت‌های بین‌المللی'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                {section.kickerEn || 'Global Positioning'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340] leading-[1.3] text-balance">
              {section.title}
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-[1.9] text-justify text-justify-inter-word">
              {section.subtitle}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate(section.ctaUrl || '/about')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#0C2340] bg-white hover:bg-[#0C2340] hover:text-white border border-[#BAC3CE] hover:border-[#0C2340] rounded-xl shadow-xs transition-all duration-200 cursor-pointer"
              >
                <span>{section.ctaText || 'آشنایی با گروه مهام'}</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Editorial Framed Architectural Accent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-white rounded-3xl p-3 border border-[#BAC3CE]/50 shadow-lg">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#081525] relative">
                <img
                  src={editorialMedia.approachAtrium.src}
                  alt={editorialMedia.approachAtrium.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081525]/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 text-right text-white">
                  <span className="text-[11px] font-semibold text-[#9FC9E8] block">
                    اروپا · ژاپن · کره جنوبی و بازارهای منتخب
                  </span>
                  <p className="text-xs sm:text-sm font-bold mt-0.5">
                    توسعه کسب‌وکار، برنامه‌های تخصصی و فرصت‌های اقتصادی
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
