import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Building2,
  ZoomIn,
  ArrowLeft,
  Globe2,
  Award,
  ChevronDown,
  ChevronUp,
  Stethoscope,
} from 'lucide-react';
import {
  ClientCategory,
  OfficialLicense,
} from '../../content/credibility';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsCredibilityConfig } from '../../lib/siteCmsStore';
import { editorialMedia } from '../../content/editorialMedia';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { DocumentLightboxModal, LightboxItem } from './DocumentLightboxModal';

interface CredibilityOverviewSectionProps {
  onNavigate: (path: string) => void;
}

type LicenseFilter = 'همه' | OfficialLicense['category'];

export const CredibilityOverviewSection: React.FC<CredibilityOverviewSectionProps> = ({
  onNavigate,
}) => {
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getActiveCredibility()
  );
  const [overviewConfig, setOverviewConfig] = useState(
    () => siteCmsStore.getHomeModules().credibilityOverview
  );
  const [activeLicenseFilter, setActiveLicenseFilter] = useState<LicenseFilter>('همه');
  const [activeClientCategory, setActiveClientCategory] = useState<ClientCategory>('all');
  const [showAllClients, setShowAllClients] = useState<boolean>(false);

  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      setCredibility(siteCmsStore.getActiveCredibility());
      setOverviewConfig(siteCmsStore.getHomeModules().credibilityOverview);
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const licenseCategories: { key: LicenseFilter; label: string }[] = [
    { key: 'همه', label: `همه اسناد (${credibility.officialLicenses.length})` },
    { key: 'تجاری و صادراتی', label: 'تجاری و صادراتی' },
    { key: 'دیپلماتیک و دولتی', label: 'دیپلماتیک و دولتی' },
    { key: 'صنفی و گردشگری', label: 'صنفی و گردشگری' },
    { key: 'بانکی و بیمه‌ای', label: 'بانکی و بیمه‌ای' },
  ];

  const filteredLicenses = useMemo(() => {
    if (activeLicenseFilter === 'همه') return credibility.officialLicenses;
    return credibility.officialLicenses.filter(
      (item) => item.category === activeLicenseFilter
    );
  }, [activeLicenseFilter, credibility.officialLicenses]);

  const clientCategories: { key: ClientCategory; label: string }[] = [
    { key: 'all', label: `همه مراکز (${credibility.trustedClients.length})` },
    {
      key: 'health',
      label: `سلامت، بیمارستان‌ها و کلینیک‌ها (${
        credibility.trustedClients.filter((c) => c.category === 'health').length
      })`,
    },
    {
      key: 'brands',
      label: `پلتفرم‌ها و برندهای ملی (${
        credibility.trustedClients.filter((c) => c.category === 'brands').length
      })`,
    },
    {
      key: 'home_industry',
      label: `صنعت، دکوراسیون و خدمات (${
        credibility.trustedClients.filter((c) => c.category === 'home_industry').length
      })`,
    },
  ];

  const filteredClients = useMemo(() => {
    if (activeClientCategory === 'all') return credibility.trustedClients;
    return credibility.trustedClients.filter(
      (c) => c.category === activeClientCategory
    );
  }, [activeClientCategory, credibility.trustedClients]);

  const visibleClients = showAllClients ? filteredClients : filteredClients.slice(0, 18);

  if (overviewConfig?.isHidden || overviewConfig?.isDeleted) {
    return null;
  }

  const openLicenseLightbox = (idx: number) => {
    setLightboxItems(
      filteredLicenses.map((lic) => ({
        id: lic.id,
        title: lic.title,
        subtitle: `${lic.authority} · ${lic.category}`,
        description: lic.context,
        image: lic.image,
      }))
    );
    setLightboxIndex(idx);
  };

  const openCongressLightbox = (idx: number) => {
    setLightboxItems(
      credibility.scientificEvents.map((c) => ({
        id: c.id,
        title: `${c.edition} ${c.title}`,
        subtitle: `${c.organizer} · ${c.venue}`,
        description: c.summary,
        image: c.image,
      }))
    );
    setLightboxIndex(idx);
  };

  return (
    <section
      id="institutional-credibility"
      className="bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/40"
    >
      {/* 1. Full-Bleed Parallax Architectural Proof Interlude + Animated Count-up Stats */}
      <ParallaxImageBand
        imageSrc={editorialMedia.proofColonnade.src}
        imageAlt={editorialMedia.proofColonnade.alt}
        scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/85 to-[#081525]/80"
        className="border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 space-y-14 text-white">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-[#9FC9E8]">
              <ShieldCheck className="w-4 h-4" />
              <span>{overviewConfig?.kicker || 'کارنامه مستند و پشتوانه حاکمیتی'}</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="font-sans tracking-wider uppercase text-[11px] text-slate-300">
                {overviewConfig?.kickerEn || 'Verified Track Record'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
              {overviewConfig?.title ||
                'اعتماد بیش از ۸۱ سازمان، مجوزهای حاکمیتی و بیش از ۲۵ سال سابقه اجرایی'}
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed text-justify text-justify-inter-word">
              {overviewConfig?.subtitle ||
                'اعتبار گروه بین‌المللی مهام بر پایه اسناد واقعی، معرفی‌نامه‌های رسمی وزارتخانه‌ها و نهادهای بازرگانی کشور، همکاری مستقیم با شبکه بیمارستان‌ها و برندهای معتبر ملی و اجرای ده‌ها پروژه بین‌المللی از اروپا تا ژاپن بنا شده است.'}
            </p>
          </div>

          {/* 6 Animated Counters Grid */}
          {credibility.executiveStats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {credibility.executiveStats.map((stat, idx) => (
                <motion.div
                  key={stat.id || idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/15 hover:border-[#9FC9E8]/50 hover:bg-white/10 transition-all text-right flex flex-col justify-between space-y-3"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    <AnimatedCounter value={stat.value} durationMs={1350} />
                  </div>
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <div className="text-xs font-bold text-[#9FC9E8] leading-snug">
                      {stat.label}
                    </div>
                    <p className="text-[11px] text-slate-300/90 leading-relaxed text-justify text-justify-inter-word">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </ParallaxImageBand>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 space-y-20">
        {/* 2. Official Licenses, Government Permits & Institutional Approval Letters */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-right">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Award className="w-4 h-4" />
                <span>اسناد قابل مشاهده و راستی‌آزمایی</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
                {overviewConfig?.licensesTitle || 'مجوزها، پروانه‌ها و نامه‌های تأییدیه سازمان‌های رسمی'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                {overviewConfig?.licensesSubtitle ||
                  'بخشی از مجوزهای اعزام هیأت‌های تجاری، معرفی‌نامه‌های دیپلماتیک، پروانه‌های رسمی گردشگری و تفاهم‌نامه‌های همکاری گروه بین‌المللی مهام با نهادهای حاکمیتی و مالی کشور؛ روی هر سند کلیک کنید تا تصویر کامل آن باز شود.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {licenseCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveLicenseFilter(cat.key)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    activeLicenseFilter === cat.key
                      ? 'bg-[#0C2340] text-white border-[#0C2340] shadow-sm'
                      : 'bg-white text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredLicenses.map((lic, idx) => (
              <button
                key={lic.id}
                type="button"
                onClick={() => openLicenseLightbox(idx)}
                className="group bg-white rounded-2xl border border-[#BAC3CE]/40 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#3658B6]/50 transition-all text-right flex flex-col cursor-pointer"
              >
                <div className="relative h-48 w-full bg-[#EEF1F3] overflow-hidden border-b border-[#BAC3CE]/30">
                  <img
                    src={lic.image}
                    alt={lic.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C2340]/0 group-hover:bg-[#0C2340]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C2340]/90 text-white text-xs font-semibold shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>بزرگ‌نمایی سند</span>
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-[#0D5A63]">
                      {lic.authority}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0C2340] leading-snug group-hover:text-[#3658B6] transition-colors">
                      {lic.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2 text-justify text-justify-inter-word">
                    {lic.context}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Trusting Clients Logo Wall (All 81 Verified Organizations) */}
        <div className="space-y-8 pt-12 border-t border-[#BAC3CE]/50">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-right">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Building2 className="w-4 h-4" />
                <span>شبکه مراکز و سازمان‌های طرف قرارداد</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
                سازمان‌ها، کلینیک‌ها و برندهایی که به گروه بین‌المللی مهام اعتماد کرده‌اند
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                مجموعه‌ای از بیمارستان‌ها، کلینیک‌های تخصصی پزشکی، دندانپزشکی، آزمایشگاه‌ها، پلتفرم‌های پیشرو خرده‌فروشی و مجموعه‌های صنعتی و دکوراسیون همکار در طرح‌ها و خدمات گروه بین‌المللی مهام.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {clientCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setActiveClientCategory(cat.key);
                    setShowAllClients(cat.key !== 'all');
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    activeClientCategory === cat.key
                      ? 'bg-[#3658B6] text-white border-[#3658B6] shadow-sm'
                      : 'bg-white text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {visibleClients.map((client) => (
              <div
                key={client.id}
                className="bg-white rounded-xl p-3.5 border border-[#BAC3CE]/40 shadow-sm hover:shadow-md hover:border-[#3658B6]/40 transition-all flex flex-col items-center justify-between gap-2.5 text-center"
              >
                <div className="h-16 w-full flex items-center justify-center p-1">
                  <img
                    src={client.image}
                    alt={`لوگوی ${client.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-14 w-auto max-w-full object-contain"
                  />
                </div>
                <span className="text-[11px] font-semibold text-[#0C2340] leading-tight line-clamp-2">
                  {client.name}
                </span>
              </div>
            ))}
          </div>

          {filteredClients.length > 18 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllClients((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-[#BAC3CE] text-xs font-semibold text-[#0C2340] shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {showAllClients ? (
                  <>
                    <span>نمایش خلاصه مشتریان</span>
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>
                      مشاهده همه {filteredClients.length} مجموعه طرف قرارداد
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* 4. Documented Scientific Congress Sponsorships & International Delegation Proof */}
        <div className="space-y-8 pt-12 border-t border-[#BAC3CE]/50">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-right">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6DA616]">
                <Stethoscope className="w-4 h-4" />
                <span>حضور مستند در رویدادهای علمی</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0C2340]">
                حمایت مادی و معنوی از کنگره‌های بین‌المللی پزشکی و سوابق اعزام جهانی
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                در کنار سوابق ۹ دوره اعزام هیأت‌های حقوقی به دیوان لاهه، هیأت‌های تجاری نمایشگاه‌های ژاپن (IGAS)، آلمان (ANUGA) و فرانسه (SIVAL)، گروه بین‌المللی مهام حامی مادی و معنوی کنگره‌های تخصصی پزشکی کشور بوده است.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/about#projects-archive')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#081525] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe2 className="w-4 h-4 text-[#9FC9E8]" />
                <span>
                  فهرست کامل{' '}
                  {credibility.completedInternationalProjects.length +
                    credibility.completedNationalProjects.length}{' '}
                  پروژه انجام‌شده
                </span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {credibility.scientificEvents.map((cong, idx) => (
              <button
                key={cong.id}
                type="button"
                onClick={() => openCongressLightbox(idx)}
                className="group bg-white rounded-2xl border border-[#BAC3CE]/40 overflow-hidden shadow-sm hover:shadow-lg transition-all text-right flex flex-col cursor-pointer"
              >
                <div className="h-36 w-full bg-[#081525] overflow-hidden relative">
                  <img
                    src={cong.image}
                    alt={`${cong.edition} ${cong.title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081525]/70 via-transparent to-transparent" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-[#0D5A63]">
                      {cong.edition}
                    </div>
                    <h4 className="text-xs font-bold text-[#0C2340] leading-snug group-hover:text-[#3658B6] transition-colors">
                      {cong.title}
                    </h4>
                  </div>
                  <div className="text-[11px] text-slate-500 leading-snug pt-2 border-t border-[#EEF1F3]">
                    {cong.venue}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Document & Photo Zoom Lightbox */}
      <DocumentLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
