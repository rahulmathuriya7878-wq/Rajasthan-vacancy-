import {
  ChevronRight,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';

interface VacancyDetailViewProps {
  vacancy: VacancyRecord;
  onBack: () => void;
  onSelectCategory: (cat: VacancyCategory) => void;
  relatedVacancies: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
}

const CATEGORY_NAMES: Record<VacancyCategory, string> = {
  jobs: 'Latest Jobs',
  'admit-card': 'Admit Card',
  result: 'Result',
  'answer-key': 'Answer Key',
  syllabus: 'Syllabus',
  admission: 'Admission & Services',
  yojana: 'Sarkari Yojana',
};

export function VacancyDetailView({
  vacancy,
  onBack,
  onSelectCategory,
  relatedVacancies,
  onOpenVacancy,
}: VacancyDetailViewProps) {
  const categoryLabel = CATEGORY_NAMES[vacancy.category];

  return (
    <div className="bg-white border-b border-[#E5E0D8]">
      {/* Full-Page Breadcrumb Bar */}
      <div className="bg-[#FAF8F5] border-b border-[#E5E0D8]">
        <div className="max-w-[1400px] mx-auto px-2.5 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#57534E] min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#9B1C1C] font-medium cursor-pointer shrink-0"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#A8A29E]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onSelectCategory(vacancy.category)}
              className="hover:text-[#9B1C1C] font-medium cursor-pointer shrink-0"
            >
              {categoryLabel}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#A8A29E]" aria-hidden="true" />
            <span className="text-[#1C1917] font-semibold truncate">
              {vacancy.shortTitle}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Full-Page Post Layout */}
      <main className="max-w-[1400px] mx-auto px-2.5 sm:px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Full Post Content */}
          <article className="lg:col-span-8 space-y-7">
            {/* Post Header */}
            <header className="pb-5 border-b border-[#E5E0D8]">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#9B1C1C] leading-tight [text-wrap:balance]">
                {vacancy.title}
              </h1>

              {/* Classic Sarkari Result Post Key-Value Meta Table */}
              <dl className="mt-4 border border-[#E5E0D8] divide-y divide-[#E5E0D8] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <dt className="sm:col-span-4 px-3.5 py-2.5 bg-[#FAF8F5] font-semibold text-[#1C1917] sm:border-r border-[#E5E0D8]">
                    Name of Post:
                  </dt>
                  <dd className="sm:col-span-8 px-3.5 py-2.5 font-medium text-[#1E3A5F]">
                    {vacancy.title}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <dt className="sm:col-span-4 px-3.5 py-2.5 bg-[#FAF8F5] font-semibold text-[#1C1917] sm:border-r border-[#E5E0D8]">
                    Post Date / Update:
                  </dt>
                  <dd className="sm:col-span-8 px-3.5 py-2.5 text-[#44403C] tabular-nums">
                    {vacancy.postDate} · Advt. No: {vacancy.advtNo}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <dt className="sm:col-span-4 px-3.5 py-2.5 bg-[#FAF8F5] font-semibold text-[#1C1917] sm:border-r border-[#E5E0D8]">
                    Short Information:
                  </dt>
                  <dd className="sm:col-span-8 px-3.5 py-2.5 text-[#44403C] leading-relaxed">
                    {vacancy.shortInfo}
                  </dd>
                </div>
              </dl>
            </header>

            {/* Full Broadsheet Specification Table */}
            <section aria-label="Dates and Application Fee">
              <div className="bg-[#9B1C1C] text-white text-center px-4 py-3">
                <h2 className="font-display text-base sm:text-lg font-bold">
                  {vacancy.department} — {vacancy.shortTitle}
                </h2>
                <p className="text-xs text-white/90 mt-0.5 tabular-nums">
                  Advt. {vacancy.advtNo} · Short Details of Notification
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-[#D6D0C4] divide-y md:divide-y-0 md:divide-x divide-[#D6D0C4]">
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-base font-bold text-[#9B1C1C] mb-3 pb-2 border-b border-[#EFECE6] text-center">
                    Important Dates
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {vacancy.importantDates.map((item) => (
                      <li key={item.label} className="flex items-baseline justify-between gap-3">
                        <span className="text-[#44403C]">{item.label}</span>
                        <span
                          className={`text-right tabular-nums ${
                            item.highlight
                              ? 'text-[#9B1C1C] font-bold'
                              : 'text-[#1C1917] font-medium'
                          }`}
                        >
                          {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-base font-bold text-[#1E3A5F] mb-3 pb-2 border-b border-[#EFECE6] text-center">
                    Application Fee
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {vacancy.applicationFee.map((fee) => (
                      <li key={fee.category} className="flex items-baseline justify-between gap-3">
                        <span className="text-[#44403C]">{fee.category}</span>
                        <span className="font-semibold text-[#1C1917] text-right tabular-nums">
                          {fee.amount}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {vacancy.feeNote && (
                    <p className="mt-3 pt-2.5 border-t border-[#EFECE6] text-xs text-[#57534E] leading-relaxed">
                      {vacancy.feeNote}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Age Limit Section */}
            <section className="border border-[#D6D0C4]">
              <div className="bg-[#FAF8F5] px-4 py-2.5 border-b border-[#D6D0C4] text-center">
                <h2 className="font-display text-base font-bold text-[#1E3A5F]">
                  Age Limit as on {vacancy.ageLimit.asOn}
                </h2>
              </div>
              <div className="p-4 sm:p-5 text-sm text-[#44403C] space-y-1.5">
                <p className="tabular-nums">
                  Minimum Age: <strong className="text-[#1C1917]">{vacancy.ageLimit.min} Years</strong> · Maximum Age:{' '}
                  <strong className="text-[#1C1917]">{vacancy.ageLimit.max} Years</strong>
                </p>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {vacancy.ageLimit.relaxationNote}
                </p>
              </div>
            </section>

            {/* Vacancy & Eligibility Table */}
            <section>
              <div className="bg-[#FAF8F5] px-4 py-2.5 border-x border-t border-[#D6D0C4] text-center">
                <h2 className="font-display text-base font-bold text-[#9B1C1C]">
                  Vacancy &amp; Eligibility Details — Total: <span className="tabular-nums">{vacancy.totalPosts}</span>
                </h2>
              </div>
              <div className="overflow-x-auto border border-[#D6D0C4]">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#FAF8F5] border-b border-[#D6D0C4] text-xs font-semibold text-[#1C1917]">
                      <th className="py-2.5 px-4 border-r border-[#E5E0D8]">Post / Exam Name</th>
                      <th className="py-2.5 px-4 w-32 text-right border-r border-[#E5E0D8]">Total Post</th>
                      <th className="py-2.5 px-4">Eligibility &amp; Qualification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8]">
                    {vacancy.vacancyDetails.map((row) => (
                      <tr key={row.postName} className="align-top">
                        <td className="py-3 px-4 font-medium text-[#1C1917] border-r border-[#EFECE6]">
                          {row.postName}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold text-[#9B1C1C] tabular-nums whitespace-nowrap border-r border-[#EFECE6]">
                          {row.totalPosts}
                        </td>
                        <td className="py-3 px-4 text-[#44403C] leading-relaxed">
                          {row.eligibility}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* How to Apply / Download Instructions */}
            <section className="border border-[#D6D0C4]">
              <div className="bg-[#FAF8F5] px-4 py-2.5 border-b border-[#D6D0C4]">
                <h2 className="font-display text-base font-bold text-[#1E3A5F]">
                  How to Apply / Check {vacancy.shortTitle}
                </h2>
              </div>
              <ol className="p-4 sm:p-5 space-y-2.5 text-sm text-[#44403C] list-decimal list-inside leading-relaxed">
                {vacancy.howToApply.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </section>

            {/* Classic Sarkari Result "Some Useful Important Links" Table */}
            <section>
              <div className="bg-[#1E3A5F] text-white px-4 py-3 text-center">
                <h2 className="font-display text-base sm:text-lg font-bold">
                  Some Useful Important Links
                </h2>
              </div>
              <div className="border-x border-b border-[#D6D0C4] divide-y divide-[#D6D0C4]">
                {vacancy.importantLinks.map((link) => (
                  <div
                    key={link.label}
                    className="grid grid-cols-1 sm:grid-cols-2 items-center bg-white hover:bg-[#FAF8F5] transition-colors"
                  >
                    <div className="px-4 py-3 text-sm font-semibold text-[#9B1C1C] sm:border-r border-[#D6D0C4] text-center sm:text-left">
                      {link.label}
                    </div>
                    <div className="px-4 py-3 flex justify-center">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A5F] hover:text-[#9B1C1C] hover:underline"
                      >
                        <span>{link.actionLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Exam FAQs */}
            <section className="border border-[#D6D0C4]">
              <div className="bg-[#FAF8F5] px-4 py-2.5 border-b border-[#D6D0C4]">
                <h2 className="font-display text-base font-bold text-[#1C1917]">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>
              <div className="p-4 sm:p-5 space-y-4 text-sm">
                <div>
                  <h3 className="font-semibold text-[#1C1917]">
                    1. What is the last date / status for {vacancy.shortTitle}?
                  </h3>
                  <p className="text-[#57534E] mt-1 tabular-nums">
                    The important date / current status for {vacancy.shortTitle} is <strong>{vacancy.lastDate}</strong> (updated {vacancy.postDate}).
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1C1917]">
                    2. What is the required qualification for this recruitment?
                  </h3>
                  <p className="text-[#57534E] mt-1">
                    Minimum qualification category is <strong>{vacancy.qualification}</strong>. Check the post-wise eligibility table above for full details.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1C1917]">
                    3. Which board conducts {vacancy.shortTitle}?
                  </h3>
                  <p className="text-[#57534E] mt-1">
                    This notice is issued under <strong>{vacancy.department}</strong> (Advertisement No. {vacancy.advtNo}).
                  </p>
                </div>
              </div>
            </section>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#EFECE6] border border-[#D6D0C4] rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Rajasthan Vacancies</span>
              </button>
            </div>
          </article>

          {/* Right Sidebar: Quick Summary & Related Posts */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
            <div className="border border-[#D6D0C4] bg-[#FAF8F5]">
              <div className="bg-[#1C1917] text-white px-4 py-2.5">
                <h2 className="font-display text-sm font-bold">
                  Post Quick Overview
                </h2>
              </div>
              <dl className="divide-y divide-[#E5E0D8] text-xs sm:text-sm bg-white">
                <div className="px-4 py-2.5 flex justify-between gap-3">
                  <dt className="text-[#57534E]">Board / Dept</dt>
                  <dd className="font-semibold text-[#1C1917] text-right">{vacancy.department}</dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-3">
                  <dt className="text-[#57534E]">Total Posts</dt>
                  <dd className="font-semibold text-[#9B1C1C] tabular-nums text-right">{vacancy.totalPosts}</dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-3">
                  <dt className="text-[#57534E]">Qualification</dt>
                  <dd className="font-semibold text-[#1C1917] text-right">{vacancy.qualification}</dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-3">
                  <dt className="text-[#57534E]">Last Date / Status</dt>
                  <dd className="font-semibold text-[#9B1C1C] tabular-nums text-right">{vacancy.lastDate}</dd>
                </div>
              </dl>
            </div>

            {relatedVacancies.length > 0 && (
              <div className="border border-[#D6D0C4] bg-white">
                <div className="bg-[#1E3A5F] text-white px-4 py-2.5">
                  <h2 className="font-display text-sm font-bold">
                    Related {vacancy.department} Posts
                  </h2>
                </div>
                <ul className="divide-y divide-[#EFECE6]">
                  {relatedVacancies.map((rel) => (
                    <li key={rel.id}>
                      <button
                        type="button"
                        onClick={() => onOpenVacancy(rel.id)}
                        className="w-full text-left px-4 py-3 hover:bg-[#FAF8F5] text-xs sm:text-sm font-medium text-[#1E3A5F] hover:text-[#9B1C1C] hover:underline leading-snug cursor-pointer"
                      >
                        {rel.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
