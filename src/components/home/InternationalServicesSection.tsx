import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, Globe2, Factory, Handshake } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { InternationalServiceItem } from '../../content/internationalServices';

interface InternationalServicesSectionProps {
  onNavigate: (path: string) => void;
}

export const InternationalServicesSection: React.FC<InternationalServicesSectionProps> = ({
  onNavigate,
}) => {
  const [services, setServices] = useState<InternationalServiceItem[]>(() =>
    siteCmsStore.getActiveInternationalServices()
  );
  const [headerMeta, setHeaderMeta] = useState(() =>
    siteCmsStore.getHomeModules().intlServicesHeader
  );

  useEffect(() => {
    const sync = () => {
      setServices(siteCmsStore.getActiveInternationalServices());
      setHeaderMeta(siteCmsStore.getHomeModules().intlServicesHeader);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (headerMeta?.isHidden || headerMeta?.isDeleted || services.length === 0) {
    return null;
  }

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'intl-investment':
        return <Building2 className="w-5 h-5 text-[#9FC9E8]" />;
      case 'intl-exhibitions':
        return <Globe2 className="w-5 h-5 text-[#6DA616]" />;
      case 'intl-visits':
        return <Factory className="w-5 h-5 text-[#9FC9E8]" />;
      case 'intl-b2b':
      default:
        return <Handshake className="w-5 h-5 text-[#6DA616]" />;
    }
  };

  return (
    <section
      id="international-services-overview"
      className="py-24 md:py-32 bg-[#081525] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8 text-right">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
              <span>{headerMeta?.kicker || 'خدمات تخصصی حوزه بین‌الملل'}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="font-sans uppercase tracking-wider text-[11px] text-slate-400">
                {headerMeta?.kickerEn || 'Global Business & Delegations'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              {headerMeta?.title || '۴ محور تخصصی دیگر برای توسعه تجارت، سرمایه‌گذاری و حضور جهانی'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl text-justify text-justify-inter-word">
            {headerMeta?.subtitle ||
              'علاوه بر مسیرهای ۴گانه استقرار و توسعه حرفه‌ای، گروه بین‌المللی مهام در چهار حوزه اجرایی زیر مستقیماً در کنار مدیران، سرمایه‌گذاران و صاحبان صنایع کشور حضور دارد.'}
          </p>
        </div>

        {/* 2x2 Architectural Hairline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/15 rounded-3xl overflow-hidden bg-[#0C2340]/45">
          {services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 sm:p-10 border-white/10 border-b lg:odd:border-l lg:[&:nth-child(n+3)]:border-b-0 flex flex-col justify-between space-y-7 text-right hover:bg-white/[0.04] transition-colors group"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                      {getServiceIcon(service.id)}
                    </div>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-slate-400">
                      {service.englishKicker}
                    </span>
                  </div>
                  <span className="text-2xl font-bold font-sans text-white/25 group-hover:text-[#9FC9E8] transition-colors tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-[#9FC9E8] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                  {service.description}
                </p>

                <div className="pt-3 border-t border-white/10 space-y-2">
                  {service.highlights.map((item, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed"
                    >
                      <span className="text-[#6DA616] font-bold shrink-0">·</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  مخاطب هدف: {service.targetAudience}
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate(`/international-services#${service.slug}`)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8] hover:text-white transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
                >
                  <span>مشاهده جزئیات این خدمت</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Section Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/international-services')}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{headerMeta?.primaryCtaText || 'بررسی جامع خدمات حوزه بین‌الملل گروه مهام'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/decision-engine')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-slate-200 hover:text-white border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{headerMeta?.secondaryCtaText || 'درخواست جلسه ارزیابی و تنظیم B2B'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
