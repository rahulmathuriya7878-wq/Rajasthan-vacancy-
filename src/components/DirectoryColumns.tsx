import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';

interface DirectoryColumnsProps {
  vacancies: VacancyRecord[];
  activeSection: VacancyCategory | 'all';
  onOpenVacancy: (id: string) => void;
}

interface ColumnConfig {
  category: VacancyCategory;
  title: string;
  hindiLabel: string;
  headerBg: string;
}

const ALL_COLUMNS: ColumnConfig[] = [
  {
    category: 'result',
    title: 'Result',
    hindiLabel: 'परीक्षा परिणाम',
    headerBg: 'bg-[#9B1C1C]',
  },
  {
    category: 'jobs',
    title: 'Latest Jobs',
    hindiLabel: 'नवीनतम भर्तियाँ',
    headerBg: 'bg-[#1E3A5F]',
  },
  {
    category: 'admit-card',
    title: 'Admit Card',
    hindiLabel: 'प्रवेश पत्र',
    headerBg: 'bg-[#9B1C1C]',
  },
  {
    category: 'answer-key',
    title: 'Answer Key',
    hindiLabel: 'उत्तर कुंजी',
    headerBg: 'bg-[#1E3A5F]',
  },
  {
    category: 'syllabus',
    title: 'Syllabus',
    hindiLabel: 'पाठ्यक्रम',
    headerBg: 'bg-[#374151]',
  },
  {
    category: 'admission',
    title: 'Admission & Services',
    hindiLabel: 'प्रवेश व जन सेवा',
    headerBg: 'bg-[#1E3A5F]',
  },
];

function DirectoryBox({
  config,
  items,
  onOpenVacancy,
  forceExpanded,
}: {
  config: ColumnConfig;
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  forceExpanded: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const showAll = forceExpanded || expanded;
  const visibleItems = showAll ? items : items.slice(0, 7);

  return (
    <div className="bg-white border border-[#D6D0C4] rounded-lg overflow-hidden flex flex-col">
      <div className={`${config.headerBg} text-white px-3 py-2.5 sm:px-4 sm:py-3`}>
        <h3 className="font-display text-sm sm:text-lg font-bold leading-tight truncate">
          {config.title}
        </h3>
        <p className="text-[10px] sm:text-[11px] text-white/80 truncate">{config.hindiLabel}</p>
      </div>

      {items.length === 0 ? (
        <div className="p-4 sm:p-6 text-center text-xs sm:text-sm text-[#78716C]">
          No matching notices in {config.title}.
        </div>
      ) : (
        <ul className="divide-y divide-[#EFECE6] flex-1">
          {visibleItems.map((item) => (
            <li
              key={item.id}
              className="group px-2.5 py-2.5 sm:px-4 sm:py-3 hover:bg-[#FAF8F5] transition-colors duration-150"
            >
              <button
                type="button"
                onClick={() => onOpenVacancy(item.id)}
                className="text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B1C1C]"
              >
                <span className="block text-xs sm:text-sm font-medium text-[#1E3A5F] group-hover:text-[#9B1C1C] group-hover:underline leading-snug break-words">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!forceExpanded && items.length > 7 && (
        <div className="px-3 py-2 sm:px-4 sm:py-2.5 bg-[#FAF8F5] border-t border-[#EFECE6] flex justify-end">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9B1C1C] hover:underline cursor-pointer"
          >
            <span>{expanded ? 'Show Less' : `View All (${items.length})`}</span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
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
}: DirectoryColumnsProps) {
  const byCategory = (cat: VacancyCategory) =>
    vacancies.filter((v) => v.category === cat);

  if (activeSection !== 'all') {
    const yojanaConfig: ColumnConfig = {
      category: 'yojana',
      title: 'Sarkari Yojana',
      hindiLabel: 'सरकारी योजनाएं एवं छात्रवृत्तियां',
      headerBg: 'bg-[#14532D]',
    };
    const targetConfig =
      activeSection === 'yojana'
        ? yojanaConfig
        : ALL_COLUMNS.find((c) => c.category === activeSection) || ALL_COLUMNS[2];
    const items = byCategory(activeSection);

    return (
      <section className="max-w-[1400px] mx-auto px-2.5 sm:px-4 pt-5 pb-8">
        <DirectoryBox
          config={targetConfig}
          items={items}
          onOpenVacancy={onOpenVacancy}
          forceExpanded={true}
        />
      </section>
    );
  }

  return (
    <section aria-label="Vacancy Directory" className="max-w-[1400px] mx-auto px-2.5 sm:px-4 pt-5 pb-8">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 items-start">
        {ALL_COLUMNS.map((col) => (
          <DirectoryBox
            key={col.category}
            config={col}
            items={byCategory(col.category)}
            onOpenVacancy={onOpenVacancy}
            forceExpanded={false}
          />
        ))}
      </div>
    </section>
  );
}
