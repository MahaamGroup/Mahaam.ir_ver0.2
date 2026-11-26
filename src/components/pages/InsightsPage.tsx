import React, { useState, useMemo, useEffect } from 'react';
import { Breadcrumbs } from '../layout/Breadcrumbs';
import { editorialMedia } from '../../content/editorialMedia';
import { EditorialPageHero } from '../ui/EditorialPageHero';
import { DynamicCmsSectionsRenderer } from '../cms/DynamicCmsSectionsRenderer';
import { siteCmsStore, CMS_UPDATED_EVENT, CmsPageContent } from '../../lib/siteCmsStore';
import { InsightArticle } from '../../types';
import { ArrowLeft, BookOpen, Clock, Calendar, CheckCircle2, Search, X, Tag } from 'lucide-react';
import { useDocumentMeta } from '../../lib/useDocumentMeta';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
  selectedArticleSlug?: string;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate, selectedArticleSlug }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('همه دسته‌ها');
  const [articles, setArticles] = useState<InsightArticle[]>(() =>
    siteCmsStore.getActiveInsights()
  );
  const [pageMeta, setPageMeta] = useState<CmsPageContent>(() =>
    siteCmsStore.getPageContent('insights')
  );

  useEffect(() => {
    const sync = () => {
      setArticles(siteCmsStore.getActiveInsights());
      setPageMeta(siteCmsStore.getPageContent('insights'));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const selectedArticle = selectedArticleSlug
    ? articles.find((a) => a.slug === selectedArticleSlug) || null
    : null;

  useDocumentMeta(
    selectedArticle
      ? {
          title: selectedArticle.title,
          description: selectedArticle.excerpt,
          canonicalPath: `/insights/${selectedArticle.slug}`,
          ogType: 'article',
        }
      : {
          title: pageMeta.pageTitle || 'بینش‌ها و تحلیل‌های راهبردی',
          description:
            pageMeta.metaDescription ||
            'مجموعه تحلیل‌ها و یادداشت‌های تخصصی گروه بین‌المللی مهام در حوزه تصمیم‌گیری، سیستم‌های سلامت و توسعه فرامرزی.',
          canonicalPath: '/insights',
        }
  );

  const categories = useMemo(() => {
    const cats = Array.from(new Set(articles.map((a) => a.category)));
    return ['همه دسته‌ها', ...cats];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'همه دسته‌ها' || selectedCategory === 'all'
          ? true
          : article.category === selectedCategory;

      if (!searchQuery.trim()) {
        return matchesCategory;
      }

      const q = searchQuery.toLowerCase().trim();
      const inTitle = article.title.toLowerCase().includes(q);
      const inExcerpt = article.excerpt.toLowerCase().includes(q);
      const inCategory = article.category.toLowerCase().includes(q);
      const inContent = (article.content || []).some((p) => p.toLowerCase().includes(q));
      const inKeyTakeaways = (article.keyTakeaways || []).some((k) =>
        k.toLowerCase().includes(q)
      );

      return matchesCategory && (inTitle || inExcerpt || inCategory || inContent || inKeyTakeaways);
    });
  }, [articles, searchQuery, selectedCategory]);

  if (selectedArticle) {
    return (
      <div className="bg-[#F8F6F1] min-h-screen pt-28">
        <Breadcrumbs
          items={[
            { label: 'بینش‌ها و تحلیل‌ها', path: '/insights' },
            { label: selectedArticle.title },
          ]}
          onNavigate={onNavigate}
        />

        <article className="py-14 md:py-20 text-right">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="text-[#0D5A63] font-semibold">{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{selectedArticle.readTime}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{selectedArticle.publishDate}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0C2340] leading-tight text-balance">
                {selectedArticle.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-2 border-t border-[#BAC3CE]/40">
                {selectedArticle.excerpt}
              </p>
            </div>

            {selectedArticle.keyTakeaways && selectedArticle.keyTakeaways.length > 0 && (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#EEF1F3] border border-[#BAC3CE]/40 space-y-3">
                <span className="text-xs font-bold text-[#0C2340] block">نکات کلیدی این تحلیل:</span>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {selectedArticle.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6DA616] mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-loose text-justify text-justify-inter-word">
              {(selectedArticle.content || []).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#BAC3CE]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              {selectedArticle.relatedJourneySlug ? (
                <button
                  type="button"
                  onClick={() => onNavigate(`/journeys/${selectedArticle.relatedJourneySlug}`)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] hover:text-[#2B4696] cursor-pointer"
                >
                  <span>مشاهده مسیر مرتبط با این تحلیل</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={() => onNavigate('/insights')}
                className="text-xs text-slate-500 hover:text-[#0C2340] cursor-pointer"
              >
                بازگشت به فهرست مقالات
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const showHero = pageMeta.heroVisible !== false && !pageMeta.heroDeleted;

  return (
    <div className="bg-[#F8F6F1] min-h-screen">
      {showHero && (
        <EditorialPageHero
          breadcrumbs={[{ label: 'بینش‌ها و تحلیل‌ها' }]}
          onNavigate={onNavigate}
          kicker={pageMeta.heroKicker || 'اتاق فکر و تحلیل راهبردی'}
          kickerEn={pageMeta.heroKickerEn || 'Mahaam Insights'}
          title={pageMeta.heroTitle || 'بینش‌ها، تحلیل‌ها و جایگاه فکری'}
          subtitle={
            pageMeta.heroSubtitle ||
            'مجموعه یادداشت‌های تحلیلی پیرامون الگوهای تصمیم‌گیری، سیستم‌های سلامت، بازارهای بین‌المللی و قواعد پایداری حضور فرامرزی.'
          }
          imageSrc={pageMeta.heroImage || editorialMedia.ctaLounge.src}
          imageAlt={pageMeta.heroAlt || editorialMedia.ctaLounge.alt}
        />
      )}

      <section className={`${showHero ? 'py-12 md:py-20' : 'pt-32 pb-12 md:pt-40 md:pb-20'} text-right`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#BAC3CE]/40 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در عنوان، موضوع، یا متن مقالات تحلیلی..."
                  className="w-full pl-10 pr-10 py-3 bg-[#F8F6F1] rounded-2xl border border-transparent focus:border-[#3658B6] focus:bg-white focus:outline-none text-xs sm:text-sm text-slate-800 transition-all text-right"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="پاک کردن جستجو"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto text-xs text-slate-500 font-medium tabular-nums">
                <BookOpen className="w-3.5 h-3.5 text-[#3658B6]" />
                <span>نمایش {filteredArticles.length} از {articles.length} مقاله</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EEF1F3]">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 ml-1">
                <Tag className="w-3 h-3" />
                <span>دسته‌بندی:</span>
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0C2340] text-white shadow-xs'
                      : 'bg-[#EEF1F3] text-slate-600 hover:bg-[#BAC3CE]/30 hover:text-[#0C2340]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredArticles.map((art) => (
                <div
                  key={art.id}
                  className="bg-white rounded-3xl p-7 border border-[#BAC3CE]/40 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-[#0D5A63]">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h2 className="text-lg font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors leading-snug">
                      {art.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#EEF1F3] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/insights/${art.slug}`)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#3658B6] group-hover:text-[#2B4696] cursor-pointer"
                    >
                      <span>مطالعه تحلیل کامل</span>
                      <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <span className="text-[11px] text-slate-400">{art.publishDate}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 border border-[#BAC3CE]/40 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF1F3] text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#0C2340]">مقاله‌ای با عبارت جستجو شده یافت نشد</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                می‌توانید عبارت دیگری جستجو کنید یا فیلتر دسته‌بندی را بر روی «همه دسته‌ها» تنظیم نمایید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('همه دسته‌ها');
                }}
                className="px-4 py-2 bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                پاکسازی فیلترها و مشاهده همه
              </button>
            </div>
          )}
        </div>
      </section>

      <DynamicCmsSectionsRenderer slug="insights" onNavigate={onNavigate} />
    </div>
  );
};
