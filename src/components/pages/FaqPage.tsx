import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { ChevronDown, ArrowLeft, Search, X } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { FAQItem } from '../../types';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [faqs, setFaqs] = useState<FAQItem[]>(() => siteCmsStore.getActiveFaqs());
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() => siteCmsStore.getPageContent('faq'));
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'faq-1': true });

  useEffect(() => {
    const sync = () => {
      setFaqs(siteCmsStore.getActiveFaqs());
      setPageMeta(siteCmsStore.getPageContent('faq'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'آنچه معمولاً از گروه مهام می‌پرسند',
    description:
      pageMeta.metaDescription ||
      'پاسخ به پرسش‌های رایج درباره فعالیت‌های گروه بین‌المللی مهام، بازارهای هدف، اقامت قانونی و فرآیند همکاری.',
    canonicalPath: '/faq',
  });

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = [
    { id: 'all', label: 'همه پرسش‌ها' },
    { id: 'general', label: 'رویکرد و کلیات مهام' },
    { id: 'audiences', label: 'توسعه بازار و اقامت' },
    { id: 'journeys', label: 'فرآیند همکاری و خانواده' },
    { id: 'contact', label: 'شروع همکاری' },
  ];

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
      if (!searchQuery.trim()) {
        return matchesCategory;
      }

      const q = searchQuery.toLowerCase().trim();
      const inQuestion = faq.question.toLowerCase().includes(q);
      const inAnswer = faq.answer.toLowerCase().includes(q);

      return matchesCategory && (inQuestion || inAnswer);
    });
  }, [faqs, activeCategory, searchQuery]);

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'پرسش‌های متداول' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'پرسش‌های متداول'}
          kickerEn={pageMeta.heroKickerEn || 'Frequently Asked Questions'}
          title={pageMeta.heroTitle || 'آنچه معمولاً از گروه مهام می‌پرسند'}
          subtitle={
            pageMeta.heroSubtitle ||
            'پاسخ‌های شفاف به پرسش‌های رایج درباره توسعه کسب‌وکار، بازارهای هدف، اقامت قانونی و نحوه همکاری با گروه مهام.'
          }
          imageSrc={pageMeta.heroImage || editorialMedia.approachAtrium.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.approachAtrium.alt}
        />
      )}

      <section className={`${showHero ? 'py-12 md:py-20' : 'pt-32 pb-12 md:pt-40 md:pb-20'} text-right`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search Index Bar */}
          <div className="bg-white rounded-3xl p-5 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در پرسش‌ها و پاسخ‌ها (مثلاً توسعه بازار، اقامت، اروپا، همکاری)..."
                className="w-full pl-10 pr-10 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white focus:outline-none text-xs sm:text-sm text-slate-800 transition-all text-right"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EEF1F3]">
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#0C2340] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-[#EEF1F3] hover:text-[#0C2340]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="text-xs text-slate-500 font-medium self-end sm:self-auto tabular-nums">
                <span>
                  نمایش {filteredFaqs.length} از {faqs.length} پرسش
                </span>
              </div>
            </div>
          </div>

          {/* Hairline Accordion List or Empty State */}
          {filteredFaqs.length > 0 ? (
            <div className="bg-white rounded-3xl border border-[#BAC3CE]/40 px-6 sm:px-8 divide-y divide-[#BAC3CE]/50">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = !!openIds[faq.id];
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full py-6 text-right flex items-center justify-between gap-4 group focus:outline-none cursor-pointer"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        <span className="text-xs font-bold text-[#3658B6] tabular-nums shrink-0 mt-1 sm:mt-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <div
                        className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'rotate-180 bg-[#0C2340] border-[#0C2340] text-white'
                            : 'border-[#BAC3CE] text-slate-600 group-hover:border-[#3658B6]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pr-7 pb-6 pt-1 text-right">
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line text-justify text-justify-inter-word">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-10 border border-[#BAC3CE]/40 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#0C2340]">پرسشی با عبارت مورد نظر پیدا نشد</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                می‌توانید عبارت جستجو را ویرایش کنید یا پرسش اختصاصی خود را با کارشناسان گروه مهام در میان بگذارید.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-4 py-2 bg-[#EEF1F3] hover:bg-[#BAC3CE]/40 text-[#0C2340] text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  نمایش همه پرسش‌ها
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-4 py-2 bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  ارسال پرسش در فرم ارتباط
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="faq" onNavigate={onNavigate} />

      {/* Still Have Questions Parallax Banner */}
      <ParallaxImageBand
        imageSrc={editorialMedia.ctaLounge.src}
        imageAlt={editorialMedia.ctaLounge.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
        className="text-white"
      >
        <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <h3 className="text-lg sm:text-2xl font-bold">پاسخ سوال خود را پیدا نکردید؟</h3>
            <p className="text-xs sm:text-sm text-slate-200">
              کارشناسان گروه مهام آماده پاسخ‌گویی به شرایط و پرسش‌های منحصربه‌فرد شما هستند.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shrink-0 transition-colors cursor-pointer shadow-lg"
          >
            <span>طرح پرسش در فرم ارتباط</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </ParallaxImageBand>
    </div>
  );
};
