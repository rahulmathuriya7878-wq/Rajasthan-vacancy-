import { ArrowUpRight } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';

interface YojanaSectionProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

export function YojanaSection({ items, onOpenVacancy }: YojanaSectionProps) {
  if (items.length === 0) return null;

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
              राजस्थान की प्रमुख सरकारी योजनाएं एवं छात्रवृत्तियां
            </p>
          </div>
        </div>

        <div className="p-3 sm:p-5 grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
          {items.map((scheme) => (
            <a
              key={scheme.id}
              href={`#vacancy=${scheme.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenVacancy(scheme.id);
              }}
              className="group text-left p-3 sm:p-4 bg-[#FAF8F5] hover:bg-white border border-[#E5E0D8] hover:border-[#14532D] rounded-lg transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-2"
            >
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
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
