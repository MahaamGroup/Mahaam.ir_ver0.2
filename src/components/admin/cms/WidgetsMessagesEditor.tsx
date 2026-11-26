import React, { useState, useEffect } from 'react';
import { 
  Sliders, 
  MessageCircle, 
  Share2, 
  Bot, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  Phone, 
  Instagram, 
  Send, 
  Bell, 
  FileText, 
  ShieldCheck, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { siteCmsStore, CmsWidgetsConfig, CmsSystemMessages, CMS_UPDATED_EVENT } from '../../../lib/siteCmsStore';

export const WidgetsMessagesEditor: React.FC = () => {
  const [widgets, setWidgets] = useState<CmsWidgetsConfig>(() => siteCmsStore.getWidgets());
  const [sysMessages, setSysMessages] = useState<CmsSystemMessages>(() => siteCmsStore.getSystemMessages());
  const [activeSection, setActiveSection] = useState<'social' | 'share' | 'chat' | 'cta' | 'messages'>('social');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const handleCmsUpdate = () => {
      setWidgets(siteCmsStore.getWidgets());
      setSysMessages(siteCmsStore.getSystemMessages());
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
  }, []);

  const handleSaveAll = () => {
    siteCmsStore.updateWidgets(widgets);
    siteCmsStore.updateSystemMessages(sysMessages);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    if (confirm('آیا مایل به بازنشانی اطلاعات ویجت‌ها و پیام‌های سیستم به مقادیر پیش‌فرض هستید؟')) {
      const defState = siteCmsStore.resetToFactoryDefaults();
      setWidgets(defState.widgets);
      setSysMessages(defState.systemMessages);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-8 text-right font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-8 h-8 rounded-xl bg-[#3658B6]/10 text-[#3658B6] flex items-center justify-center">
              <Sliders className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
              مدیریت ویجت‌های شناور و پیام‌های سیستم
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl text-justify text-justify-inter-word leading-relaxed">
            تنظیم هویت و اطلاعات باکس ارتباط در شبکه‌های اجتماعی (SocialFloatBox)، بار شناور اشتراک‌گذاری، پیام خوش‌آمدگویی و آفلاین چت آنلاین، دکمه اقدام سراسری و متن پیام‌های نتیجه ارزیابی.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی پیش‌فرض</span>
          </button>

          <button
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره تغییرات</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-semibold animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>تنظیمات ویجت‌ها و پیام‌های سامانه با موفقیت ذخیره شدند.</span>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200">
        <button
          onClick={() => setActiveSection('social')}
          className={`px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSection === 'social'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <MessageCircle className="w-4 h-4 text-[#6DA616]" />
          <span>باکس ارتباط شبکه‌ها (SocialFloatBox)</span>
        </button>

        <button
          onClick={() => setActiveSection('messages')}
          className={`px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSection === 'messages'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Bell className="w-4 h-4 text-amber-500" />
          <span>پیام‌های سیستم و ارزیابی مسیر</span>
        </button>

        <button
          onClick={() => setActiveSection('cta')}
          className={`px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSection === 'cta'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#3658B6]" />
          <span>دکمه اقدام هدر (Global CTA)</span>
        </button>

        <button
          onClick={() => setActiveSection('chat')}
          className={`px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSection === 'chat'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Bot className="w-4 h-4 text-purple-600" />
          <span>تنظیمات عمومی ویجت چت آنلاین</span>
        </button>

        <button
          onClick={() => setActiveSection('share')}
          className={`px-4 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSection === 'share'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4 text-blue-500" />
          <span>بار شناور اشتراک‌گذاری (Share)</span>
        </button>
      </div>

      {/* SECTION 1: SocialFloatBox */}
      {activeSection === 'social' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-[#0C2340]">تنظیمات باکس شناور شبکه‌های اجتماعی (SocialFloatBox)</h3>
              <p className="text-xs text-slate-500 mt-0.5">آیدی تلگرام، واتساپ، اینستاگرام، خطوط تلفن تماس و رنگ دکمه شناور</p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                checked={widgets.socialFloat.isEnabled}
                onChange={(e) => setWidgets({
                  ...widgets,
                  socialFloat: { ...widgets.socialFloat, isEnabled: e.target.checked }
                })}
                className="rounded text-[#3658B6] focus:ring-[#3658B6]"
              />
              <span className="text-xs font-bold text-slate-700">فعال بودن باکس شناور</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Telegram */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C2340]">
                <Send className="w-4 h-4 text-[#229ED9]" />
                <span>تنظیمات تلگرام (Telegram)</span>
              </div>
              
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">شناسه تلگرام (ID / Username):</label>
                <input
                  type="text"
                  value={widgets.socialFloat.telegramId}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, telegramId: e.target.value }
                  })}
                  placeholder="MahaamGroup"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">متن آماده پیام تلگرام:</label>
                <textarea
                  rows={2}
                  value={widgets.socialFloat.telegramText}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, telegramText: e.target.value }
                  })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C2340]">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>تنظیمات واتساپ (WhatsApp)</span>
              </div>
              
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">شماره واتساپ با پیش‌شماره کشور:</label>
                <input
                  type="text"
                  value={widgets.socialFloat.whatsappNumber}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, whatsappNumber: e.target.value }
                  })}
                  placeholder="989122266300"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">متن آماده پیام واتساپ:</label>
                <textarea
                  rows={2}
                  value={widgets.socialFloat.whatsappText}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, whatsappText: e.target.value }
                  })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
                />
              </div>
            </div>

            {/* Instagram */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C2340]">
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <span>تنظیمات دایرکت اینستاگرام (Instagram Direct)</span>
              </div>
              
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">آیدی پیج اینستاگرام (بدون @):</label>
                <input
                  type="text"
                  value={widgets.socialFloat.instagramId}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, instagramId: e.target.value }
                  })}
                  placeholder="Mahaam.Group"
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">متن پیش‌فرض برای دایرکت اینستاگرام:</label>
                <textarea
                  rows={2}
                  value={widgets.socialFloat.instagramText}
                  onChange={(e) => setWidgets({
                    ...widgets,
                    socialFloat: { ...widgets.socialFloat, instagramText: e.target.value }
                  })}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
                />
              </div>
            </div>

            {/* Phone lines & Button Color */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C2340]">
                <Phone className="w-4 h-4 text-[#3658B6]" />
                <span>خطوط تماس مستقیم تلفنی و رنگ دکمه</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">خط ۱ (تلفن ثابت):</label>
                  <input
                    type="text"
                    value={widgets.socialFloat.phone1}
                    onChange={(e) => setWidgets({
                      ...widgets,
                      socialFloat: { ...widgets.socialFloat, phone1: e.target.value }
                    })}
                    placeholder="021-22663001"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">خط ۲ (تلفن ثابت):</label>
                  <input
                    type="text"
                    value={widgets.socialFloat.phone2}
                    onChange={(e) => setWidgets({
                      ...widgets,
                      socialFloat: { ...widgets.socialFloat, phone2: e.target.value }
                    })}
                    placeholder="021-22663002"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">رنگ دکمه شناور تماس (Hex):</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={widgets.socialFloat.buttonColor}
                    onChange={(e) => setWidgets({
                      ...widgets,
                      socialFloat: { ...widgets.socialFloat, buttonColor: e.target.value }
                    })}
                    className="w-9 h-9 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white"
                  />
                  <input
                    type="text"
                    value={widgets.socialFloat.buttonColor}
                    onChange={(e) => setWidgets({
                      ...widgets,
                      socialFloat: { ...widgets.socialFloat, buttonColor: e.target.value }
                    })}
                    className="flex-1 text-xs px-3 py-2 font-mono rounded-xl border border-slate-300 bg-white focus:outline-none dir-ltr text-left"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SECTION 2: System Messages */}
      {activeSection === 'messages' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-[#0C2340]">ویرایش متن تمام پیام‌های سیستم و ارزیابی مسیر</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              شخصی‌سازی عناوین خروجی ارزیابی هوشمند، پیام موفقیت ثبت در دیتابیس، پیام پیشنهاد مطالعه هم‌راستا و بیانیه امنیت داده‌ها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">عنوان دکمه ثبت و ارسال پرونده:</label>
              <input
                type="text"
                value={sysMessages.assessmentCompleteTitle}
                onChange={(e) => setSysMessages({ ...sysMessages, assessmentCompleteTitle: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">زیرعنوان دکمه ثبت و ارسال پرونده:</label>
              <input
                type="text"
                value={sysMessages.assessmentCompleteSubtitle}
                onChange={(e) => setSysMessages({ ...sysMessages, assessmentCompleteSubtitle: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام پس از ثبت و ارسال موفق به کارشناسان (Notification):</label>
              <textarea
                rows={2}
                value={sysMessages.assessmentSuccessNotification}
                onChange={(e) => setSysMessages({ ...sysMessages, assessmentSuccessNotification: e.target.value })}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">متن پیام پیشنهاد مطالعه هم‌راستا:</label>
              <input
                type="text"
                value={sysMessages.recommendationLeadText}
                onChange={(e) => setSysMessages({ ...sysMessages, recommendationLeadText: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیش‌وند کد رهگیری پرونده‌ها:</label>
              <input
                type="text"
                value={sysMessages.trackingCodePrefix}
                onChange={(e) => setSysMessages({ ...sysMessages, trackingCodePrefix: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">بیانیه امنیت داده‌ها و حریم خصوصی در فرم‌ها:</label>
              <textarea
                rows={2}
                value={sysMessages.dataSecurityNotice}
                onChange={(e) => setSysMessages({ ...sysMessages, dataSecurityNotice: e.target.value })}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام تأیید ارسال در فرم‌های سفارشی:</label>
              <input
                type="text"
                value={sysMessages.formSubmitSuccessText}
                onChange={(e) => setSysMessages({ ...sysMessages, formSubmitSuccessText: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام تأیید استعلام و ثبت پیام کلی:</label>
              <input
                type="text"
                value={sysMessages.generalInquirySuccessText}
                onChange={(e) => setSysMessages({ ...sysMessages, generalInquirySuccessText: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

          </div>
        </div>
      )}

      {/* SECTION 3: Global CTA Button */}
      {activeSection === 'cta' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-[#0C2340]">تنظیم دکمه اقدام سراسری در هدر (Global Header CTA)</h3>
            <p className="text-xs text-slate-500 mt-0.5">عنوان دکمه اقدام بالای سایت، لینک هدایت و زیرمتن راهنما</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">عنوان اصلی دکمه:</label>
              <input
                type="text"
                value={widgets.globalCtaButton.text}
                onChange={(e) => setWidgets({
                  ...widgets,
                  globalCtaButton: { ...widgets.globalCtaButton, text: e.target.value }
                })}
                placeholder="ارزیابی شایستگی مسیر"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">لینک هدایت دکمه (URL):</label>
              <input
                type="text"
                value={widgets.globalCtaButton.url}
                onChange={(e) => setWidgets({
                  ...widgets,
                  globalCtaButton: { ...widgets.globalCtaButton, url: e.target.value }
                })}
                placeholder="/decision-engine"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">زیرمتن / راهنمای کوتاه دکمه:</label>
              <input
                type="text"
                value={widgets.globalCtaButton.subtext}
                onChange={(e) => setWidgets({
                  ...widgets,
                  globalCtaButton: { ...widgets.globalCtaButton, subtext: e.target.value }
                })}
                placeholder="تطبیق هوشمند شایستگی و ممیزی پرونده"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: AI Chat Widget Settings */}
      {activeSection === 'chat' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-[#0C2340]">تنظیمات ظاهری و پیام‌های ویجت چت آنلاین</h3>
              <p className="text-xs text-slate-500 mt-0.5">نام نمایشی دستیار، پیام اولیه خوش‌آمدگویی و اعلان زمان آفلاین بودن کارشناسان</p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                checked={widgets.aiChatWidget.isEnabled}
                onChange={(e) => setWidgets({
                  ...widgets,
                  aiChatWidget: { ...widgets.aiChatWidget, isEnabled: e.target.checked }
                })}
                className="rounded text-[#3658B6] focus:ring-[#3658B6]"
              />
              <span className="text-xs font-bold text-slate-700">فعال بودن ویجت چت آنلاین</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">نام نمایشی دستیار مشاور:</label>
              <input
                type="text"
                value={widgets.aiChatWidget.botDisplayName}
                onChange={(e) => setWidgets({
                  ...widgets,
                  aiChatWidget: { ...widgets.aiChatWidget, botDisplayName: e.target.value }
                })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام خوش‌آمدگویی ابتدایی چت:</label>
              <textarea
                rows={2}
                value={widgets.aiChatWidget.welcomeMessage}
                onChange={(e) => setWidgets({
                  ...widgets,
                  aiChatWidget: { ...widgets.aiChatWidget, welcomeMessage: e.target.value }
                })}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
              />
            </div>

            <div className="md:col-span-2 space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام اعلان وضعیت آفلاین بودن کارشناسان:</label>
              <textarea
                rows={2}
                value={widgets.aiChatWidget.offlineNotice}
                onChange={(e) => setWidgets({
                  ...widgets,
                  aiChatWidget: { ...widgets.aiChatWidget, offlineNotice: e.target.value }
                })}
                className="w-full text-xs p-3.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 5: Share Floating Bar */}
      {activeSection === 'share' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-[#0C2340]">تنظیمات بار شناور اشتراک‌گذاری (ShareFloatingBar)</h3>
              <p className="text-xs text-slate-500 mt-0.5">امکان کپی لینک صفحه، اشتراک در شبکه‌های اجتماعی و پیام موفقیت</p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                checked={widgets.shareFloat.isEnabled}
                onChange={(e) => setWidgets({
                  ...widgets,
                  shareFloat: { ...widgets.shareFloat, isEnabled: e.target.checked }
                })}
                className="rounded text-[#3658B6] focus:ring-[#3658B6]"
              />
              <span className="text-xs font-bold text-slate-700">فعال بودن بار اشتراک‌گذاری</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیشوند متن اشتراک‌گذاری:</label>
              <input
                type="text"
                value={widgets.shareFloat.shareTitlePrefix}
                onChange={(e) => setWidgets({
                  ...widgets,
                  shareFloat: { ...widgets.shareFloat, shareTitlePrefix: e.target.value }
                })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#0C2340]">پیام تأیید کپی لینک صفحه:</label>
              <input
                type="text"
                value={widgets.shareFloat.shareSuccessMessage}
                onChange={(e) => setWidgets({
                  ...widgets,
                  shareFloat: { ...widgets.shareFloat, shareSuccessMessage: e.target.value }
                })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
