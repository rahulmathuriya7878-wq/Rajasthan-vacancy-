import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { PolicyPageId } from '../types/policy';
import { HOME_FAQS } from '../components/HomeFaqSection';
import { getVacancyTags, matchesVacancyTag } from './tags';
import { getDiscoverImage } from './discoverImage';

const SITE_NAME = 'Rajasthan Vacancy';
const DEFAULT_TITLE = 'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result';
const DEFAULT_DESCRIPTION =
  'Apply for Rajasthan Govt Jobs, RPSC, RSSB, Police, High Court, REET Admit Cards, Results, Answer Keys & Sarkari Yojana at Rajasthan Vacancy.';
const DEFAULT_OG_IMAGE_PATH = '/images/discover/rajasthan-jobs.jpg';
const DEFAULT_OG_IMAGE_ALT =
  'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result & Sarkari Yojana';

const CATEGORY_SEO: Record<VacancyCategory, { title: string; description: string }> = {
  jobs: {
    title: 'Rajasthan Latest Govt Jobs 2026 – Apply Online | Rajasthan Vacancy',
    description:
      'Latest Rajasthan Govt Jobs 2026 notifications from RPSC, RSSB, Rajasthan Police, High Court, and Education Department with apply links and dates.',
  },
  result: {
    title: 'Rajasthan Sarkari Results 2026 – Scorecard & Merit List | Rajasthan Vacancy',
    description:
      'Download latest Rajasthan Sarkari Exam Results 2026, merit lists, cut-off marks, and scorecards for RPSC, RSSB, REET, and Rajasthan Police.',
  },
  'admit-card': {
    title: 'Rajasthan Admit Card 2026 – Exam Hall Ticket Download | Rajasthan Vacancy',
    description:
      'Download Rajasthan Govt Exam Admit Cards 2026, exam city slips, and hall tickets for REET, Pashu Parichar, CET, and RPSC exams.',
  },
  'answer-key': {
    title: 'Rajasthan Exam Answer Key 2026 – Official PDF | Rajasthan Vacancy',
    description:
      'Check and download official Rajasthan Exam Answer Keys 2026 and question paper objection links for RPSC and RSSB recruitments.',
  },
  syllabus: {
    title: 'Rajasthan Exam Syllabus & Pattern 2026 PDF | Rajasthan Vacancy',
    description:
      'Download official Rajasthan Exam Syllabus and exam pattern PDFs for RPSC RAS, RSSB Patwari, REET, and Police recruitments.',
  },
  admission: {
    title: 'Rajasthan Admission, OTR & Scholarship 2026 | Rajasthan Vacancy',
    description:
      'Apply for Rajasthan Admissions, SSO OTR registration, SJED Scholarships, and Nursing/B.Ed entrance forms at Rajasthan Vacancy.',
  },
  yojana: {
    title: 'राजस्थान सरकारी योजना 2026 – पात्रता, लाभ एवं ऑनलाइन आवेदन | Rajasthan Vacancy',
    description:
      'राजस्थान सरकारी योजना 2026: मुख्यमंत्री युवा संबल, लाडो प्रोत्साहन, कालीबाई स्कूटी, पालनहार, MAA आयुष्मान एवं किसान सम्मान निधि की पूरी जानकारी।',
  },
};

