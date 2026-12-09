import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { getDiscoverImage } from '../utils/discoverImage';

interface YojanaSectionProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectCategory?: (category: VacancyCategory) => void;
}

export function YojanaSection({ items, onOpenVacancy, onSelectCategory }: YojanaSectionProps) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) return null;

  const displayItems = expanded ? items : items.slice(0, 4);
  const hasOverflow = items.length > 4;

  return (
    <section
      aria-labelledby="yojana-heading"
      className="max-w-[1400px] mx-auto px-2.5 sm:px-4 pb-6"
    >
      <div className="bg-white border border-[#D6D0C4] rounded-lg overflow-hidden">
        <div className="bg-[#14532D] text-white px-3.5 py-3 sm:px-5 flex items-center justify-between gap-2">
          <div>
            <h2 id="yojana-heading" className="font-display text-base sm:text-lg font-bold leading-tight">
              Rajasthan Sarkari Yojana
            </h2>
            <p className="text-[11px] text-white/85">
              Official State Welfare &amp; Student Scholarship Schemes
            </p>
          </div>
        </div>

        <div className="p-3 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {displayItems.map((scheme) => {
            const img = getDiscoverImage(scheme);
            return (
              <a
                key={scheme.id}
                href={`?vacancy=${scheme.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenVacancy(scheme.id);
                }}
                className="group text-left bg-[#FAF8F5] hover:bg-white border border-[#E5E0D8] hover:border-[#14532D] rounded-lg transition-colors duration-150 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                <div className="w-full aspect-video overflow-hidden border-b border-[#E5E0D8] bg-[#EFECE6]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="font-display text-xs sm:text-sm font-bold text-[#1C1917] group-hover:text-[#14532D] leading-snug">
                      {scheme.shortTitle}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#57534E] group-hover:text-[#14532D]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[11px] sm:text-xs font-medium text-[#14532D] tabular-nums">
                    {scheme.totalPosts}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {hasOverflow && (
          <div className="px-4 pb-3 pt-1 flex justify-end bg-white border-t border-[#E5E0D8]">
            <button
              type="button"
              onClick={() => {
                if (expanded) {
                  setExpanded(false);
                } else {
                  onSelectCategory?.('yojana');
                }
              }}
              className="text-xs sm:text-sm font-bold text-[#0000CC] hover:text-[#AB183D] underline cursor-pointer py-1"
            >
              {expanded ? 'Show Less' : 'View More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
