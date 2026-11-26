import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { editorialMedia } from '../../content/editorialMedia';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { AnimatedCounter } from '../ui/AnimatedCounter';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [homePage, setHomePage] = useState<CmsPageContent>(() => siteCmsStore.getPageContent('home'));
  const [heroMetrics, setHeroMetrics] = useState(() =>
    siteCmsStore.getActiveCredibility().executiveStats.slice(0, 3)
  );

  useEffect(() => {
    const sync = () => {
      setHomePage(siteCmsStore.getPageContent('home'));
      setHeroMetrics(siteCmsStore.getActiveCredibility().executiveStats.slice(0, 3));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  if (homePage.heroVisible === false || homePage.heroDeleted) {
    return null;
  }

  const scrollToBelowHero = () => {
    const el =
      document.getElementById('positioning-section') ||
      document.getElementById('opportunity-areas') ||
      document.getElementById('audiences-spotlight');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#081525] text-white pt-32 pb-10 md:pt-40 md:pb-14"
    >
      {/* Full-Bleed Parallax Architectural Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-6 -bottom-12 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <img
          src={homePage.heroImage || editorialMedia.heroPavilion.src}
          alt={homePage.heroAlt || editorialMedia.heroPavilion.alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </motion.div>

      {/* Atmospheric Multi-Layer Scrim for Guaranteed Ink Contrast */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#081525] via-[#0C2340]/72 to-[#081525]/68"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-l from-[#081525]/88 via-[#081525]/40 to-transparent"
        aria-hidden="true"
      />

      {/* Main Centered/Right-Aligned Editorial Composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8"
      >
        <div className="max-w-3xl space-y-7 text-right">
          {/* Typographic Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#9FC9E8] tracking-wide"
          >
            <span>{homePage.heroKicker || 'توسعه کسب‌وکار، برنامه‌های تخصصی و فرصت‌های اقتصادی'}</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span className="text-slate-300 font-sans text-[11px] tracking-wider uppercase">
              {homePage.heroKickerEn || 'Mahaam International Group'}
            </span>
          </motion.div>

          {/* Display H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.24] tracking-tight text-white text-balance"
          >
            {homePage.heroTitle || 'فرصت‌های بین‌المللی برای توسعه فعالیت، کسب‌وکار و سرمایه‌گذاری'}
          </motion.h1>

          {/* Narrative Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl text-justify text-justify-inter-word"
          >
            {homePage.heroSubtitle ||
              'گروه مهام با تجربه بین‌المللی و شبکه ارتباطی خود، زمینه توسعه کسب‌وکار، فعالیت حرفه‌ای و فرصت‌های اقتصادی در بازارهای منتخب را فراهم می‌کند.'}
          </motion.p>

          {/* Clean Action Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
          >
            <button
              type="button"
              onClick={() => onNavigate(homePage.heroButtonPrimaryUrl || '/contact#contact-form-section')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] active:scale-[0.98] rounded-xl shadow-xl shadow-[#3658B6]/25 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>{homePage.heroButtonPrimaryText || 'درخواست جلسه تخصصی'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(homePage.heroButtonSecondaryUrl || '/opportunities')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-200 hover:text-white border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>{homePage.heroButtonSecondaryText || 'بررسی فرصت‌ها'}</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Hairline Proof & Scroll Cue Band */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 border-t border-white/15"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-2xl text-right">
            {heroMetrics.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-lg sm:text-2xl font-bold text-white">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-[11px] sm:text-xs text-slate-300 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToBelowHero}
            className="hidden md:inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer group self-end md:self-auto"
          >
            <span>بررسی حوزه‌های فرصت</span>
            <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 group-hover:translate-y-0.5 transition-all">
              <ChevronDown className="w-4 h-4" />
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
