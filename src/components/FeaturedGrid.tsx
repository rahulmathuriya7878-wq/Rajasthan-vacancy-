import { VacancyRecord } from '../types/vacancy';

interface FeaturedGridProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

const CLASSIC_BOX_COLORS = [
  '#868A08', // Olive Green
  '#0404B4', // Deep Royal Blue
  '#FB5E03', // Vibrant Orange
  '#8C0101', // Deep Maroon
  '#E65100', // Burnt Orange
  '#0B610B', // Dark Green
  '#DB2777', // Pink / Magenta
  '#0080FF', // Cerulean Blue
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

          return (
            <a
              key={item.id}
              href={`#vacancy=${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenVacancy(item.id);
              }}
              style={{ backgroundColor: CLASSIC_BOX_COLORS[idx % CLASSIC_BOX_COLORS.length] }}
              className="min-h-[54px] sm:min-h-[62px] px-2.5 py-2 text-center flex items-center justify-center text-white font-bold text-xs sm:text-sm leading-snug hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>{label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
