import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Stethoscope,
  Scale,
  Factory,
  CalendarDays,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { editorialMedia } from '../../content/editorialMedia';
import { specializedProgramsOverviewData } from '../../content/specializedPrograms';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { SpecializedProgramItem } from '../../types';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface SpecializedProgramsPageProps {
  onNavigate: (path: string) => void;
  slug?: string;
}

export const SpecializedProgramsPage: React.FC<SpecializedProgramsPageProps> = ({
  onNavigate,
  slug,
}) => {
  const [programs, setPrograms] = useState<SpecializedProgramItem[]>(() =>
    siteCmsStore.getActiveSpecializedPrograms()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('programs')
  );

  useEffect(() => {
    const sync = () => {
      setPrograms(siteCmsStore.getActiveSpecializedPrograms());
      setPageMeta(siteCmsStore.getPageContent('programs'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const selectedProgram = slug
    ? programs.find((p) => p.slug === slug) ||
      siteCmsStore.getSpecializedPrograms().find((p) => p.slug === slug)
    : undefined;

  useDocumentMeta({
    title: selectedProgram
      ? `${selectedProgram.title} | حوزه‌های تخصصی مهام`
      : pageMeta.pageTitle || specializedProgramsOverviewData.hero.title,
    description: selectedProgram
      ? selectedProgram.heroSubheadline
      : pageMeta.metaDescription || specializedProgramsOverviewData.hero.subtitle,
    canonicalPath: selectedProgram ? `/programs/${selectedProgram.slug}` : '/programs',
  });

  const getProgramIcon = (progSlug: string) => {
    switch (progSlug) {
      case 'healthcare':
        return <Stethoscope className="w-6 h-6 text-[#3658B6]" />;
      case 'legal':
        return <Scale className="w-6 h-6 text-[#0D5A63]" />;
      case 'management-industry':
        return <Factory className="w-6 h-6 text-[#6DA616]" />;
      case 'business-exhibitions':
      default:
        return <CalendarDays className="w-6 h-6 text-[#3658B6]" />;
    }
  };

  if (selectedProgram) {
    return (
      <div className="bg-[#F8F6F1] min-h-screen">
        <EditorialPageHero
          breadcrumbs={[
            { label: 'حوزه‌های تخصصی', path: '/programs' },
            { label: selectedProgram.shortTitle || selectedProgram.title },
          ]}
          onNavigate={onNavigate}
          kicker="برنامه‌های تخصصی بین‌المللی"
          kickerEn={selectedProgram.shortTitle}
          title={selectedProgram.heroHeadline}
          subtitle={selectedProgram.heroSubheadline}
          imageSrc={editorialMedia.approachAtrium.src}
          imageAlt={editorialMedia.approachAtrium.alt}
        >
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{selectedProgram.finalCtaButtonText || 'درخواست اطلاعات برنامه‌ها'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/programs')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-colors cursor-pointer"
            >
              <span>همه حوزه‌های تخصصی</span>
            </button>
          </div>
        </EditorialPageHero>

        {/* Context Section */}
        <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
              <span className="text-xs font-semibold text-[#0D5A63] block">
                {selectedProgram.contextKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {selectedProgram.contextTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                {selectedProgram.contextDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Axes Section */}
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Compass className="w-4 h-4" />
                <span>محورهای اجرایی برنامه</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {selectedProgram.axesTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedProgram.axes.map((axis, idx) => (
                <motion.div
                  key={axis.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-[#F8F6F1]/70 rounded-2xl p-6 sm:p-7 border border-[#BAC3CE]/45 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5 text-base font-bold text-[#0C2340]">
                    <CheckCircle2 className="w-5 h-5 text-[#6DA616] shrink-0" />
                    <h3>{axis.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pr-7 text-justify text-justify-inter-word">
                    {axis.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <DynamicCmsSectionsRenderer slug="programs" onNavigate={onNavigate} />

        <ParallaxImageBand
          imageSrc={editorialMedia.ctaLounge.src}
          imageAlt={editorialMedia.ctaLounge.alt}
          scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
          className="text-white text-center"
        >
          <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold">{selectedProgram.finalCtaHeadline}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              برای دریافت اطلاعات زمان‌بندی، ساختار برنامه و هماهنگی حضور، با ما ارتباط بگیرید.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact#contact-form-section')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
              >
                <span>{selectedProgram.finalCtaButtonText || 'درخواست اطلاعات برنامه‌ها'}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ParallaxImageBand>
      </div>
    );
  }

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'حوزه‌های تخصصی' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || specializedProgramsOverviewData.hero.kicker}
          kickerEn={pageMeta.heroKickerEn || specializedProgramsOverviewData.hero.kickerEn}
          title={pageMeta.heroTitle || specializedProgramsOverviewData.hero.title}
          subtitle={pageMeta.heroSubtitle || specializedProgramsOverviewData.hero.subtitle}
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
        />
      )}

      {/* Context Narrative */}
      <section
        className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16'} border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <span className="text-xs font-semibold text-[#0D5A63] block">
              {specializedProgramsOverviewData.context.kicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {specializedProgramsOverviewData.context.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {specializedProgramsOverviewData.context.description}
            </p>
          </div>

          {/* Programs Grid */}
          <div id="programs-grid" className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {programs.map((prog, idx) => (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/45 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] flex items-center justify-center group-hover:bg-[#9FC9E8]/20 transition-colors">
                      {getProgramIcon(prog.slug)}
                    </div>
                    <span className="text-xs font-semibold text-[#0D5A63]">{prog.shortTitle}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                    {prog.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {prog.heroSubheadline}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#EEF1F3] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/programs/${prog.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>{prog.heroCtaText || 'مشاهده جزئیات برنامه'}</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mahaam Approach to Programs */}
          <div className="bg-[#081525] text-white rounded-3xl p-8 sm:p-12 space-y-4">
            <span className="text-xs font-semibold text-[#9FC9E8] block">
              {specializedProgramsOverviewData.approach.kicker}
            </span>
            <h2 className="text-2xl font-bold">{specializedProgramsOverviewData.approach.title}</h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed text-justify text-justify-inter-word">
              {specializedProgramsOverviewData.approach.description}
            </p>
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="programs" onNavigate={onNavigate} />

      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            {specializedProgramsOverviewData.finalCta.headline}
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            {specializedProgramsOverviewData.finalCta.description}
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{specializedProgramsOverviewData.finalCta.buttonText}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
