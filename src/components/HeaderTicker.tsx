import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';

interface HeaderTickerProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

export function HeaderTicker({ items, onOpenVacancy }: HeaderTickerProps) {
  const [paused, setPaused] = useState(false);

  if (items.length === 0) return null;

  return (
    <div
      aria-label="Latest Recruitment Updates Ticker"
      className="bg-white border-b border-[#E5E0D8]"
    >
      <div className="max-w-[1400px] mx-auto px-2.5 sm:px-4 h-10 flex items-center gap-3">
        <span className="bg-[#AB183D] text-white text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-sm whitespace-nowrap shrink-0">
          Latest Updates
        </span>

        <div className="ticker-container flex-1 overflow-hidden relative">
          <div className={`ticker-track items-center gap-4 ${paused ? 'ticker-paused' : ''}`}>
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4 pr-4" aria-hidden={dup === 1}>
                {items.map((item, idx) => (
                  <span key={`${dup}-${item.id}`} className="inline-flex items-center gap-4 shrink-0">
                    <a
                      href={`#vacancy=${item.id}`}
                      tabIndex={dup === 1 ? -1 : 0}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenVacancy(item.id);
                      }}
                      className="text-xs sm:text-sm font-bold text-[#0000CC] hover:text-[#AB183D] underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {item.title}
                    </a>
                    {idx < items.length && (
                      <span className="text-[#1C1917] font-bold text-xs" aria-hidden="true">
                        ||
                      </span>
                    )}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume updates ticker' : 'Pause updates ticker'}
          title={paused ? 'Resume ticker' : 'Pause ticker'}
          className="p-1.5 text-[#57534E] hover:text-[#1C1917] hover:bg-[#FAF8F5] rounded border border-[#E5E0D8] shrink-0 cursor-pointer"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
