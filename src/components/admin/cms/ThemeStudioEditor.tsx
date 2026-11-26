import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Sparkles, 
  Check, 
  RotateCcw, 
  Save, 
  Layers, 
  SunMedium, 
  Eye, 
  Sliders, 
  Layout, 
  CheckCircle2, 
  Info 
} from 'lucide-react';
import { siteCmsStore, CmsThemeConfig, CMS_THEME_EVENT } from '../../../lib/siteCmsStore';

export const ThemeStudioEditor: React.FC = () => {
  const [theme, setTheme] = useState<CmsThemeConfig>(() => siteCmsStore.getTheme());
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const handleThemeUpdate = () => {
      setTheme(siteCmsStore.getTheme());
    };
    window.addEventListener(CMS_THEME_EVENT, handleThemeUpdate);
    return () => window.removeEventListener(CMS_THEME_EVENT, handleThemeUpdate);
  }, []);

  const handleColorChange = (key: keyof CmsThemeConfig['colors'], value: string) => {
    const updated = {
      ...theme,
      colors: {
        ...theme.colors,
        [key]: value
      }
    };
    setTheme(updated);
    siteCmsStore.updateTheme(updated);
  };

  const handleRadiusChange = (radius: CmsThemeConfig['buttonRadius']) => {
    const updated = { ...theme, buttonRadius: radius };
    setTheme(updated);
    siteCmsStore.updateTheme(updated);
  };

  const handleShadowChange = (shadow: CmsThemeConfig['cardElevation']) => {
    const updated = { ...theme, cardElevation: shadow };
    setTheme(updated);
    siteCmsStore.updateTheme(updated);
  };

  const handleHoverLiftChange = (lift: CmsThemeConfig['cardHoverLift']) => {
    const updated = { ...theme, cardHoverLift: lift };
    setTheme(updated);
    siteCmsStore.updateTheme(updated);
  };

  const handleResetDefaults = () => {
    if (confirm('آیا مایل به بازنشانی پالت رنگ و فرم‌های بصری به تنظیمات اولیه شرکت هستید؟')) {
      const defaultState = siteCmsStore.resetToFactoryDefaults();
      setTheme(defaultState.theme);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleSave = () => {
    siteCmsStore.updateTheme(theme);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 text-right font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-8 h-8 rounded-xl bg-[#3658B6]/10 text-[#3658B6] flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
              استودیو استایل و پالت رنگ برند گروه مهام
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl text-justify text-justify-inter-word leading-relaxed">
            شخصی‌سازی زنده تم کلی سایت، رنگ سرمه‌ای سازمانی (Navy)، رنگ تأکیدی (Accent)، انحنای دکمه‌ها، ارتفاع سایه‌ها و افکت‌های هاور ماوس. هر تغییری بی‌درنگ در متغیرهای CSS سراسری اعمال می‌گردد.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی به پیش‌فرض</span>
          </button>

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره نهایی استایل</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-semibold animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>تنظیمات استایل و متغیرهای بصری با موفقیت ذخیره و در سراسر وب‌سایت اعمال شد.</span>
        </div>
      )}

      {/* Main Grid: Controls vs Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Color Palette */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Sliders className="w-4 h-4 text-[#3658B6]" />
              <h3 className="text-sm font-bold text-[#0C2340]">پالت رنگ‌های اصلی و هویتی (Color Tokens)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Primary Navy */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">سرمه‌ای عمیق سازمانی (Primary Navy)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.primaryNavy}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.primaryNavy}
                    onChange={(e) => handleColorChange('primaryNavy', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.primaryNavy}
                    onChange={(e) => handleColorChange('primaryNavy', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">هدرها، فوتر، عناوین اصلی و دکمه‌های پرصلابت</p>
              </div>

              {/* Accent Blue */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">آبی کارزار و تعامل (Accent Blue)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.accentBlue}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.accentBlue}
                    onChange={(e) => handleColorChange('accentBlue', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.accentBlue}
                    onChange={(e) => handleColorChange('accentBlue', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">لینک‌ها، دکمه‌های اقدام CTA، هاورها و نشانگرها</p>
              </div>

              {/* Secondary Green */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">سبز موفقیت و رشد (Secondary Green)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.secondaryGreen}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.secondaryGreen}
                    onChange={(e) => handleColorChange('secondaryGreen', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.secondaryGreen}
                    onChange={(e) => handleColorChange('secondaryGreen', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">ویجت واتساپ، بج‌های تأیید و نشانگر موفقیت</p>
              </div>

              {/* Neutral Canvas */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">پس‌زمینه بوم (Neutral Canvas)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.neutralCanvas}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.neutralCanvas}
                    onChange={(e) => handleColorChange('neutralCanvas', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.neutralCanvas}
                    onChange={(e) => handleColorChange('neutralCanvas', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">رنگ پس‌زمینه صفحات (استخوانی / کرم نجیب)</p>
              </div>

              {/* Surface Card */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">سطح کارت‌ها (Surface Card)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.surfaceCard}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.surfaceCard}
                    onChange={(e) => handleColorChange('surfaceCard', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.surfaceCard}
                    onChange={(e) => handleColorChange('surfaceCard', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">پس‌زمینه باکس‌های محتوایی و پنل‌ها</p>
              </div>

              {/* Border Color */}
              <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#0C2340]">رنگ خطوط حاشیه (Border Tone)</label>
                  <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">{theme.colors.borderSubtle}</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={theme.colors.borderSubtle}
                    onChange={(e) => handleColorChange('borderSubtle', e.target.value)}
                    className="w-10 h-10 rounded-xl cursor-pointer border border-slate-300 p-0.5 bg-white shadow-xs"
                  />
                  <input
                    type="text"
                    value={theme.colors.borderSubtle}
                    onChange={(e) => handleColorChange('borderSubtle', e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-right"
                  />
                </div>
                <p className="text-[11px] text-slate-400">حاشیه ظریف و جداکننده‌ها</p>
              </div>

            </div>
          </div>

          {/* 2. Shape, Geometry & Button Radius */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers className="w-4 h-4 text-[#3658B6]" />
              <h3 className="text-sm font-bold text-[#0C2340]">فرم هندسی و انحنای گوشه دکمه‌ها (Corner Radius)</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(
                [
                  { id: 'sm', label: 'کوچک (8px)', desc: 'رسمی و اداری' },
                  { id: 'md', label: 'متوسط (12px)', desc: 'استاندارد کلاسیک' },
                  { id: 'lg', label: 'بزرگ (16px)', desc: 'مدرن و نرم' },
                  { id: 'xl', label: 'خیلی بزرگ (20px)', desc: 'طراحی ویژه' },
                  { id: 'full', label: 'کپسولی (Full)', desc: 'ارگونومیک گرد' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleRadiusChange(item.id)}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    theme.buttonRadius === item.id
                      ? 'border-[#3658B6] bg-blue-50/70 text-[#0C2340] shadow-sm font-bold ring-2 ring-[#3658B6]/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="text-xs">{item.label}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Shadow & Mouseover Lift Elevation */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <SunMedium className="w-4 h-4 text-[#3658B6]" />
              <h3 className="text-sm font-bold text-[#0C2340]">سایه و افکت بالاروندگی در Mouseover باکس‌ها</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0C2340] block mb-2">ارتفاع و عمق سایه باکس‌ها (Card Elevation)</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {(
                    [
                      { id: 'none', label: 'بدون سایه (تخت)' },
                      { id: 'sm', label: 'سایه ظریف' },
                      { id: 'md', label: 'سایه متعادل' },
                      { id: 'lg', label: 'سایه عمیق' },
                      { id: 'xl', label: 'سایه شناور' },
                    ] as const
                  ).map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => handleShadowChange(sh.id)}
                      className={`px-3 py-2.5 text-xs rounded-xl border transition-all cursor-pointer ${
                        theme.cardElevation === sh.id
                          ? 'border-[#3658B6] bg-blue-50 text-[#0C2340] font-bold'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#0C2340] block mb-2">میزان شناوری در هنگام هاور (Mouseover Lift)</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'none', label: 'ثابت (بدون جابجایی)', desc: 'فقط تغییر رنگ' },
                      { id: 'subtle', label: 'نرم و ملایم (-2px)', desc: 'حرکت ارگانیک' },
                      { id: 'prominent', label: 'برجسته (-6px)', desc: 'پرتحرک و جذاب' },
                    ] as const
                  ).map((lift) => (
                    <button
                      key={lift.id}
                      type="button"
                      onClick={() => handleHoverLiftChange(lift.id)}
                      className={`p-3 text-center rounded-xl border transition-all cursor-pointer ${
                        theme.cardHoverLift === lift.id
                          ? 'border-[#3658B6] bg-blue-50 text-[#0C2340] font-bold'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <div className="text-xs">{lift.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{lift.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Live Preview Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="sticky top-28 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#3658B6]" />
                <h3 className="text-sm font-bold text-[#0C2340]">پیش‌نمایش تعاملی کامپوننت‌ها</h3>
              </div>
              <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">
                زنده و فوری
              </span>
            </div>

            {/* Simulated Canvas Background */}
            <div 
              className="p-6 rounded-2xl border transition-colors space-y-6"
              style={{ 
                backgroundColor: theme.colors.neutralCanvas,
                borderColor: theme.colors.borderSubtle
              }}
            >
              {/* Simulated Card */}
              <div 
                className={`p-5 rounded-2xl border transition-all ${
                  theme.cardElevation === 'sm' ? 'shadow-sm' :
                  theme.cardElevation === 'md' ? 'shadow-md' :
                  theme.cardElevation === 'lg' ? 'shadow-lg' :
                  theme.cardElevation === 'xl' ? 'shadow-xl' : ''
                } ${
                  theme.cardHoverLift === 'subtle' ? 'hover:-translate-y-0.5 hover:shadow-lg' :
                  theme.cardHoverLift === 'prominent' ? 'hover:-translate-y-1.5 hover:shadow-2xl' : ''
                }`}
                style={{ 
                  backgroundColor: theme.colors.surfaceCard,
                  borderColor: theme.colors.borderSubtle
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span 
                    className="text-[10px] font-bold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: theme.colors.secondaryGreen }}
                  >
                    پرونده فعال بین‌الملل
                  </span>
                  <Sparkles className="w-4 h-4" style={{ color: theme.colors.accentBlue }} />
                </div>

                <h4 
                  className="text-sm font-bold mb-1.5"
                  style={{ color: theme.colors.primaryNavy }}
                >
                  کارت نمونه محتوایی گروه مهام
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-4 text-justify text-justify-inter-word">
                  این کامپوننت نمایانگر ظاهر کارت‌های مسیر، مقالات بینش‌ها و گزینه‌های ارزیابی است. موس خود را روی این باکس حرکت دهید تا سایه و جابجایی هاور را بیازمایید.
                </p>

                {/* Simulated Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    style={{ 
                      backgroundColor: theme.colors.primaryNavy,
                      borderRadius: theme.buttonRadius === 'sm' ? '8px' :
                                    theme.buttonRadius === 'md' ? '12px' :
                                    theme.buttonRadius === 'lg' ? '16px' :
                                    theme.buttonRadius === 'xl' ? '20px' : '9999px'
                    }}
                    className="px-4 py-2 text-white text-xs font-bold transition-all shadow-sm hover:opacity-95"
                  >
                    دکمه اصلی (Navy)
                  </button>

                  <button
                    type="button"
                    style={{ 
                      backgroundColor: theme.colors.accentBlue,
                      borderRadius: theme.buttonRadius === 'sm' ? '8px' :
                                    theme.buttonRadius === 'md' ? '12px' :
                                    theme.buttonRadius === 'lg' ? '16px' :
                                    theme.buttonRadius === 'xl' ? '20px' : '9999px'
                    }}
                    className="px-4 py-2 text-white text-xs font-bold transition-all shadow-sm hover:opacity-95"
                  >
                    دکمه اقدام (Accent)
                  </button>
                </div>
              </div>

              {/* Info Note */}
              <div className="p-3.5 rounded-xl bg-white/80 border border-slate-200/60 flex items-start gap-2 text-[11px] text-slate-600">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  تغییرات ثبت‌شده در این پنل بلافاصله در کل وب‌سایت (هدر، فوتر، صفحات اصلی، دکمه‌های شناور و ارزیابی) اعمال می‌شوند.
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
