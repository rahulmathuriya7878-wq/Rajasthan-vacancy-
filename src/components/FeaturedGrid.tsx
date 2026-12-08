import { ArrowUpRight } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';

interface FeaturedGridProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

export function FeaturedGrid({ items, onOpenVacancy }: FeaturedGridProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="featured-heading" className="max-w-[1400px] mx-auto px-2.5 sm:px-4 pt-5">
      <div className="flex items-baseline justify-between mb-3">
        <h2 id="featured-heading" className="font-display text-lg font-bold text-[#1C1917]">
          Featured Rajasthan Recruitments &amp; Portals
        </h2>
        <span className="text-xs text-[#57534E]">Direct quick-access links</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
        {items.slice(0, 6).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenVacancy(item.id)}
            style={{ backgroundColor: item.featuredColor || '#9B1C1C' }}
            className="group relative text-left px-3 py-3 sm:px-4 sm:py-3.5 rounded-lg text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] cursor-pointer"
          >
            <div className="flex items-start justify-between gap-1.5 sm:gap-2">
              <span className="font-display text-xs sm:text-base font-bold leading-snug">
                {item.shortTitle}
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                aria-hidden="true"
              />
            </div>
            <p className="mt-1 text-[11px] sm:text-xs text-white/90 tabular-nums">
              {item.featuredSubtitle || `${item.totalPosts} · ${item.lastDate}`}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
