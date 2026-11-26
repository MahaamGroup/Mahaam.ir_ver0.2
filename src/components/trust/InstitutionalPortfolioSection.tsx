import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Globe2,
  Award,
  ZoomIn,
  Building2,
  Users,
  Handshake,
  Camera,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ClientCategory } from '../../content/credibility';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsCredibilityConfig } from '../../lib/siteCmsStore';
import { DocumentLightboxModal, LightboxItem } from './DocumentLightboxModal';

type ProjectTab = 'international' | 'national' | 'ongoing';

interface InstitutionalPortfolioSectionProps {
  onNavigate?: (path: string) => void;
}

export const InstitutionalPortfolioSection: React.FC<InstitutionalPortfolioSectionProps> = ({
  onNavigate,
}) => {
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getActiveCredibility()
  );
  const [activeTab, setActiveTab] = useState<ProjectTab>('international');
  const [activeClientCategory, setActiveClientCategory] = useState<ClientCategory>('all');
  const [showAllClients, setShowAllClients] = useState<boolean>(false);

  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => setCredibility(siteCmsStore.getActiveCredibility());
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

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

  const openCongressModal = (idx: number) => {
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

  const openLicenseModal = (idx: number) => {
    setLightboxItems(
      credibility.officialLicenses.map((lic) => ({
        id: lic.id,
        title: lic.title,
        subtitle: `${lic.authority} · ${lic.category}`,
        description: lic.context,
        image: lic.image,
      }))
    );
    setLightboxIndex(idx);
  };

  const openGalleryModal = (idx: number) => {
    setLightboxItems(
      credibility.delegationGallery.map((g) => ({
        id: g.id,
        title: g.title,
        subtitle: g.region,
        description: 'تصویر مستند از برنامه‌های علمی، حقوقی و بازدیدهای تخصصی گروه بین‌المللی مهام.',
        image: g.image,
      }))
    );
    setLightboxIndex(idx);
  };

  return (
    <>
      {/* 1. Documented Scientific Events & Medical Congresses (#scientific-events) */}
      <section
        id="scientific-events"
        className="scroll-mt-32 py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6DA616]">
              <Stethoscope className="w-4 h-4" />
              <span>حضور مستند در رویدادهای علمی</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              حمایت مادی و معنوی از کنگره‌های علمی و پزشکی کشور
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              مشارکت فعال و حمایت مادی و معنوی گروه بین‌المللی مهام از کنگره‌های تخصصی پزشکی و نشست‌های مستقیم با جراحان و متخصصان سراسر کشور؛ روی هر رویداد کلیک کنید تا تصویر و گزارش کامل باز شود.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {credibility.scientificEvents.map((cong, idx) => (
              <motion.button
                key={cong.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => openCongressModal(idx)}
                className="group bg-white rounded-2xl border border-[#BAC3CE]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all text-right flex flex-col cursor-pointer"
              >
                <div className="relative h-40 w-full bg-[#081525] overflow-hidden">
                  <img
                    src={cong.image}
                    alt={`${cong.edition} ${cong.title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C2340]/0 group-hover:bg-[#0C2340]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C2340]/90 text-white text-xs font-semibold">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>مشاهده گزارش</span>
                    </span>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-[#0D5A63]">
                      {cong.edition}
                    </div>
                    <h3 className="text-xs font-bold text-[#0C2340] leading-snug group-hover:text-[#3658B6] transition-colors">
                      {cong.title}
                    </h3>
                  </div>
                  <div className="text-[11px] text-slate-500 leading-snug pt-2 border-t border-[#EEF1F3]">
                    {cong.venue}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Complete Projects & Ongoing MOUs Archive (#projects-archive) */}
      <section
        id="projects-archive"
        className="scroll-mt-32 py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Briefcase className="w-4 h-4" />
                <span>برخی از پروژه‌های انجام‌شده</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                کارنامه{' '}
                {credibility.completedInternationalProjects.length +
                  credibility.completedNationalProjects.length}{' '}
                پروژه انجام‌شده و همکاری‌های راهبردی در دست اجرا
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                مجموعه‌ای مستند از اعزام هیأت‌های حقوقی، پزشکی و تجاری به اروپا و ژاپن در کنار پروژه‌های کلان علمی و آموزش الکترونیکی برای نهادهای ملی در طول بیش از ۲۵ سال فعالیت مستمر.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('international')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  activeTab === 'international'
                    ? 'bg-[#0C2340] text-white border-[#0C2340] shadow-sm'
                    : 'bg-[#F8F6F1] text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
                }`}
              >
                هیأت‌ها و پروژه‌های بین‌المللی ({credibility.completedInternationalProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('national')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  activeTab === 'national'
                    ? 'bg-[#0C2340] text-white border-[#0C2340] shadow-sm'
                    : 'bg-[#F8F6F1] text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
                }`}
              >
                پروژه‌های ملی و فناوری ({credibility.completedNationalProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ongoing')}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                  activeTab === 'ongoing'
                    ? 'bg-[#0C2340] text-white border-[#0C2340] shadow-sm'
                    : 'bg-[#F8F6F1] text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
                }`}
              >
                تفاهم‌نامه‌های جاری و تعهدات بین‌الملل
              </button>
            </div>
          </div>

          {activeTab === 'international' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {credibility.completedInternationalProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-[#F8F6F1] rounded-2xl p-6 border border-[#BAC3CE]/40 hover:border-[#3658B6]/40 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#3658B6]">
                      <span>{proj.date}</span>
                      <span className="text-[#0D5A63]">{proj.location}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0C2340] leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {proj.scope}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#BAC3CE]/30 text-[11px] text-slate-700 font-medium">
                    ترکیب شرکت‌کنندگان: {proj.participants}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'national' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {credibility.completedNationalProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-[#F8F6F1] rounded-2xl p-6 border border-[#BAC3CE]/40 hover:border-[#3658B6]/40 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#0D5A63]">
                      <span>{proj.date}</span>
                      <span className="text-slate-500">{proj.location}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0C2340] leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {proj.scope}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#BAC3CE]/30 text-[11px] text-slate-700 font-medium">
                    طرف همکاری: {proj.participants}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ongoing' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-[#F8F6F1] rounded-2xl p-7 border border-[#BAC3CE]/40 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0C2340]">
                  <Handshake className="w-5 h-5 text-[#3658B6]" />
                  <h3>سازمان‌ها و نهادهای دارای تفاهم‌نامه فعال توسعه روابط بین‌الملل</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {credibility.ongoingPartnerships.map((partner, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-xl p-3.5 border border-[#BAC3CE]/40 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6DA616] shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700 leading-snug font-medium">
                        {partner}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0C2340] text-white rounded-2xl p-7 border border-white/10 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#9FC9E8]">
                  <Globe2 className="w-5 h-5" />
                  <h3>شبکه تعهدات و شرکای بین‌المللی (Smart Partnership)</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed text-justify text-justify-inter-word">
                  در راستای ایجاد هم‌افزایی میان بخش‌های تخصصی کشور با گروه‌های معتبر بین‌المللی، گروه بین‌المللی مهام دارای قراردادهای فعال و برنامه‌های در حال توسعه در محورهای زیر است:
                </p>
                <div className="space-y-3 pt-1">
                  <div>
                    <span className="text-[11px] font-semibold text-[#9FC9E8] block mb-1.5">
                      طرف‌های دارای قرارداد اجرایی فعال:
                    </span>
                    <div className="text-xs font-semibold text-white">
                      {credibility.internationalCommitments.activeContracts.join(' · ')}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <span className="text-[11px] font-semibold text-[#9FC9E8] block mb-1.5">
                      کشورها و حوزه‌های هدف در حال تعامل و تبادل هیأت:
                    </span>
                    <div className="text-xs text-slate-200 leading-relaxed">
                      {credibility.internationalCommitments.negotiatingRegions.join(' · ')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Trusting Clients & Organizations Network (#trusted-clients) */}
      <section
        id="trusted-clients"
        className="scroll-mt-32 py-16 md:py-24 bg-[#F8F6F1] border-b border-[#BAC3CE]/40 text-right"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Building2 className="w-4 h-4" />
                <span>شبکه مراکز و سازمان‌های طرف قرارداد</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {credibility.trustedClients.length} سازمان، بیمارستان، کلینیک و برند ملی طرف اعتماد گروه مهام
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                فهرست کامل بیمارستان‌ها، کلینیک‌های تخصصی، آزمایشگاه‌ها، پلتفرم‌های خرده‌فروشی و مجموعه‌های صنعتی و دکوراسیون که با گروه بین‌المللی مهام همکاری و قرارداد رسمی دارند.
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
      </section>

      {/* 4. Official Licenses Gallery (Zoomable) + Government Seals (#official-licenses) */}
      <section
        id="official-licenses"
        className="scroll-mt-32 py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#6DA616]">
              <Award className="w-4 h-4 text-[#6DA616]" />
              <span>مجوزها و تأییدیه‌ها</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              اسناد صلاحیت حاکمیتی و معرفی‌نامه‌های نهادی
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              تصویر کامل مجوزهای سازمان توسعه تجارت، معرفی‌نامه‌های وزارت امور خارجه، ابلاغیه سازمان شهرک‌های صنعتی به ۳۱ استان، احکام انجمن صنفی و قراردادهای بیمه و بانکی؛ جهت بررسی جزئیات روی هر سند کلیک کنید.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {credibility.officialLicenses.map((lic, idx) => (
              <button
                key={lic.id}
                type="button"
                onClick={() => openLicenseModal(idx)}
                className="group bg-white rounded-2xl border border-[#BAC3CE]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all text-right flex flex-col cursor-pointer"
              >
                <div className="relative h-44 w-full bg-[#F8F6F1] border-b border-[#BAC3CE]/30 overflow-hidden">
                  <img
                    src={lic.image}
                    alt={lic.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0C2340]/0 group-hover:bg-[#0C2340]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C2340]/90 text-white text-xs font-semibold">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>مشاهده کامل سند</span>
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#0D5A63]">
                    {lic.authority}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#0C2340] leading-snug">
                    {lic.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* 4 Institutional Trust Seals */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#BAC3CE]/40 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0C2340] mb-6">
              <ShieldCheck className="w-4 h-4 text-[#6DA616]" />
              <span>نشان‌ها و نمادهای رسمی ثبت و نظارت</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {credibility.institutionalSeals.map((seal) => {
                const isExternal = seal.href && /^https?:\/\//i.test(seal.href);
                const content = (
                  <>
                    <div className="w-16 h-16 rounded-xl bg-white p-2 border border-[#BAC3CE]/30 shrink-0 flex items-center justify-center">
                      <img
                        src={seal.image}
                        alt={seal.title}
                        referrerPolicy="no-referrer"
                        className="max-h-12 w-auto object-contain"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[#0C2340] leading-snug">
                        {seal.title}
                      </div>
                      <div className="text-[11px] text-slate-600 leading-snug">
                        {seal.subtitle}
                      </div>
                    </div>
                  </>
                );

                if (isExternal) {
                  return (
                    <a
                      key={seal.id}
                      href={seal.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/30 hover:border-[#3658B6]/50 transition-colors flex items-center gap-4 text-right"
                    >
                      {content}
                    </a>
                  );
                }

                if (seal.href && onNavigate) {
                  return (
                    <button
                      key={seal.id}
                      type="button"
                      onClick={() => onNavigate(seal.href!)}
                      className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/30 hover:border-[#3658B6]/50 transition-colors flex items-center gap-4 text-right cursor-pointer"
                    >
                      {content}
                    </button>
                  );
                }

                return (
                  <div
                    key={seal.id}
                    className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/30 flex items-center gap-4"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Delegation Field Gallery (#delegation-gallery) */}
      <section
        id="delegation-gallery"
        className="scroll-mt-32 py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
              <Camera className="w-4 h-4" />
              <span>گزارش تصویری مأموریت‌های بین‌المللی</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
              تصاویر واقعی از اعزام‌ها، دانشگاه‌های اروپا و نهادهای بین‌المللی
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
              مستندات میدانی از حضور هیأت‌های متخصصان و مدیران ایرانی در دانشگاه سوربون پاریس، مقر سازمان ملل در ژنو، موزه لوور، وین و مراکز پیشرو اروپایی.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {credibility.delegationGallery.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openGalleryModal(idx)}
                className="group relative rounded-2xl overflow-hidden border border-[#BAC3CE]/40 bg-[#081525] text-right shadow-sm hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="h-52 w-full overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-white border-t border-[#BAC3CE]/30 space-y-1">
                  <div className="text-[11px] font-semibold text-[#0D5A63]">
                    {photo.region}
                  </div>
                  <div className="text-xs font-bold text-[#0C2340] leading-snug line-clamp-2">
                    {photo.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ecosystem Subsidiaries & Executive Leadership Team */}
      <section className="py-16 md:py-24 bg-[#F8F6F1] border-b border-[#BAC3CE]/40 text-right">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Subsidiaries */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Building2 className="w-4 h-4" />
                <span>ساختار هلدینگ و بازوهای اجرایی</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                شرکت‌ها، مؤسسات علمی و سامانه‌های زیرمجموعه گروه بین‌المللی مهام
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {credibility.ecosystemSubsidiaries.map((sub, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#BAC3CE]/40 shadow-sm space-y-2.5"
                >
                  <div className="text-[11px] font-semibold text-[#3658B6]">
                    {sub.authority}
                  </div>
                  <h3 className="text-base font-bold text-[#0C2340]">
                    {sub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                    {sub.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Team */}
          <div className="space-y-8 pt-6 border-t border-[#BAC3CE]/40">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                <Users className="w-4 h-4" />
                <span>تیم راهبری و اجرایی</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                مدیریت ارشد و راهبران تخصصی گروه بین‌المللی مهام
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {credibility.executiveLeadership.map((leader, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 shadow-sm space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-[#0C2340]">
                      {leader.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#0D5A63] leading-snug">
                      {leader.role}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word pt-2 border-t border-[#EEF1F3]">
                    {leader.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DocumentLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
};
