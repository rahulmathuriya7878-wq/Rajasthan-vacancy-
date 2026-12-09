import { useMemo, useState } from 'react';
import { Bell, Menu, Search, X } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { NotifyStatus } from './NotificationPrompt';

export type NavSectionId = VacancyCategory | 'all' | 'tools';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  vacancies?: VacancyRecord[];
  onOpenVacancy?: (id: string) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'all', label: 'Home' },
  { id: 'jobs', label: 'Latest Jobs' },
  { id: 'result', label: 'Results' },
  { id: 'admit-card', label: 'Admit Card' },
  { id: 'answer-key', label: 'Answer Key' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'admission', label: 'Admission' },
  { id: 'yojana', label: 'Yojana' },
  { id: 'tools', label: 'Tools' },
];

export function Navbar({
  activeSection,
  onSelectSection,
  vacancies = [],
  onOpenVacancy,
  notifyStatus = 'unset',
  onOpenNotifyPrompt,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(() =>
    Boolean(new URLSearchParams(window.location.search).get('q')?.trim())
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    () => new URLSearchParams(window.location.search).get('q')?.trim() || ''
  );

  const handleNavClick = (id: NavSectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return vacancies
      .filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.shortTitle.toLowerCase().includes(q) ||
          v.department.toLowerCase().includes(q) ||
          v.qualification.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [vacancies, searchQuery]);

  return (
    <header className="relative">
      {/* Light Blue Brand Banner */}
      <div className="bg-[#2196F3] text-white">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-4 sm:py-5 flex items-center justify-center sm:justify-start gap-4 sm:gap-6">
          {/* Emblem Seal Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('all');
              window.scrollTo(0, 0);
            }}
            aria-label="Rajasthan Vacancy Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-white rounded-full"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-sm"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="46" fill="#E3F2FD" stroke="#1976D2" strokeWidth="3" strokeDasharray="3 2" />
              <circle cx="50" cy="50" r="35" fill="#FFFFFF" stroke="#2196F3" strokeWidth="2" />
              <text
                x="50"
                y="46"
                textAnchor="middle"
                fill="#0D47A1"
                fontSize="13.5"
                fontWeight="900"
                fontFamily="system-ui, sans-serif"
              >
                Rajasthan
              </text>
              <text
                x="50"
                y="62"
                textAnchor="middle"
                fill="#2196F3"
                fontSize="13.5"
                fontWeight="900"
                fontFamily="system-ui, sans-serif"
              >
                Vacancy
              </text>
            </svg>
          </a>

          {/* Brand Title & Website URL */}
          <div className="min-w-0">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('all');
                window.scrollTo(0, 0);
              }}
              className="block focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="block font-display text-2xl sm:text-4xl font-extrabold tracking-wide uppercase leading-none">
                RAJASTHAN VACANCY
              </span>
              <span className="block text-xs sm:text-sm font-bold tracking-wider uppercase text-white/95 mt-1.5">
                WWW.RAJASTHANVACANCY.ONLINE
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Solid Black Navigation Bar */}
      <div className="bg-black text-white border-y border-[#27272A]">
        <div className="max-w-[1400px] mx-auto px-2.5 sm:px-4 h-11 flex items-center justify-between gap-3">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center gap-2 px-1.5 py-1 text-sm font-bold text-white hover:text-white/85 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span>Menu</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary portal sections"
            className="hidden lg:flex items-center divide-x divide-white/20 text-xs xl:text-sm font-bold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 xl:px-4 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#FACC15]'
                      : 'text-white hover:text-[#FACC15]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Compact Bell & Search Icon Buttons (Right) */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileMenuOpen(false);
                onOpenNotifyPrompt?.();
              }}
              aria-label="Job notification alerts"
              className="relative p-1.5 text-white hover:text-[#FACC15] cursor-pointer shrink-0"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {notifyStatus === 'allowed' && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setMobileMenuOpen(false);
              }}
              aria-expanded={searchOpen}
              aria-label="Search notifications"
              className="p-1.5 text-white hover:text-[#FACC15] cursor-pointer shrink-0"
            >
              {searchOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Search className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile sections menu"
            className="lg:hidden bg-[#18181B] border-t border-white/15 px-3 py-3 grid grid-cols-3 gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-2 py-2 text-center text-xs font-bold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#2196F3] text-white'
                      : 'bg-[#27272A] text-white hover:bg-[#3F3F46]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Compact Search Bar Drawer (only shown when Search icon is clicked) */}
        {searchOpen && (
          <div className="bg-white text-[#1C1917] border-b border-[#D6D0C4] px-3 py-3">
            <div className="max-w-[800px] mx-auto space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Rajasthan Jobs, Admit Card, Result, Syllabus..."
                  className="w-full h-9 pl-9 pr-3 text-sm bg-[#FAF8F5] border border-[#D6D0C4] rounded focus:outline-none focus:border-[#2196F3]"
                />
              </div>

              {searchQuery.trim().length > 0 && (
                <ul className="divide-y divide-[#EFECE6] border border-[#E5E0D8] rounded max-h-60 overflow-y-auto bg-white">
                  {searchResults.length === 0 ? (
                    <li className="px-3 py-2.5 text-xs text-[#57534E]">No matching notifications found.</li>
                  ) : (
                    searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenVacancy?.(item.id);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 text-xs sm:text-sm font-medium text-[#0000CC] hover:text-[#2196F3] hover:bg-[#FAF8F5] cursor-pointer"
                        >
                          • {item.title}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
