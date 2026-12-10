import { Tag } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getVacancyTags } from '../utils/tags';
import { AdSenseUnit } from './AdSenseUnit';
import { YojanaBlogArticleView } from './YojanaBlogArticleView';
import { PostShareBar } from './PostShareBar';
import {
  SocialJoinStrip,
  TELEGRAM_CHANNEL_URL,
  TelegramIcon,
  WHATSAPP_CHANNEL_URL,
  WhatsAppIcon,
} from './SocialJoinStrip';

interface VacancyDetailViewProps {
  vacancy: VacancyRecord;
  relatedVacancies: VacancyRecord[];
  latestVacancies: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag?: (tag: string) => void;
}

export function VacancyDetailView({
  vacancy,
  relatedVacancies,
  latestVacancies,
  onOpenVacancy,
  onSelectTag,
}: VacancyDetailViewProps) {
  if (vacancy.category === 'yojana') {
    const allYojanas = latestVacancies.filter((v) => v.category === 'yojana');
    return (
      <YojanaBlogArticleView
        article={vacancy}
        allYojanaArticles={allYojanas}
        onOpenVacancy={onOpenVacancy}
        onSelectTag={onSelectTag}
      />
    );
  }

  const postTags = getVacancyTags(vacancy);

  const displayFaqs = vacancy.faqs && vacancy.faqs.length > 0
    ? vacancy.faqs
    : [
        {
          question: `When Is The Last Date / Status For ${vacancy.shortTitle}?`,
          answer: `The Important Date / Status For ${vacancy.shortTitle} Is ${vacancy.lastDate}.`,
        },
        {
          question: `What Is The Eligibility For ${vacancy.shortTitle}?`,
          answer: `Minimum Qualification Required Is ${vacancy.qualification}. Check The Post Wise Eligibility Table Above For Complete Rules.`,
        },
        {
          question: `How Can I Apply / Check ${vacancy.shortTitle}?`,
          answer: `Eligible Candidates Can Apply Or Check Official Details Using The Important Links Provided In The Yellow Links Table Above At RajasthanVacancy.Online.`,
        },
      ];

  const bottomLatest = latestVacancies.filter((v) => v.id !== vacancy.id).slice(0, 6);
  const bottomRelated = relatedVacancies.length > 0 ? relatedVacancies : bottomLatest;

  return (
    <div className="bg-white border-b border-[#E5E0D8]">

      {/* Main Centered Sarkari Result Broadsheet Post */}
      <main className="max-w-[1000px] mx-auto px-2.5 sm:px-4 py-4 sm:py-6">
        {/* Classic 2-Column Top Info Table */}
        <header className="mb-5">
          <table className="w-full border-collapse">
            <tbody>
              <tr>
                <td className="w-[95px] sm:w-[165px] align-top text-center pr-2 sm:pr-4 pb-4 font-serif font-bold text-[#FF0000] text-[13px] sm:text-[15px] leading-snug">
                  Name Of Post :
                </td>
                <td className="align-top pb-4">
                  <h1 className="font-serif text-[21px] sm:text-[26px] font-bold text-[#FF0000] leading-tight">
                    {vacancy.title}
                  </h1>
                </td>
              </tr>
              <tr>
                <td className="w-[95px] sm:w-[165px] align-top text-center pr-2 sm:pr-4 pb-4 font-serif font-bold text-[#FF0000] text-[13px] sm:text-[15px] leading-snug">
                  Post Date / Update :
                </td>
                <td className="align-top pb-4 font-serif text-sm sm:text-[15px] text-[#1C1917] tabular-nums leading-snug">
                  {vacancy.postDate.replace(/^(.+?\d{4})\s+(\d{1,2}:\d{2}\s*[AP]M)$/i, '$1 | $2')}
                </td>
              </tr>
              <tr>
                <td className="w-[95px] sm:w-[165px] align-top text-center pr-2 sm:pr-4 font-serif font-bold text-[#FF0000] text-[13px] sm:text-[15px] leading-snug">
                  Short Information
                </td>
                <td className="align-top font-serif text-[14px] sm:text-[15.5px] text-[#1C1917] leading-relaxed">
                  {vacancy.shortInfo}{' '}
                  <span className="font-bold text-[#1C1917]">(Advt. No. {vacancy.advtNo})</span>
                </td>
              </tr>
            </tbody>
          </table>

          <PostShareBar
            title={vacancy.title}
            vacancyId={vacancy.id}
            totalPosts={vacancy.totalPosts}
            lastDate={vacancy.lastDate}
            lang="en"
            className="mt-4"
          />
        </header>

        <AdSenseUnit
          slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_TOP}
          slotName="Post Header Banner"
          className="!px-0 mb-5"
        />

        {/* ==================== CLASSIC OUTER BORDER BOX ==================== */}
        <article className="border-2 border-[#333333] bg-white text-[#1C1917] shadow-sm">
          {/* Box Top Branded Header */}
          <div className="px-3 py-3 text-center border-b border-[#333333]">
            <h2 className="font-display text-base sm:text-lg font-bold text-[#D32F2F]">
              {vacancy.shortTitle} ({vacancy.totalPosts} Posts)
            </h2>
            <p className="text-sm sm:text-base font-bold text-[#008000] mt-0.5">
              {vacancy.title} : Short Details
            </p>
            <p className="text-sm font-bold text-[#000080] mt-0.5">
              RajasthanVacancy.Online
            </p>
          </div>

          {/* MAROON BAR: Important Dates */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#660018] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              Important Dates
            </div>
            <div className="p-3 sm:px-5 sm:py-3.5">
              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                {vacancy.importantDates.map((item) => (
                  <li key={item.label} className="leading-snug">
                    <span>{item.label} : </span>
                    <span
                      className={
                        item.yellowHighlight
                          ? 'bg-[#FFFF00] text-black font-bold px-1'
                          : item.highlight
                          ? 'text-[#D32F2F] font-bold'
                          : 'font-bold text-black'
                      }
                    >
                      {item.value}
                    </span>
                  </li>
                ))}
                <li className="text-[#1C1917]">
                  Candidates Are Advised To Confirm From The <strong>{vacancy.department}</strong> Official Website.
                </li>
              </ul>
            </div>
          </section>

          {/* MAROON BAR: Application Fee */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#660018] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              Application Fee
            </div>
            <div className="p-3 sm:px-5 sm:py-3.5 text-sm space-y-2">
              <ul className="list-disc pl-5 space-y-1">
                {vacancy.applicationFee.map((fee) => (
                  <li key={fee.category}>
                    <span>{fee.category} : </span>
                    <strong className="text-[#D32F2F] tabular-nums">{fee.amount}</strong>
                  </li>
                ))}
                {vacancy.paymentModes && vacancy.paymentModes.length > 0 && (
                  <li>
                    <strong>Payment Mode (Online):</strong> You Can Make The Payment Using The Following Methods:
                    <ul className="list-[circle] pl-5 mt-1 space-y-0.5 text-[#333]">
                      {vacancy.paymentModes.map((mode) => (
                        <li key={mode}>{mode}</li>
                      ))}
                    </ul>
                  </li>
                )}
              </ul>
              {vacancy.feeNote && (
                <p className="text-xs sm:text-sm text-[#444] pt-1 border-t border-dashed border-[#CCC]">
                  <strong>Note:</strong> {vacancy.feeNote}
                </p>
              )}
            </div>
          </section>

          {/* DARK GREEN BAR: Age Limits */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#004D00] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              {vacancy.shortTitle} : Age Limits As On {vacancy.ageLimit.asOn}
            </div>
            <div className="p-3 sm:px-5 sm:py-3.5 text-sm">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Minimum Age : <strong>{vacancy.ageLimit.min} Years</strong>
                </li>
                <li>
                  Maximum Age : <strong>{vacancy.ageLimit.max} Years</strong>
                </li>
                <li>{vacancy.ageLimit.relaxationNote}</li>
              </ul>
            </div>
          </section>

          {/* ORANGE-RED BAR: Total Post */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#E64A19] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              Total Post
            </div>
            <div className="py-2.5 px-4 text-center font-display text-lg sm:text-xl font-bold text-black tabular-nums">
              {vacancy.totalPosts} Posts
            </div>
          </section>

          {/* NAVY BLUE BAR: Vacancy Details / Eligibility Criteria */}
          {vacancy.eligibilitySummary && (
            <section className="border-b border-[#333333]">
              <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
                {vacancy.shortTitle} : Vacancy Details
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#333333] bg-[#FAF8F5] text-center font-bold">
                      <th className="py-2 px-3 w-1/3 border-r border-[#333333]">Post Name</th>
                      <th className="py-2 px-3">Eligibility Criteria</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-3 px-3 border-r border-[#333333] text-center font-semibold align-middle">
                        {vacancy.eligibilitySummary.postLabel}
                      </td>
                      <td className="py-3 px-4">
                        <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
                          {vacancy.eligibilitySummary.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                          {vacancy.eligibilitySummary.importantPoints && vacancy.eligibilitySummary.importantPoints.length > 0 && (
                            <li className="list-none pt-1">
                              <strong>Important Points :</strong>
                              <ul className="list-disc pl-5 mt-1 space-y-1">
                                {vacancy.eligibilitySummary.importantPoints.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </li>
                          )}
                          {vacancy.eligibilitySummary.preferencePoints && vacancy.eligibilitySummary.preferencePoints.length > 0 && (
                            <li className="list-none pt-1">
                              <strong>Preference Qualification (Not Mandatory) :</strong>
                              <ul className="list-disc pl-5 mt-1 space-y-1">
                                {vacancy.eligibilitySummary.preferencePoints.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </li>
                          )}
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* NAVY BLUE BAR: Post Wise Vacancy Details */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              {vacancy.shortTitle} : Post Wise Vacancy Details
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse text-center">
                <thead>
                  <tr className="border-b border-[#333333] bg-[#FAF8F5] font-bold">
                    <th className="py-2 px-3 border-r border-[#333333]">Post Name</th>
                    <th className="py-2 px-3 border-r border-[#333333]">No. Of Post</th>
                    {!vacancy.eligibilitySummary && (
                      <th className="py-2 px-3">Eligibility</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333333]">
                  {vacancy.vacancyDetails.map((row) => (
                    <tr key={row.postName}>
                      <td className="py-2.5 px-3 border-r border-[#333333] font-medium">
                        {row.postName}
                      </td>
                      <td className="py-2.5 px-3 border-r border-[#333333] font-bold tabular-nums">
                        {row.totalPosts}
                      </td>
                      {!vacancy.eligibilitySummary && (
                        <td className="py-2.5 px-3 text-left">
                          {row.eligibility}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* NAVY BLUE BAR: Physical Standard Test (PST) */}
          {vacancy.physicalStandards && (
            <section className="border-b border-[#333333]">
              <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
                {vacancy.shortTitle} : Physical Standard Test
              </div>
              {vacancy.physicalStandards.male && (
                <div>
                  <div className="py-1.5 text-center font-bold text-[#006400] text-sm border-b border-[#333333]">
                    For Male Candidates
                  </div>
                  <table className="w-full text-sm border-collapse text-center">
                    <thead>
                      <tr className="border-b border-[#333333] font-bold bg-[#FAF8F5]">
                        <th className="py-2 px-3 border-r border-[#333333]">Category</th>
                        <th className="py-2 px-3 border-r border-[#333333]">Height</th>
                        <th className="py-2 px-3">Chest</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#333333]">
                      {vacancy.physicalStandards.male.map((m) => (
                        <tr key={m.category}>
                          <td className="py-2 px-3 border-r border-[#333333] font-medium">{m.category}</td>
                          <td className="py-2 px-3 border-r border-[#333333] tabular-nums">{m.height}</td>
                          <td className="py-2 px-3 tabular-nums">{m.chest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {vacancy.physicalStandards.female && (
                <div className="border-t border-[#333333]">
                  <div className="py-1.5 text-center font-bold text-[#006400] text-sm border-b border-[#333333]">
                    For Female Candidates
                  </div>
                  <table className="w-full text-sm border-collapse text-center">
                    <thead>
                      <tr className="border-b border-[#333333] font-bold bg-[#FAF8F5]">
                        <th className="py-2 px-3 border-r border-[#333333]">Category</th>
                        <th className="py-2 px-3 border-r border-[#333333]">Height</th>
                        <th className="py-2 px-3">Min. Weight</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#333333]">
                      {vacancy.physicalStandards.female.map((f) => (
                        <tr key={f.category}>
                          <td className="py-2 px-3 border-r border-[#333333] font-medium">{f.category}</td>
                          <td className="py-2 px-3 border-r border-[#333333] tabular-nums">{f.height}</td>
                          <td className="py-2 px-3 tabular-nums">{f.minWeight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* NAVY BLUE BAR: Physical Efficiency Test (PET) */}
          {vacancy.physicalEfficiency && (
            <section className="border-b border-[#333333]">
              <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
                {vacancy.shortTitle} : Physical Efficiency Test
              </div>
              <table className="w-full text-sm border-collapse text-center">
                <thead>
                  <tr className="border-b border-[#333333] font-bold bg-[#FAF8F5]">
                    <th className="py-2 px-3 border-r border-[#333333]">Category</th>
                    <th className="py-2 px-3 border-r border-[#333333]">Event / Distance</th>
                    <th className="py-2 px-3">Time / Marks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333333]">
                  {vacancy.physicalEfficiency.map((p) => (
                    <tr key={p.category}>
                      <td className="py-2 px-3 border-r border-[#333333] font-medium">{p.category}</td>
                      <td className="py-2 px-3 border-r border-[#333333]">{p.raceDistance}</td>
                      <td className="py-2 px-3 tabular-nums font-medium">{p.timeDuration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* NAVY BLUE BAR: Mode of Selection */}
          {vacancy.selectionMode && vacancy.selectionMode.length > 0 && (
            <section className="border-b border-[#333333]">
              <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
                {vacancy.shortTitle} : Mode of Selection
              </div>
              <div className="p-3 sm:px-5 sm:py-3.5 text-sm">
                <ul className="list-disc pl-5 space-y-1 font-semibold">
                  {vacancy.selectionMode.map((stage) => (
                    <li key={stage}>{stage}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* NAVY BLUE BAR: How to Apply */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              How to Apply / Check {vacancy.shortTitle}
            </div>
            <div className="p-3 sm:px-5 sm:py-3.5 text-sm">
              <ul className="list-disc pl-5 space-y-1.5 leading-relaxed">
                {vacancy.howToApply.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Attractive WhatsApp & Telegram Channel Strip */}
          <section className="border-b border-[#333333] p-3 sm:p-4 bg-[#FAF8F5]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#15803D] to-[#22C55E] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm truncate">
                    Join Our WhatsApp Channel
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded bg-white text-[#14532D] font-bold text-xs whitespace-nowrap shrink-0">
                  Follow Now
                </span>
              </a>

              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#0369A1] to-[#0088CC] text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <TelegramIcon className="w-5 h-5 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm truncate">
                    Join Our Telegram Channel
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded bg-white text-[#075985] font-bold text-xs whitespace-nowrap shrink-0">
                  Join Now
                </span>
              </a>
            </div>
          </section>

          {/* SOME USEFUL IMPORTANT LINKS (Yellow Table) */}
          <section className="border-b border-[#333333]">
            <div className="py-2 px-3 text-center font-bold text-sm sm:text-base text-[#D32F2F] border-b border-[#333333]">
              SOME USEFUL IMPORTANT LINKS
            </div>
            <div className="divide-y divide-[#333333] bg-[#FFF59D]">
              {vacancy.importantLinks.map((link) => (
                <div key={link.label} className="grid grid-cols-2 text-center font-bold text-sm items-center">
                  <div className="py-3 px-3 border-r border-[#333333] text-black">
                    {link.label}
                  </div>
                  <div className="py-3 px-3">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0000CC] hover:text-[#9B1C1C] hover:underline"
                    >
                      {link.actionLabel}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* NAVY BLUE BAR: Important Question (FAQs) */}
          <section className="border-b border-[#333333]">
            <div className="bg-[#000080] text-white text-center font-bold text-sm sm:text-base py-1.5 px-3">
              {vacancy.shortTitle} : Important Question
            </div>
            <div className="p-3 sm:px-5 sm:py-3.5 text-sm">
              <ul className="list-disc pl-5 space-y-2.5">
                {displayFaqs.map((faq, idx) => (
                  <li key={idx} className="space-y-1">
                    <div>
                      <strong>Question:</strong> {faq.question}
                    </div>
                    <div className="text-[#222]">
                      <strong>Answer:</strong> {faq.answer}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Branded Summary Strip */}
          <section className="border-b border-[#333333] text-center">
            <div className="bg-black text-[#FFFF00] font-bold text-sm sm:text-base py-2 px-3">
              {vacancy.shortTitle} · Total Posts: {vacancy.totalPosts}
            </div>
            <div className="bg-[#9B1C1C] text-white font-bold text-xs sm:text-sm py-2 px-3">
              RajasthanVacancy.Online — Official Portal For Rajasthan Govt Jobs, Admit Cards &amp; Results
            </div>
          </section>

          {/* Dual Column Footer Table: Latest Posts | Related Posts */}
          <section>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#333333]">
              <div className="p-3 sm:p-4 text-center">
                <h3 className="font-display text-base font-bold text-[#1C1917] mb-2.5 pb-1.5 border-b border-[#E5E0D8]">
                  Latest Posts
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {bottomLatest.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`?vacancy=${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVacancy(item.id);
                        }}
                        className="text-[#0000CC] hover:text-[#9B1C1C] hover:underline font-medium cursor-pointer"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-3 sm:p-4 text-center">
                <h3 className="font-display text-base font-bold text-[#1C1917] mb-2.5 pb-1.5 border-b border-[#E5E0D8]">
                  Related Posts
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm">
                  {bottomRelated.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`?vacancy=${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVacancy(item.id);
                        }}
                        className="text-[#0000CC] hover:text-[#9B1C1C] hover:underline font-medium cursor-pointer"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </article>

        {/* Post Tags */}
        {postTags.length > 0 && (
          <section
            aria-label="Post Tags"
            className="mt-4 p-3.5 sm:p-4 border border-[#E5E0D8] bg-[#FAF8F5] rounded-md"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1C1917] mr-1">
                <Tag className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                <span>Tags :</span>
              </span>
              {postTags.map((tag) => (
                <a
                  key={tag}
                  href={`?tag=${encodeURIComponent(tag)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTag?.(tag);
                  }}
                  className="rounded border border-[#D6D0C4] bg-white hover:border-[#9B1C1C] hover:bg-[#FEF2F2] hover:text-[#9B1C1C] text-[#44403C] text-xs font-medium px-2.5 py-1 whitespace-nowrap transition-colors cursor-pointer"
                >
                  #{tag}
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Portal Social Buttons + Disclaimer */}
        <div className="mt-6 text-center space-y-4">
          <SocialJoinStrip lang="en" variant="compact" className="justify-center" />

          <AdSenseUnit
            slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_BOTTOM}
            slotName="Post Footer Banner"
            className="!px-0"
          />

          <p className="text-xs text-[#57534E] max-w-[850px] mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> Information Regarding Any Exam Form, Results/Marks, Answer Key Published On RajasthanVacancy.Online Are Provided For Immediate Reference Of Examinees. Candidates Must Verify All Details On Official Government Portals (RPSC / RSSB / SSO Rajasthan).
          </p>
        </div>
      </main>
    </div>
  );
}
