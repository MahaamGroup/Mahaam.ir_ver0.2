import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../../content/siteConfig';
import { InstitutionalSeal } from '../../content/credibility';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsFooterConfig } from '../../lib/siteCmsStore';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [footer, setFooter] = useState<CmsFooterConfig>(() => siteCmsStore.getFooter());
  const [seals, setSeals] = useState<InstitutionalSeal[]>(
    () => siteCmsStore.getActiveCredibility().institutionalSeals
  );

  useEffect(() => {
    const handleCmsUpdate = () => {
      setFooter(siteCmsStore.getFooter());
      setSeals(siteCmsStore.getActiveCredibility().institutionalSeals);
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
  }, []);

  const handleLinkClick = (path: string) => {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      window.location.assign(path);
      return;
    }
    onNavigate(path);
    if (!path.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeColumns = (footer.columns || []).filter((c) => !c.isHidden && !c.isDeleted);
  const showSeals = footer.showSeals !== false && seals.length > 0;
  const sealsTitle = footer.sealsTitle || 'مجوزها و نمادهای رسمی ثبت و نظارت';
  const signatureKicker = footer.signatureKicker || 'شروع گفت‌وگو با گروه مهام';
  const signatureTitle = footer.signatureTitle || 'فرصت‌های بین‌المللی خود را بررسی کنید';
  const signatureCtaText = footer.signatureCtaText || 'درخواست جلسه تخصصی';
  const signatureCtaUrl = footer.signatureCtaUrl || '/contact#contact-form-section';

  return (
    <footer className="bg-[#081525] text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Footer Signature Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-white/10 text-right">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-semibold tracking-wider text-[#9FC9E8] block">
              {signatureKicker}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              {signatureTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick(signatureCtaUrl)}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-all cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{signatureCtaText}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Main 12-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 text-right">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <div className="inline-block bg-white rounded-2xl p-2.5 shadow-md border border-white/20">
              <img
                src="/site_logo.png"
                alt="لوگوی رسمی گروه بین‌المللی مهام"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed text-justify text-justify-inter-word">
              {footer.aboutText || siteConfig.description}
            </p>

            {/* Editable Regulatory & Institutional Trust Seals */}
            {showSeals && (
              <div className="pt-1">
                <span className="text-[11px] font-semibold text-[#9FC9E8] block mb-2.5">
                  {sealsTitle}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {seals.map((seal) => (
                    <button
                      key={seal.id}
                      type="button"
                      onClick={() => handleLinkClick(seal.href || '/about#official-licenses')}
                      title={seal.subtitle ? `${seal.title} — ${seal.subtitle}` : seal.title}
                      className="h-12 w-12 rounded-xl bg-white p-1.5 border border-white/20 shadow-sm hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
                    >
                      <img
                        src={seal.image}
                        alt={seal.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dynamic Columns Cluster */}
          <div
            className={`lg:col-span-6 grid grid-cols-2 ${
              activeColumns.length >= 4
                ? 'sm:grid-cols-4'
                : activeColumns.length === 3
                  ? 'sm:grid-cols-3'
                  : 'sm:grid-cols-2'
            } gap-6`}
          >
            {activeColumns.map((col) => {
              const activeLinks = (col.links || []).filter((l) => !l.isHidden && !l.isDeleted);
              return (
                <div key={col.id} className="space-y-4">
                  <h4 className="text-white text-sm font-semibold tracking-wide">
                    {col.title}
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-400">
                    {activeLinks.map((link) => (
                      <li key={link.id}>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(link.href)}
                          className="hover:text-white transition-colors cursor-pointer text-right leading-relaxed"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Contact and Address Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-semibold tracking-wide">
              اطلاعات ارتباط
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9FC9E8] shrink-0 mt-0.5" />
                <span className="leading-snug">{footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9FC9E8] shrink-0" />
                <span dir="ltr" className="font-mono tabular-nums">
                  {footer.phone1} | {footer.phone2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9FC9E8] shrink-0" />
                <span>{footer.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#9FC9E8] shrink-0" />
                <span>{footer.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        {(() => {
          const bottomLinks = [
            { visible: footer.hidePrivacyLink !== true, label: 'حریم خصوصی و محرمانگی', href: '/privacy' },
            { visible: footer.hideTermsLink !== true, label: 'شرایط و قوانین', href: '/terms' },
            { visible: footer.hideFaqLink !== true, label: 'پرسش‌های متداول', href: '/faq' },
          ].filter((item) => item.visible);

          return (
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>
                {footer.copyrightText || `© ${new Date().getFullYear()} ${siteConfig.name}. تمامی حقوق محفوظ است.`}
              </p>

              {bottomLinks.length > 0 && (
                <div className="flex items-center gap-6">
                  {bottomLinks.map((item, idx) => (
                    <React.Fragment key={item.href}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-700">·</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.href)}
                        className="hover:text-slate-300 transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </footer>
  );
};
