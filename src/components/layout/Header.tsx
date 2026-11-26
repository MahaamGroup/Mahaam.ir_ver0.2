import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsMenuItem } from '../../lib/siteCmsStore';
import { ScientificEventsTicker } from '../trust/ScientificEventsTicker';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  hasOverlayHero?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileMenuId, setExpandedMobileMenuId] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [menus, setMenus] = useState<CmsMenuItem[]>(() => siteCmsStore.getMenus());
  const [globalCta, setGlobalCta] = useState(() => siteCmsStore.getWidgets().globalCtaButton);
  const [eventsTicker, setEventsTicker] = useState(() => siteCmsStore.getWidgets().eventsTicker);

  useEffect(() => {
    const handleCmsUpdate = () => {
      setMenus(siteCmsStore.getMenus());
      const widgets = siteCmsStore.getWidgets();
      setGlobalCta(widgets.globalCtaButton);
      setEventsTicker(widgets.eventsTicker);
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleCmsUpdate);
  }, []);

  const handleLinkClick = (path: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setExpandedMobileMenuId(null);
    onNavigate(path);
    if (!path.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Top navigation bar is always bright/light from scrollY === 0
  const isSolid = true;
  const isAdminRoute = currentPath.startsWith('/admin');
  const showTicker =
    !isAdminRoute &&
    eventsTicker?.isEnabled !== false &&
    !eventsTicker?.isHidden &&
    !eventsTicker?.isDeleted;

  return (
    <header
      onMouseLeave={() => {
        setActiveDropdown(null);
      }}
      className="fixed top-0 left-0 right-0 z-50 flex flex-col"
    >
      {/* Top Navigation Menu Bar */}
      <div
        className={`relative z-30 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] h-16 sm:h-20 flex items-center ${
          isSolid
            ? 'bg-white/95 backdrop-blur-md border-b border-[#BAC3CE]/55 shadow-sm text-[#0C2340]'
            : 'bg-white/95 backdrop-blur-md border-b border-[#BAC3CE]/55 shadow-sm text-[#0C2340]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full">
          <div className="flex items-center justify-between gap-4 h-full">
            {/* Zone 1: Brand Identity Mark */}
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="flex items-center text-right group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3658B6] rounded-xl transition-all cursor-pointer shrink-0"
              aria-label="صفحه اصلی گروه بین‌المللی مهام"
            >
              <div className="p-0 bg-transparent rounded-xl flex items-center justify-center transition-all duration-300">
                <img
                  src="/site_logo.png"
                  alt="لوگوی گروه بین‌المللی مهام"
                  className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </button>

            {/* Zone 2: Navigation Links */}
            <nav
              className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-5 text-xs xl:text-[13px] font-medium h-full my-auto text-slate-700"
              aria-label="ناوبری اصلی"
            >
              {menus.map((item) => {
                const enabledChildren = (item.children || item.submenus || []).filter(
                  (c) => c.isEnabled !== false && !c.isHidden && !c.isDeleted
                );
                const hasChildren = enabledChildren.length > 0;
                const currentBase = currentPath.split('#')[0] || '/';
                const isActive =
                  currentBase === item.href ||
                  (item.href !== '/' && currentBase.startsWith(item.href));

                if (!hasChildren) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.href)}
                      className={`inline-flex items-center justify-center transition-colors py-2 relative whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive ? 'text-[#0C2340] font-bold' : 'hover:text-[#0C2340]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="header-active-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#3658B6]"
                        />
                      )}
                    </button>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative flex items-center h-full shrink-0"
                    onMouseEnter={() => setActiveDropdown(item.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.href)}
                      className={`inline-flex items-center justify-center gap-1 transition-colors py-2 relative whitespace-nowrap cursor-pointer ${
                        isActive ? 'text-[#0C2340] font-bold' : 'hover:text-[#0C2340]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === item.id
                            ? 'rotate-180 text-[#3658B6]'
                            : 'text-slate-400'
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="header-active-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#3658B6]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {activeDropdown === item.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute top-full right-0 w-80 pt-2 z-[60]"
                        >
                          <div className="bg-white border border-[#BAC3CE]/50 rounded-2xl shadow-2xl p-2.5 text-right text-[#0C2340]">
                            <button
                              type="button"
                              onClick={() => handleLinkClick(item.href)}
                              className="w-full text-right px-3.5 py-2.5 text-xs font-bold text-[#0D5A63] hover:bg-[#F8F6F1] rounded-xl flex items-center justify-between cursor-pointer transition-colors"
                            >
                              <span>مشاهده همه بخش‌های {item.label}</span>
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                            <div className="h-px bg-[#EEF1F3] my-1.5" />
                            {enabledChildren.map((sub) => (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => handleLinkClick(sub.href)}
                                className="w-full text-right px-3.5 py-2.5 rounded-xl hover:bg-[#F8F6F1] transition-colors group flex flex-col cursor-pointer"
                              >
                                <span className="text-sm font-semibold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                                  {sub.label}
                                </span>
                                {(sub.desc || sub.description) && (
                                  <span className="text-[11px] text-slate-500 mt-0.5">
                                    {sub.desc || sub.description}
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick(globalCta.url)}
                className="hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 text-xs font-semibold active:scale-[0.98] rounded-xl transition-all duration-300 whitespace-nowrap cursor-pointer text-white bg-[#3658B6] hover:bg-[#2B4696] shadow-sm"
              >
                <span>{globalCta.text}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl transition-colors focus:outline-none cursor-pointer text-slate-700 hover:text-[#0C2340] hover:bg-slate-100"
                aria-label="باز کردن منوی موبایل"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Distinct Events Strip Directly Below Menus Inside Header */}
      {showTicker && (
        <div className="relative z-10">
          <ScientificEventsTicker onNavigate={handleLinkClick} inHeader />
        </div>
      )}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden absolute top-16 sm:top-20 inset-x-0 z-40 bg-white border-t border-[#BAC3CE]/40 shadow-2xl px-4 pt-4 pb-6 space-y-4 max-h-[82vh] overflow-y-auto text-[#0C2340]"
          >
            <div className="flex flex-col space-y-1.5 text-right">
              {menus.map((item) => {
                const enabledChildren = (item.children || item.submenus || []).filter(
                  (c) => c.isEnabled !== false && !c.isHidden && !c.isDeleted
                );
                const hasChildren = enabledChildren.length > 0;
                const isExpanded = expandedMobileMenuId === item.id;
                if (!hasChildren) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLinkClick(item.href)}
                      className="text-right px-3 py-2.5 text-sm text-[#0C2340] font-semibold hover:bg-[#F8F6F1] rounded-xl cursor-pointer"
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <div key={item.id} className="pt-1.5 border-t border-[#EEF1F3] first:border-t-0 first:pt-0">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.href)}
                        className="flex-1 text-right px-3 py-2.5 text-sm font-bold text-[#0C2340] hover:bg-[#F8F6F1] rounded-xl cursor-pointer"
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedMobileMenuId(isExpanded ? null : item.id)}
                        aria-label={`باز کردن زیرمنوهای ${item.label}`}
                        className="p-2.5 rounded-xl text-[#0D5A63] hover:bg-[#F8F6F1] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="pr-3 pb-2 space-y-1">
                        {enabledChildren.map((sub) => (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => handleLinkClick(sub.href)}
                            className="w-full text-right px-3.5 py-2 text-xs sm:text-sm text-slate-700 hover:text-[#0C2340] hover:bg-[#F8F6F1] rounded-xl flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span>{sub.label}</span>
                            {(sub.desc || sub.description) && (
                              <span className="text-[11px] text-slate-400 truncate max-w-[45%]">
                                {sub.desc || sub.description}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-4 border-t border-[#EEF1F3]">
                <button
                  type="button"
                  onClick={() => handleLinkClick(globalCta.url)}
                  className="w-full py-3 text-center text-sm font-semibold text-white bg-[#3658B6] hover:bg-[#2B4696] rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  {globalCta.text}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
