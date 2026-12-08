import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VacancyCategory } from '../types/vacancy';

interface NavbarProps {
  activeSection: VacancyCategory | 'all';
  onSelectSection: (section: VacancyCategory | 'all') => void;
}

const NAV_ITEMS: { id: VacancyCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'jobs', label: 'Latest Jobs' },
  { id: 'admit-card', label: 'Admit Card' },
  { id: 'result', label: 'Results' },
  { id: 'answer-key', label: 'Answer Key' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'admission', label: 'Admission' },
];

export function Navbar({
  activeSection,
  onSelectSection,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: VacancyCategory | 'all') => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="max-w-[1400px] mx-auto px-2.5 sm:px-4 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B1C1C]"
        >
          Rajasthan Vacancy
        </a>

        <nav
          aria-label="Primary portal sections"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B1C1C] ${
                  isActive
                    ? 'border-[#9B1C1C] text-[#9B1C1C] font-semibold'
                    : 'border-transparent hover:text-[#1C1917] hover:border-[#D6D0C4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close sections menu' : 'Open sections menu'}
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-[#D6D0C4] bg-white text-[#1C1917] hover:bg-[#EFECE6] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Tablet / Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile sections menu"
          className="lg:hidden bg-white border-t border-[#E5E0D8] px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-left text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#9B1C1C] text-white'
                    : 'bg-[#F8F7F4] text-[#1C1917] hover:bg-[#EFECE6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
