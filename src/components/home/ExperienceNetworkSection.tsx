import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Network, Compass } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { editorialMedia } from '../../content/editorialMedia';

interface ExperienceNetworkSectionProps {
  onNavigate: (path: string) => void;
}

export const ExperienceNetworkSection: React.FC<ExperienceNetworkSectionProps> = ({
  onNavigate,
}) => {
  const [section, setSection] = useState(
    () => siteCmsStore.getHomeModules().experienceNetworkSection
  );

  useEffect(() => {
    const sync = () => setSection(siteCmsStore.getHomeModules().experienceNetworkSection);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const columns = (section?.columns || []).filter((c) => !c.isHidden && !c.isDeleted);

  if (!section || section.isHidden || section.isDeleted || columns.length === 0) {
    return null;
  }

  const getColIcon = (idx: number) => {
    switch (idx % 3) {
      case 0:
        return <Globe className="w-5 h-5 text-[#9FC9E8]" />;
      case 1:
        return <Network className="w-5 h-5 text-[#6DA616]" />;
      default:
        return <Compass className="w-5 h-5 text-[#9FC9E8]" />;
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#081525] text-white overflow-hidden">
      {/* Subtle architectural backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-20" aria-hidden="true">
        <img
          src={editorialMedia.proofColonnade.src}
          alt={editorialMedia.proofColonnade.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#081525] via-[#0C2340]/88 to-[#081525]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 text-right">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
              <span>{section.kicker || 'زیرساخت و اعتبار اجرایی'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-400">
                {section.kickerEn || 'Experience & Network'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              {section.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md text-justify text-justify-inter-word">
            {section.subtitle}
          </p>
        </div>

        {/* 3 Columns Structural Band */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/15 border-b border-white/15">
          {columns.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="py-8 md:py-10 md:px-8 first:md:pr-0 last:md:pl-0 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#9FC9E8]/50 tabular-nums">
                  {col.num || `۰${idx + 1}`}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                  {getColIcon(idx)}
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white">{col.title}</h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {col.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate(section.primaryLinkUrl || '/network')}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-all cursor-pointer"
          >
            <span>{section.primaryLinkText || 'مشاهده شبکه بین‌المللی'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(section.secondaryLinkUrl || '/experiences')}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all cursor-pointer"
          >
            <span>{section.secondaryLinkText || 'مشاهده تجربه‌ها'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
