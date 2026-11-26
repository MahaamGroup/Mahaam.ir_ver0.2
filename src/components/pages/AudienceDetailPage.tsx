import React from 'react';
import { AudienceItem } from '../../types';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { ArrowLeft, AlertCircle, Compass, CheckCircle2 } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface AudienceDetailPageProps {
  audience: AudienceItem;
  onNavigate: (path: string) => void;
}

export const AudienceDetailPage: React.FC<AudienceDetailPageProps> = ({ audience, onNavigate }) => {
  useDocumentMeta({
    title: `${audience.title} | راهکارهای اختصاصی گروه مهام`,
    description: audience.heroDescription,
    canonicalPath: `/audiences/${audience.slug}`,
  });

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      <EditorialPageHero
        breadcrumbs={[
          { label: 'گروه‌های مخاطب', path: '/audiences' },
          { label: audience.title },
        ]}
        onNavigate={onNavigate}
        kicker="مخاطب اختصاصی"
        kickerEn={audience.decisionStage}
        title={audience.heroHeadline}
        subtitle={audience.heroSubheadline}
        description={audience.heroDescription}
        imageSrc={editorialMedia.approachAtrium.src}
        imageAlt={editorialMedia.approachAtrium.alt}
      >
        <div className="space-y-6 pt-2">
          {/* Target Personas (Zero-Pill Editorial Index) */}
          <div className="pt-4 border-t border-white/10">
            <span className="block text-xs font-semibold text-[#9FC9E8] mb-2">
              جامعه هدف این مسیر:
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {audience.targetPersonas.join(' · ')}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate(audience.finalCta?.buttonUrl || '/contact#contact-form-section')
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{audience.primaryCtaText}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                onNavigate(audience.relevantJourneys?.[0]?.href || '/programs')
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-colors cursor-pointer"
            >
              <span>{audience.secondaryCtaText}</span>
            </button>
          </div>
        </div>
      </EditorialPageHero>

      {/* Challenges Section */}
      <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-semibold text-[#0D5A63] block mb-1">تحلیل نیازها</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {audience.challengesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {audience.challenges.map((ch, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 shadow-sm space-y-2.5"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#0C2340]">
                  <AlertCircle className="w-4 h-4 text-[#3658B6] shrink-0" />
                  <h3>{ch.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pr-6 text-justify text-justify-inter-word">
                  {ch.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-semibold text-[#0D5A63] block mb-1">فرآیند گام‌به‌گام</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              {audience.approachTitle}
            </h2>
          </div>

          <div className="divide-y divide-[#BAC3CE]/50 border-t border-b border-[#BAC3CE]/50 bg-white rounded-3xl px-6 sm:px-8">
            {audience.approachSteps.map((st, idx) => (
              <div key={idx} className="py-6 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-[#0C2340] text-white text-xs font-bold font-sans flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  ۰{idx + 1}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0C2340]">{st.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {st.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Journeys */}
      <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-semibold text-[#0D5A63] block mb-1">مسیرهای مرتبط</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              مسیرهای پیشنهادی برای این گروه
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {audience.relevantJourneys.map((j, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-[#EEF1F3] flex items-center justify-center text-[#3658B6] mb-3">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340]">{j.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {j.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#EEF1F3]">
                  <button
                    type="button"
                    onClick={() => onNavigate(j.href || `/journeys/${j.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>مشاهده جزئیات</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Specific Experience Highlight (v4.0) */}
      {audience.experienceHighlight && (
        <section className="py-16 md:py-20 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-semibold text-[#0D5A63] block">سابقه و ظرفیت اجرایی</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {audience.experienceHighlight.title}
              </h2>
              {audience.experienceHighlight.description && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {audience.experienceHighlight.description}
                </p>
              )}
            </div>

            {audience.experienceHighlight.items && audience.experienceHighlight.items.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {audience.experienceHighlight.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-5 border border-[#BAC3CE]/40 flex items-start gap-2.5 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6DA616] shrink-0 mt-0.5" />
                    <span className="text-xs font-bold text-[#0C2340] leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Specific FAQ Section */}
      {audience.faqs.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <span className="text-xs font-semibold text-[#0D5A63] block mb-1">پرسش‌های ویژه</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                پرسش‌های متداول {audience.shortTitle}
              </h2>
            </div>

            <div className="divide-y divide-[#BAC3CE]/50 border-t border-b border-[#BAC3CE]/50">
              {audience.faqs.map((f, idx) => (
                <div key={idx} className="py-6 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0C2340]">{f.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <DynamicCmsSectionsRenderer slug="audiences" onNavigate={onNavigate} />

      {/* Final Audience Parallax CTA */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">{audience.finalCta.headline}</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{audience.finalCta.description}</p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() =>
                onNavigate(audience.finalCta.buttonUrl || '/contact#contact-form-section')
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{audience.finalCta.buttonText}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
