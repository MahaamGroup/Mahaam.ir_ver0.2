import React from 'react';
import { JourneyItem } from '../../types';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { ArrowLeft, CheckCircle2, AlertCircle, CheckSquare } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface JourneyDetailPageProps {
  journey: JourneyItem;
  onNavigate: (path: string) => void;
}

export const JourneyDetailPage: React.FC<JourneyDetailPageProps> = ({ journey, onNavigate }) => {
  useDocumentMeta({
    title: `${journey.title} | مسیرهای اقدام گروه مهام`,
    description: journey.heroDescription,
    canonicalPath: `/journeys/${journey.slug}`,
  });

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      <EditorialPageHero
        breadcrumbs={[
          { label: 'مسیرهای بین‌المللی', path: '/journeys' },
          { label: journey.title },
        ]}
        onNavigate={onNavigate}
        kicker="مسیر اقدام اختصاصی"
        kickerEn={journey.stageBadge}
        title={journey.heroHeadline}
        subtitle={journey.heroSubheadline}
        description={journey.heroDescription}
        imageSrc={editorialMedia.proofColonnade.src}
        imageAlt={editorialMedia.proofColonnade.alt}
      >
        <div className="space-y-6 pt-2">
          <div className="pt-3 border-t border-white/10 text-xs text-slate-300">
            <span>مخاطب اصلی: </span>
            <span className="text-white font-semibold">{journey.targetAudience}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/decision-engine')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{journey.primaryCtaText}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 rounded-xl transition-colors cursor-pointer"
            >
              <span>{journey.secondaryCtaText}</span>
            </button>
          </div>
        </div>
      </EditorialPageHero>

      {/* Overview Section */}
      <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-semibold text-[#0D5A63] block">هدف راهبردی</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
            {journey.overviewTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl text-justify text-justify-inter-word">
            {journey.overviewDescription}
          </p>
        </div>
      </section>

      {/* Steps Timeline Section */}
      <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <span className="text-xs font-semibold text-[#0D5A63] block mb-1">فرآیند اجرایی</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              مراحل گام‌به‌گام این مسیر
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#BAC3CE]/50 rounded-3xl overflow-hidden bg-white">
            {journey.steps.map((st, idx) => (
              <div
                key={idx}
                className="p-7 border-[#BAC3CE]/40 border-b last:border-b-0 md:border-b-0 md:odd:border-l md:[&:nth-child(n+3)]:border-t flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold font-sans text-[#3658B6] tabular-nums">
                      گام {st.stepNumber}
                    </span>
                    <span className="text-xs text-slate-400 tabular-nums">مرحله {idx + 1} از ۴</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0C2340]">
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {st.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suitability & Considerations Section */}
      <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-7 border border-[#BAC3CE]/40 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#0D5A63] font-bold">
                <CheckSquare className="w-5 h-5 text-[#6DA616]" />
                <h3 className="text-lg">این مسیر برای چه کسانی مناسب است؟</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {journey.suitability.suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6DA616] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-7 border border-[#BAC3CE]/40 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-[#0C2340] font-bold">
                <AlertCircle className="w-5 h-5 text-[#3658B6]" />
                <h3 className="text-lg">ملاحظات و پیش‌شرط‌ها</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {journey.suitability.considerations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3658B6] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="text-xs font-semibold text-[#0D5A63] block">ارزش عینی</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
            دستاوردهای مورد انتظار این سفر
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {journey.expectedOutcomes.map((out, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-[#F8F6F1] border border-[#BAC3CE]/30">
                <CheckCircle2 className="w-5 h-5 text-[#6DA616] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-800">{out}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specific FAQ Section */}
      {journey.faqs.length > 0 && (
        <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#0D5A63] block mb-1">پرسش‌های ویژه مسیر</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                پرسش‌های متداول {journey.shortTitle}
              </h2>
            </div>

            <div className="divide-y divide-[#BAC3CE]/50 border-t border-b border-[#BAC3CE]/50 bg-white rounded-3xl px-6 sm:px-8">
              {journey.faqs.map((f, idx) => (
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

      {/* Final Journey Parallax CTA */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white text-center"
      >
        <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">{journey.finalCta.headline}</h2>
          <p className="text-sm text-slate-200 leading-relaxed">{journey.finalCta.description}</p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => onNavigate('/decision-engine')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              <span>{journey.finalCta.buttonText}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
