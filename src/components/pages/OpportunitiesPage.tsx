import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  TrendingUp,
  Globe2,
  Handshake,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { editorialMedia } from '../../content/editorialMedia';
import { opportunitiesOverviewData } from '../../content/opportunities';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { OpportunityServiceItem } from '../../types';
import { CollaborationProcessContent } from '../../content/collaborationProcess';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface OpportunitiesPageProps {
  onNavigate: (path: string) => void;
  slug?: string;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({ onNavigate, slug }) => {
  const [opportunities, setOpportunities] = useState<OpportunityServiceItem[]>(() =>
    siteCmsStore.getActiveOpportunities()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('opportunities')
  );
  const [collabProcess, setCollabProcess] = useState<CollaborationProcessContent>(() =>
    siteCmsStore.getCollaborationProcessContent()
  );

  useEffect(() => {
    const sync = () => {
      setOpportunities(siteCmsStore.getActiveOpportunities());
      setPageMeta(siteCmsStore.getPageContent('opportunities'));
      setCollabProcess(siteCmsStore.getCollaborationProcessContent());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const selectedOpp = slug
    ? opportunities.find((o) => o.slug === slug) ||
      siteCmsStore.getOpportunities().find((o) => o.slug === slug)
    : undefined;

  useDocumentMeta({
    title: selectedOpp
      ? `${selectedOpp.title} | فرصت‌های بین‌المللی مهام`
      : pageMeta.pageTitle || opportunitiesOverviewData.hero.title,
    description: selectedOpp
      ? selectedOpp.heroSubheadline
      : pageMeta.metaDescription || opportunitiesOverviewData.hero.subtitle,
    canonicalPath: selectedOpp ? `/opportunities/${selectedOpp.slug}` : '/opportunities',
  });

  const getOppIcon = (oppSlug: string) => {
    switch (oppSlug) {
      case 'business-development':
        return <Briefcase className="w-6 h-6 text-[#3658B6]" />;
      case 'business-setup':
        return <Building2 className="w-6 h-6 text-[#0D5A63]" />;
      case 'investment':
        return <TrendingUp className="w-6 h-6 text-[#6DA616]" />;
      case 'international-presence':
        return <Globe2 className="w-6 h-6 text-[#3658B6]" />;
      case 'business-relations':
      default:
        return <Handshake className="w-6 h-6 text-[#0D5A63]" />;
    }
  };

  // Detail View for /opportunities/:slug
  if (selectedOpp) {
    return (
      <div className="bg-[#F8F6F1] min-h-screen">
        <EditorialPageHero
          breadcrumbs={[
            { label: 'فرصت‌های بین‌المللی', path: '/opportunities' },
            { label: selectedOpp.title },
          ]}
          onNavigate={onNavigate}
          kicker="فرصت‌های بین‌المللی"
          kickerEn={selectedOpp.targetAudienceLabel}
          title={selectedOpp.heroHeadline}
          subtitle={selectedOpp.heroSubheadline}
          imageSrc={editorialMedia.heroPavilion.src}
          imageAlt={editorialMedia.heroPavilion.alt}
        >
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{selectedOpp.heroCtaText || 'درخواست جلسه تخصصی'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/opportunities')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-colors cursor-pointer"
            >
              <span>مشاهده همه فرصت‌ها</span>
            </button>
          </div>
        </EditorialPageHero>

        {/* Context Narrative */}
        <section className="py-16 md:py-24 bg-[#F8F6F1] border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
              <span className="text-xs font-semibold text-[#0D5A63] block">
                {selectedOpp.contextKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {selectedOpp.contextTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                {selectedOpp.contextDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Cooperation Areas */}
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold text-[#0D5A63] block">
                {selectedOpp.cooperationKicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {selectedOpp.cooperationTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedOpp.cooperationAreas.map((area, idx) => (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-[#F8F6F1]/70 rounded-2xl p-6 sm:p-7 border border-[#BAC3CE]/45 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5 text-base font-bold text-[#0C2340]">
                    <span className="w-7 h-7 rounded-lg bg-[#0C2340] text-white text-xs flex items-center justify-center shrink-0 tabular-nums">
                      ۰{idx + 1}
                    </span>
                    <h3>{area.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights: Steps or Criteria/Markets */}
        <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {selectedOpp.highlightsTitle}
              </h2>
              {selectedOpp.highlightsSubtitle && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedOpp.highlightsSubtitle}
                </p>
              )}
            </div>

            {selectedOpp.highlightsType === 'steps' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#BAC3CE]/50 border border-[#BAC3CE]/45 rounded-3xl bg-white overflow-hidden">
                {selectedOpp.highlights.map((hl, idx) => (
                  <div key={hl.id} className="p-7 space-y-3">
                    <span className="text-2xl font-bold text-[#3658B6] tabular-nums block">
                      ۰{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-[#0C2340]">{hl.title}</h3>
                    {hl.description && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                        {hl.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedOpp.highlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#6DA616] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#0C2340]">{hl.title}</h3>
                      {hl.description && (
                        <p className="text-xs text-slate-600 leading-relaxed">{hl.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Mahaam Role & Experience */}
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#081525] text-white rounded-3xl p-8 sm:p-12 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
                <Compass className="w-4 h-4" />
                <span>جایگاه و نقش گروه مهام</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">{selectedOpp.roleTitle}</h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line text-justify text-justify-inter-word">
                {selectedOpp.roleDescription}
              </p>
            </div>
          </div>
        </section>

        {/* Optional 4-Step Collaboration Process Section */}
        {selectedOpp.processSteps && selectedOpp.processSteps.length > 0 && (
          <section className="py-16 md:py-24 bg-[#F8F6F1] border-b border-[#BAC3CE]/40 text-right">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {selectedOpp.processTitle || 'مسیر همکاری'}
                </h2>
                {selectedOpp.processSubtitle && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedOpp.processSubtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#BAC3CE]/50 border border-[#BAC3CE]/45 rounded-3xl bg-white overflow-hidden">
                {selectedOpp.processSteps.map((step, idx) => (
                  <div key={step.id} className="p-6 sm:p-7 space-y-3">
                    <span className="text-2xl font-bold text-[#3658B6] tabular-nums block">
                      {step.num || `۰${idx + 1}`}
                    </span>
                    <h3 className="text-base font-bold text-[#0C2340]">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <DynamicCmsSectionsRenderer slug="opportunities" onNavigate={onNavigate} />

        {/* Final Parallax CTA */}
        <ParallaxImageBand
          imageSrc={editorialMedia.ctaLounge.src}
          imageAlt={editorialMedia.ctaLounge.alt}
          scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
          className="text-white text-center"
        >
          <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold">{selectedOpp.finalCtaHeadline}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {selectedOpp.finalCtaDescription ||
                'گفت‌وگو درباره شرایط، اهداف و ظرفیت‌های مجموعه شما نخستین گام برای طراحی مسیر مناسب است.'}
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact#contact-form-section')}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
              >
                <span>{selectedOpp.finalCtaButtonText || 'درخواست جلسه تخصصی'}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ParallaxImageBand>
      </div>
    );
  }

  // Overview View for /opportunities
  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;
  const activeCollabSteps = (collabProcess.stepsSection?.steps || []).filter(
    (s) => !s.isHidden && !s.isDeleted
  );

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'فرصت‌های بین‌المللی' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || opportunitiesOverviewData.hero.kicker}
          kickerEn={pageMeta.heroKickerEn || opportunitiesOverviewData.hero.kickerEn}
          title={pageMeta.heroTitle || opportunitiesOverviewData.hero.title}
          subtitle={pageMeta.heroSubtitle || opportunitiesOverviewData.hero.subtitle}
          imageSrc={pageMeta.heroImage || editorialMedia.heroPavilion.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.heroPavilion.alt}
        >
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate(pageMeta.heroButtonPrimaryUrl || '/contact#contact-form-section')
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{pageMeta.heroButtonPrimaryText || 'درخواست جلسه تخصصی'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </EditorialPageHero>
      )}

      {/* Intro */}
      <section
        className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16'} border-b border-[#BAC3CE]/40 text-right`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <span className="text-xs font-semibold text-[#0D5A63] block">
              {opportunitiesOverviewData.intro.kicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {opportunitiesOverviewData.intro.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              {opportunitiesOverviewData.intro.description}
            </p>
          </div>

          {/* Opportunity Services Grid */}
          <div id="opportunities-grid" className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {opportunities.map((opp, idx) => (
              <motion.div
                key={opp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/45 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] flex items-center justify-center group-hover:bg-[#9FC9E8]/20 transition-colors">
                      {getOppIcon(opp.slug)}
                    </div>
                    <span className="text-xs font-semibold text-[#0D5A63]">
                      {opp.targetAudienceLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                    {opp.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {opp.heroSubheadline}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#EEF1F3] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/opportunities/${opp.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>{opp.heroCtaText || 'بررسی جزئیات'}</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Collaboration Process */}
      {activeCollabSteps.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold text-[#0D5A63] block">
                {collabProcess.stepsSection.kicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {collabProcess.stepsSection.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#BAC3CE]/45 border border-[#BAC3CE]/45 rounded-3xl bg-[#F8F6F1]/70 overflow-hidden">
              {activeCollabSteps.map((step) => (
                <div key={step.id} className="p-6 space-y-3">
                  <span className="text-2xl font-bold text-[#3658B6] tabular-nums block">
                    {step.num}
                  </span>
                  <h3 className="text-base font-bold text-[#0C2340]">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <DynamicCmsSectionsRenderer slug="opportunities" onNavigate={onNavigate} />

      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            فرصت‌های بین‌المللی متناسب با کسب‌وکار و تخصص خود را بررسی کنید
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            تیم کارشناسی گروه مهام آماده گفت‌وگو درباره اهداف و شرایط مجموعه شماست.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact#contact-form-section')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>درخواست جلسه تخصصی</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
