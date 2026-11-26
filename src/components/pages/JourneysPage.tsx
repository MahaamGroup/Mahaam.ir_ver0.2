import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { ArrowLeft, Compass, Globe2, Building, TrendingUp } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { JourneyItem } from '../../types';

interface JourneysPageProps {
  onNavigate: (path: string) => void;
}

export const JourneysPage: React.FC<JourneysPageProps> = ({ onNavigate }) => {
  const [journeys, setJourneys] = useState<JourneyItem[]>(() =>
    siteCmsStore.getActiveJourneys()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('journeys')
  );

  useEffect(() => {
    const sync = () => {
      setJourneys(siteCmsStore.getActiveJourneys());
      setPageMeta(siteCmsStore.getPageContent('journeys'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'مسیرهای بین‌المللی و چارچوب‌های اقدام',
    description:
      pageMeta.metaDescription ||
      '۴ مسیر هدایت‌شده برای ورود قانونمند و ساختاریافته به سیستم‌های بین‌المللی سلامت، رهبری، حقوق و مشارکت تجاری.',
    canonicalPath: '/journeys',
  });

  const getJourneyIcon = (slug: string) => {
    switch (slug) {
      case 'discovery':
        return <Compass className="w-6 h-6 text-[#3658B6]" />;
      case 'experience':
        return <Globe2 className="w-6 h-6 text-[#0D5A63]" />;
      case 'development':
        return <Building className="w-6 h-6 text-[#0C2340]" />;
      case 'growth':
      default:
        return <TrendingUp className="w-6 h-6 text-[#6DA616]" />;
    }
  };

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'مسیرهای بین‌المللی' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'نقشه جامع تصمیم‌گیری'}
          kickerEn={pageMeta.heroKickerEn || 'Journey Architecture'}
          title={pageMeta.heroTitle || 'مسیرهای ۴ گانه گروه بین‌المللی مهام'}
          subtitle={
            pageMeta.heroSubtitle ||
            'ما به جای ارائه منویی نامنسجم از خدمات پراکنده، شما را در یک پیوستار ساختاریافته از کشف تا رشد قرار می‌دهیم.'
          }
          description={pageMeta.heroDescription}
          imageSrc={pageMeta.heroImage || editorialMedia.proofColonnade.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.proofColonnade.alt}
        />
      )}

      {/* Journeys Grid */}
      <section className={`py-16 md:py-24 text-right ${!showHero ? 'pt-32' : ''}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {journeys.map((journey, idx) => (
              <motion.div
                key={journey.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/40 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] flex items-center justify-center group-hover:bg-[#9FC9E8]/20 transition-colors">
                      {getJourneyIcon(journey.slug)}
                    </div>
                    <span className="text-xs font-bold font-sans text-slate-400 tabular-nums">
                      مرحله ۰{idx + 1}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-[#0D5A63] block">
                    {journey.stageBadge}
                  </span>

                  <h2 className="text-xl font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                    {journey.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {journey.heroSubheadline}
                  </p>

                  <div className="pt-2 border-t border-[#EEF1F3]">
                    <span className="text-[11px] font-semibold text-slate-400 block mb-2">مراحل اصلی:</span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {journey.steps.map((s, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2">
                          <span className="text-[11px] font-sans font-bold text-[#3658B6] tabular-nums">
                            {s.stepNumber}
                          </span>
                          <span>{s.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EEF1F3] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/journeys/${journey.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] group-hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>بررسی جزئیات این مسیر</span>
                    <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="journeys" onNavigate={onNavigate} />

      {/* Parallax Assessment Trigger Banner */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white"
      >
        <div className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <h3 className="text-xl sm:text-2xl font-bold">
              می‌خواهید بدانید کدام سفر متناسب با شماست؟
            </h3>
            <p className="text-xs sm:text-sm text-slate-200">
              ابزار ارزیابی تصمیم گروه مهام شرایط شما را سنجیده و مسیر بهینه شروع را پیشنهاد می‌کند.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/decision-engine')}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shrink-0 transition-colors cursor-pointer shadow-lg"
          >
            <span>شروع ارزیابی مسیر من</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
