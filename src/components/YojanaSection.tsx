import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { getDiscoverImage } from '../utils/discoverImage';

interface YojanaSectionProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectCategory?: (category: VacancyCategory) => void;
  fullView?: boolean;
}

function BlogThumbnail({
  scheme,
  className = '',
}: {
  scheme: VacancyRecord;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const img = getDiscoverImage(scheme);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#EFECE6] to-[#E2DDD3] flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <BookOpen className="w-7 h-7 text-[#14532D] mb-2" aria-hidden="true" />
        <span className="text-xs font-semibold text-[#1C1917] leading-snug max-w-[220px]">
          {scheme.shortTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={img.src}
      alt={img.alt}
      width={img.width}
      height={img.height}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 ${className}`}
    />
  );
}

export function YojanaSection({
  items,
  onOpenVacancy,
  onSelectCategory,
  fullView = false,
}: YojanaSectionProps) {
  const [searchText, setSearchText] = useState('');

  const latestSortedItems = useMemo(() => {
    return items
      .map((item, index) => {
        const parsed = Date.parse(item.postDate);
        return {
          item,
          index,
          timestamp: Number.isNaN(parsed) ? 0 : parsed,
        };
      })
      .sort((a, b) => {
        if (b.timestamp !== a.timestamp) return b.timestamp - a.timestamp;
        return b.index - a.index;
      })
      .map((entry) => entry.item);
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return latestSortedItems;
    return latestSortedItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.shortTitle.toLowerCase().includes(q) ||
        (item.blogMeta?.excerpt.toLowerCase().includes(q) ?? false) ||
        (item.blogMeta?.categoryLabel.toLowerCase().includes(q) ?? false)
    );
  }, [latestSortedItems, searchText]);

  if (items.length === 0) return null;

  const visibleItems = fullView ? filteredItems : filteredItems.slice(0, 2);

  const showTwoColumnCompact = !fullView;
  const leadStory = !showTwoColumnCompact ? visibleItems[0] || null : null;
  const secondaryStories = !showTwoColumnCompact
    ? leadStory
      ? visibleItems.slice(1)
      : []
    : visibleItems;
  const hasMoreHome = !fullView && filteredItems.length > 2;

  return (
    <section
      aria-labelledby="yojana-heading"
      lang="hi"
      className={`max-w-[1400px] mx-auto px-2.5 sm:px-4 ${fullView ? 'pt-4 pb-10' : 'pb-6 cv-auto'}`}
    >
      <div className="bg-white border border-[#D6D0C4] rounded-lg overflow-hidden">
        {/* Editorial Masthead Bar */}
        <div className="bg-[#14532D] text-white px-4 py-3 sm:px-6 sm:py-3.5">
          <h2
            id="yojana-heading"
            className="font-display text-lg sm:text-xl font-bold leading-snug tracking-tight"
          >
            राजस्थान सरकारी योजना ब्लॉग
          </h2>
        </div>

        {/* Optional Full-View Search */}
        {fullView && (
          <div className="px-4 sm:px-6 py-3 bg-[#FAF8F5] border-b border-[#E5E0D8] flex justify-end">
            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="योजना खोजें (जैसे: स्कूटी, लाडो, किसान)..."
                aria-label="राजस्थान सरकारी योजना खोजें"
                className="w-full h-9 pl-9 pr-3 text-xs sm:text-sm bg-white border border-[#D6D0C4] rounded-md text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#14532D]"
              />
            </div>
          </div>
        )}

        {/* Blog Content Area */}
        <div className="p-4 sm:p-6">
          {visibleItems.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-semibold text-[#1C1917]">
                इस खोज से जुड़ा कोई योजना लेख नहीं मिला।
              </p>
              <button
                type="button"
                onClick={() => setSearchText('')}
                className="text-xs sm:text-sm font-semibold text-[#14532D] underline cursor-pointer"
              >
                सभी योजना लेख देखें
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Tier 1: Lead Featured Hindi Blog Story (Full Blog View / Expanded) */}
              {leadStory && (
                <article className="border-b border-[#E7E2D8] pb-6">
                  <a
                    href={`?vacancy=${leadStory.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(leadStory.id);
                    }}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-md"
                  >
                    <div className="lg:col-span-5 aspect-video lg:aspect-auto lg:min-h-[250px] overflow-hidden rounded-md bg-[#EFECE6] border border-[#E5E0D8]">
                      <BlogThumbnail scheme={leadStory} />
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between gap-3 py-0.5">
                      <div className="space-y-2.5">
                        {/* Unboxed Editorial Metadata */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
                          <span className="font-semibold text-[#14532D]">
                            {leadStory.blogMeta?.categoryLabel || 'सरकारी योजना'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {leadStory.blogMeta?.hindiDate || leadStory.postDate}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{leadStory.blogMeta?.readTime || '4 मिनट पढ़ें'}</span>
                        </div>

                        <h3 className="font-display text-lg sm:text-2xl font-bold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug [text-wrap:balance]">
                          {leadStory.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
                          {leadStory.blogMeta?.excerpt || leadStory.shortInfo}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs sm:text-sm text-[#1C1917]">
                          <span className="text-[#57534E]">मुख्य लाभ: </span>
                          <span className="font-semibold text-[#14532D] tabular-nums">
                            {leadStory.blogMeta?.benefitSummary || leadStory.totalPosts}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#14532D] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                          <span>पूरा लेख पढ़ें</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </a>
                </article>
              )}

              {/* Blog Cards Grid (Balanced 2-column on Home page, 3-column on full/expanded view) */}
              {secondaryStories.length > 0 && (
                <div
                  className={
                    showTwoColumnCompact
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6'
                      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6'
                  }
                >
                  {secondaryStories.map((scheme) => (
                    <article key={scheme.id} className="flex flex-col">
                      <a
                        href={`?vacancy=${scheme.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVacancy(scheme.id);
                        }}
                        className="group flex-1 flex flex-col justify-between bg-white border border-[#E5E0D8] hover:border-[#14532D] rounded-md overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                      >
                        <div>
                          <div className="w-full aspect-video overflow-hidden bg-[#EFECE6] border-b border-[#E5E0D8]">
                            <BlogThumbnail scheme={scheme} />
                          </div>

                          <div className="p-4 sm:p-5 space-y-2.5">
                            {/* Unboxed Metadata */}
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs text-[#57534E]">
                              <span className="font-semibold text-[#14532D]">
                                {scheme.blogMeta?.categoryLabel || 'सरकारी योजना'}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {scheme.blogMeta?.hindiDate || scheme.postDate}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{scheme.blogMeta?.readTime || '4 मिनट पढ़ें'}</span>
                            </div>

                            <h3
                              className={`font-display font-bold text-[#1C1917] group-hover:text-[#14532D] transition-colors leading-snug [text-wrap:balance] ${
                                showTwoColumnCompact
                                  ? 'text-base sm:text-lg'
                                  : 'text-[15px] sm:text-base'
                              }`}
                            >
                              {scheme.title}
                            </h3>

                            <p className="text-xs sm:text-[14px] text-[#57534E] leading-relaxed line-clamp-3">
                              {scheme.blogMeta?.excerpt || scheme.shortInfo}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 sm:px-5 py-3 bg-[#FAF8F5] border-t border-[#ECE7DF] flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-[13px] font-semibold text-[#14532D] truncate tabular-nums">
                            {scheme.blogMeta?.benefitSummary || scheme.totalPosts}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-[#1C1917] group-hover:text-[#14532D] whitespace-nowrap shrink-0">
                            <span>पूरा लेख पढ़ें</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </a>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Strip for Opening Full Blog Archive */}
        {hasMoreHome && onSelectCategory && (
          <div className="px-4 sm:px-6 py-3 bg-[#FAF8F5] border-t border-[#E5E0D8] flex justify-end">
            <button
              type="button"
              onClick={() => onSelectCategory('yojana')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#14532D] hover:text-[#1C1917] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>सभी योजना देखें</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
