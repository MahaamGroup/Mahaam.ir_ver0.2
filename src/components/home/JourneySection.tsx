import React, { useEffect, useState } from 'react';
import { ArrowLeft, Compass, Globe2, Building, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { JourneyItem } from '../../types';

interface JourneySectionProps {
  onNavigate: (path: string) => void;
}

export const JourneySection: React.FC<JourneySectionProps> = ({ onNavigate }) => {
  const [journeys, setJourneys] = useState<JourneyItem[]>(() => siteCmsStore.getActiveJourneys());
  const [headerMeta, setHeaderMeta] = useState(() => siteCmsStore.getHomeModules().journeyHeader);

  useEffect(() => {
    const sync = () => {
      setJourneys(siteCmsStore.getActiveJourneys());
      setHeaderMeta(siteCmsStore.getHomeModules().journeyHeader);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (headerMeta?.isHidden || headerMeta?.isDeleted || journeys.length === 0) {
    return null;
  }

  const getJourneyIcon = (slug: string) => {
    switch (slug) {
      case 'discovery':
        return <Compass className="w-5 h-5 text-[#3658B6]" />;
      case 'experience':
        return <Globe2 className="w-5 h-5 text-[#0D5A63]" />;
      case 'development':
        return <Building className="w-5 h-5 text-[#0C2340]" />;
      case 'growth':
      default:
        return <TrendingUp className="w-5 h-5 text-[#6DA616]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#BAC3CE]/40 pb-8 text-right">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <span>{headerMeta?.kicker || 'مسیرهای راهبردی ۴ گانه'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                {headerMeta?.kickerEn || 'Journey Pathway'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340]">
              {headerMeta?.title || 'مسیر شما از کجا شروع می‌شود؟'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl text-justify text-justify-inter-word">
            {headerMeta?.subtitle ||
              'به جای گم شدن در فهرست‌های طویل خدمات پراکنده، در یکی از ۴ مسیر ساختاریافته از کشف اولیه تا استقرار و رشد بین‌المللی گام بردارید.'}
          </p>
        </div>

        {/* Progressive Hairline Architectural Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#BAC3CE]/50 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#BAC3CE]/50">
          {journeys.map((journey, idx) => (
            <motion.div
              key={journey.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onNavigate(`/journeys/${journey.slug}`)}
              className="p-7 sm:p-8 flex flex-col justify-between text-right group cursor-pointer hover:bg-white transition-colors duration-300"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#BAC3CE]/40 flex items-center justify-center group-hover:border-[#3658B6]/50 transition-colors">
                    {getJourneyIcon(journey.slug)}
                  </div>
                  <span className="text-sm font-bold font-sans text-slate-400 group-hover:text-[#3658B6] transition-colors tabular-nums">
                    ۰{idx + 1}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] text-[#0D5A63] font-semibold block">
                    {journey.stageBadge.split(':')[0]}
                  </span>
                  <h3 className="text-lg font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors leading-snug">
                    {journey.shortTitle}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {journey.heroSubheadline}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-[#BAC3CE]/30 flex items-center justify-between text-xs font-semibold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                <span>
                  {journey.primaryCtaText
                    .replace('آغاز ', '')
                    .replace('درخواست ', '')
                    .replace('بررسی ', '')}
                </span>
                <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Explorer Action */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('/journeys')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3658B6] hover:text-[#2B4696] transition-colors cursor-pointer"
          >
            <span>{headerMeta?.bottomLinkText || 'مشاهده نقشه جامع و مقایسه تفصیلی همه مسیرها'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
