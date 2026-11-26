import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface EditorialPageHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  onNavigate?: (path: string) => void;
  kicker: string;
  kickerEn?: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  maxWidthClass?: string;
  children?: React.ReactNode;
}

export const EditorialPageHero: React.FC<EditorialPageHeroProps> = ({
  breadcrumbs,
  onNavigate,
  kicker,
  kickerEn,
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  maxWidthClass = 'max-w-6xl',
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#081525] text-white pt-32 pb-16 md:pt-40 md:pb-24 border-b border-white/10 text-right">
      {/* Background Architectural Photograph + Dark Editorial Scrim */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.img
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          initial={{ scale: 1.07, opacity: 0.35 }}
          animate={{ scale: 1, opacity: 0.42 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/75" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#081525]/90 via-[#081525]/45 to-transparent" />
      </div>

      <div className={`relative z-10 ${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8 space-y-6`}>
        {/* Subtle Integrated Editorial Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && onNavigate && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            aria-label="مسیریاب صفحه"
            className="flex items-center gap-2 flex-wrap text-xs text-slate-300/90 pb-2 border-b border-white/10"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#9FC9E8]" />
              <span>خانه</span>
            </button>

            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={idx}>
                  <ChevronLeft className="w-3.5 h-3.5 text-white/30 rotate-180" />
                  {isLast || !item.path ? (
                    <span className="text-white font-semibold truncate max-w-xs sm:max-w-md">
                      {item.label}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate(item.path!)}
                      className="hover:text-white transition-colors truncate max-w-xs cursor-pointer"
                    >
                      {item.label}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </motion.nav>
        )}

        {/* Context Kicker (Zero-Pill Typographic) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#9FC9E8] tracking-wide"
        >
          <span>{kicker}</span>
          {kickerEn && (
            <>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-slate-300 font-sans tracking-wider text-[11px] uppercase">
                {kickerEn}
              </span>
            </>
          )}
        </motion.div>

        {/* Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.28] max-w-4xl text-balance"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl text-justify text-justify-inter-word"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Secondary Description */}
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm text-slate-300/90 leading-relaxed max-w-2xl text-justify text-justify-inter-word"
          >
            {description}
          </motion.p>
        )}

        {/* Slot for CTA buttons, persona lists, etc. */}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};
