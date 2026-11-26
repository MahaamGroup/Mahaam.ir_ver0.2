import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, TrendingUp, Globe2, Layers } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

interface OpportunityAreasSectionProps {
  onNavigate: (path: string) => void;
}

export const OpportunityAreasSection: React.FC<OpportunityAreasSectionProps> = ({ onNavigate }) => {
  const [headerMeta, setHeaderMeta] = useState(
    () => siteCmsStore.getHomeModules().opportunityAreasHeader
  );

  useEffect(() => {
    const sync = () => setHeaderMeta(siteCmsStore.getHomeModules().opportunityAreasHeader);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const cards = (headerMeta?.cards || []).filter((c) => !c.isHidden && !c.isDeleted);

  if (!headerMeta || headerMeta.isHidden || headerMeta.isDeleted || cards.length === 0) {
    return null;
  }

  const getIcon = (idx: number) => {
    switch (idx % 4) {
      case 0:
        return <Briefcase className="w-5 h-5 text-[#3658B6]" />;
      case 1:
        return <TrendingUp className="w-5 h-5 text-[#6DA616]" />;
      case 2:
        return <Globe2 className="w-5 h-5 text-[#0D5A63]" />;
      default:
        return <Layers className="w-5 h-5 text-[#3658B6]" />;
    }
  };

  return (
    <section
      id="opportunity-areas"
      className="py-20 md:py-28 bg-white text-[#253244] border-b border-[#BAC3CE]/45 text-right"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#BAC3CE]/45 pb-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <span>{headerMeta.kicker || 'حوزه‌های فرصت'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                {headerMeta.kickerEn || 'Opportunity Areas'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340]">
              {headerMeta.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md text-justify text-justify-inter-word">
            {headerMeta.subtitle}
          </p>
        </div>

        {/* 4 Opportunity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onNavigate(card.href)}
              className="group bg-[#F8F6F1]/70 hover:bg-white border border-[#BAC3CE]/50 hover:border-[#3658B6]/60 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-all duration-300 shadow-xs hover:shadow-xl cursor-pointer"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#BAC3CE]/70 group-hover:text-[#3658B6] transition-colors tabular-nums">
                    ۰{idx + 1}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#BAC3CE]/40 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    {getIcon(idx)}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {card.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#BAC3CE]/40 flex items-center justify-between text-xs font-semibold text-[#0C2340] group-hover:text-[#3658B6]">
                <span>{card.linkText || 'مشاهده مسیر'}</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
