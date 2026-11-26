import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle, ArrowLeft } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';

export const LeadMagnetSection: React.FC = () => {
  const [config, setConfig] = useState(() => siteCmsStore.getHomeModules().leadMagnet);
  const [name, setName] = useState('');
  const [field, setField] = useState('');
  const [goal, setGoal] = useState('توسعه حرفه‌ای');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const sync = () => setConfig(siteCmsStore.getHomeModules().leadMagnet);
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  if (config?.isHidden || config?.isDeleted) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section className="py-24 md:py-32 bg-[#081525] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Right column: Narrative + Editorial Checklist */}
          <div className="lg:col-span-6 space-y-6 text-right">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9FC9E8]">
              <BookOpen className="w-4 h-4" />
              <span>{config.kicker || 'راهنمای جامع کارشناسی'}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="font-sans tracking-wider uppercase text-[11px] text-slate-400">
                {config.kickerEn || 'Executive Brief'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-snug text-balance">
              {config.title || 'راهنمای انتخاب مسیر مناسب'}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-justify text-justify-inter-word">
              {config.subtitle ||
                'یک راهنمای مدون و فشرده برای کمک به شما جهت تشخیص اینکه بر اساس حوزه فعالیت، سرمایه و اهداف‌تان، از کدام مسیر باید بررسی را آغاز کنید.'}
            </p>

            <div className="divide-y divide-white/10 border-t border-b border-white/10 pt-1">
              {(config.bullets || []).map((b, bIdx) => (
                <div key={bIdx} className="py-3.5 flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <CheckCircle className="w-4 h-4 text-[#6DA616] shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Left column: Clean Glass Form Surface */}
          <div className="lg:col-span-6 bg-[#0C2340] rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl text-right">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#6DA616]/20 text-[#6DA616] flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  درخواست راهنما با موفقیت ثبت شد
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
                  نسخه دیجیتال «راهنمای انتخاب مسیر مناسب» برای شما آماده شده و هماهنگی‌های لازم انجام خواهد شد.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#9FC9E8] hover:underline pt-2 cursor-pointer"
                >
                  ارسال مجدد یا درخواست برای فرد دیگر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: دکتر سهراب علوی"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#3658B6] transition-colors text-right"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    حوزه فعالیت تخصصی
                  </label>
                  <input
                    type="text"
                    required
                    value={field}
                    onChange={(e) => setField(e.target.value)}
                    placeholder="مثال: پزشکی و درمان / مدیریت پروژه / فناوری"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#3658B6] transition-colors text-right"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    مهم‌ترین هدف شما
                  </label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#081525] border border-white/15 text-white focus:outline-none focus:border-[#3658B6] transition-colors text-right"
                  >
                    <option value="توسعه حرفه‌ای">توسعه حرفه‌ای</option>
                    <option value="توسعه کسب‌وکار">توسعه کسب‌وکار</option>
                    <option value="تجربه بین‌المللی">تجربه بین‌المللی</option>
                    <option value="شناخت فرصت‌ها">شناخت فرصت‌ها</option>
                    <option value="سایر">سایر</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    شماره تماس یا ایمیل جهت دریافت
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="۰۹۱۲... یا ایمیل شما"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white/5 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-[#3658B6] transition-colors text-right"
                    dir="ltr"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 text-xs font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] active:scale-[0.98] rounded-xl shadow-lg shadow-[#3658B6]/20 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <span>{loading ? 'در حال ثبت...' : config.buttonText || 'دریافت راهنمای انتخاب مسیر'}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <span className="block text-[10px] text-slate-400 text-center pt-1">
                  {config.privacyNote || 'اطلاعات شما کاملاً محرمانه بوده و تنها برای ارسال راهنما استفاده می‌شود.'}
                </span>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
