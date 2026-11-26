import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe2, CheckCircle2, Compass } from 'lucide-react';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { editorialMedia } from '../../content/editorialMedia';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { TargetMarketsContent } from '../../content/targetMarkets';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface TargetMarketsPageProps {
  onNavigate: (path: string) => void;
}

export const TargetMarketsPage: React.FC<TargetMarketsPageProps> = ({ onNavigate }) => {
  const [content, setContent] = useState<TargetMarketsContent>(() =>
    siteCmsStore.getTargetMarketsContent()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('target-markets')
  );

  useEffect(() => {
    const sync = () => {
      setContent(siteCmsStore.getTargetMarketsContent());
      setPageMeta(siteCmsStore.getPageContent('target-markets'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || content.hero.title,
    description: pageMeta.metaDescription || content.hero.subtitle,
    canonicalPath: '/target-markets',
  });

  const activeRegions = (content.regions || []).filter((r) => !r.isHidden && !r.isDeleted);
  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'بازارهای هدف' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || content.hero.kicker}
          kickerEn={pageMeta.heroKickerEn || content.hero.kickerEn}
          title={pageMeta.heroTitle || content.hero.title}
          subtitle={pageMeta.heroSubtitle || content.hero.subtitle}
          imageSrc={pageMeta.heroImage || editorialMedia.heroPavilion.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.heroPavilion.alt}
        />
      )}

      <section
        className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16'} border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Compass className="w-4 h-4" />
              <span>{content.intro.kicker}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">{content.intro.title}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {content.intro.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeRegions.map((reg, idx) => (
              <motion.div
                key={reg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/45 shadow-sm space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#EEF1F3] flex items-center justify-center">
                    <Globe2 className="w-6 h-6 text-[#3658B6]" />
                  </div>
                  <span className="text-xs font-semibold text-[#0D5A63]">{reg.subtitle}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0C2340]">{reg.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {reg.description}
                </p>

                <div className="pt-4 border-t border-[#EEF1F3] space-y-2.5">
                  <span className="text-xs font-bold text-[#0C2340] block">محورهای تمرکز در این بازار:</span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {reg.focusAreas.map((fa, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#6DA616] shrink-0" />
                        <span>{fa}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-[#081525] text-white rounded-3xl p-8 sm:p-12 space-y-3">
            <span className="text-xs font-semibold text-[#9FC9E8] block">
              {content.selectionApproach.kicker}
            </span>
            <h2 className="text-2xl font-bold">{content.selectionApproach.title}</h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed text-justify text-justify-inter-word">
              {content.selectionApproach.description}
            </p>
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="target-markets" onNavigate={onNavigate} />

      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">{content.finalCta.headline}</h2>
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
