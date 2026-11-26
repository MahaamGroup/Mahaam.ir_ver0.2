import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowLeft, HelpCircle } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { FAQItem } from '../../types';

interface HomeFaqSectionProps {
  onNavigate: (path: string) => void;
}

export const HomeFaqSection: React.FC<HomeFaqSectionProps> = ({ onNavigate }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [faqs, setFaqs] = useState<FAQItem[]>(() => siteCmsStore.getActiveFaqs().slice(0, 4));
  const [meta, setMeta] = useState(() => siteCmsStore.getHomeModules().homeFaq);

  useEffect(() => {
    const sync = () => {
      setFaqs(siteCmsStore.getActiveFaqs().slice(0, 4));
      setMeta(siteCmsStore.getHomeModules().homeFaq);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (meta?.isHidden || meta?.isDeleted || faqs.length === 0) {
    return null;
  }

  const homeFaqs = faqs;

  return (
    <section className="py-24 md:py-32 bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#BAC3CE]/60 text-right">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <HelpCircle className="w-4 h-4" />
              <span>{meta?.kicker || 'پاسخ به ابهامات رایج'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans tracking-wider uppercase text-[11px]">
                {meta?.kickerEn || 'FAQ'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340]">
              {meta?.title || 'آنچه معمولاً از گروه مهام می‌پرسند'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/faq')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#0C2340] transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>{meta?.linkText || 'مشاهده همه پرسش‌ها و پاسخ‌های تفصیلی'}</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hairline Accordion Rows */}
        <div className="divide-y divide-[#BAC3CE]/60 border-b border-[#BAC3CE]/60">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-6 sm:py-7 text-right flex items-center justify-between gap-6 group focus:outline-none cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="text-xs font-bold text-[#3658B6] tabular-nums shrink-0 mt-1 sm:mt-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-lg font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-[#0C2340] border-[#0C2340] text-white'
                        : 'border-[#BAC3CE] text-slate-600 group-hover:border-[#3658B6] group-hover:text-[#3658B6]'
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
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pr-8 sm:pr-10 pb-7 pl-4 text-right">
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
      </div>
    </section>
  );
};
