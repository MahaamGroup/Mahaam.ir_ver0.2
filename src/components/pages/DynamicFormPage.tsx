import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteCmsStore, CmsCustomForm, FormSubmissionRecord } from '../../lib/siteCmsStore';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Send,
  User,
  Phone,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface DynamicFormPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const DynamicFormPage: React.FC<DynamicFormPageProps> = ({ slug, onNavigate }) => {
  const form: CmsCustomForm | undefined = useMemo(() => {
    return siteCmsStore.getFormBySlug(slug);
  }, [slug]);

  useDocumentMeta({
    title: form ? `${form.title} | گروه بین‌المللی مهام` : 'فرم ارزیابی اختصاصی',
    description: form?.description || 'فرم اختصاصی ثبت درخواست و ارزیابی شایستگی گروه بین‌المللی مهام',
    canonicalPath: `/forms/${slug}`,
  });

  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<FormSubmissionRecord | null>(null);
  const [validationError, setValidationError] = useState('');

  if (!form) {
    return (
      <div className="bg-[#F8F6F1] min-h-screen text-right">
        <EditorialPageHero
          breadcrumbs={[{ label: 'فرم‌ها و ارزیابی‌ها', path: '/decision-engine' }]}
          onNavigate={onNavigate}
          kicker="فرم ارزیابی اختصاصی"
          title="فرم درخواستی یافت نشد"
          subtitle="ممکن است نشانی این فرم تغییر کرده یا توسط مدیریت غیرفعال شده باشد."
          imageSrc={editorialMedia.approachAtrium.src}
          imageAlt={editorialMedia.approachAtrium.alt}
        />
        <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-6 py-2.5 rounded-xl bg-[#3658B6] text-white text-xs font-semibold cursor-pointer hover:bg-[#2B4696]"
          >
            بازگشت به صفحه اصلی
          </button>
        </div>
      </div>
    );
  }

  const currentStep = form.steps[currentStepIdx];
  const isFinalContactStep = currentStepIdx === form.steps.length;

  const handleFieldChange = (fieldId: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [fieldId]: value }));
    setValidationError('');
  };

  const handleNextStep = () => {
    if (currentStep) {
      for (const field of currentStep.fields) {
        if (field.required) {
          const val = answers[field.id];
          if (
            !val ||
            (Array.isArray(val) && val.length === 0) ||
            (typeof val === 'string' && !val.trim())
          ) {
            setValidationError(`لطفاً به پرسش «${field.label}» پاسخ دهید.`);
            return;
          }
        }
      }
    }
    setValidationError('');
    setCurrentStepIdx((prev) => prev + 1);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    setValidationError('');
    setCurrentStepIdx((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim() || !applicantPhone.trim()) {
      setValidationError('نام و شماره تماس مستقیم برای ارسال پرونده الزامی است.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const trackingCode = `MHM-${Math.floor(100000 + Math.random() * 900000)}`;
      const record = siteCmsStore.addSubmission({
        formId: form.id,
        formSlug: form.slug,
        formTitle: form.title,
        trackingCode,
        applicantName,
        fullName: applicantName,
        applicantPhone,
        phone: applicantPhone,
        answers: {
          ...answers,
          _applicantNote: applicantNote,
        },
        status: 'new',
      });

      setSubmissionResult(record);
      setIsSubmitting(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 600);
  };

  return (
    <div className="bg-[#F8F6F1] min-h-screen text-right">
      <EditorialPageHero
        breadcrumbs={[
          { label: 'فرم‌ها و ارزیابی‌ها', path: '/decision-engine' },
          { label: form.title },
        ]}
        onNavigate={onNavigate}
        kicker={form.category}
        kickerEn={form.targetDepartment}
        title={form.title}
        subtitle={form.description}
        imageSrc={editorialMedia.approachAtrium.src}
        imageAlt={editorialMedia.approachAtrium.alt}
        maxWidthClass="max-w-4xl"
      />

      {/* Form Workspace */}
      <section className="py-12 md:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {submissionResult ? (
            <div className="bg-gradient-to-br from-[#0C2340] to-[#132E52] rounded-3xl p-8 text-white shadow-xl border border-white/20 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#6DA616] flex items-center justify-center shrink-0 shadow-lg">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#9FC9E8]">ثبت رسمی درخواست</span>
                  <h3 className="text-lg font-bold text-white">
                    {form.successMessage || 'اطلاعات با موفقیت در سامانه ثبت گردید.'}
                  </h3>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="text-slate-300 block text-[11px]">کد رهگیری اختصاصی:</span>
                  <span className="text-base font-bold font-mono text-[#9FC9E8]">
                    {submissionResult.trackingCode}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-300 block text-[11px]">ارجاع به:</span>
                  <span className="font-semibold text-white">{form.targetDepartment}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="px-6 py-2.5 rounded-xl bg-[#3658B6] hover:bg-[#2B4696] text-white font-semibold cursor-pointer transition-colors"
                >
                  بازگشت به صفحه اصلی
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionResult(null);
                    setCurrentStepIdx(0);
                    setAnswers({});
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium cursor-pointer transition-colors"
                >
                  تکمیل مجدد فرم
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#BAC3CE]/40 shadow-sm space-y-6">
              {/* Stepper Progress Indicator */}
              <div className="flex items-center justify-between border-b border-[#EEF1F3] pb-4">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-[#3658B6] tabular-nums">
                    مرحله {currentStepIdx + 1} از {form.steps.length + 1}
                  </span>
                  <h3 className="text-sm font-bold text-[#0C2340]">
                    {isFinalContactStep ? 'مشخصات هویتی و ارسال نهایی' : currentStep.title}
                  </h3>
                </div>
                <div className="w-24 bg-[#EEF1F3] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#3658B6] h-full transition-all duration-300"
                    style={{ width: `${((currentStepIdx + 1) / (form.steps.length + 1)) * 100}%` }}
                  />
                </div>
              </div>

              {validationError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {!isFinalContactStep && currentStep ? (
                  <motion.div
                    key={`form-step-${currentStepIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    {currentStep.description && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {currentStep.description}
                      </p>
                    )}

                    {currentStep.fields.map((field) => {
                      const currentVal = answers[field.id];

                      return (
                        <div key={field.id} className="space-y-2">
                          <label className="block text-xs font-bold text-[#0C2340]">
                            {field.label} {field.required && <span className="text-red-500">*</span>}
                          </label>

                          {field.helpText && (
                            <p className="text-[11px] text-slate-400">{field.helpText}</p>
                          )}

                          {field.type === 'text' && (
                            <input
                              type="text"
                              value={(currentVal as string) || ''}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                              placeholder={field.placeholder || ''}
                              className="w-full px-4 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right"
                            />
                          )}

                          {field.type === 'textarea' && (
                            <textarea
                              rows={3}
                              value={(currentVal as string) || ''}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                              placeholder={field.placeholder || ''}
                              className="w-full p-3.5 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right resize-none"
                            />
                          )}

                          {field.type === 'radio' && field.options && (
                            <div className="space-y-2">
                              {field.options.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleFieldChange(field.id, opt)}
                                  className={`w-full p-3.5 rounded-xl border text-right text-xs transition-all flex items-center justify-between cursor-pointer ${
                                    currentVal === opt
                                      ? 'bg-blue-50/70 border-[#3658B6] text-[#0C2340] font-semibold'
                                      : 'bg-white border-[#BAC3CE]/40 text-slate-600 hover:bg-slate-50'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  <div
                                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                      currentVal === opt
                                        ? 'border-[#3658B6] bg-[#3658B6]'
                                        : 'border-slate-300'
                                    }`}
                                  >
                                    {currentVal === opt && (
                                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                                    )}
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {field.type === 'select' && field.options && (
                            <select
                              value={(currentVal as string) || ''}
                              onChange={(e) => handleFieldChange(field.id, e.target.value)}
                              className="w-full px-4 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right cursor-pointer"
                            >
                              <option value="">انتخاب کنید...</option>
                              {field.options.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-step-final"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <p className="text-xs text-slate-600 leading-relaxed">
                      جهت بررسی دقیق توسط کارشناس مسئول، لطفاً مشخصات هماهنگی خود را ثبت فرمایید:
                    </p>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#0C2340]">
                        نام و نام خانوادگی <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          placeholder="مثال: دکتر علیرضا سلیمانی"
                          className="w-full pl-4 pr-10 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#0C2340]">
                        شماره تماس مستقیم <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          placeholder="۰۹۱۲۰۰۰۰۰۰۰"
                          className="w-full pl-4 pr-10 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right dir-ltr"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#0C2340]">
                        توضیحات تکمیلی (اختیاری)
                      </label>
                      <textarea
                        rows={2}
                        value={applicantNote}
                        onChange={(e) => setApplicantNote(e.target.value)}
                        placeholder="نکته یا زمان‌بندی مدنظر شما..."
                        className="w-full p-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white text-xs text-slate-800 transition-all text-right resize-none"
                      />
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#EEF1F3] text-[11px] text-slate-500 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#6DA616] shrink-0" />
                      <span>کلیه اطلاعات ثبت‌شده تحت ضوابط محرمانگی گروه بین‌المللی مهام قرار دارد.</span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-[#EEF1F3] flex items-center justify-between">
                {currentStepIdx > 0 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0C2340] cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>مرحله قبل</span>
                  </button>
                ) : (
                  <div />
                )}

                {!isFinalContactStep ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    <span>مرحله بعد</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting || !applicantName.trim() || !applicantPhone.trim()}
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 px-8 py-3 text-xs font-bold text-white bg-[#0C2340] hover:bg-[#3658B6] rounded-xl shadow-md transition-all cursor-pointer disabled:bg-slate-300 disabled:cursor-not-allowed"
                  >
                    <Send className="w-3.5 h-3.5 rotate-180" />
                    <span>{isSubmitting ? 'در حال ثبت پرونده...' : 'ثبت و ارسال پرونده'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
