import { useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, Tag } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getDiscoverImage } from '../utils/discoverImage';
import { getVacancyTags } from '../utils/tags';
import { AdSenseUnit } from './AdSenseUnit';
import { SocialJoinStrip } from './SocialJoinStrip';
import { PostShareBar } from './PostShareBar';

interface YojanaBlogArticleViewProps {
  article: VacancyRecord;
  allYojanaArticles: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag?: (tag: string) => void;
}

export function YojanaBlogArticleView({
  article,
  allYojanaArticles,
  onOpenVacancy,
  onSelectTag,
}: YojanaBlogArticleViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const img = getDiscoverImage(article);
  const meta = article.blogMeta;
  const articleTags = getVacancyTags(article);

  const relatedYojanas = allYojanaArticles
    .filter((item) => item.id !== article.id)
    .slice(0, 3);

  const faqs =
    article.faqs && article.faqs.length > 0
      ? article.faqs
      : [
          {
            question: `${article.shortTitle} का लाभ कैसे मिलेगा?`,
            answer: `पात्र आवेदक ऊपर दिए गए आधिकारिक पोर्टल लिंक और चरणबद्ध प्रक्रिया के माध्यम से ऑनलाइन आवेदन कर सकते हैं।`,
          },
        ];

  return (
    <div lang="hi" className="bg-white border-b border-[#E5E0D8]">
      <main className="max-w-[920px] mx-auto px-3.5 sm:px-6 py-6 sm:py-9">
        {/* Clean Editorial Breadcrumb & Unboxed Metadata */}
        <header className="space-y-4 pb-6 border-b border-[#E5E0D8]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-[#57534E]">
            <span className="font-semibold text-[#14532D]">राजस्थान सरकारी योजना</span>
            <span aria-hidden="true">/</span>
            <span>{meta?.categoryLabel || 'सरकारी योजना'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{meta?.hindiDate || article.postDate}</span>
            <span aria-hidden="true">·</span>
            <span>{meta?.readTime || '4 मिनट पढ़ें'}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-[32px] font-bold text-[#1C1917] leading-snug [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#44403C] leading-relaxed max-w-[72ch]">
            {meta?.excerpt || article.shortInfo}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#57534E]">
            <span>लेखक: {meta?.author || 'राजस्थान वैकेंसी संपादकीय टीम'}</span>
            <span className="tabular-nums">संदर्भ संख्या: {article.advtNo}</span>
          </div>
        </header>

        <PostShareBar
          title={article.title}
          vacancyId={article.id}
          totalPosts={article.totalPosts}
          lastDate={article.lastDate}
          lang="hi"
          className="mt-4"
        />

        {/* Hero Editorial Image */}
        <figure className="my-6">
          <div className="w-full aspect-video rounded-md overflow-hidden border border-[#E5E0D8] bg-[#EFECE6]">
            {imgFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAF8F5]">
                <BookOpen className="w-8 h-8 text-[#14532D] mb-2" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1C1917]">{article.shortTitle}</span>
              </div>
            ) : (
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <figcaption className="mt-2 text-xs text-[#57534E] leading-relaxed">
            {img.caption}
          </figcaption>
        </figure>

        <AdSenseUnit
          slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_TOP}
          slotName="Yojana Blog Top Banner"
          className="!px-0 mb-6"
        />

        {/* Editorial Body Prose */}
        <article className="space-y-8 text-[15px] sm:text-base text-[#292524] leading-[1.8]">
          {/* Intro Paragraphs */}
          <section className="space-y-4 max-w-[72ch]">
            {(meta?.introParagraphs && meta.introParagraphs.length > 0
              ? meta.introParagraphs
              : [article.shortInfo]
            ).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </section>

          {/* Quick Overview Table */}
          <section aria-labelledby="yojana-overview-heading" className="space-y-3">
            <h2
              id="yojana-overview-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
            >
              योजना का संक्षिप्त विवरण (Overview)
            </h2>
            <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
              <table className="w-full text-sm border-collapse text-left">
                <tbody className="divide-y divide-[#E5E0D8]">
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] w-[38%] sm:w-[34%] border-r border-[#E5E0D8]">
                      योजना का नाम
                    </th>
                    <td className="py-2.5 px-4 text-[#292524] font-medium">{article.shortTitle}</td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      संचालन विभाग
                    </th>
                    <td className="py-2.5 px-4 text-[#292524]">
                      {meta?.departmentHindi || 'राजस्थान सरकार'}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      लाभार्थी वर्ग
                    </th>
                    <td className="py-2.5 px-4 text-[#292524]">
                      {meta?.beneficiaryHindi || 'राजस्थान के पात्र नागरिक'}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      प्रमुख लाभ राशि
                    </th>
                    <td className="py-2.5 px-4 font-bold text-[#14532D] tabular-nums">
                      {meta?.benefitSummary || article.totalPosts}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      आवेदन माध्यम
                    </th>
                    <td className="py-2.5 px-4 text-[#292524]">
                      {meta?.applyModeHindi || 'ऑनलाइन (SSO पोर्टल)'}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      वर्तमान स्थिति / अंतिम तिथि
                    </th>
                    <td className="py-2.5 px-4 font-semibold text-[#9B1C1C]">
                      {meta?.statusHindi || article.lastDate}
                    </td>
                  </tr>
                  <tr>
                    <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                      आवेदन शुल्क
                    </th>
                    <td className="py-2.5 px-4 text-[#292524]">
                      {article.applicationFee.map((f) => `${f.category}: ${f.amount}`).join(' · ')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Key Benefits */}
          {meta?.keyBenefits && meta.keyBenefits.length > 0 && (
            <section aria-labelledby="yojana-benefits-heading" className="space-y-3 max-w-[72ch]">
              <h2
                id="yojana-benefits-heading"
                className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
              >
                योजना के मुख्य लाभ एवं विशेषताएँ
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed">
                {meta.keyBenefits.map((benefit, idx) => (
                  <li key={idx}>{benefit}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Category / Installment Breakdown Table */}
          {article.vacancyDetails.length > 0 && (
            <section aria-labelledby="yojana-breakdown-heading" className="space-y-3">
              <h2
                id="yojana-breakdown-heading"
                className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
              >
                श्रेणीवार सहायता राशि एवं शर्तें
              </h2>
              <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
                <table className="w-full text-sm border-collapse text-left">
                  <thead>
                    <tr className="bg-[#FAF8F5] border-b border-[#D6D0C4] text-[#1C1917]">
                      <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">श्रेणी / चरण</th>
                      <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">लाभ / राशि</th>
                      <th className="py-2.5 px-4 font-bold">प्रमुख शर्त</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8]">
                    {article.vacancyDetails.map((row) => (
                      <tr key={row.postName}>
                        <td className="py-2.5 px-4 font-medium border-r border-[#E5E0D8]">
                          {row.postName}
                        </td>
                        <td className="py-2.5 px-4 font-bold text-[#14532D] tabular-nums border-r border-[#E5E0D8]">
                          {row.totalPosts}
                        </td>
                        <td className="py-2.5 px-4 text-[#44403C]">{row.eligibility}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Eligibility & Required Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
            {meta?.eligibilityHindi && meta.eligibilityHindi.length > 0 && (
              <section
                aria-labelledby="yojana-eligibility-heading"
                className="p-5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] space-y-3"
              >
                <h2
                  id="yojana-eligibility-heading"
                  className="font-display text-base sm:text-lg font-bold text-[#1C1917]"
                >
                  पात्रता मानदंड (Eligibility)
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#292524]">
                  {meta.eligibilityHindi.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {meta?.documentsRequired && meta.documentsRequired.length > 0 && (
              <section
                aria-labelledby="yojana-docs-heading"
                className="p-5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] space-y-3"
              >
                <h2
                  id="yojana-docs-heading"
                  className="font-display text-base sm:text-lg font-bold text-[#1C1917]"
                >
                  आवश्यक दस्तावेज़ (Documents)
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#292524]">
                  {meta.documentsRequired.map((doc, idx) => (
                    <li key={idx}>{doc}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Step-by-Step How to Apply */}
          <section aria-labelledby="yojana-apply-heading" className="space-y-3 max-w-[72ch]">
            <h2
              id="yojana-apply-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
            >
              ऑनलाइन आवेदन कैसे करें? (चरणबद्ध प्रक्रिया)
            </h2>
            <ol className="list-decimal pl-5 space-y-2.5 text-[15px] leading-relaxed">
              {article.howToApply.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </section>

          {/* Important Dates & Official Links */}
          <section aria-labelledby="yojana-links-heading" className="space-y-3">
            <h2
              id="yojana-links-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
            >
              महत्वपूर्ण तिथियाँ एवं आधिकारिक लिंक
            </h2>

            <div className="border border-[#D6D0C4] rounded-md overflow-hidden">
              <div className="divide-y divide-[#E5E0D8]">
                {article.importantDates.map((d) => (
                  <div
                    key={d.label}
                    className="grid grid-cols-1 sm:grid-cols-2 px-4 py-2.5 text-sm bg-[#FAF8F5]"
                  >
                    <span className="font-semibold text-[#1C1917]">{d.label}</span>
                    <span className={d.highlight ? 'font-bold text-[#9B1C1C]' : 'text-[#292524]'}>
                      {d.value}
                    </span>
                  </div>
                ))}

                {article.importantLinks.map((link) => (
                  <div
                    key={link.label}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm bg-white"
                  >
                    <span className="font-semibold text-[#1C1917]">{link.label}</span>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#14532D] hover:text-[#9B1C1C] underline whitespace-nowrap shrink-0"
                    >
                      <span>{link.actionLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Hindi FAQs */}
          <section aria-labelledby="yojana-faq-heading" className="space-y-3">
            <h2
              id="yojana-faq-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
            >
              अक्सर पूछे जाने वाले प्रश्न (FAQ)
            </h2>
            <div className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] rounded-md">
              {faqs.map((faq, idx) => (
                <div key={idx} className="p-4 space-y-1.5">
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#1C1917]">
                    प्रश्न {idx + 1}: {faq.question}
                  </h3>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    <strong>उत्तर:</strong> {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* Social Share / Join Channels + Bottom Ad */}
        <div className="mt-8 pt-6 border-t border-[#E5E0D8] space-y-5">
          {articleTags.length > 0 && (
            <section
              aria-label="लेख टैग्स"
              className="p-3.5 sm:p-4 border border-[#E5E0D8] bg-[#FAF8F5] rounded-md"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1C1917] mr-1">
                  <Tag className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>टैग्स :</span>
                </span>
                {articleTags.map((tag) => (
                  <a
                    key={tag}
                    href={`?tag=${encodeURIComponent(tag)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectTag?.(tag);
                    }}
                    className="rounded border border-[#D6D0C4] bg-white hover:border-[#14532D] hover:bg-[#ECFDF5] hover:text-[#14532D] text-[#44403C] text-xs font-medium px-2.5 py-1 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    #{tag}
                  </a>
                ))}
              </div>
            </section>
          )}

          <div className="space-y-3">
            <p className="text-sm sm:text-[15px] text-[#1C1917] font-bold">
              राजस्थान सरकारी योजनाओं और भर्तियों के ताज़ा अपडेट सीधे मोबाइल पर पाएं:
            </p>
            <SocialJoinStrip lang="hi" variant="banner" />
          </div>

          <AdSenseUnit
            slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_BOTTOM}
            slotName="Yojana Blog Footer Banner"
            className="!px-0"
          />

          {/* Related Hindi Yojana Blog Posts */}
          {relatedYojanas.length > 0 && (
            <section aria-labelledby="related-yojana-heading" className="pt-2 space-y-4">
              <h2
                id="related-yojana-heading"
                className="font-display text-lg font-bold text-[#1C1917]"
              >
                अन्य प्रमुख राजस्थान सरकारी योजनाएँ पढ़ें
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedYojanas.map((item) => {
                  const rImg = getDiscoverImage(item);
                  return (
                    <a
                      key={item.id}
                      href={`?vacancy=${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenVacancy(item.id);
                      }}
                      className="group flex flex-col justify-between border border-[#E5E0D8] hover:border-[#14532D] rounded-md overflow-hidden bg-white transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="aspect-video overflow-hidden bg-[#EFECE6] border-b border-[#E5E0D8]">
                          <img
                            src={rImg.src}
                            alt={rImg.alt}
                            width={rImg.width}
                            height={rImg.height}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        <div className="p-3 space-y-1.5">
                          <div className="text-[11px] text-[#57534E]">
                            <span className="font-semibold text-[#14532D]">
                              {item.blogMeta?.categoryLabel || 'सरकारी योजना'}
                            </span>{' '}
                            · {item.blogMeta?.hindiDate || item.postDate}
                          </div>
                          <h3 className="font-display text-sm font-bold text-[#1C1917] group-hover:text-[#14532D] leading-snug line-clamp-2">
                            {item.shortTitle}
                          </h3>
                        </div>
                      </div>
                      <div className="px-3 pb-3 flex items-center gap-1 text-xs font-semibold text-[#14532D]">
                        <span>लेख पढ़ें</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          <p className="text-xs text-[#57534E] leading-relaxed pt-2">
            <strong>अस्वीकरण (Disclaimer):</strong> यह लेख राजस्थान सरकार की आधिकारिक योजना सूचनाओं के आधार पर जन-जागरूकता हेतु प्रकाशित किया गया है। ऑनलाइन आवेदन करने से पूर्व संबंधित विभाग की आधिकारिक वेबसाइट या ई-मित्र केंद्र पर नवीनतम दिशानिर्देश अवश्य जांच लें।
          </p>
        </div>
      </main>
    </div>
  );
}
