import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronRight, ChevronLeft, FileCheck2 } from 'lucide-react';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
}

interface DocumentLightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export const DocumentLightboxModal: React.FC<DocumentLightboxModalProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex] || typeof document === 'undefined') return null;

  const current = items[activeIndex];
  const hasMultiple = items.length > 1;

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#060E1A]/90 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#BAC3CE]/50 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 py-4 bg-[#0C2340] text-white flex items-center justify-between gap-4 border-b border-white/10 text-right">
          <div className="flex items-center gap-3 min-w-0">
            <FileCheck2 className="w-5 h-5 text-[#9FC9E8] shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white truncate">
                {current.title}
              </h3>
              {current.subtitle && (
                <p className="text-xs text-[#9FC9E8] truncate mt-0.5">
                  {current.subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <span className="text-xs font-mono tabular-nums text-slate-300 px-2">
                {activeIndex + 1} / {items.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنجره پیش‌نمایش"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-res Image Stage */}
        <div className="relative flex-1 bg-[#EEF1F3] flex items-center justify-center p-4 sm:p-6 overflow-auto min-h-[280px]">
          <img
            src={current.image}
            alt={current.title}
            className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg shadow-md bg-white border border-[#BAC3CE]/40"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="مورد قبلی"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-[#0C2340]/85 hover:bg-[#0C2340] text-white shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="مورد بعدی"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-[#0C2340]/85 hover:bg-[#0C2340] text-white shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Description Footer */}
        {current.description && (
          <div className="px-6 py-4 bg-white border-t border-[#BAC3CE]/40 text-right">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify text-justify-inter-word">
              {current.description}
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
