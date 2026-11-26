import React, { useEffect, useState } from 'react';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsPageContent,
  CmsLegalPagesConfig,
} from '../../lib/siteCmsStore';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigate }) => {
  const isPrivacy = type === 'privacy';
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() => siteCmsStore.getPageContent(type));
  const [legalPages, setLegalPages] = useState<CmsLegalPagesConfig>(() =>
    siteCmsStore.getLegalPages()
  );

  useEffect(() => {
    setPageMeta(siteCmsStore.getPageContent(type));
  }, [type]);

  useEffect(() => {
    const sync = () => {
      setPageMeta(siteCmsStore.getPageContent(type));
      setLegalPages(siteCmsStore.getLegalPages());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, [type]);

  useDocumentMeta({
    title:
      pageMeta.pageTitle ||
      (isPrivacy ? 'بیانیه حریم خصوصی و محرمانگی اطلاعات' : 'شرایط، مقررات و تعهدات متقابل'),
    description:
      pageMeta.metaDescription ||
      'اصول حاکم بر مدیریت داده‌ها، مشاوره‌ها و ارتباطات در گروه بین‌المللی مهام.',
    canonicalPath: `/${type}`,
  });

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;
  const clauses = (legalPages[type]?.clauses || []).filter((c) => !c.isHidden && !c.isDeleted);

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[
            { label: isPrivacy ? 'حریم خصوصی و محرمانگی' : 'شرایط و قوانین استفاده' },
          ]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'اسناد حقوقی و انطباق سازمانی'}
          kickerEn={pageMeta.heroKickerEn || (isPrivacy ? 'Privacy Policy' : 'Terms & Compliance')}
          title={
            pageMeta.heroTitle ||
            (isPrivacy ? 'بیانیه حریم خصوصی و محرمانگی اطلاعات' : 'شرایط، مقررات و تعهدات متقابل')
          }
          subtitle={
            pageMeta.heroSubtitle ||
            'اصول حاکم بر مدیریت داده‌ها، مشاوره‌ها و ارتباطات در گروه بین‌المللی مهام.'
          }
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
        />
      )}

      {clauses.length > 0 && (
        <section
          className={`${showHero ? 'py-14 md:py-20' : 'pt-32 pb-14 md:pt-40 md:pb-20'} text-right`}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm divide-y divide-[#BAC3CE]/40 text-slate-700 leading-relaxed text-sm">
              {clauses.map((clause, idx) => (
                <div
                  key={clause.id}
                  className={`${
                    idx === 0
                      ? 'pb-6'
                      : idx === clauses.length - 1
                        ? 'pt-6'
                        : 'py-6'
                  } space-y-3`}
                >
                  <h2 className="text-lg font-bold text-[#0C2340]">{clause.title}</h2>
                  <p className="text-justify text-justify-inter-word whitespace-pre-line">
                    {clause.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <DynamicCmsSectionsRenderer slug={type} onNavigate={onNavigate} />
    </div>
  );
};
