import React, { useState, useEffect } from 'react';
import { 
  Menu as MenuIcon, 
  Plus, 
  Trash2, 
  Edit3, 
  ArrowUp, 
  ArrowDown, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  ExternalLink, 
  ChevronDown, 
  ChevronRight, 
  LayoutTemplate, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Layers, 
  Link as LinkIcon,
  ShieldCheck,
  Upload,
  X,
  Eye,
  EyeOff,
  AlertTriangle,
  Radio,
} from 'lucide-react';
import { 
  siteCmsStore, 
  CmsMenuItem, 
  CmsSubMenuItem, 
  CmsFooterConfig, 
  CmsFooterColumn, 
  CmsWidgetsConfig,
  CMS_UPDATED_EVENT 
} from '../../../lib/siteCmsStore';
import { InstitutionalSeal } from '../../../content/credibility';

const nowFa = () => new Date().toLocaleDateString('fa-IR');

export const MenusFooterEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'menus' | 'footer'>('menus');
  const [menus, setMenus] = useState<CmsMenuItem[]>(() => siteCmsStore.getAllMenus(true));
  const [footer, setFooter] = useState<CmsFooterConfig>(() => siteCmsStore.getFooter());
  const [widgets, setWidgets] = useState<CmsWidgetsConfig>(() => siteCmsStore.getWidgets());
  const [seals, setSeals] = useState<InstitutionalSeal[]>(() => siteCmsStore.getCredibility().institutionalSeals);
  const [bannerMsg, setBannerMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setBannerMsg({ type, text });
    window.setTimeout(() => setBannerMsg(null), 3500);
  };

  // Editing state for Menu
  const [editingMenuId, setEditingMenuId] = useState<string | null>(null);
  const [menuForm, setMenuForm] = useState<Partial<CmsMenuItem>>({});
  const [showAddMenuModal, setShowAddMenuModal] = useState(false);

  // Submenu editing state
  const [parentMenuForSub, setParentMenuForSub] = useState<string | null>(null);
  const [showAddSubmenuModal, setShowAddSubmenuModal] = useState(false);
  const [submenuForm, setSubmenuForm] = useState<Partial<CmsSubMenuItem>>({});
  const [editingSubmenuId, setEditingSubmenuId] = useState<string | null>(null);

  // Footer editing state
  const [editingColId, setEditingColId] = useState<string | null>(null);
  const [colTitleInput, setColTitleInput] = useState('');
  const [showAddColModal, setShowAddColModal] = useState(false);

  // Footer link modal
  const [colForLink, setColForLink] = useState<string | null>(null);
  const [showAddLinkModal, setShowAddLinkModal] = useState(false);
  const [linkForm, setLinkForm] = useState<{ label: string; href: string; badge?: string }>({ label: '', href: '' });

  // Footer institutional seal modal
  const [sealModalOpen, setSealModalOpen] = useState(false);
  const [editingSealId, setEditingSealId] = useState<string | null>(null);
  const [sealForm, setSealForm] = useState<InstitutionalSeal>({
    id: '',
    title: '',
    subtitle: '',
    image: '/mahaam-assets/seals/seal-enamad.png',
    href: '/about#official-licenses',
  });

  useEffect(() => {
    const handleUpdate = () => {
      setMenus(siteCmsStore.getAllMenus(true));
      setFooter(siteCmsStore.getFooter());
      setWidgets(siteCmsStore.getWidgets());
      setSeals(siteCmsStore.getCredibility().institutionalSeals);
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleUpdate);
  }, []);

  const getSubmenus = (m: CmsMenuItem): CmsSubMenuItem[] => m.children || m.submenus || [];

  const handleSaveAll = () => {
    siteCmsStore.updateMenus(menus);
    siteCmsStore.updateFooter(footer);
    siteCmsStore.updateWidgets(widgets);
    const cred = siteCmsStore.getCredibility();
    siteCmsStore.updateCredibility({ ...cred, institutionalSeals: seals });
    showToast('تغییرات منوها، نوار رویدادها و فوتر با موفقیت ذخیره و در سایت منعکس شد.');
  };

  const handleReset = () => {
    const defState = siteCmsStore.resetToFactoryDefaults();
    setMenus(defState.menus);
    setFooter(defState.footer);
    setWidgets(defState.widgets);
    setSeals(defState.credibility.institutionalSeals);
    setConfirmReset(false);
    showToast('منوها و فوتر به حالت پیش‌فرض بازنشانی شدند.');
  };

  // --------------------------------------------------------------------------
  // MENU OPERATIONS
  // --------------------------------------------------------------------------
  const visibleMenus = menus.filter((m) => !m.isDeleted);

  const handleMoveMenu = (menuId: string, direction: 'up' | 'down') => {
    const idx = visibleMenus.findIndex((m) => m.id === menuId);
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || targetIdx < 0 || targetIdx >= visibleMenus.length) return;
    const reorderedVisible = [...visibleMenus];
    const temp = reorderedVisible[idx];
    reorderedVisible[idx] = reorderedVisible[targetIdx];
    reorderedVisible[targetIdx] = temp;
    reorderedVisible.forEach((m, i) => {
      m.order = i + 1;
    });
    const deletedOnes = menus.filter((m) => m.isDeleted);
    const updated = [...reorderedVisible, ...deletedOnes];
    setMenus(updated);
    siteCmsStore.updateMenus(updated);
  };

  const handleToggleHideMenu = (id: string) => {
    const updated = menus.map((m) => (m.id === id ? { ...m, isHidden: !m.isHidden } : m));
    setMenus(updated);
    siteCmsStore.updateMenus(updated);
  };

  const handleSoftDeleteMenu = (id: string) => {
    const updated = menus.map((m) =>
      m.id === id ? { ...m, isDeleted: true, deletedAt: nowFa() } : m
    );
    setMenus(updated);
    siteCmsStore.updateMenus(updated);
    setConfirmKey(null);
    showToast('منو به سطل آشغال منتقل شد و از بخش بازیابی قابل بازگشت است.');
  };

  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.label?.trim() || !menuForm.href?.trim()) {
      showToast('لطفاً عنوان و آدرس منو را وارد فرمایید.', 'error');
      return;
    }

    if (editingMenuId) {
      const updated = menus.map((m) =>
        m.id === editingMenuId ? ({ ...m, ...menuForm } as CmsMenuItem) : m
      );
      setMenus(updated);
      siteCmsStore.updateMenus(updated);
      setEditingMenuId(null);
      setShowAddMenuModal(false);
      showToast('آیتم منو ویرایش شد.');
    } else {
      const newMenu: CmsMenuItem = {
        id: `menu_${Date.now()}`,
        label: menuForm.label.trim(),
        href: menuForm.href.trim(),
        order: visibleMenus.length + 1,
        isExternal: !!menuForm.isExternal,
        badge: menuForm.badge || undefined,
        children: [],
        submenus: [],
      };
      const updated = [...menus, newMenu];
      setMenus(updated);
      siteCmsStore.updateMenus(updated);
      setShowAddMenuModal(false);
      showToast('آیتم منوی جدید اضافه شد.');
    }
    setMenuForm({});
  };

  // --------------------------------------------------------------------------
  // SUBMENU OPERATIONS
  // --------------------------------------------------------------------------
  const handleSaveSubmenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentMenuForSub || !submenuForm.label?.trim() || !submenuForm.href?.trim()) {
      showToast('لطفاً عنوان و آدرس لینک زیرمنو را وارد کنید.', 'error');
      return;
    }

    const updated = menus.map((m) => {
      if (m.id !== parentMenuForSub) return m;
      const subs = [...getSubmenus(m)];

      const nextSubs = editingSubmenuId
        ? subs.map((s) => (s.id === editingSubmenuId ? ({ ...s, ...submenuForm } as CmsSubMenuItem) : s))
        : [
            ...subs,
            {
              id: `sub_${Date.now()}`,
              label: submenuForm.label!.trim(),
              href: submenuForm.href!.trim(),
              description: submenuForm.description,
              desc: submenuForm.description,
              iconName: submenuForm.iconName,
            },
          ];

      return { ...m, children: nextSubs, submenus: nextSubs };
    });

    setMenus(updated);
    siteCmsStore.updateMenus(updated);
    setShowAddSubmenuModal(false);
    setEditingSubmenuId(null);
    setSubmenuForm({});
    showToast('زیرمنو با موفقیت ذخیره شد.');
  };

  const handleToggleHideSubmenu = (parentMenuId: string, subId: string) => {
    const updated = menus.map((m) => {
      if (m.id !== parentMenuId) return m;
      const nextSubs = getSubmenus(m).map((s) =>
        s.id === subId ? { ...s, isHidden: !s.isHidden } : s
      );
      return { ...m, children: nextSubs, submenus: nextSubs };
    });
    setMenus(updated);
    siteCmsStore.updateMenus(updated);
  };

  const handleSoftDeleteSubmenu = (parentMenuId: string, subId: string) => {
    const updated = menus.map((m) => {
      if (m.id !== parentMenuId) return m;
      const nextSubs = getSubmenus(m).map((s) =>
        s.id === subId ? { ...s, isDeleted: true, deletedAt: nowFa() } : s
      );
      return { ...m, children: nextSubs, submenus: nextSubs };
    });
    setMenus(updated);
    siteCmsStore.updateMenus(updated);
    setConfirmKey(null);
    showToast('زیرمنو به سطل آشغال منتقل شد.');
  };

  // --------------------------------------------------------------------------
  // FOOTER OPERATIONS
  // --------------------------------------------------------------------------
  const handleAddFooterColumn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colTitleInput.trim()) return;
    const newCol: CmsFooterColumn = {
      id: `col_${Date.now()}`,
      title: colTitleInput.trim(),
      links: []
    };
    const updated = {
      ...footer,
      columns: [...footer.columns, newCol]
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
    setColTitleInput('');
    setShowAddColModal(false);
  };

  const handleToggleHideFooterCol = (colId: string) => {
    const updated = {
      ...footer,
      columns: footer.columns.map((c) => (c.id === colId ? { ...c, isHidden: !c.isHidden } : c)),
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
  };

  const handleSoftDeleteFooterCol = (colId: string) => {
    const updated = {
      ...footer,
      columns: footer.columns.map((c) =>
        c.id === colId ? { ...c, isDeleted: true, deletedAt: nowFa() } : c
      ),
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
    setConfirmKey(null);
    showToast('ستون فوتر به سطل آشغال منتقل شد.');
  };

  const handleAddFooterLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colForLink || !linkForm.label.trim() || !linkForm.href.trim()) return;
    const updated = {
      ...footer,
      columns: footer.columns.map(c => {
        if (c.id !== colForLink) return c;
        return {
          ...c,
          links: [
            ...c.links,
            {
              id: `link_${Date.now()}`,
              label: linkForm.label.trim(),
              href: linkForm.href.trim(),
              badge: linkForm.badge || undefined
            }
          ]
        };
      })
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
    setShowAddLinkModal(false);
    setLinkForm({ label: '', href: '' });
    showToast('لینک جدید به فوتر اضافه شد.');
  };

  const handleToggleHideFooterLink = (colId: string, linkId: string) => {
    const updated = {
      ...footer,
      columns: footer.columns.map((c) =>
        c.id === colId
          ? {
              ...c,
              links: c.links.map((l) => (l.id === linkId ? { ...l, isHidden: !l.isHidden } : l)),
            }
          : c
      ),
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
  };

  const handleSoftDeleteFooterLink = (colId: string, linkId: string) => {
    const updated = {
      ...footer,
      columns: footer.columns.map(c => {
        if (c.id !== colId) return c;
        return {
          ...c,
          links: c.links.map((l) => (l.id === linkId ? { ...l, isDeleted: true, deletedAt: nowFa() } : l))
        };
      })
    };
    setFooter(updated);
    siteCmsStore.updateFooter(updated);
    showToast('لینک فوتر به سطل آشغال منتقل شد.');
  };

  // Footer Trust Seals CRUD + Ordering
  const commitSeals = (nextSeals: InstitutionalSeal[], msg = 'نمادهای فوتر به‌روزرسانی شد.') => {
    setSeals(nextSeals);
    const cred = siteCmsStore.getCredibility();
    siteCmsStore.updateCredibility({ ...cred, institutionalSeals: nextSeals });
    showToast(msg);
  };

  const visibleSeals = seals.filter((s) => !s.isDeleted);

  const handleMoveSeal = (sealId: string, dir: 'up' | 'down') => {
    const idx = visibleSeals.findIndex((s) => s.id === sealId);
    const target = dir === 'up' ? idx - 1 : idx + 1;
    if (idx < 0 || target < 0 || target >= visibleSeals.length) return;
    const copy = [...visibleSeals];
    const tmp = copy[idx];
    copy[idx] = copy[target];
    copy[target] = tmp;
    commitSeals([...copy, ...seals.filter((s) => s.isDeleted)]);
  };

  const handleToggleHideSeal = (id: string) => {
    commitSeals(seals.map((s) => (s.id === id ? { ...s, isHidden: !s.isHidden } : s)));
  };

  const handleSoftDeleteSeal = (id: string) => {
    commitSeals(
      seals.map((s) => (s.id === id ? { ...s, isDeleted: true, deletedAt: nowFa() } : s)),
      'نماد رسمی به سطل آشغال منتقل شد.'
    );
    setConfirmKey(null);
  };

  const handleSaveSeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sealForm.title.trim()) {
      showToast('لطفاً عنوان نماد نظارتی را وارد فرمایید.', 'error');
      return;
    }
    const clean: InstitutionalSeal = {
      id: editingSealId || sealForm.id || `seal-${Date.now()}`,
      title: sealForm.title.trim(),
      subtitle: sealForm.subtitle.trim(),
      image: sealForm.image.trim() || '/mahaam-assets/seals/seal-enamad.png',
      href: sealForm.href?.trim() || '/about#official-licenses',
    };
    const nextList = editingSealId
      ? seals.map((s) => (s.id === editingSealId ? clean : s))
      : [...seals, clean];
    commitSeals(nextList);
    setSealModalOpen(false);
  };

  const handleSealImageUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 260;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setSealForm((prev) => ({ ...prev, image: canvas.toDataURL('image/png') }));
        }
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 text-right font-sans">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-8 h-8 rounded-xl bg-[#3658B6]/10 text-[#3658B6] flex items-center justify-center">
              <MenuIcon className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
              مدیریت منوهای ناوبری و فوتر وب‌سایت
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl text-justify text-justify-inter-word leading-relaxed">
            امکان افزودن، ویرایش، حذف و جابجایی ترتیب منوها و زیرمنوهای هدر، پیوندها به صفحات داخلی و خارجی، و ویرایش کامل ستون‌ها، اطلاعات تماس و بیانیه‌های حقوقی فوتر.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {confirmReset ? (
            <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              <span className="text-[11px] font-semibold text-rose-900">بازنشانی کامل به پیش‌فرض؟</span>
              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
              >
                بله
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 rounded-lg bg-white text-slate-600 text-[11px] border border-slate-200 cursor-pointer"
              >
                لغو
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازنشانی پیش‌فرض</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>ذخیره کلی منوها و فوتر</span>
          </button>
        </div>
      </div>

      {bannerMsg && (
        <div
          className={`p-4 rounded-2xl flex items-center justify-between gap-2 text-xs font-semibold border ${
            bannerMsg.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{bannerMsg.text}</span>
          </div>
          <button type="button" onClick={() => setBannerMsg(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Sub tabs: Header Menus vs Footer */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('menus')}
          className={`px-5 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'menus'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <MenuIcon className="w-4 h-4 text-[#3658B6]" />
          <span>منوهای اصلی هدر و نوار رویدادها</span>
          <span className="text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded-lg font-mono">
            {visibleMenus.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('footer')}
          className={`px-5 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'footer'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <LayoutTemplate className="w-4 h-4 text-amber-500" />
          <span>فوتر، ستون‌ها و اطلاعات تماس</span>
          <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-lg font-mono">
            {footer.columns.filter((c) => !c.isDeleted).length} ستون
          </span>
        </button>
      </div>

      {/* TAB 1: HEADER MENUS & EVENTS TICKER */}
      {activeTab === 'menus' && (
        <div className="space-y-6">
          {/* Events Ticker Widget Controls */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#3658B6]" />
                <div>
                  <h3 className="text-sm font-bold text-[#0C2340]">
                    نوار «رویدادهای گروه مهام» در هدر سایت
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    نوار متحرک پایین منوها در هدر (نمایش، مخفی‌سازی، ویرایش برچسب و حذف قابل بازیابی)
                  </p>
                </div>
              </div>

              {widgets.eventsTicker?.isDeleted ? (
                <button
                  type="button"
                  onClick={() => siteCmsStore.restoreCmsEntry('widget:eventsTicker')}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  بازیابی نوار رویدادهای هدر
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next: CmsWidgetsConfig = {
                        ...widgets,
                        eventsTicker: {
                          ...widgets.eventsTicker,
                          isHidden: !widgets.eventsTicker?.isHidden,
                        },
                      };
                      setWidgets(next);
                      siteCmsStore.updateWidgets(next);
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                      widgets.eventsTicker?.isHidden || widgets.eventsTicker?.isEnabled === false
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {widgets.eventsTicker?.isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{widgets.eventsTicker?.isHidden ? 'نمایش نوار رویدادها' : 'مخفی کردن نوار'}</span>
                  </button>

                  {confirmKey === 'ticker-del' ? (
                    <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => {
                          const next: CmsWidgetsConfig = {
                            ...widgets,
                            eventsTicker: {
                              ...widgets.eventsTicker,
                              isDeleted: true,
                              deletedAt: nowFa(),
                            },
                          };
                          setWidgets(next);
                          siteCmsStore.updateWidgets(next);
                          setConfirmKey(null);
                          showToast('نوار رویدادهای هدر به سطل آشغال منتقل شد.');
                        }}
                        className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer"
                      >
                        تأیید حذف
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmKey(null)}
                        className="px-2 py-0.5 rounded-lg bg-white text-slate-600 text-[11px] border border-slate-200 cursor-pointer"
                      >
                        لغو
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmKey('ticker-del')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>حذف</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {!widgets.eventsTicker?.isDeleted && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-[#0C2340] mb-1">عنوان سمت راست نوار:</label>
                  <input
                    type="text"
                    value={widgets.eventsTicker?.label || 'رویدادهای گروه مهام'}
                    onChange={(e) => {
                      const next: CmsWidgetsConfig = {
                        ...widgets,
                        eventsTicker: { ...widgets.eventsTicker, label: e.target.value },
                      };
                      setWidgets(next);
                      siteCmsStore.updateWidgets(next);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0C2340] mb-1">متن لینک آرشیو سمت چپ:</label>
                  <input
                    type="text"
                    value={widgets.eventsTicker?.archiveLinkLabel || 'آرشیو رویدادها'}
                    onChange={(e) => {
                      const next: CmsWidgetsConfig = {
                        ...widgets,
                        eventsTicker: { ...widgets.eventsTicker, archiveLinkLabel: e.target.value },
                      };
                      setWidgets(next);
                      siteCmsStore.updateWidgets(next);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:border-[#3658B6] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0C2340]">فهرست منوهای اصلی سایت</h3>
            
            <button
              type="button"
              onClick={() => {
                setEditingMenuId(null);
                setMenuForm({ label: '', href: '/', isExternal: false });
                setShowAddMenuModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن آیتم منوی جدید</span>
            </button>
          </div>

          <div className="space-y-3">
            {visibleMenus.map((item, index) => {
              const subs = getSubmenus(item).filter((s) => !s.isDeleted);
              return (
                <div 
                  key={item.id} 
                  className={`bg-white rounded-2xl p-5 border shadow-xs transition-all space-y-4 ${
                    item.isHidden ? 'border-amber-200 bg-amber-50/20' : 'border-slate-200/80 hover:border-[#3658B6]/40'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-mono font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#0C2340]">{item.label}</span>
                          {item.isHidden && (
                            <span className="text-[10px] px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 font-bold">
                              پنهان شده
                            </span>
                          )}
                          {item.badge && (
                            <span className="text-[10px] px-2 py-0.5 rounded-lg bg-blue-50 text-[#3658B6] font-bold border border-blue-100">
                              {item.badge}
                            </span>
                          )}
                          {item.isExternal && (
                            <span className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-500 flex items-center gap-0.5">
                              <ExternalLink className="w-3 h-3" />
                              <span>لینک خارجی</span>
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 font-mono dir-ltr inline-block text-right">{item.href}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 self-end sm:self-center">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => handleMoveMenu(item.id, 'up')}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                        title="انتقال به بالا"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={index === visibleMenus.length - 1}
                        onClick={() => handleMoveMenu(item.id, 'down')}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                        title="انتقال به پایین"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleHideMenu(item.id)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                        title={item.isHidden ? 'نمایش منو' : 'مخفی‌سازی منو'}
                      >
                        {item.isHidden ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setParentMenuForSub(item.id);
                          setEditingSubmenuId(null);
                          setSubmenuForm({ label: '', href: '', description: '' });
                          setShowAddSubmenuModal(true);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#3658B6] hover:bg-blue-100 text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>افزودن زیرمنو</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingMenuId(item.id);
                          setMenuForm({
                            label: item.label,
                            href: item.href,
                            isExternal: item.isExternal,
                            badge: item.badge
                          });
                          setShowAddMenuModal(true);
                        }}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                        title="ویرایش منو"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {confirmKey === `menu-${item.id}` ? (
                        <div className="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg">
                          <button
                            type="button"
                            onClick={() => handleSoftDeleteMenu(item.id)}
                            className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                          >
                            حذف به سطل آشغال
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmKey(null)}
                            className="px-1.5 py-0.5 rounded bg-white text-slate-600 text-[10px] cursor-pointer"
                          >
                            لغو
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmKey(`menu-${item.id}`)}
                          className="p-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                          title="حذف منو (قابل بازیابی)"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Submenus nested list */}
                  {subs.length > 0 && (
                    <div className="mr-8 pt-3 border-t border-slate-100 space-y-2">
                      <span className="text-[11px] font-bold text-slate-500 block">زیرمنوهای این بخش ({subs.length}):</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {subs.map((sub) => (
                          <div 
                            key={sub.id} 
                            className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${
                              sub.isHidden ? 'bg-amber-50/50 border-amber-200' : 'bg-slate-50 border-slate-200/70'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-[#0C2340] truncate">{sub.label}</span>
                                {sub.isHidden && (
                                  <span className="text-[10px] text-amber-700 font-semibold">(پنهان)</span>
                                )}
                              </div>
                              <span className="text-[11px] text-slate-400 font-mono dir-ltr inline-block text-right">{sub.href}</span>
                              {(sub.description || sub.desc) && (
                                <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{sub.description || sub.desc}</p>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleHideSubmenu(item.id, sub.id)}
                                className="p-1 rounded text-slate-400 hover:text-amber-600 cursor-pointer"
                                title={sub.isHidden ? 'نمایش زیرمنو' : 'مخفی‌سازی زیرمنو'}
                              >
                                {sub.isHidden ? <Eye className="w-3 h-3 text-emerald-600" /> : <EyeOff className="w-3 h-3" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setParentMenuForSub(item.id);
                                  setEditingSubmenuId(sub.id);
                                  setSubmenuForm({
                                    label: sub.label,
                                    href: sub.href,
                                    description: sub.description || sub.desc,
                                    iconName: sub.iconName
                                  });
                                  setShowAddSubmenuModal(true);
                                }}
                                className="p-1 rounded text-slate-400 hover:text-[#3658B6] cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSoftDeleteSubmenu(item.id, sub.id)}
                                className="p-1 rounded text-slate-400 hover:text-red-500 cursor-pointer"
                                title="انتقال زیرمنو به سطل آشغال"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: FOOTER BUILDER */}
      {activeTab === 'footer' && (
        <div className="space-y-8">
          
          {/* General Footer Texts & Contact Info */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-[#0C2340] border-b border-slate-100 pb-3">
              اطلاعات شرکت، متن معرفی و حقوق مالکیت در فوتر
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">متن معرفی شرکت در ستون اول فوتر:</label>
                <textarea
                  rows={2}
                  value={footer.aboutText}
                  onChange={(e) => setFooter({ ...footer, aboutText: e.target.value })}
                  className="w-full text-xs p-3.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">نشانی دفتر مرکزی:</label>
                <input
                  type="text"
                  value={footer.contactInfo?.address || footer.address}
                  onChange={(e) => setFooter({
                    ...footer,
                    address: e.target.value,
                    contactInfo: { ...(footer.contactInfo || {}), address: e.target.value, email: footer.email, workingHours: footer.workingHours }
                  })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">ساعت کاری و پذیرش:</label>
                <input
                  type="text"
                  value={footer.contactInfo?.workingHours || footer.workingHours}
                  onChange={(e) => setFooter({
                    ...footer,
                    workingHours: e.target.value,
                    contactInfo: { ...(footer.contactInfo || {}), workingHours: e.target.value, address: footer.address, email: footer.email }
                  })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">ایمیل رسمی پشتیبانی:</label>
                <input
                  type="email"
                  value={footer.contactInfo?.email || footer.email}
                  onChange={(e) => setFooter({
                    ...footer,
                    email: e.target.value,
                    contactInfo: { ...(footer.contactInfo || {}), email: e.target.value, address: footer.address, workingHours: footer.workingHours }
                  })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] dir-ltr text-left"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">متن کپی‌رایت انتهای فوتر:</label>
                <input
                  type="text"
                  value={footer.copyrightText}
                  onChange={(e) => setFooter({ ...footer, copyrightText: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div className="md:col-span-2 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <span className="text-xs font-bold text-[#0D5A63] block">نوار فراخوان بالای فوتر (Signature Band)</span>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0C2340]">کیکر بالای تیتر فوتر:</label>
                  <input
                    type="text"
                    value={footer.signatureKicker || ''}
                    onChange={(e) => setFooter({ ...footer, signatureKicker: e.target.value })}
                    placeholder="شروع گفت‌وگو با گروه مهام"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0C2340]">تیتر اصلی نوار بالای فوتر:</label>
                  <input
                    type="text"
                    value={footer.signatureTitle || ''}
                    onChange={(e) => setFooter({ ...footer, signatureTitle: e.target.value })}
                    placeholder="فرصت‌های بین‌المللی خود را بررسی کنید"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0C2340]">متن دکمه نوار بالای فوتر:</label>
                  <input
                    type="text"
                    value={footer.signatureCtaText || ''}
                    onChange={(e) => setFooter({ ...footer, signatureCtaText: e.target.value })}
                    placeholder="درخواست جلسه تخصصی"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0C2340]">لینک دکمه نوار بالای فوتر:</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={footer.signatureCtaUrl || ''}
                    onChange={(e) => setFooter({ ...footer, signatureCtaUrl: e.target.value })}
                    placeholder="/contact#contact-form-section"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6] text-left font-mono"
                  />
                </div>
              </div>

              <div className="md:col-span-2 pt-4 border-t border-slate-100 space-y-3">
                <span className="text-xs font-bold text-[#0D5A63] block">نمایش یا مخفی‌سازی لینک‌های نوار پایین فوتر</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <span className="text-xs font-semibold text-[#0C2340]">حریم خصوصی و محرمانگی</span>
                    <input
                      type="checkbox"
                      checked={footer.hidePrivacyLink !== true}
                      onChange={(e) => {
                        const nextFooter = { ...footer, hidePrivacyLink: !e.target.checked };
                        setFooter(nextFooter);
                        siteCmsStore.updateFooter(nextFooter);
                      }}
                      className="w-4 h-4 rounded text-[#3658B6]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <span className="text-xs font-semibold text-[#0C2340]">شرایط و قوانین</span>
                    <input
                      type="checkbox"
                      checked={footer.hideTermsLink !== true}
                      onChange={(e) => {
                        const nextFooter = { ...footer, hideTermsLink: !e.target.checked };
                        setFooter(nextFooter);
                        siteCmsStore.updateFooter(nextFooter);
                      }}
                      className="w-4 h-4 rounded text-[#3658B6]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                    <span className="text-xs font-semibold text-[#0C2340]">پرسش‌های متداول</span>
                    <input
                      type="checkbox"
                      checked={footer.hideFaqLink !== true}
                      onChange={(e) => {
                        const nextFooter = { ...footer, hideFaqLink: !e.target.checked };
                        setFooter(nextFooter);
                        siteCmsStore.updateFooter(nextFooter);
                      }}
                      className="w-4 h-4 rounded text-[#3658B6]"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Navigation Columns */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0C2340]">ستون‌های لینک‌های ناوبری فوتر</h3>
              
              <button
                type="button"
                onClick={() => {
                  setColTitleInput('');
                  setShowAddColModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن ستون فوتر جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {footer.columns.filter((c) => !c.isDeleted).map((col) => {
                const visibleLinks = col.links.filter((l) => !l.isDeleted);
                return (
                  <div 
                    key={col.id} 
                    className={`rounded-3xl p-5 border shadow-sm flex flex-col justify-between space-y-4 ${
                      col.isHidden ? 'bg-amber-50/30 border-amber-200' : 'bg-white border-slate-200/80'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-bold text-sm text-[#0C2340] truncate">{col.title}</span>
                          {col.isHidden && (
                            <span className="text-[10px] text-amber-700 font-semibold">(پنهان)</span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleHideFooterCol(col.id)}
                            className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                            title={col.isHidden ? 'نمایش ستون' : 'مخفی‌سازی ستون'}
                          >
                            {col.isHidden ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setColForLink(col.id);
                              setLinkForm({ label: '', href: '' });
                              setShowAddLinkModal(true);
                            }}
                            className="p-1 rounded-lg text-slate-400 hover:text-[#3658B6] hover:bg-blue-50 cursor-pointer"
                            title="افزودن لینک به این ستون"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          {confirmKey === `fcol-${col.id}` ? (
                            <div className="inline-flex items-center gap-1 bg-rose-50 px-1.5 py-0.5 rounded-lg">
                              <button
                                type="button"
                                onClick={() => handleSoftDeleteFooterCol(col.id)}
                                className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                              >
                                حذف
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmKey(null)}
                                className="text-[10px] text-slate-600 cursor-pointer"
                              >
                                لغو
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmKey(`fcol-${col.id}`)}
                              className="p-1 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 cursor-pointer"
                              title="حذف ستون (قابل بازیابی)"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {visibleLinks.length === 0 ? (
                          <p className="text-xs text-slate-400 italic py-2">لینکی در این ستون وجود ندارد.</p>
                        ) : (
                          visibleLinks.map((lnk) => (
                            <div 
                              key={lnk.id} 
                              className={`p-2 rounded-xl border flex items-center justify-between text-xs ${
                                lnk.isHidden ? 'bg-amber-50/40 border-amber-200' : 'bg-slate-50 border-slate-200/60'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="font-semibold text-slate-800 block truncate">
                                  {lnk.label} {lnk.isHidden ? '(پنهان)' : ''}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono dir-ltr inline-block text-right">{lnk.href}</span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleHideFooterLink(col.id, lnk.id)}
                                  className="text-slate-400 hover:text-amber-600 cursor-pointer p-1"
                                  title={lnk.isHidden ? 'نمایش لینک' : 'مخفی‌سازی لینک'}
                                >
                                  {lnk.isHidden ? <Eye className="w-3 h-3 text-emerald-600" /> : <EyeOff className="w-3 h-3" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSoftDeleteFooterLink(col.id, lnk.id)}
                                  className="text-slate-400 hover:text-red-500 cursor-pointer p-1"
                                  title="انتقال لینک به سطل آشغال"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setColForLink(col.id);
                        setLinkForm({ label: '', href: '' });
                        setShowAddLinkModal(true);
                      }}
                      className="w-full py-2 rounded-xl border border-dashed border-slate-300 hover:border-[#3658B6] hover:bg-blue-50/50 text-[#3658B6] text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>افزودن لینک</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Institutional & Regulatory Trust Seals Management */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#6DA616]" />
                  <h3 className="text-sm sm:text-base font-bold text-[#0C2340]">
                    مجوزها و نمادهای رسمی ثبت و نظارت (فوتر)
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  این نمادها در فوتر سایت و بخش مجوزهای صفحه درباره گروه مهام نمایش داده می‌شوند و قابلیت لینک مستقیم دارند.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingSealId(null);
                  setSealForm({
                    id: `seal-${Date.now()}`,
                    title: '',
                    subtitle: '',
                    image: '/mahaam-assets/seals/seal-enamad.png',
                    href: '/about#official-licenses',
                  });
                  setSealModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6DA616] hover:bg-[#5b8c12] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن نماد نظارتی جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0C2340]">عنوان بخش نمادها در فوتر:</label>
                <input
                  type="text"
                  value={footer.sealsTitle ?? 'مجوزها و نمادهای رسمی ثبت و نظارت'}
                  onChange={(e) => setFooter({ ...footer, sealsTitle: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-xs font-bold text-[#0C2340]">نمایش ردیف نمادها و مجوزها در فوتر</span>
                <input
                  type="checkbox"
                  checked={footer.showSeals !== false}
                  onChange={(e) => {
                    const nextFooter = { ...footer, showSeals: e.target.checked };
                    setFooter(nextFooter);
                    siteCmsStore.updateFooter(nextFooter);
                  }}
                  className="w-4 h-4 rounded text-[#3658B6] focus:ring-[#3658B6]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleSeals.map((seal, idx) => (
                <div
                  key={seal.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                    seal.isHidden ? 'bg-amber-50/40 border-amber-200' : 'bg-[#F8F6F1] border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white p-1.5 border border-slate-200 shrink-0 flex items-center justify-center">
                      <img src={seal.image} alt={seal.title} className="max-h-9 w-auto object-contain" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-bold text-[#0C2340] truncate">
                        {seal.title} {seal.isHidden ? '(پنهان)' : ''}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{seal.subtitle}</div>
                      {seal.href && (
                        <div className="text-[10px] font-mono text-[#3658B6] dir-ltr truncate text-right">
                          {seal.href}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveSeal(seal.id, 'up')}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                      title="انتقال به جلو"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === visibleSeals.length - 1}
                      onClick={() => handleMoveSeal(seal.id, 'down')}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                      title="انتقال به عقب"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleHideSeal(seal.id)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                      title={seal.isHidden ? 'نمایش نماد' : 'مخفی‌سازی نماد'}
                    >
                      {seal.isHidden ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSealId(seal.id);
                        setSealForm({ ...seal, href: seal.href || '/about#official-licenses' });
                        setSealModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-[#3658B6] hover:bg-blue-50 cursor-pointer"
                      title="ویرایش نماد"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {confirmKey === `seal-${seal.id}` ? (
                      <div className="inline-flex items-center gap-1 bg-rose-50 px-1.5 py-0.5 rounded-lg border border-rose-200">
                        <button
                          type="button"
                          onClick={() => handleSoftDeleteSeal(seal.id)}
                          className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                        >
                          حذف
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmKey(null)}
                          className="text-[10px] text-slate-600 cursor-pointer"
                        >
                          لغو
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmKey(`seal-${seal.id}`)}
                        className="p-1.5 rounded-lg bg-white border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                        title="حذف نماد (قابل بازیابی)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* MODAL: ADD / EDIT MENU */}
      {showAddMenuModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-[#0C2340]">
                {editingMenuId ? 'ویرایش آیتم منو' : 'افزودن آیتم منوی جدید'}
              </h4>
              <button
                type="button"
                onClick={() => setShowAddMenuModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveMenu} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان منو:</label>
                <input
                  type="text"
                  required
                  value={menuForm.label || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, label: e.target.value })}
                  placeholder="مثال: خدمات فرامرزی"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">آدرس لینک (URL):</label>
                <input
                  type="text"
                  required
                  value={menuForm.href || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, href: e.target.value })}
                  placeholder="/journeys یا https://..."
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">بج کوچک (اختیاری):</label>
                <input
                  type="text"
                  value={menuForm.badge || ''}
                  onChange={(e) => setMenuForm({ ...menuForm, badge: e.target.value })}
                  placeholder="مثال: ویژه / جدید"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="chkExternal"
                  checked={!!menuForm.isExternal}
                  onChange={(e) => setMenuForm({ ...menuForm, isExternal: e.target.checked })}
                  className="rounded text-[#3658B6] focus:ring-[#3658B6]"
                />
                <label htmlFor="chkExternal" className="text-xs text-slate-700 cursor-pointer">
                  باز شدن در تب جدید (لینک خارجی)
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddMenuModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
                >
                  ذخیره منو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT SUBMENU */}
      {showAddSubmenuModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-[#0C2340]">
                {editingSubmenuId ? 'ویرایش زیرمنو' : 'افزودن زیرمنوی جدید'}
              </h4>
              <button
                type="button"
                onClick={() => setShowAddSubmenuModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSubmenu} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان زیرمنو:</label>
                <input
                  type="text"
                  required
                  value={submenuForm.label || ''}
                  onChange={(e) => setSubmenuForm({ ...submenuForm, label: e.target.value })}
                  placeholder="مثال: پزشکان و کادر درمان"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">آدرس لینک (URL):</label>
                <input
                  type="text"
                  required
                  value={submenuForm.href || ''}
                  onChange={(e) => setSubmenuForm({ ...submenuForm, href: e.target.value })}
                  placeholder="/audiences/medical-professionals"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیح کوتاه (اختیاری):</label>
                <input
                  type="text"
                  value={submenuForm.description || ''}
                  onChange={(e) => setSubmenuForm({ ...submenuForm, description: e.target.value })}
                  placeholder="مسیرهای معادل‌سازی و اشتغال تخصصی"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddSubmenuModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
                >
                  ذخیره زیرمنو
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD FOOTER COLUMN */}
      {showAddColModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
            <h4 className="text-sm font-bold text-[#0C2340]">افزودن ستون جدید در فوتر</h4>
            <form onSubmit={handleAddFooterColumn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان ستون فوتر:</label>
                <input
                  type="text"
                  required
                  value={colTitleInput}
                  onChange={(e) => setColTitleInput(e.target.value)}
                  placeholder="مثال: خدمات تخصصی / ارتباطات"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddColModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
                >
                  افزودن ستون
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD FOOTER LINK */}
      {showAddLinkModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
            <h4 className="text-sm font-bold text-[#0C2340]">افزودن لینک به ستون فوتر</h4>
            <form onSubmit={handleAddFooterLink} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان لینک:</label>
                <input
                  type="text"
                  required
                  value={linkForm.label}
                  onChange={(e) => setLinkForm({ ...linkForm, label: e.target.value })}
                  placeholder="مثال: سیاست حریم خصوصی"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">آدرس لینک (URL):</label>
                <input
                  type="text"
                  required
                  value={linkForm.href}
                  onChange={(e) => setLinkForm({ ...linkForm, href: e.target.value })}
                  placeholder="/privacy"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                />
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddLinkModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
                >
                  افزودن
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT FOOTER SEAL */}
      {sealModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-[#0C2340]">
                {editingSealId ? 'ویرایش نماد رسمی فوتر' : 'افزودن نماد جدید به فوتر'}
              </h4>
              <button
                type="button"
                onClick={() => setSealModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSeal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان نماد یا نهاد صادرکننده *</label>
                <input
                  type="text"
                  required
                  value={sealForm.title}
                  onChange={(e) => setSealForm({ ...sealForm, title: e.target.value })}
                  placeholder="مثال: نماد اعتماد الکترونیکی (اینماد)"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیح کوتاه / زیرعنوان</label>
                <input
                  type="text"
                  value={sealForm.subtitle}
                  onChange={(e) => setSealForm({ ...sealForm, subtitle: e.target.value })}
                  placeholder="وزارت صنعت، معدن و تجارت"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">لینک مقصد هنگام کلیک</label>
                <input
                  type="text"
                  value={sealForm.href || ''}
                  onChange={(e) => setSealForm({ ...sealForm, href: e.target.value })}
                  placeholder="/about#official-licenses یا https://trustseal.enamad.ir/..."
                  dir="ltr"
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#0C2340]">تصویر نماد (آدرس یا آپلود فایل)</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                    <img src={sealForm.image} alt="پیش‌نمایش" className="max-h-9 w-auto object-contain" />
                  </div>
                  <input
                    type="text"
                    value={sealForm.image}
                    onChange={(e) => setSealForm({ ...sealForm, image: e.target.value })}
                    dir="ltr"
                    className="flex-1 text-xs px-3 py-2 rounded-xl border border-slate-300 font-mono text-left"
                  />
                  <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>آپلود</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleSealImageUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSealModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
                >
                  ذخیره نماد
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
