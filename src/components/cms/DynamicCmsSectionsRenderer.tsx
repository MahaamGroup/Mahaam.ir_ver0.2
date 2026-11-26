import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsSection } from '../../lib/siteCmsStore';
import { RevealSection } from '../ui/RevealSection';

interface DynamicCmsSectionsRendererProps {
  slug: string;
  onNavigate?: (path: string) => void;
}

/**
 * Renders any custom CMS sections created in the Admin Page Builder
 * (sections without a hardcoded `sectionKey`) so admins can add, edit, hide,
 * or soft-delete custom sections on any page.
 */
export const DynamicCmsSectionsRenderer: React.FC<DynamicCmsSectionsRendererProps> = ({
  slug,
  onNavigate,
}) => {
  const [sections, setSections] = useState<CmsSection[]>(() =>
    siteCmsStore.getPageContent(slug).sections
  );

  useEffect(() => {
    const sync = () => setSections(siteCmsStore.getPageContent(slug).sections);
    sync();
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, [slug]);

  const customSections = (sections || [])
    .filter(
      (sec) =>
        !sec.sectionKey &&
        !sec.isDeleted &&
        sec.isVisible !== false &&
        !sec.isHidden
    )
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  if (customSections.length === 0) return null;

  const handleAction = (url?: string) => {
    if (!url) return;
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.location.assign(url);
      return;
    }
    if (onNavigate) {
      onNavigate(url);
      if (!url.includes('#')) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-0">
      {customSections.map((sec, idx) => {
        const activeCards = (sec.cards || []).filter((c) => !c.isHidden && !c.isDeleted);
        const bgClass =
          sec.bgStyle === 'navy'
            ? 'bg-[#0C2340] text-white'
            : sec.bgStyle === 'canvas'
            ? 'bg-[#F8F6F1] text-[#0C2340]'
            : sec.bgStyle === 'surface'
            ? 'bg-[#EEF1F3] text-[#0C2340]'
            : 'bg-white text-[#0C2340]';

        const isDark = sec.bgStyle === 'navy';

        return (
          <RevealSection key={sec.id} direction="up" distance={28} delay={idx * 0.04}>
            <section className={`py-16 md:py-24 border-t border-[#BAC3CE]/30 ${bgClass}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right">
                <div className="max-w-3xl space-y-4">
                  {sec.badge && (
                    <span
                      className={`inline-block text-xs font-semibold tracking-wider ${
                        isDark ? 'text-[#9FC9E8]' : 'text-[#0D5A63]'
                      }`}
                    >
                      {sec.badge}
                    </span>
                  )}
                  {sec.title && (
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                      {sec.title}
                    </h2>
                  )}
                  {sec.subtitle && (
                    <p
                      className={`text-sm sm:text-base font-medium leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {sec.subtitle}
                    </p>
                  )}
                  {sec.content && (
                    <p
                      className={`text-sm sm:text-base leading-loose text-justify text-justify-inter-word ${
                        isDark ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {sec.content}
                    </p>
                  )}

                  {sec.image && (
                    <div className="pt-2">
                      <img
                        src={sec.image}
                        alt={sec.title || 'تصویر بخش'}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-96 object-cover rounded-2xl border border-[#BAC3CE]/40 shadow-md"
                      />
                    </div>
                  )}

                  {sec.buttonText && sec.buttonUrl && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleAction(sec.buttonUrl)}
                        className={`inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#6DA616] hover:bg-[#5c8d12] text-white'
                            : 'bg-[#3658B6] hover:bg-[#2B4696] text-white'
                        }`}
                      >
                        <span>{sec.buttonText}</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {activeCards.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {activeCards.map((card) => (
                      <div
                        key={card.id}
                        className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 ${
                          isDark
                            ? 'bg-white/5 border-white/15 text-white'
                            : 'bg-white border-[#BAC3CE]/50 text-[#0C2340] shadow-xs'
                        }`}
                      >
                        <div className="space-y-2.5">
                          {card.image && (
                            <img
                              src={card.image}
                              alt={card.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-40 object-cover rounded-xl mb-3"
                            />
                          )}
                          <h3 className="text-base font-bold leading-snug">{card.title}</h3>
                          {card.description && (
                            <p
                              className={`text-xs sm:text-sm leading-relaxed text-justify text-justify-inter-word ${
                                isDark ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {card.description}
                            </p>
                          )}
                        </div>
                        {card.linkText && card.linkUrl && (
                          <button
                            type="button"
                            onClick={() => handleAction(card.linkUrl)}
                            className={`inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer self-start ${
                              isDark ? 'text-[#9FC9E8]' : 'text-[#3658B6]'
                            }`}
                          >
                            <span>{card.linkText}</span>
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </RevealSection>
        );
      })}
    </div>
  );
};
