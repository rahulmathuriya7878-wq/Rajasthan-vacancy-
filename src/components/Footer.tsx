import { POLICY_NAV_ITEMS, PolicyPageId } from '../types/policy';

interface FooterProps {
  onOpenPolicy: (pageId: PolicyPageId) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-white border-t border-[#E5E0D8] mt-10">
      <div className="max-w-[1400px] mx-auto px-2.5 sm:px-4 py-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#EFECE6]">
          <div>
            <p className="font-display text-base font-bold text-[#1C1917]">
              Rajasthan Vacancy
            </p>
            <p className="text-xs text-[#57534E] mt-0.5">
              Official Portal:{' '}
              <a
                href="https://rajasthanvacancy.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E3A5F] font-semibold hover:underline"
              >
                https://rajasthanvacancy.online/
              </a>
            </p>
          </div>

          <nav
            aria-label="Legal policy links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#1E3A5F]"
          >
            {POLICY_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenPolicy(item.id)}
                className="hover:text-[#9B1C1C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78716C]">
          <p>
            Disclaimer: Verify final dates, fee schedules, and eligibility criteria on the respective official board websites before submitting applications.
          </p>
          <span className="whitespace-nowrap shrink-0">
            © 2026 Rajasthan Vacancy (rajasthanvacancy.online)
          </span>
        </div>
      </div>
    </footer>
  );
}
