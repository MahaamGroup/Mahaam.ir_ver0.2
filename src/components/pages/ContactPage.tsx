import React, { useEffect, useState } from 'react';
import { siteConfig } from '../../content/siteConfig';
import { editorialMedia } from '../../content/editorialMedia';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsFooterConfig,
  CmsPageContent,
  CmsContactPageContent,
} from '../../lib/siteCmsStore';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { ParallaxImageBand } from '../ui/ParallaxImageBand';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [footerCms, setFooterCms] = useState<CmsFooterConfig>(() => siteCmsStore.getFooter());
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('contact')
  );
  const [contactCms, setContactCms] = useState<CmsContactPageContent>(() =>
    siteCmsStore.getContactPageContent()
  );

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [audienceType, setAudienceType] = useState('مدیریت و کسب‌وکار');
  const [subject, setSubject] = useState('توسعه کسب‌وکار');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  useEffect(() => {
    const sync = () => {
      setFooterCms(siteCmsStore.getFooter());
      setPageMeta(siteCmsStore.getPageContent('contact'));
      setContactCms(siteCmsStore.getContactPageContent());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  useDocumentMeta({
    title: pageMeta.pageTitle || 'ارتباط با ما | شروع گفت‌وگو درباره فرصت‌های بین‌المللی',
    description:
      pageMeta.metaDescription ||
      'درخواست جلسه تخصصی و بررسی شرایط همکاری با گروه بین‌المللی مهام؛ شماره تماس مستقیم ۰۲۱-۲۲۶۶۳۰۰۱ و نشانی دفتر مرکزی تهران.',
    canonicalPath: '/contact',
  });

  const handleSelectIntent = (newSubject: string, directToAssessment?: boolean) => {
    if (directToAssessment) {
      onNavigate('/decision-engine');
      return;
    }
    setSubject(newSubject);
    const formElement = document.getElementById('contact-form-section');
    formElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    const code = `${siteCmsStore.getSystemMessages().trackingCodePrefix || 'MHM'}-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

    siteCmsStore.addSubmission({
      formId: 'contact-page-inquiry',
      formTitle: `درخواست جلسه تخصصی (${subject})`,
      formSlug: 'contact',
      trackingCode: code,
      applicantName: fullName,
      fullName,
      applicantPhone: phone.trim(),
      phone: phone.trim(),
      status: 'new',
      answers: {
        'نام و نام خانوادگی': fullName,
        'حوزه فعالیت': audienceType,
        'موضوع مورد نظر': subject,
        'تلفن / راه ارتباطی': phone.trim(),
        ...(email.trim() ? { 'ایمیل': email.trim() } : {}),
        ...(message.trim() ? { 'توضیحات تکمیلی': message.trim() } : {}),
      },
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setTrackingCode(code);
      setSubmitted(true);
    }, 350);
  };

  const contactPhone = footerCms.phone1 || siteConfig.contact.phone;
  const contactPhoneSecondary = footerCms.phone2 || siteConfig.contact.phoneSecondary;
  const contactEmail = footerCms.email || footerCms.contactInfo?.email || siteConfig.contact.email;
  const contactAddress =
    footerCms.address || footerCms.contactInfo?.address || siteConfig.contact.address;
  const contactHours =
    footerCms.workingHours || footerCms.contactInfo?.workingHours || siteConfig.contact.workingHours;

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;
  const activeIntents = contactCms.intentsSection.items.filter((i) => !i.isHidden && !i.isDeleted);
  const activeAfterSteps = contactCms.afterStepsSection.steps.filter(
    (s) => !s.isHidden && !s.isDeleted
  );
  const activeContactFaqs = contactCms.faqsSection.items.filter((f) => !f.isHidden && !f.isDeleted);

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'ارتباط با گروه مهام' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'نقطه ورود هوشمند'}
          kickerEn={pageMeta.heroKickerEn || 'Contact Mahaam'}
          title={pageMeta.heroTitle || 'از کجا شروع کنیم؟'}
          subtitle={
            pageMeta.heroSubtitle ||
            'هر گفت‌وگوی مؤثر با شناخت درست آغاز می‌شود. اگر در حال بررسی یک تصمیم مهم هستید یا می‌خواهید درباره شرایط خود گفت‌وگو کنید، ابتدا نوع درخواست خود را انتخاب کنید تا ارتباط از مسیر مناسب آغاز شود.'
          }
          imageSrc={pageMeta.heroImage || editorialMedia.ctaLounge.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.ctaLounge.alt}
        />
      )}

      {/* Section 02: Intent Selector Cards */}
      {!contactCms.intentsSection.isHidden &&
        !contactCms.intentsSection.isDeleted &&
        activeIntents.length > 0 && (
          <section
            className={`${showHero ? 'py-16 md:py-24' : 'pt-32 pb-16 md:pt-40 md:pb-24'} border-b border-[#BAC3CE]/40 text-right`}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div>
                <span className="text-xs font-semibold text-[#0D5A63] block mb-1">
                  {contactCms.intentsSection.kicker}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {contactCms.intentsSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {contactCms.intentsSection.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {activeIntents.map((card) => (
                  <div
                    key={card.id}
                    className="bg-white rounded-2xl p-6 border border-[#BAC3CE]/40 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-[#0D5A63] block">
                        {card.badge}
                      </span>
                      <h3 className="text-base font-bold text-[#0C2340]">{card.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectIntent(card.subject, card.directToAssessment)}
                      className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] pt-3 border-t border-[#EEF1F3] cursor-pointer"
                    >
                      <span>{card.buttonText}</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Section 03: Smart Contact Form */}
      {!contactCms.formSection.isHidden && !contactCms.formSection.isDeleted && (
        <section
          id="contact-form-section"
          className={`scroll-mt-24 ${
            !showHero && (contactCms.intentsSection.isHidden || contactCms.intentsSection.isDeleted)
              ? 'pt-32 pb-16 md:pt-40 md:pb-24'
              : 'py-16 md:py-24'
          } bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#BAC3CE]/40 shadow-sm space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#0D5A63] block">
                  {contactCms.formSection.kicker}
                </span>
                <h2 className="text-2xl font-bold text-[#0C2340]">{contactCms.formSection.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {contactCms.formSection.subtitle}
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#6DA616]/20 text-[#6DA616] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0C2340]">درخواست شما با موفقیت ثبت شد</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    کد پیگیری اختصاصی شما:{' '}
                    <span className="font-mono font-bold text-[#3658B6]">{trackingCode}</span> است.
                    تیم مشاوران گروه مهام پس از بررسی اولیه سوابق، ظرف ۲۴ الی ۴۸ ساعت کاری با شما
                    ارتباط برقرار خواهند کرد.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 text-xs text-[#3658B6] hover:underline pt-4 cursor-pointer"
                  >
                    <span>ارسال پیام جدید</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        نام <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="نام"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] focus:ring-1 focus:ring-[#3658B6] transition-all text-right"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        نام خانوادگی <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="نام خانوادگی"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] focus:ring-1 focus:ring-[#3658B6] transition-all text-right"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        شماره تماس مستقیم <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="۰۹۱۲..."
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] focus:ring-1 focus:ring-[#3658B6] transition-all text-right"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        ایمیل رسمی (اختیاری)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] focus:ring-1 focus:ring-[#3658B6] transition-all text-right"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        حوزه فعالیت
                      </label>
                      <select
                        value={audienceType}
                        onChange={(e) => setAudienceType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] transition-all text-right"
                      >
                        <option value="پزشکی و سلامت">پزشکی و سلامت</option>
                        <option value="حقوق و خدمات حرفه‌ای">حقوق و خدمات حرفه‌ای</option>
                        <option value="مدیریت و کسب‌وکار">مدیریت و کسب‌وکار</option>
                        <option value="سرمایه‌گذاری و مشارکت">سرمایه‌گذاری و مشارکت اقتصادی</option>
                        <option value="سایر حوزه‌ها">سایر حوزه‌ها</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        موضوع مورد نظر
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] transition-all text-right"
                      >
                        <option value="توسعه کسب‌وکار">توسعه کسب‌وکار</option>
                        <option value="سرمایه‌گذاری و مشارکت اقتصادی">سرمایه‌گذاری و مشارکت اقتصادی</option>
                        <option value="فعالیت حرفه‌ای بین‌المللی">فعالیت حرفه‌ای بین‌المللی</option>
                        <option value="برنامه‌های تخصصی">برنامه‌های تخصصی</option>
                        <option value="سایر موارد">سایر موارد</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      شرح درخواست یا پیام شما (حداکثر ۱۰۰۰ کاراکتر)
                    </label>
                    <textarea
                      rows={4}
                      maxLength={1000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="توضیح کوتاه درباره موقعیت شغلی، مقاصد مدنظر، یا پرسش‌های خاص شما..."
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] focus:ring-1 focus:ring-[#3658B6] transition-all text-right resize-none"
                    />
                    <div className="flex justify-end text-[10px] text-slate-400 mt-1 tabular-nums">
                      <span>{message.length} / ۱۰۰۰ کاراکتر</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] active:scale-[0.98] rounded-xl shadow-md transition-all cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isSubmitting ? 'در حال ثبت درخواست...' : 'ثبت درخواست ارتباط'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-2 border-t border-[#EEF1F3]">
                    <ShieldCheck className="w-4 h-4 text-[#6DA616] shrink-0" />
                    <span>{contactCms.formSection.securityNote}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Section 04: What Happens After Submission */}
      {!contactCms.afterStepsSection.isHidden &&
        !contactCms.afterStepsSection.isDeleted &&
        activeAfterSteps.length > 0 && (
          <section className="py-16 md:py-24 border-b border-[#BAC3CE]/40 text-right">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div>
                <span className="text-xs font-semibold text-[#0D5A63] block mb-1">
                  {contactCms.afterStepsSection.kicker}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                  {contactCms.afterStepsSection.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#BAC3CE]/50 border border-[#BAC3CE]/40 rounded-3xl bg-white overflow-hidden">
                {activeAfterSteps.map((step, idx) => (
                  <div key={step.id} className="p-7 space-y-3">
                    <span
                      className={`text-2xl font-bold tabular-nums block ${
                        idx % 3 === 0
                          ? 'text-[#3658B6]'
                          : idx % 3 === 1
                            ? 'text-[#0D5A63]'
                            : 'text-[#6DA616]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <h3 className="text-base font-bold text-[#0C2340]">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Section 05: Direct Channels (Synced with CMS) */}
      {!contactCms.directChannelsSection.isHidden && !contactCms.directChannelsSection.isDeleted && (
        <section className="py-16 md:py-24 bg-white border-b border-[#BAC3CE]/40 text-right">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <span className="text-xs font-semibold text-[#0D5A63] block mb-1">
                {contactCms.directChannelsSection.kicker}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0C2340]">
                {contactCms.directChannelsSection.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/40 space-y-2">
                <Phone className="w-5 h-5 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">تلفن تماس</h3>
                <p className="text-xs text-slate-600 font-sans" dir="ltr">
                  {contactPhone} | {contactPhoneSecondary}
                </p>
                <span className="text-[11px] text-slate-400 block pt-1">پاسخ‌گویی ساعات اداری</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/40 space-y-2">
                <Mail className="w-5 h-5 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">مکاتبات رسمی</h3>
                <p className="text-xs text-slate-600 font-sans" dir="ltr">
                  {contactEmail}
                </p>
                <span className="text-[11px] text-slate-400 block pt-1">برای اسناد و مدارک</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/40 space-y-2">
                <MapPin className="w-5 h-5 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">دفتر مرکزی</h3>
                <p className="text-xs text-slate-600 leading-snug">{contactAddress}</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F6F1] border border-[#BAC3CE]/40 space-y-2">
                <Clock className="w-5 h-5 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">ساعات کاری</h3>
                <p className="text-xs text-slate-600 leading-snug">{contactHours}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 06: Contact FAQs */}
      {!contactCms.faqsSection.isHidden &&
        !contactCms.faqsSection.isDeleted &&
        activeContactFaqs.length > 0 && (
          <section className="py-16 md:py-24 bg-[#EEF1F3] border-b border-[#BAC3CE]/40 text-right">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h2 className="text-2xl font-bold text-[#0C2340]">{contactCms.faqsSection.title}</h2>
              <div className="divide-y divide-[#BAC3CE]/50 border-t border-b border-[#BAC3CE]/50 bg-white rounded-3xl px-6 sm:px-8">
                {activeContactFaqs.map((faq) => (
                  <div key={faq.id} className="py-6 space-y-1.5">
                    <h3 className="text-sm font-bold text-[#0C2340]">{faq.question}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      <DynamicCmsSectionsRenderer slug="contact" onNavigate={onNavigate} />

      {/* Final Contact Parallax CTA */}
      {!contactCms.bottomCta.isHidden && !contactCms.bottomCta.isDeleted && (
        <ParallaxImageBand
          imageSrc={editorialMedia.heroPavilion.src}
          imageAlt={editorialMedia.heroPavilion.alt}
          scrimClassName="bg-gradient-to-t from-[#081525] via-[#0C2340]/80 to-[#081525]/70"
          className="text-white text-center"
        >
          <div className="py-20 md:py-28 max-w-3xl mx-auto px-4 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold">{contactCms.bottomCta.title}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              {contactCms.bottomCta.description}
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  const target = contactCms.bottomCta.buttonUrl || '#contact-form-section';
                  if (target.startsWith('#')) {
                    document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    onNavigate(target);
                  }
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-lg transition-colors cursor-pointer"
              >
                <span>{contactCms.bottomCta.buttonText}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </ParallaxImageBand>
      )}
    </div>
  );
};
