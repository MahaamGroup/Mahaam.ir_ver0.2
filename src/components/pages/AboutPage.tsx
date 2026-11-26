import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsCredibilityConfig,
  CmsPageContent,
  CmsAboutPageContent,
} from '../../lib/siteCmsStore';
import { InstitutionalPortfolioSection } from '../trust/InstitutionalPortfolioSection';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { CeoMessageSection } from '../home/CeoMessageSection';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { ArrowLeft, ShieldCheck, CheckCircle2, Briefcase, Globe2, Compass } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { aboutData } from '../../content/about';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getActiveCredibility()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('about')
  );
  const [aboutCms, setAboutCms] = useState<CmsAboutPageContent>(() =>
    siteCmsStore.getAboutPageContent()
  );

  useEffect(() => {
    const sync = () => {
      setCredibility(siteCmsStore.getActiveCredibility());
      setPageMeta(siteCmsStore.getPageContent('about'));
      setAboutCms(siteCmsStore.getAboutPageContent());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'درباره ما | هویت، رویکرد و سوابق سازمانی',
    description:
      pageMeta.metaDescription ||
      'آشنایی با گروه بین‌المللی مهام؛ پیشرو در تطبیق صلاحیت بین‌المللی، سابقه ۹ دوره اعزام هیأت‌های تخصصی حقوقی به لاهه و مجوز سازمان توسعه تجارت.',
    canonicalPath: '/about',
  });

  const activePrinciples = (aboutCms.principlesSection?.items || []).filter(
    (it) => !it.isHidden && !it.isDeleted
  );
  const activeTrackProjects = (aboutCms.trackRecord?.projects || []).filter(
    (p) => !p.isHidden && !p.isDeleted
  );
  const activeWorkSteps = (aboutCms.howMahaamWorks?.steps || []).filter(
    (s) => !s.isHidden && !s.isDeleted
  );
  const activeTrustPillars = (aboutCms.trustAndCredibility?.pillars || []).filter(
    (p) => !p.isHidden && !p.isDeleted
  );

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {/* Editorial Photographic Hero */}
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'درباره گروه مهام' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'هویت، رویکرد و سوابق سازمانی'}
          kickerEn={pageMeta.heroKickerEn || 'About Mahaam'}
          title={pageMeta.heroTitle || 'شکل‌گیری از یک نیاز واقعی'}
          subtitle={
            pageMeta.heroSubtitle ||
            'گروه بین‌المللی مهام با بیش از ۲۵ سال سابقه همکاری مستمر با نهادهای تخصصی و به دنبال مشاهده چالش‌های مکرر و تصمیم‌های پرخطا در مسیرهای بین‌المللی شکل گرفت.'
          }
          description={pageMeta.heroDescription}
          imageSrc={pageMeta.heroImage || editorialMedia.proofColonnade.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.proofColonnade.alt}
        >
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate(pageMeta.heroButtonPrimaryUrl || '/contact#contact-form-section')
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{pageMeta.heroButtonPrimaryText || 'درخواست جلسه تخصصی'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (pageMeta.heroButtonSecondaryUrl && !pageMeta.heroButtonSecondaryUrl.startsWith('#')) {
                  onNavigate(pageMeta.heroButtonSecondaryUrl);
                } else {
                  const targetId = (pageMeta.heroButtonSecondaryUrl || '#collaboration-process').replace('#', '');
                  const el = document.getElementById(targetId);
                  el?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{pageMeta.heroButtonSecondaryText || 'بررسی فرآیند همکاری'}</span>
            </button>
          </div>
        </EditorialPageHero>
      )}

      {/* Executive Proof Counters Strip */}
      {!aboutCms.countersBarHidden && credibility.executiveStats.length > 0 && (
        <section
          className={`bg-[#081525] text-white border-b border-white/10 ${
            !showHero ? 'pt-28' : ''
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/10">
            {credibility.executiveStats.slice(0, 4).map((stat, idx) => (
              <div key={stat.id || idx} className="px-4 py-3 text-right space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs font-semibold text-[#9FC9E8]">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Origin Section */}
      {aboutCms.origin && !aboutCms.origin.isHidden && !aboutCms.origin.isDeleted && (
        <section id="origin" className="scroll-mt-24 py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-4">
              <span className="text-xs font-semibold text-[#0D5A63] block">
                {aboutCms.origin.kicker || 'ریشه شکل‌گیری'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {aboutCms.origin.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                {aboutCms.origin.description}
              </p>
            </div>

            {/* Activity Areas & Network/Experience Summary (v4.0) */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold text-[#0D5A63] block mb-1">
                  {aboutData.activityAreasSection.kicker}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
                  {aboutData.activityAreasSection.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {aboutData.activityAreasSection.items.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => onNavigate(area.href)}
                    className="group bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 shadow-sm hover:shadow-lg transition-all text-right flex flex-col justify-between space-y-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-xl bg-[#EEF1F3] flex items-center justify-center text-[#3658B6]">
                        <Compass className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                        {area.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                        {area.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3658B6]">
                      <span>مشاهده مسیر</span>
                      <ArrowLeft className="w-3 h-3 transform group-hover:-translate-x-1 transition-transform" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#081525] text-white rounded-3xl p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#9FC9E8] block">
                    {aboutData.networkSummary.kicker}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold">{aboutData.networkSummary.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                    {aboutData.networkSummary.description}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(aboutData.networkSummary.ctaUrl)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8] hover:text-white cursor-pointer"
                  >
                    <span>{aboutData.networkSummary.ctaText}</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/40 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#0D5A63] block">
                    {aboutData.experienceSummary.kicker}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0C2340]">
                    {aboutData.experienceSummary.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {aboutData.experienceSummary.description}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(aboutData.experienceSummary.ctaUrl)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>{aboutData.experienceSummary.ctaText}</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Managing Director Message + Portrait */}
      {aboutCms.ceoSectionVisibleOnAbout !== false && <CeoMessageSection variant="ivory" />}

      {/* Core Principles Section */}
      {aboutCms.principlesSection &&
        !aboutCms.principlesSection.isHidden &&
        !aboutCms.principlesSection.isDeleted && (
          <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold text-[#0D5A63] block">
                  {aboutCms.principlesSection.kicker || 'نگاه گروه مهام'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {aboutCms.principlesSection.h2}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {aboutCms.principlesSection.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activePrinciples.map((item, idx) => (
                  <motion.div
                    key={item.id || idx}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="bg-white rounded-2xl p-7 border border-[#BAC3CE]/40 shadow-sm space-y-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#EEF1F3] flex items-center justify-center text-[#3658B6]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0C2340]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Real Track Record Highlight Section */}
      {aboutCms.trackRecord &&
        !aboutCms.trackRecord.isHidden &&
        !aboutCms.trackRecord.isDeleted && (
          <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                  <Briefcase className="w-4 h-4" />
                  <span>{aboutCms.trackRecord.kicker || 'محورهای شاخص بین‌الملل'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {aboutCms.trackRecord.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {aboutCms.trackRecord.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeTrackProjects.map((proj, idx) => (
                  <div
                    key={proj.id || idx}
                    className="p-7 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/40 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <span className="text-[11px] font-sans font-bold text-[#3658B6] block">
                        {proj.stats}
                      </span>
                      <h3 className="text-base font-bold text-[#0C2340] leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                        {proj.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#BAC3CE]/30 text-[11px] text-[#0D5A63] font-medium flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 shrink-0" />
                      <span>مقاصد: {proj.destinations}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Complete Real Portfolio, Zoomable Official Licenses, Government Seals, Delegation Gallery, Subsidiaries & Leadership */}
      {aboutCms.portfolioVisibleOnAbout !== false && (
        <InstitutionalPortfolioSection onNavigate={onNavigate} />
      )}

      {/* How Mahaam Works Section */}
      {aboutCms.howMahaamWorks &&
        !aboutCms.howMahaamWorks.isHidden &&
        !aboutCms.howMahaamWorks.isDeleted && (
          <section
            id="how-it-works"
            className="scroll-mt-24 py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right bg-white"
          >
            <div id="collaboration-process" className="scroll-mt-28" />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold text-[#0D5A63] block">
                  {aboutCms.howMahaamWorks.kicker || 'فرآیند عملیاتی'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {aboutCms.howMahaamWorks.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {aboutCms.howMahaamWorks.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border border-[#BAC3CE]/50 rounded-3xl overflow-hidden bg-[#F8F6F1]">
                {activeWorkSteps.map((step, idx) => (
                  <div
                    key={step.id || idx}
                    className="p-8 border-[#BAC3CE]/40 md:odd:border-l md:[&:nth-child(n+3)]:border-t flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <span className="text-xl font-bold text-[#3658B6] tabular-nums block">
                        {step.number}
                      </span>
                      <h3 className="text-base font-bold text-[#0C2340]">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Trust & Credibility Section */}
      {aboutCms.trustAndCredibility &&
        !aboutCms.trustAndCredibility.isHidden &&
        !aboutCms.trustAndCredibility.isDeleted && (
          <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-semibold text-[#0D5A63] block">
                  {aboutCms.trustAndCredibility.kicker || 'تعهد به اخلاق حرفه‌ای'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {aboutCms.trustAndCredibility.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {aboutCms.trustAndCredibility.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeTrustPillars.map((pil, idx) => (
                  <div
                    key={pil.id || idx}
                    className="p-7 rounded-2xl bg-white border border-[#BAC3CE]/40 space-y-2.5"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0C2340]">
                      <ShieldCheck className="w-5 h-5 text-[#6DA616] shrink-0" />
                      <h3>{pil.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pr-7 text-justify text-justify-inter-word">
                      {pil.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      <DynamicCmsSectionsRenderer slug="about" onNavigate={onNavigate} />

      {/* Final Parallax About CTA */}
      {aboutCms.bottomCta &&
        !aboutCms.bottomCta.isHidden &&
        !aboutCms.bottomCta.isDeleted && (
          <ParallaxImageBand
            imageSrc={editorialMedia.ctaLounge.src}
            imageAlt={editorialMedia.ctaLounge.alt}
            scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
            className="text-white text-center"
          >
            <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-balance">
                {aboutCms.bottomCta.title}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                {aboutCms.bottomCta.description}
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(aboutCms.bottomCta.buttonUrl || '/contact#contact-form-section')
                  }
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  <span>{aboutCms.bottomCta.buttonText || 'درخواست جلسه تخصصی'}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </ParallaxImageBand>
        )}
    </div>
  );
};
