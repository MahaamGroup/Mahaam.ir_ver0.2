import React, { useState, useEffect, useMemo } from 'react';
import {
  siteCmsStore,
  CMS_UPDATED_EVENT,
  CmsTrashEntry,
} from '../../../lib/siteCmsStore';
import {
  Trash2,
  RotateCcw,
  Search,
  AlertTriangle,
  CheckCircle2,
  FolderOpen,
  X,
} from 'lucide-react';

export const CmsTrashRecoveryPanel: React.FC = () => {
  const [items, setItems] = useState<CmsTrashEntry[]>(() =>
    siteCmsStore.getTrashedCmsItems()
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [confirmPurgeId, setConfirmPurgeId] = useState<string | null>(null);
  const [confirmRestoreAll, setConfirmRestoreAll] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setItems(siteCmsStore.getTrashedCmsItems());
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => {
      setFeedback((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const categories = useMemo(() => {
    const set = Array.from(new Set(items.map((i) => i.category)));
    return ['همه', ...set];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = selectedCategory === 'همه' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.subtitle || '').toLowerCase().includes(q)
      );
    });
  }, [items, selectedCategory, searchQuery]);

  const handleRestore = (entry: CmsTrashEntry) => {
    siteCmsStore.restoreCmsEntry(entry.entryId);
    showToast(`«${entry.title}» با موفقیت بازیابی و به سایت بازگردانده شد.`);
  };

  const handlePurge = (entry: CmsTrashEntry) => {
    siteCmsStore.purgeCmsEntry(entry.entryId);
    setConfirmPurgeId(null);
    showToast(`«${entry.title}» به صورت دائمی حذف شد.`);
  };

  const handleRestoreAll = () => {
    siteCmsStore.restoreAllCmsEntries();
    setConfirmRestoreAll(false);
    showToast('تمامی موارد حذف‌شده محتوای سایت با موفقیت بازیابی شدند.');
  };

  return (
    <div className="space-y-6 text-right" dir="rtl">
      {feedback && (
        <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedback}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header & Summary */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#BAC3CE]/40 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#0C2340] flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-rose-500" />
              <span>سطل آشغال محتوای سایت و بازیابی موارد حذف‌شده</span>
            </h3>
            <p className="text-xs text-slate-500">
              {items.length} مورد قابل بازیابی از منوها، فوتر، صفحات، ماژول‌های صفحه اصلی و اسناد اعتبار
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              {confirmRestoreAll ? (
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
                  <span className="text-[11px] text-emerald-900 font-semibold">
                    همه {items.length} مورد بازیابی شوند؟
                  </span>
                  <button
                    type="button"
                    onClick={handleRestoreAll}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                  >
                    بله، بازیابی همه
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmRestoreAll(false)}
                    className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 text-[11px] cursor-pointer"
                  >
                    انصراف
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmRestoreAll(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بازیابی همه موارد</span>
                </button>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در عنوان، دسته‌بندی یا توضیحات موارد حذف‌شده..."
                className="w-full pr-10 pl-10 py-2.5 rounded-xl bg-[#F8F6F1] border border-transparent focus:border-[#3658B6] focus:bg-white focus:outline-none text-xs text-slate-800"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#0C2340] text-white'
                      : 'bg-[#EEF1F3] text-slate-600 hover:bg-[#BAC3CE]/40 hover:text-[#0C2340]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Empty State or Trashed Items List */}
      {items.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-[#BAC3CE]/40 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] text-slate-400 flex items-center justify-center mx-auto">
            <FolderOpen className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-[#0C2340]">سطل آشغال محتوای سایت خالی است</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            هر بخش، منو، کارت یا آیتمی که از بخش‌های مدیریت محتوا حذف موقت کنید، پیش از حذف دائمی در اینجا نگهداری می‌شود تا در صورت نیاز قابل بازیابی باشد.
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-[#BAC3CE]/40 text-center space-y-3">
          <p className="text-xs text-slate-500">موردی مطابق فیلتر یا جستجوی فعلی یافت نشد.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('همه');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-semibold cursor-pointer"
          >
            نمایش همه موارد ({items.length})
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((entry) => (
            <div
              key={entry.entryId}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-[#BAC3CE]/50 shadow-xs flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#EEF1F3] text-[#0C2340] text-[11px] font-semibold">
                    {entry.category}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    حذف‌شده: {entry.deletedAt}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#0C2340] leading-snug pt-1">
                  {entry.title}
                </h4>
                {entry.subtitle && (
                  <p className="text-xs text-slate-500 line-clamp-2">{entry.subtitle}</p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleRestore(entry)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بازیابی</span>
                </button>

                {confirmPurgeId === entry.entryId ? (
                  <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 px-2.5 py-1.5 rounded-xl">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <button
                      type="button"
                      onClick={() => handlePurge(entry)}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                    >
                      تأیید حذف همیشگی
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmPurgeId(null)}
                      className="px-2 py-1 rounded-lg bg-white text-slate-600 text-[11px] border border-slate-200 cursor-pointer"
                    >
                      لغو
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmPurgeId(entry.entryId)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف دائمی</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