const POLICY_SEO: Record<PolicyPageId, { title: string; description: string }> = {
  'privacy-policy': {
    title: 'Privacy Policy | Rajasthan Vacancy',
    description:
      'Read the Privacy Policy, cookie consent, GDPR, and CCPA compliance details for Rajasthan Vacancy (rajasthanvacancy.online).',
  },
  disclaimer: {
    title: 'Disclaimer | Rajasthan Vacancy',
    description:
      'Official notice disclaimer and government website verification policy for Rajasthan Vacancy portal.',
  },
  terms: {
    title: 'Terms & Conditions | Rajasthan Vacancy',
    description:
      'Terms and conditions governing the use of Rajasthan Vacancy recruitment notifications and portal tools.',
  },
  'about-us': {
    title: 'About Us | Rajasthan Vacancy',
    description:
      'About Rajasthan Vacancy — an independent portal delivering fast RPSC, RSSB, Police, and REET recruitment updates.',
  },
  'contact-us': {
    title: 'Contact Us | Rajasthan Vacancy',
    description:
      'Contact Rajasthan Vacancy for recruitment notification corrections, support, and portal inquiries.',
  },
  dmca: {
    title: 'DMCA & Copyright Policy | Rajasthan Vacancy',
    description:
      'DMCA takedown and copyright compliance guidelines for Rajasthan Vacancy (rajasthanvacancy.online).',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  if (typeof document === 'undefined') return;
  const el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function setDocumentLangAndLocale(isHindi: boolean) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = isHindi ? 'hi' : 'en';
  setMetaTag('property', 'og:locale', isHindi ? 'hi_IN' : 'en_IN');
}

function applySocialImageMeta(
  imageUrl: string,
  imageAlt: string,
  width = 960,
  height = 540
) {
  setMetaTag('property', 'og:image', imageUrl);
  setMetaTag('property', 'og:image:width', String(width));
  setMetaTag('property', 'og:image:height', String(height));
  setMetaTag('property', 'og:image:alt', imageAlt);
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:image', imageUrl);
  setMetaTag('name', 'twitter:image:alt', imageAlt);
}

function clearArticleMetaTags() {
  removeMetaTag('property', 'article:published_time');
  removeMetaTag('property', 'article:modified_time');
  removeMetaTag('property', 'article:section');
  removeMetaTag('property', 'article:tag');
}

const INDEX_ROBOTS_DIRECTIVE = 'index, follow, max-image-preview:large';

function setIndexableRobots(directive = INDEX_ROBOTS_DIRECTIVE) {
  if (typeof document === 'undefined') return;
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="robots"], meta[name="googlebot"], meta[name="bingbot"]')
    .forEach((el) => {
      if (el.content.toLowerCase().includes('noindex')) {
        el.content = directive;
      }
    });
  setMetaTag('name', 'robots', directive);
  setMetaTag('name', 'googlebot', directive);
  setMetaTag('name', 'bingbot', directive);
}

function getSiteOrigin(): string {
  if (typeof window === 'undefined') return 'https://rajasthanvacancy.online';
  const host = window.location.hostname.toLowerCase();
  if (host === 'rajasthanvacancy.online' || host === 'www.rajasthanvacancy.online') {
    return 'https://rajasthanvacancy.online';
  }
  return window.location.origin.replace(/\/+$/, '');
}

function setCanonical(url: string) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLd(payload: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const id = 'dynamic-seo-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function clampDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 158) return clean;
  return `${clean.slice(0, 155).trimEnd()}...`;
}

function toIsoDate(raw: string): string | undefined {
  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) return undefined;
  return new Date(parsed).toISOString().split('T')[0];
}

export function applyHomeSeo(
  activeSection: VacancyCategory | 'all',
  vacancies: VacancyRecord[],
  activeTag?: string
) {
  const origin = getSiteOrigin();
  const homeUrl = `${origin}/`;
  const trimmedTag = activeTag?.trim();
  const canonicalUrl = trimmedTag
    ? `${origin}/?tag=${encodeURIComponent(trimmedTag)}`
    : activeSection === 'all'
      ? homeUrl
      : `${origin}/?category=${encodeURIComponent(activeSection)}`;

  const meta = trimmedTag
    ? {
        title: `${trimmedTag} – Rajasthan Vacancy 2026 Updates | ${SITE_NAME}`,
        description: `Latest Rajasthan Govt Jobs, Admit Cards, Results & Sarkari Yojana updates tagged with ${trimmedTag} at ${SITE_NAME}.`,
      }
    : activeSection === 'all'
      ? { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION }
      : CATEGORY_SEO[activeSection];

  const keywords = trimmedTag
    ? `${trimmedTag}, Rajasthan Vacancy 2026, Rajasthan Govt Jobs, RPSC, RSSB, Sarkari Yojana`
    : 'Rajasthan Vacancy 2026, RPSC, RSSB, Rajasthan Police, REET, Sarkari Result, Rajasthan Sarkari Yojana';

  const isHindiSection = !trimmedTag && activeSection === 'yojana';
  const sectionImagePath =
    !trimmedTag && activeSection === 'yojana'
      ? '/images/discover/yojana-yuva-sambal.jpg'
      : !trimmedTag &&
          (activeSection === 'result' ||
            activeSection === 'admit-card' ||
            activeSection === 'answer-key' ||
            activeSection === 'admission')
        ? '/images/discover/exam-result.jpg'
        : DEFAULT_OG_IMAGE_PATH;
  const socialImageUrl = `${origin}${sectionImagePath}`;

  clearArticleMetaTags();
  setDocumentLangAndLocale(isHindiSection);
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'keywords', keywords);
  setIndexableRobots();
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  applySocialImageMeta(socialImageUrl, meta.title);
  setCanonical(canonicalUrl);

  const visibleList = trimmedTag
    ? vacancies.filter((v) => matchesVacancyTag(v, trimmedTag)).slice(0, 12)
    : activeSection === 'all'
      ? vacancies.slice(0, 12)
      : vacancies.filter((v) => v.category === activeSection).slice(0, 12);

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: homeUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: homeUrl,
        logo: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
        sameAs: [
          'https://rajasthanvacancy.online/',
          'https://t.me/rajasthanvacancyonline',
          'https://whatsapp.com/channel/0029VbEGx3v6mYPUlPfpXg1V',
        ],
      },
      {
        '@type': 'ItemList',
        name: meta.title,
        itemListElement: visibleList.map((v, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: v.title,
          url: `${origin}/${encodeURIComponent(v.id)}/`,
        })),
      },
      ...(!trimmedTag && activeSection === 'all'
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: HOME_FAQS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  });
}

