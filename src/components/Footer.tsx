import { POLICY_NAV_ITEMS, PolicyPageId } from '../types/policy';
import { SocialJoinStrip } from './SocialJoinStrip';

interface FooterProps {
  onOpenPolicy: (pageId: PolicyPageId) => void;
}

const BOARD_LINKS = [
  { label: 'RPSC Ajmer', url: 'https://rpsc.rajasthan.gov.in' },
  { label: 'RSSB Jaipur', url: 'https://rssb.rajasthan.gov.in' },
  { label: 'SSO Rajasthan (OTR)', url: 'https://sso.rajasthan.gov.in' },
  { label: 'Rajasthan Police', url: 'https://police.rajasthan.gov.in' },
  { label: 'Rajasthan High Court', url: 'https://hcraj.nic.in' },
  { label: 'RBSE / REET Ajmer', url: 'https://rajeduboard.rajasthan.gov.in' },
  { label: 'SJED Scholarship', url: 'https://sje.rajasthan.gov.in' },
  { label: 'Jan Aadhaar', url: 'https://janaadhaar.rajasthan.gov.in' },
  { label: 'SSC Portal', url: 'https://ssc.gov.in' },
  { label: 'RRB Ajmer', url: 'https://rrbajmer.gov.in' },
];

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-white border-t-2 border-[#D2691E] mt-8 cv-auto">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-7 space-y-6">
        {/* Short About Rajasthan Vacancy Block (Above Quick Links) */}
        <div lang="hi" className="pb-5 border-b border-[#E5E0D8] space-y-3">
          <div className="space-y-1.5">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#1C1917]">
              Rajasthan Vacancy के बारे में
            </h3>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed max-w-[95ch]">
              <strong>Rajasthan Vacancy (rajasthanvacancy.online)</strong> राजस्थान के अभ्यर्थियों और नागरिकों के लिए समर्पित एक विश्वसनीय सूचना पोर्टल है। यहाँ आपको राजस्थान और केंद्र सरकार की सभी नवीनतम सरकारी भर्तियाँ, एडमिट कार्ड, रिजल्ट, आंसर-की, सिलेबस और राजस्थान सरकारी योजनाओं की सटीक व ताज़ा जानकारी सबसे पहले और सरल भाषा में उपलब्ध कराई जाती है।
            </p>
          </div>
          <SocialJoinStrip lang="hi" variant="compact" />
        </div>

        {/* Classic Sarkari Result 2-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#E5E0D8]">
          {/* Column 1: Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-[#1C1917] mb-3">
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              <li>
                <a
                  href="https://rajasthanvacancy.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0000CC] hover:text-[#AB183D] hover:underline font-medium"
                >
                  Rajasthan Vacancy Home
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbEGx3v6mYPUlPfpXg1V"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#15803D] hover:text-[#AB183D] hover:underline font-semibold"
                >
                  Join WhatsApp Channel
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/rajasthanvacancyonline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0088cc] hover:text-[#AB183D] hover:underline font-semibold"
                >
                  Join Telegram Channel (@rajasthanvacancyonline)
                </a>
              </li>
              {POLICY_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPolicy(item.id);
                    }}
                    className="text-[#0000CC] hover:text-[#AB183D] hover:underline font-medium cursor-pointer text-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: More (Official Boards & Portals) */}
          <div>
            <h3 className="font-display text-base font-bold text-[#1C1917] mb-3">
              More Boards &amp; Portals
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm">
              {BOARD_LINKS.map((board) => (
                <li key={board.label}>
                  <a
                    href={board.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0000CC] hover:text-[#AB183D] hover:underline font-medium"
                  >
                    {board.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Official Disclaimer */}
        <div className="text-center space-y-2 text-xs text-[#57534E]">
          <p className="font-semibold text-[#1C1917]">
            Official Website:{' '}
            <a
              href="https://rajasthanvacancy.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AB183D] hover:underline"
            >
              https://rajasthanvacancy.online/
            </a>
          </p>
          <p className="max-w-[900px] mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> Information published on Rajasthan Vacancy regarding exam forms, admit cards, results, answer keys, and syllabus is for immediate reference only. Candidates must verify final dates, fee schedules, and eligibility criteria on the respective official government websites before applying.
          </p>
          <p className="font-medium text-[#78716C] pt-1">
            © 2026 Rajasthan Vacancy (rajasthanvacancy.online) · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
