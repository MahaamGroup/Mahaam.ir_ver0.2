import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Building2, Globe2, Factory, Handshake } from 'lucide-react';
import { InternationalServiceItem } from '../../content/internationalServices';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';

interface InternationalServicesPageProps {
  onNavigate: (path: string) => void;
}

export const InternationalServicesPage: React.FC<InternationalServicesPageProps> = ({
  onNavigate,
}) => {
  const [services, setServices] = useState<InternationalServiceItem[]>(() =>
    siteCmsStore.getActiveInternationalServices()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('international-services')
  );

  useEffect(() => {
    const sync = () => {
      setServices(siteCmsStore.getActiveInternationalServices());
      setPageMeta(siteCmsStore.getPageContent('international-services'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title:
      pageMeta.pageTitle ||
      'خدمات تخصصی حوزه بین‌الملل | سرمایه‌گذاری، نمایشگاه‌ها، بازدیدهای صنعتی و B2B',
    description:
      pageMeta.metaDescription ||
      'سرمایه‌گذاری و خرید بیزینس بین‌المللی، حضور در نمایشگاه‌های مطرح دنیا، بازدید حرفه‌ای از صنایع پیشرفته و برنامه‌ریزی نشست‌های B2B و قراردادهای بین‌المللی.',
    canonicalPath: '/international-services',
  });

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'intl-investment':
        return <Building2 className="w-5 h-5 text-[#3658B6]" />;
      case 'intl-exhibitions':
        return <Globe2 className="w-5 h-5 text-[#0D5A63]" />;
      case 'intl-visits':
        return <Factory className="w-5 h-5 text-[#3658B6]" />;
      case 'intl-b2b':
      default:
        return <Handshake className="w-5 h-5 text-[#6DA616]" />;
    }
  };

  const scrollToService = (slug: string) => {
    const el = document.getElementById(slug);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'خدمات بین‌الملل' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'خدمات تخصصی تجارت، سرمایه‌گذاری و اعزام هیأت'}
          kickerEn={pageMeta.heroKickerEn || 'International Services'}
          title={
            pageMeta.heroTitle ||
            'توسعه کسب‌وکار فرامرزی، حضور در اکسپوها و نشست‌های تجاری بین‌المللی'
          }
          subtitle={
            pageMeta.heroSubtitle ||
            'گروه بین‌المللی مهام با اتکا به بیش از ۲۵ سال سابقه اجرایی و مجوزهای رسمی سازمان توسعه تجارت و وزارت امور خارجه، چهار خدمت کلیدی را برای مدیران، سرمایه‌گذاران و متخصصان کشور راهبری می‌نماید.'
          }
          description={pageMeta.heroDescription}
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
        >
          {services.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-2.5">
              {services.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => scrollToService(srv.slug)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white backdrop-blur-sm transition-colors cursor-pointer"
                >
                  <span>
                    {srv.number} · {srv.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          )}
        </EditorialPageHero>
      )}

      <div className={`divide-y divide-[#BAC3CE]/50 ${!showHero ? 'pt-28' : ''}`}>
        {services.map((service, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-32 py-16 md:py-24 ${
                isEven ? 'bg-white' : 'bg-[#F8F6F1]'
              } text-right`}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Narrative Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55 }}
                    className={`lg:col-span-7 space-y-6 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#EEF1F3] border border-[#BAC3CE]/40 flex items-center justify-center shrink-0">
                        {getServiceIcon(service.id)}
                      </div>
                      <div>
                        <span className="text-[11px] font-sans uppercase tracking-wider text-[#0D5A63] font-semibold block">
                          {service.number} · {service.englishKicker}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340] leading-snug">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-[1.9] text-justify text-justify-inter-word">
                      {service.description}
                    </p>

                    <div className="bg-[#EEF1F3]/75 rounded-2xl p-6 border border-[#BAC3CE]/40 space-y-3">
                      <span className="text-xs font-bold text-[#0C2340] block">
                        محورهای کلیدی اجرا و همراهی گروه مهام:
                      </span>
                      <div className="space-y-2.5">
                        {service.highlights.map((h, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#6DA616] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-slate-500">
                        مخاطب ویژه: <span className="font-semibold text-[#0C2340]">{service.targetAudience}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate('/decision-engine')}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>

                  {/* Editorial Visual Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, delay: 0.08 }}
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="bg-white rounded-3xl p-3 border border-[#BAC3CE]/50 shadow-lg space-y-3">
                      <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#081525] relative">
                        <img
                          src={service.image}
                          alt={service.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081525]/55 via-transparent to-transparent" />
                        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#081525]/85 backdrop-blur-sm text-xs font-bold text-[#9FC9E8] tabular-nums">
                          {service.number}
                        </span>
                      </div>
                      <div className="px-2 pb-2 text-xs text-slate-600 leading-relaxed">
                        {service.summary}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <DynamicCmsSectionsRenderer slug="international-services" onNavigate={onNavigate} />

      {/* Bottom Parallax CTA */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/82 to-[#081525]/75"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-balance">
            برای طراحی برنامه اعزام، سرمایه‌گذاری یا نشست B2B مجموعه خود آماده‌اید؟
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            کارشناسان ارشد حقوقی و بازرگانی گروه بین‌المللی مهام پس از بررسی نیازهای واقعی شما، سناریوی عملیاتی متناسب با کشور و صنعت هدف را تدوین می‌نمایند.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/decision-engine')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>شروع ارزیابی اختصاصی شرایط</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-xl transition-colors cursor-pointer"
            >
              <span>ارتباط مستقیم با دبیرخانه بین‌الملل</span>
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