export function applyVacancySeo(vacancy: VacancyRecord) {
  const origin = getSiteOrigin();
  const homeUrl = `${origin}/`;
  const canonicalUrl = `${origin}/${encodeURIComponent(vacancy.id)}/`;
  const title = `${vacancy.shortTitle} (${vacancy.totalPosts}) | ${SITE_NAME}`;
  const description = clampDescription(vacancy.shortInfo);
  const postTags = getVacancyTags(vacancy);
  const discoverImage = getDiscoverImage(vacancy);
  const socialImageUrl = `${origin}${discoverImage.src}`;
  const datePosted = toIsoDate(vacancy.postDate) || '2026-12-09';
  const validThrough = toIsoDate(vacancy.lastDate);
  const categoryName = CATEGORY_SEO[vacancy.category]?.title.split('–')[0].trim() || 'Updates';

  setDocumentLangAndLocale(vacancy.category === 'yojana');
  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', postTags.join(', '));
  setIndexableRobots();
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'article:published_time', `${datePosted}T00:00:00+05:30`);
  setMetaTag('property', 'article:modified_time', `${datePosted}T00:00:00+05:30`);
  setMetaTag('property', 'article:section', categoryName);
  setMetaTag('property', 'article:tag', postTags.slice(0, 6).join(', '));
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  applySocialImageMeta(
    socialImageUrl,
    discoverImage.alt,
    discoverImage.width,
    discoverImage.height
  );
  setCanonical(canonicalUrl);

  const faqs =
    vacancy.faqs && vacancy.faqs.length > 0
      ? vacancy.faqs
      : [
          {
            question: `When is the last date / status for ${vacancy.shortTitle}?`,
            answer: `The important date or status for ${vacancy.shortTitle} is ${vacancy.lastDate}.`,
          },
          {
            question: `What is the qualification for ${vacancy.shortTitle}?`,
            answer: `Required eligibility is ${vacancy.qualification}.`,
          },
        ];

  const primaryEntity =
    vacancy.category === 'jobs'
      ? {
          '@type': 'JobPosting',
          title: vacancy.title,
          description: vacancy.shortInfo,
          datePosted,
          ...(validThrough ? { validThrough } : {}),
          employmentType: 'FULL_TIME',
          hiringOrganization: {
            '@type': 'Organization',
            name: vacancy.department,
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'Rajasthan',
              addressCountry: 'IN',
            },
          },
        }
      : {
          '@type': 'NewsArticle',
          headline: vacancy.title,
          description,
          keywords: postTags.join(', '),
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          image: [
            {
              '@type': 'ImageObject',
              url: socialImageUrl,
              width: discoverImage.width,
              height: discoverImage.height,
            },
          ],
          datePublished: `${datePosted}T00:00:00+05:30`,
          dateModified: `${datePosted}T00:00:00+05:30`,
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: {
              '@type': 'ImageObject',
              url: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
            },
          },
        };

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryName,
            item: `${origin}/?category=${vacancy.category}`,
          },
          { '@type': 'ListItem', position: 3, name: vacancy.shortTitle, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });
}

export function applyPolicySeo(pageId: PolicyPageId) {
  const origin = getSiteOrigin();
  const canonicalUrl = `${origin}/${encodeURIComponent(pageId)}/`;
  const meta = POLICY_SEO[pageId];
  const socialImageUrl = `${origin}${DEFAULT_OG_IMAGE_PATH}`;

  clearArticleMetaTags();
  setDocumentLangAndLocale(false);
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'keywords', 'Rajasthan Vacancy, Privacy Policy, Disclaimer, Terms, Contact');
  setIndexableRobots();
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  applySocialImageMeta(socialImageUrl, DEFAULT_OG_IMAGE_ALT);
  setCanonical(canonicalUrl);

  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: canonicalUrl,
  });
}
