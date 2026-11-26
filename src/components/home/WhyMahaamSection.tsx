import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Sliders, Users, ArrowLeft } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

interface WhyMahaamSectionProps {
  onNavigate: (path: string) => void;
}

export const WhyMahaamSection: React.FC<WhyMahaamSectionProps> = ({ onNavigate }) => {
  const [whyConfig, setWhyConfig] = useState(() => siteCmsStore.getHomeModules().whyMahaam);

  useEffect(() => {
    const sync = () => setWhyConfig(siteCmsStore.getHomeModules().whyMahaam);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const pillars = (whyConfig?.pillars || []).filter((p) => !p.isHidden && !p.isDeleted);

  if (whyConfig?.isHidden || whyConfig?.isDeleted || pillars.length === 0) {
    return null;
  }

  const getPillarIcon = (idx: number) => {
    switch (idx % 3) {
      case 0:
        return <Target className="w-5 h-5 text-[#3658B6]" />;
      case 1:
        return <Sliders className="w-5 h-5 text-[#0D5A63]" />;
      default:
        return <Users className="w-5 h-5 text-[#6DA616]" />;
    }
  };

  return (
    <section className="py-24 md:py-32 bg-white text-[#253244] border-b border-[#BAC3CE]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#BAC3CE]/50 text-right">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <span>{whyConfig.kicker || 'اعتماد و اصالت'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans tracking-wider uppercase text-[11px]">
                {whyConfig.kickerEn || 'Why Mahaam'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340] text-balance">
              {whyConfig.title || 'چرا گروه بین‌المللی مهام؟'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md text-justify text-justify-inter-word">
            {whyConfig.subtitle ||
              'اعتمادسازی از طریق شفافیت کامل، ساختار حقوقی روشن و رد الگوهای تجاری تهاجمی.'}
          </p>
        </div>

        {/* Architectural 3-Column Hairline Index */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#BAC3CE]/50 border-b border-[#BAC3CE]/50">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id || pillar.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group py-8 md:py-10 md:px-8 first:md:pr-0 last:md:pl-0 text-right flex flex-col justify-between space-y-8 transition-colors hover:bg-[#F8F6F1]/70"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-[#BAC3CE]/70 group-hover:text-[#3658B6] transition-colors tabular-nums">
                    {pillar.num}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF1F3] group-hover:bg-white border border-transparent group-hover:border-[#BAC3CE]/40 flex items-center justify-center transition-all">
                    {getPillarIcon(idx)}
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#BAC3CE]/40">
                <button
                  type="button"
                  onClick={() => onNavigate(pillar.linkUrl || '/about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C2340] group-hover:text-[#3658B6] transition-colors cursor-pointer"
                >
                  <span>{pillar.linkText || 'شناخت ساختار و ارزش‌های گروه مهام'}</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
