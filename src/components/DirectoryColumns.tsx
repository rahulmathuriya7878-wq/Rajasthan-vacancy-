import { useState } from 'react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';

interface DirectoryColumnsProps {
  vacancies: VacancyRecord[];
  activeSection: VacancyCategory | 'all';
  onOpenVacancy: (id: string) => void;
  onSelectCategory?: (category: VacancyCategory) => void;
}

interface ColumnConfig {
  category: VacancyCategory;
  title: string;
}

const MAX_HOME_POSTS = 30;

const ALL_COLUMNS: ColumnConfig[] = [
  { category: 'result', title: 'Result' },
  { category: 'jobs', title: 'Latest Job' },
  { category: 'admit-card', title: 'Admit Card' },
  { category: 'answer-key', title: 'Answer Key' },
  { category: 'syllabus', title: 'Syllabus' },
  { category: 'admission', title: 'Admission' },
];

function DirectoryBox({
  config,
  items,
  onOpenVacancy,
  onSelectCategory,
  forceExpanded,
}: {
  config: ColumnConfig;
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectCategory?: (category: VacancyCategory) => void;
  forceExpanded: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const showAll = forceExpanded || expanded;
  const visibleItems = showAll ? items : items.slice(0, MAX_HOME_POSTS);
  const hasOverflow = items.length > MAX_HOME_POSTS;

  return (
    <div className="bg-white border-2 border-[#D2691E] flex flex-col">
      <div className="bg-[#AB183D] text-white px-3 py-2 text-center">
        <h3 className="font-display text-base sm:text-xl font-bold leading-tight truncate">
          {config.title}
        </h3>
      </div>

      {items.length === 0 ? (
        <div className="p-4 sm:p-6 text-center text-xs sm:text-sm text-[#78716C]">
          No notices in {config.title}.
        </div>
      ) : (
        <ul className="list-disc pl-6 pr-2.5 sm:pl-7 sm:pr-4 py-3 space-y-2.5 flex-1">
          {visibleItems.map((item) => (
            <li key={item.id} className="text-[#1C1917] leading-snug">
              <a
                href={`?vacancy=${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenVacancy(item.id);
                }}
                className="block text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AB183D]"
              >
                <span className="text-xs sm:text-sm font-medium text-[#0000CC] hover:text-[#AB183D] underline leading-snug break-words">
                  {item.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {!forceExpanded && items.length > 0 && (
        <div className="px-3 pb-2.5 pt-1 flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (hasOverflow) {
                setExpanded((prev) => !prev);
              } else {
                onSelectCategory?.(config.category);
              }
            }}
            className="text-xs sm:text-sm font-bold text-[#0000CC] hover:text-[#AB183D] underline cursor-pointer"
          >
            {hasOverflow && expanded ? 'Show Less' : 'View More'}
          </button>
        </div>
      )}
    </div>
  );
}

export function DirectoryColumns({
  vacancies,
  activeSection,
  onOpenVacancy,
  onSelectCategory,
}: DirectoryColumnsProps) {
  const byCategory = (cat: VacancyCategory) =>
    vacancies.filter((v) => v.category === cat);

  if (activeSection !== 'all') {
    const yojanaConfig: ColumnConfig = {
      category: 'yojana',
      title: 'Sarkari Yojana',
    };
    const targetConfig =
      activeSection === 'yojana'
        ? yojanaConfig
        : ALL_COLUMNS.find((c) => c.category === activeSection) || ALL_COLUMNS[1];
    const items = byCategory(activeSection);

    return (
      <section className="max-w-[1400px] mx-auto px-2 sm:px-4 pt-4 pb-8">
        <DirectoryBox
          config={targetConfig}
          items={items}
          onOpenVacancy={onOpenVacancy}
          onSelectCategory={onSelectCategory}
          forceExpanded={true}
        />
      </section>
    );
  }

  return (
    <section aria-label="Vacancy Directory" className="max-w-[1400px] mx-auto px-2 sm:px-4 pt-4 pb-8">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 items-stretch">
        {ALL_COLUMNS.map((col) => (
          <DirectoryBox
            key={col.category}
            config={col}
            items={byCategory(col.category)}
            onOpenVacancy={onOpenVacancy}
            onSelectCategory={onSelectCategory}
            forceExpanded={false}
          />
        ))}
      </div>
    </section>
  );
}
