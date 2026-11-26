import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsCredibilityConfig,
  CmsPageContent,
} from '../../lib/siteCmsStore';
import { ExperienceStory } from '../../types';
import { experiencesOverviewData } from '../../content/experiences';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DocumentLightboxModal, LightboxItem } from '../trust/DocumentLightboxModal';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { Quote, Stethoscope, Camera, ZoomIn, ArrowLeft, Globe2 } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface ExperiencesPageProps {
  onNavigate: (path: string) => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({ onNavigate }) => {
  const [experiences, setExperiences] = useState<ExperienceStory[]>(() =>
    siteCmsStore.getActiveExperiences()
  );
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getActiveCredibility()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('experiences')
  );
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      setExperiences(siteCmsStore.getActiveExperiences());
      setCredibility(siteCmsStore.getActiveCredibility());
      setPageMeta(siteCmsStore.getPageContent('experiences'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'تجربه‌های واقعی و مطالعات موردی',
    description:
      pageMeta.metaDescription ||
      'روایت‌های مستند از پزشکان، مدیران ارشد و حقوق‌دانانی که مسیر تطبیق بین‌المللی خود را با گروه بین‌المللی مهام پیموده‌اند.',
    canonicalPath: '/experiences',
  });

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  const openCongressLightbox = (idx: number) => {
    setLightboxItems(
      credibility.scientificEvents.map((c) => ({
        id: c.id,
        title: `${c.edition} ${c.title}`,
        subtitle: `${c.organizer} · ${c.venue}`,
        description: c.summary,
        image: c.image,
      }))
    );
    setLightboxIndex(idx);
  };

  const openDelegationLightbox = (idx: number) => {
    setLightboxItems(
      credibility.delegationGallery.map((g) => ({
        id: g.id,
        title: g.title,
        subtitle: g.region,
        description: 'تصویر مستند از اعزام هیأت‌های تخصصی و علمی گروه بین‌المللی مهام.',
        image: g.image,
      }))
    );
    setLightboxIndex(idx);
  };

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'تجربه‌های واقعی' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'روایت‌های واقعی و مستند'}
          kickerEn={pageMeta.heroKickerEn || 'Verified Case Studies'}
          title={pageMeta.heroTitle || 'تجربه‌های بین‌المللی؛ گذار از تردید به شفافیت'}
          subtitle={
            pageMeta.heroSubtitle ||
            'روایت مستند متخصصان، وکلا، مدیران و کارآفرینانی که با رویکرد تحلیلی گروه بین‌المللی مهام، مسیرهای بین‌المللی خود را سنجیده و پایه‌ریزی کردند.'
          }
          imageSrc={pageMeta.heroImage || editorialMedia.heroPavilion.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.heroPavilion.alt}
        />
      )}

      {/* Intro & Experience Areas (v4.0) */}
      <section
        className={`${showHero ? 'py-16 md:py-20' : 'pt-32 pb-16 md:pt-40 md:pb-20'} bg-white border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold text-[#0D5A63] block">
              {experiencesOverviewData.intro.kicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {experiencesOverviewData.intro.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {experiencesOverviewData.intro.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {experiencesOverviewData.experienceAreas.map((area, idx) => (
              <div
                key={area.id}
                className="bg-[#F8F6F1] rounded-2xl p-6 border border-[#BAC3CE]/40 space-y-2.5"
              >
                <span className="text-xs font-bold text-[#3658B6] tabular-nums block">
                  ۰{idx + 1}
                </span>
                <h3 className="text-sm font-bold text-[#0C2340]">{area.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories List (Case-Based) */}
      <section className="py-16 md:py-24 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF1F3] pb-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-bold text-[#0D5A63]">{exp.field}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-slate-600 font-medium">{exp.persona}</span>
                  {exp.region && (
                    <>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="inline-flex items-center gap-1 text-[#3658B6] font-medium">
                        <Globe2 className="w-3.5 h-3.5" />
                        <span>{exp.region}</span>
                      </span>
                    </>
                  )}
                </div>
                <span className="text-xs text-slate-500 font-sans tabular-nums">
                  تجربه شماره ۰{idx + 1}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#0C2340] leading-snug">
                {exp.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#BAC3CE]/40 border border-[#BAC3CE]/30 rounded-2xl bg-[#F8F6F1]/70">
                <div className="space-y-2 p-6">
                  <span className="text-xs font-bold text-[#0C2340] block">
                    {exp.goal ? '۱. هدف برنامه' : '۱. موقعیت اولیه و دغدغه'}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {exp.goal || exp.initialSituation}
                  </p>
                </div>

                <div className="space-y-2 p-6">
                  <span className="text-xs font-bold text-[#3658B6] block">
                    {exp.execution ? '۲. اقدام و اجرای مهام' : '۲. فرآیند ارزیابی و تجربه'}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {exp.execution || exp.explorationPhase}
                  </p>
                </div>

                <div className="space-y-2 p-6">
                  <span className="text-xs font-bold text-[#6DA616] block">۳. دستاورد و نتیجه</span>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {exp.keyOutcome || exp.decisionMade}
                  </p>
                  {exp.connectionScope && (
                    <span className="block pt-1 text-[11px] font-medium text-[#0D5A63]">
                      مرتبط با: {exp.connectionScope}
                    </span>
                  )}
                </div>
              </div>

              {/* Reflection Quote */}
              <div className="p-6 rounded-2xl bg-[#081525] text-white flex items-start gap-4">
                <Quote className="w-8 h-8 text-[#9FC9E8] shrink-0 rotate-180 opacity-60 mt-1" />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed text-justify text-justify-inter-word">
                    {exp.reflection}
                  </p>
                  <span className="text-[11px] text-[#9FC9E8] font-medium block pt-1">
                    — {exp.persona}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Executed Topics Overview */}
          <div className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/40 shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#0D5A63] block">موضوعات محوری اجرا</span>
              <h3 className="text-xl font-bold text-[#0C2340]">نمونه محورهای اجراشده در برنامه‌های بین‌المللی</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {experiencesOverviewData.executedTopics.map((topic) => (
                <div key={topic.id} className="p-5 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/30 space-y-1.5">
                  <h4 className="text-sm font-bold text-[#0C2340]">{topic.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{topic.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documented Medical Congress Sponsorships */}
      {credibility.scientificEvents.length > 0 && (
        <section className="py-16 md:py-24 bg-[#EEF1F3] border-y border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6DA616]">
                <Stethoscope className="w-4 h-4" />
                <span>حضور مستند در رویدادهای علمی</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                گزارش حضور گروه بین‌المللی مهام در کنگره‌های پزشکی
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                گزارش تصویری و میدانی از حمایت‌های مادی و معنوی گروه بین‌المللی مهام و نشست‌های مستقیم کارشناسان ما با جراحان و پزشکان متخصص در کنگره‌های سراسری و بین‌المللی تهران.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {credibility.scientificEvents.map((cong, idx) => (
                <button
                  key={cong.id}
                  type="button"
                  onClick={() => openCongressLightbox(idx)}
                  className="group bg-white rounded-2xl border border-[#BAC3CE]/40 overflow-hidden shadow-sm hover:shadow-lg transition-all text-right flex flex-col cursor-pointer"
                >
                  <div className="relative h-48 w-full bg-[#081525] overflow-hidden">
                    <img
                      src={cong.image}
                      alt={`${cong.edition} ${cong.title}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0C2340]/0 group-hover:bg-[#0C2340]/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C2340]/90 text-white text-xs font-semibold">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>بزرگ‌نمایی تصویر</span>
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#0D5A63]">
                        {cong.edition} · {cong.organizer}
                      </div>
                      <h3 className="text-sm font-bold text-[#0C2340] leading-snug group-hover:text-[#3658B6] transition-colors">
                        {cong.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                        {cong.summary}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-[#EEF1F3] text-[11px] text-slate-500 font-medium">
                      محل برگزاری: {cong.venue}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Field Delegation Photos */}
      {credibility.delegationGallery.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Camera className="w-4 h-4" />
                <span>گزارش تصویری اعزام‌های علمی و حقوقی به اروپا</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                تصاویر مستند از هیأت‌های اعزامی گروه بین‌المللی مهام
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {credibility.delegationGallery.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openDelegationLightbox(idx)}
                  className="group rounded-2xl overflow-hidden border border-[#BAC3CE]/40 bg-[#F8F6F1] text-right shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="h-36 w-full overflow-hidden">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 space-y-0.5">
                    <div className="text-[10px] font-semibold text-[#0D5A63]">{photo.region}</div>
                    <div className="text-[11px] font-bold text-[#0C2340] line-clamp-2 leading-snug">
                      {photo.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <DynamicCmsSectionsRenderer slug="experiences" onNavigate={onNavigate} />

      {/* Bottom Parallax CTA */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white"
      >
        <div className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <h3 className="text-xl sm:text-2xl font-bold">
              {experiencesOverviewData.closingSection.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200">
              {experiencesOverviewData.closingSection.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact#contact-form-section')}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shrink-0 transition-colors cursor-pointer whitespace-nowrap shadow-lg"
          >
            <span>درخواست جلسه تخصصی</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </ParallaxImageBand>

      <DocumentLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
};
