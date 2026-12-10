import { ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { getPopularTags, getVacancyTags, matchesVacancyTag } from '../utils/tags';

const CATEGORY_DISPLAY: Record<VacancyCategory, string> = {
  jobs: 'Latest Jobs',
  result: 'Result',
  'admit-card': 'Admit Card',
  'answer-key': 'Answer Key',
  syllabus: 'Syllabus',
  admission: 'Admission',
  yojana: 'Sarkari Yojana',
};

interface PopularTagsBarProps {
  vacancies: VacancyRecord[];
  onSelectTag: (tag: string) => void;
}

export function PopularTagsBar({ vacancies, onSelectTag }: PopularTagsBarProps) {
  const popularTags = getPopularTags(vacancies, 16);

  if (popularTags.length === 0) return null;

  return (
    <section
      aria-labelledby="popular-tags-heading"
      className="max-w-[1200px] mx-auto px-3 sm:px-6 pt-5 pb-2 cv-auto"
    >
      <div className="bg-white border border-[#E5E0D8] rounded-md p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 pb-3 mb-3.5 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-[#1565C0]" aria-hidden="true" />
            <h2
              id="popular-tags-heading"
              className="font-display text-base sm:text-lg font-bold text-[#1C1917]"
            >
              Popular Tags &amp; Quick Topics
            </h2>
          </div>
          <span className="text-xs text-[#57534E] hidden sm:inline">
            Click any tag to filter matching Rajasthan updates
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {popularTags.map(({ tag, count }) => (
            <a
              key={tag}
              href={`/?tag=${encodeURIComponent(tag)}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectTag(tag);
              }}
              className="inline-flex items-center gap-1.5 rounded border border-[#D6D0C4] bg-[#FAF8F5] hover:border-[#1565C0] hover:bg-[#EFF6FF] hover:text-[#0D47A1] text-[#1C1917] text-xs sm:text-[13px] font-medium px-2.5 py-1.5 whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>#{tag}</span>
              <span className="text-[11px] text-[#57534E] tabular-nums">({count})</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

interface TagResultsViewProps {
  tag: string;
  vacancies: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag: (tag: string) => void;
  onClearTag: () => void;
}

export function TagResultsView({
  tag,
  vacancies,
  onOpenVacancy,
  onSelectTag,
  onClearTag,
}: TagResultsViewProps) {
  const matches = vacancies.filter((v) => matchesVacancyTag(v, tag));
  const suggestedTags = getPopularTags(vacancies, 12);

  return (
    <section
      aria-labelledby="tag-archive-heading"
      className="max-w-[1200px] mx-auto px-3 sm:px-6 py-5 sm:py-7 space-y-5"
    >
      <div className="bg-white border border-[#E5E0D8] rounded-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onClearTag();
              }}
              className="hover:text-[#0D47A1] hover:underline font-medium cursor-pointer"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Tag</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0D47A1]">#{tag}</span>
          </div>
          <h1
            id="tag-archive-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#1C1917] flex items-center gap-2"
          >
            <Tag className="w-5 h-5 text-[#1565C0] shrink-0" aria-hidden="true" />
            <span>
              #{tag}{' '}
              <span className="text-sm sm:text-base font-medium text-[#57534E]">
                ({matches.length} {matches.length === 1 ? 'Update' : 'Updates'})
              </span>
            </span>
          </h1>
        </div>

        <button
          type="button"
          onClick={onClearTag}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded border border-[#D6D0C4] bg-[#FAF8F5] hover:border-[#1565C0] hover:bg-[#EFF6FF] hover:text-[#0D47A1] text-[#1C1917] text-xs sm:text-sm font-semibold px-3 py-2 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>

      {matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {matches.map((item) => {
            const itemTags = getVacancyTags(item);
            return (
              <article
                key={item.id}
                className="bg-white border border-[#E5E0D8] hover:border-[#1565C0] rounded-md p-4 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                    <span className="rounded border border-[#BFDBFE] bg-[#EFF6FF] text-[#0D47A1] font-semibold px-2 py-0.5">
                      {CATEGORY_DISPLAY[item.category]}
                    </span>
                    <span className="tabular-nums">{item.postDate}</span>
                  </div>

                  <h2 className="font-display text-[15px] sm:text-base font-bold leading-snug">
                    <a
                      href={`/${item.id}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenVacancy(item.id);
                      }}
                      className="text-[#1C1917] hover:text-[#0D47A1] hover:underline cursor-pointer"
                    >
                      {item.title}
                    </a>
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#44403C]">
                    <span>
                      <strong>Dept:</strong> {item.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      <strong>Posts / Benefit:</strong> {item.totalPosts}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      <strong>Last Date:</strong> {item.lastDate}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {itemTags.slice(0, 4).map((t) => {
                      const isCurrent = t.toLowerCase() === tag.trim().toLowerCase();
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onSelectTag(t)}
                          className={`rounded border text-[11px] px-2 py-0.5 whitespace-nowrap cursor-pointer transition-colors ${
                            isCurrent
                              ? 'border-[#1565C0] bg-[#EFF6FF] text-[#0D47A1] font-semibold'
                              : 'border-[#E5E0D8] bg-[#FAF8F5] text-[#57534E] hover:border-[#1565C0] hover:bg-[#EFF6FF] hover:text-[#0D47A1]'
                          }`}
                        >
                          #{t}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(item.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0D47A1] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E5E0D8] rounded-md p-6 text-center space-y-4">
          <p className="text-sm sm:text-base text-[#44403C]">
            No updates found for tag <strong>#{tag}</strong>. Try one of the popular tags below:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedTags.map(({ tag: suggested }) => (
              <button
                key={suggested}
                type="button"
                onClick={() => onSelectTag(suggested)}
                className="rounded border border-[#D6D0C4] bg-[#FAF8F5] hover:border-[#1565C0] hover:bg-[#EFF6FF] hover:text-[#0D47A1] text-xs font-medium px-2.5 py-1.5 cursor-pointer transition-colors"
              >
                #{suggested}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
