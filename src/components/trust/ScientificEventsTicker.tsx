import React, { useEffect, useState } from 'react';
import { Newspaper, ArrowLeft, Eye } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsCredibilityConfig } from '../../lib/siteCmsStore';
import { DocumentLightboxModal, LightboxItem } from './DocumentLightboxModal';

interface ScientificEventsTickerProps {
  onNavigate?: (path: string) => void;
  inHeader?: boolean;
}

export const ScientificEventsTicker: React.FC<ScientificEventsTickerProps> = ({
  onNavigate,
  inHeader = false,
}) => {
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getActiveCredibility()
  );
  const [tickerConfig, setTickerConfig] = useState(
    () => siteCmsStore.getWidgets().eventsTicker
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      setCredibility(siteCmsStore.getActiveCredibility());
      setTickerConfig(siteCmsStore.getWidgets().eventsTicker);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (
    tickerConfig?.isEnabled === false ||
    tickerConfig?.isHidden ||
    tickerConfig?.isDeleted
  ) {
    return null;
  }

  const events = credibility.scientificEvents;
  if (!events || events.length === 0) return null;

  const tickerLabel = tickerConfig?.label || 'رویدادهای گروه مهام';
  const archiveLabel = tickerConfig?.archiveLinkLabel || 'آرشیو رویدادها';

  const congressItems: LightboxItem[] = events.map((c) => ({
    id: c.id,
    title: `${c.edition} ${c.title}`,
    subtitle: `${c.organizer} · ${c.venue}`,
    description: c.summary,
    image: c.image,
  }));

  const renderTickerSet = (isDuplicate = false) => (
    <div
      dir="rtl"
      className="flex items-center shrink-0 gap-8 px-4"
      aria-hidden={isDuplicate}
    >
      {events.map((cong, idx) => (
        <button
          key={`${isDuplicate ? 'dup' : 'orig'}-${cong.id}`}
          type="button"
          tabIndex={isDuplicate ? -1 : 0}
          onClick={() => setLightboxIndex(idx)}
          className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-slate-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer group py-0.5"
        >
          <span className="text-[#9FC9E8] font-semibold">
            {cong.edition}
          </span>
          <span className="font-medium group-hover:underline underline-offset-4">
            {cong.title}
          </span>
          {cong.venue && (
            <span className="text-slate-400 text-[11px]">
              ({cong.venue.split('،')[0]})
            </span>
          )}
          <Eye className="w-3.5 h-3.5 text-[#6DA616] opacity-80 group-hover:opacity-100 transition-opacity" />
          <span aria-hidden="true" className="text-white/20 mr-4">
            |
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div
        role="region"
        aria-label={tickerLabel}
        className={`bg-[#081525]/95 backdrop-blur-md text-white border-b border-white/15 ${
          inHeader ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center gap-3 ${inHeader ? 'h-9 sm:h-10' : 'h-11'}`}>
            {/* Fixed RTL Label on Right */}
            <div className="flex items-center gap-2 shrink-0 pl-3 border-l border-white/15 text-[11px] sm:text-xs font-bold text-[#9FC9E8]">
              <Newspaper className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6DA616] shrink-0" />
              <span className="whitespace-nowrap">
                {tickerLabel}
              </span>
            </div>

            {/* Continuous Sequential Marquee Viewport (Pauses on Hover/Focus) */}
            <div
              dir="ltr"
              className="flex-1 overflow-hidden relative mahaam-ticker-wrapper"
            >
              {/* Subtle Edge Fades */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#081525] to-transparent z-10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#081525] to-transparent z-10"
                aria-hidden="true"
              />

              <div className="mahaam-ticker-track">
                {renderTickerSet(false)}
                {renderTickerSet(true)}
              </div>
            </div>

            {/* Quick Link to Full Section on About Page */}
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/about#scientific-events')}
                className="hidden md:inline-flex items-center gap-1.5 shrink-0 pr-3 border-r border-white/15 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{archiveLabel}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <DocumentLightboxModal
        items={congressItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
};
