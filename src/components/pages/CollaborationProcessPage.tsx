import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Compass } from 'lucide-react';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { editorialMedia } from '../../content/editorialMedia';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { CollaborationProcessContent } from '../../content/collaborationProcess';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface CollaborationProcessPageProps {
  onNavigate: (path: string) => void;
}

export const CollaborationProcessPage: React.FC<CollaborationProcessPageProps> = ({
  onNavigate,
}) => {
  const [content, setContent] = useState<CollaborationProcessContent>(() =>
    siteCmsStore.getCollaborationProcessContent()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('collaboration-process')
  );

  useEffect(() => {
    const sync = () => {
      setContent(siteCmsStore.getCollaborationProcessContent());
      setPageMeta(siteCmsStore.getPageContent('collaboration-process'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || content.hero.title,
    description: pageMeta.metaDescription || content.hero.subtitle,
    canonicalPath: '/collaboration-process',
  });

  const activeSteps = (content.stepsSection?.steps || []).filter(
    (s) => !s.isHidden && !s.isDeleted
  );
  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'فرآیند همکاری' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || content.hero.kicker}
          kickerEn={pageMeta.heroKickerEn || content.hero.kickerEn}
          title={pageMeta.heroTitle || content.hero.title}
          subtitle={pageMeta.heroSubtitle || content.hero.subtitle}
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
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

      {/* Steps */}
      <section
        className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16'} border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Compass className="w-4 h-4" />
              <span>{content.stepsSection.kicker}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {content.stepsSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border border-[#BAC3CE]/50 rounded-3xl overflow-hidden bg-white">
            {activeSteps.map((step) => (
              <div
                key={step.id}
                className="p-8 border-[#BAC3CE]/40 md:odd:border-l md:[&:nth-child(n+3)]:border-t space-y-3"
              >
                <span className="text-2xl font-bold text-[#3658B6] tabular-nums block">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-[#0C2340]">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Rationale + Reviewable Areas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[#081525] text-white rounded-3xl p-8 sm:p-10 space-y-4">
              <span className="text-xs font-semibold text-[#9FC9E8] block">
                {content.rationaleSection.kicker}
              </span>
              <h2 className="text-2xl font-bold">{content.rationaleSection.title}</h2>
              <p className="text-sm text-slate-200 leading-relaxed text-justify text-justify-inter-word">
                {content.rationaleSection.description}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-[#BAC3CE]/45 space-y-4">
              <h3 className="text-lg font-bold text-[#0C2340]">حوزه‌های قابل بررسی در همکاری</h3>
              <ul className="space-y-3">
                {content.reviewableAreas.map((area, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#6DA616] shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="collaboration-process" onNavigate={onNavigate} />

      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">{content.finalCta.headline}</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{content.finalCta.description}</p>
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
