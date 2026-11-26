import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Network, Globe2, Building2, GraduationCap, Handshake, Users } from 'lucide-react';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { editorialMedia } from '../../content/editorialMedia';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { InternationalNetworkContent } from '../../content/internationalNetwork';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface InternationalNetworkPageProps {
  onNavigate: (path: string) => void;
}

export const InternationalNetworkPage: React.FC<InternationalNetworkPageProps> = ({
  onNavigate,
}) => {
  const [content, setContent] = useState<InternationalNetworkContent>(() =>
    siteCmsStore.getInternationalNetworkContent()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('network')
  );

  useEffect(() => {
    const sync = () => {
      setContent(siteCmsStore.getInternationalNetworkContent());
      setPageMeta(siteCmsStore.getPageContent('network'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || content.hero.title,
    description: pageMeta.metaDescription || content.hero.subtitle,
    canonicalPath: '/network',
  });

  const activeAreas = (content.connectionAreas || []).filter((a) => !a.isHidden && !a.isDeleted);
  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  const getIcon = (idx: number) => {
    switch (idx % 4) {
      case 0:
        return <Users className="w-6 h-6 text-[#3658B6]" />;
      case 1:
        return <Building2 className="w-6 h-6 text-[#0D5A63]" />;
      case 2:
        return <GraduationCap className="w-6 h-6 text-[#6DA616]" />;
      default:
        return <Handshake className="w-6 h-6 text-[#3658B6]" />;
    }
  };

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'شبکه بین‌المللی مهام' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || content.hero.kicker}
          kickerEn={pageMeta.heroKickerEn || content.hero.kickerEn}
          title={pageMeta.heroTitle || content.hero.title}
          subtitle={pageMeta.heroSubtitle || content.hero.subtitle}
          imageSrc={pageMeta.heroImage || editorialMedia.proofColonnade.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.proofColonnade.alt}
        >
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{pageMeta.heroButtonPrimaryText || content.hero.ctaText}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </EditorialPageHero>
      )}

      {/* Infrastructure */}
      <section
        className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16'} border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Network className="w-4 h-4" />
              <span>{content.infrastructureSection.kicker}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {content.infrastructureSection.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {content.infrastructureSection.description}
            </p>
          </div>

          {/* 4 Connection Areas */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0C2340]">{content.connectionAreasTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeAreas.map((area, idx) => (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-white rounded-2xl p-7 border border-[#BAC3CE]/45 shadow-sm space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EEF1F3] flex items-center justify-center">
                    {getIcon(idx)}
                  </div>
                  <h3 className="text-lg font-bold text-[#0C2340]">{area.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Markets & Conversion */}
      <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-[#F8F6F1] rounded-3xl p-8 border border-[#BAC3CE]/45 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Globe2 className="w-4 h-4" />
              <span>{content.marketsSection.kicker}</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0C2340]">{content.marketsSection.title}</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {content.marketsSection.description}
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {content.marketsSection.markets.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl px-4 py-3 border border-[#BAC3CE]/40 text-xs sm:text-sm font-bold text-[#0C2340]"
                >
                  {m}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#081525] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <span className="text-xs font-semibold text-[#9FC9E8] block">
                {content.conversionSection.kicker}
              </span>
              <h2 className="text-2xl font-bold">{content.conversionSection.title}</h2>
              <p className="text-sm text-slate-200 leading-relaxed text-justify text-justify-inter-word">
                {content.conversionSection.description}
              </p>
            </div>
            <div className="pt-4 border-t border-white/15">
              <button
                type="button"
                onClick={() => onNavigate('/target-markets')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8] hover:text-white cursor-pointer"
              >
                <span>آشنایی با بازارهای منتخب اروپا و شرق آسیا</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="network" onNavigate={onNavigate} />

      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">{content.finalCta.headline}</h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            برای بررسی ارتباطات و ظرفیت‌های مرتبط با حوزه فعالیت شما، جلسه تخصصی درخواست دهید.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{content.finalCta.buttonText}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
