import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { ArrowLeft, Stethoscope, Scale, Briefcase, Building2, GraduationCap, TrendingUp } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { AudienceItem } from '../../types';

interface AudiencesPageProps {
  onNavigate: (path: string) => void;
}

export const AudiencesPage: React.FC<AudiencesPageProps> = ({ onNavigate }) => {
  const [audiences, setAudiences] = useState<AudienceItem[]>(() =>
    siteCmsStore.getActiveAudiences()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('audiences')
  );

  useEffect(() => {
    const sync = () => {
      setAudiences(siteCmsStore.getActiveAudiences());
      setPageMeta(siteCmsStore.getPageContent('audiences'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'گروه‌های مخاطب و حوزه‌های تخصصی',
    description:
      pageMeta.metaDescription ||
      'راهکارهای اختصاصی گروه بین‌المللی مهام برای کادر درمان، مدیران ارشد، حقوق‌دانان، صاحبان صنایع و سرمایه‌گذاران، و خانواده‌ها.',
    canonicalPath: '/audiences',
  });

  const getAudienceIcon = (id: string) => {
    switch (id) {
      case 'health':
        return <Stethoscope className="w-6 h-6 text-[#0D5A63]" />;
      case 'law':
        return <Scale className="w-6 h-6 text-[#3658B6]" />;
      case 'management':
        return <Briefcase className="w-6 h-6 text-[#0C2340]" />;
      case 'business':
        return <Building2 className="w-6 h-6 text-[#6DA616]" />;
      case 'investors':
        return <TrendingUp className="w-6 h-6 text-[#6DA616]" />;
      case 'specialists':
      default:
        return <GraduationCap className="w-6 h-6 text-[#3658B6]" />;
    }
  };

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'گروه‌های مخاطب' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'شناخت هویت و مسئله مخاطب'}
          kickerEn={pageMeta.heroKickerEn || 'Audience Layer'}
          title={pageMeta.heroTitle || 'شما در کدام گروه قرار می‌گیرید؟'}
          subtitle={
            pageMeta.heroSubtitle ||
            'ما خدمات یکسان و کلیشه‌ای ارائه نمی‌کنیم؛ ابتدا حوزه تخصصی و واقعیت‌های شغلی شما شناخته می‌شود تا مسیر مناسب مشخص شود.'
          }
          description={pageMeta.heroDescription}
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
        />
      )}

      {/* Audiences List */}
      <section className={`py-16 md:py-24 text-right ${!showHero ? 'pt-32' : ''}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {audiences.map((aud, idx) => (
              <motion.div
                key={aud.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-white rounded-3xl p-8 border border-[#BAC3CE]/40 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] flex items-center justify-center group-hover:bg-[#9FC9E8]/20 transition-colors">
                      {getAudienceIcon(aud.id)}
                    </div>
                    <span className="text-xs font-semibold text-[#0D5A63]">
                      {aud.decisionStage.split(' ')[0]}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                    {aud.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {aud.heroSubheadline}
                  </p>

                  <div className="pt-2 border-t border-[#EEF1F3]">
                    <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                      مخاطبان هدف:
                    </span>
                    <div className="text-xs text-slate-600 leading-relaxed">
                      {aud.targetPersonas.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#EEF1F3] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/audiences/${aud.slug}`)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] group-hover:text-[#2B4696] cursor-pointer"
                  >
                    <span>{aud.primaryCtaText}</span>
                    <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="audiences" onNavigate={onNavigate} />

      {/* Bottom Parallax Consultation Callout */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white"
      >
        <div className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <h3 className="text-xl sm:text-2xl font-bold">مسیر متناسب با حوزه فعالیت خود را بررسی کنید</h3>
            <p className="text-xs sm:text-sm text-slate-200">
              در یک جلسه تخصصی، جایگاه حرفه‌ای، ظرفیت‌های اقتصادی و فرصت‌های پیش روی شما در بازارهای منتخب بررسی می‌شود.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact#contact-form-section')}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shrink-0 transition-colors cursor-pointer shadow-lg"
          >
            <span>درخواست جلسه تخصصی</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
