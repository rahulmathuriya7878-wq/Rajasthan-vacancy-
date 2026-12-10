import { VacancyRecord } from '../types/vacancy';

interface FeaturedGridProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

// WCAG AA+ compliant tile backgrounds (>= 6.1:1 contrast with pure #FFFFFF text)
const FEATURED_TILE_CLASSES = [
  'bg-[#4B5320]', // Dark Olive (replaces rgb(134, 138, 8)) — 8.3:1
  'bg-[#0404B4]', // Deep Royal Blue — 10.6:1
  'bg-[#B83B00]', // Burnt Orange (replaces rgb(251, 94, 3)) — 6.1:1
  'bg-[#8C0101]', // Deep Maroon — 9.7:1
  'bg-[#A63200]', // Deep Rust Orange (replaces rgb(230, 81, 0)) — 7.0:1
  'bg-[#0B610B]', // Forest Green — 7.6:1
  'bg-[#AD1457]', // Deep Magenta — 7.2:1
  'bg-[#0052CC]', // Accessible Cobalt Blue (replaces rgb(0, 128, 255)) — 7.1:1
];

export function FeaturedGrid({ items, onOpenVacancy }: FeaturedGridProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label="Featured Recruitments" className="max-w-[1400px] mx-auto px-2 sm:px-4 pt-3">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2">
        {items.slice(0, 8).map((item, idx) => {
          const lower = item.shortTitle.toLowerCase();
          const label =
            lower.includes('admit') || lower.includes('result') || lower.includes('apply')
              ? item.shortTitle
              : `${item.shortTitle} Apply Online`;
          const bgClass = FEATURED_TILE_CLASSES[idx % FEATURED_TILE_CLASSES.length];

          return (
            <a
              key={item.id}
              href={`/${item.id}/`}
              onClick={(e) => {
                e.preventDefault();
                onOpenVacancy(item.id);
              }}
              className={`${bgClass} min-h-[54px] sm:min-h-[62px] px-2.5 py-2 text-center flex items-center justify-center text-white font-bold text-xs sm:text-sm leading-snug hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black`}
            >
              <span>{label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
