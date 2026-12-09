import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { PolicyPageId } from '../types/policy';
import { HOME_FAQS } from '../components/HomeFaqSection';

const SITE_NAME = 'Rajasthan Vacancy';
const DEFAULT_TITLE = 'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result';
const DEFAULT_DESCRIPTION =
  'Apply for Rajasthan Govt Jobs, RPSC, RSSB, Police, High Court, REET Admit Cards, Results, Answer Keys & Sarkari Yojana at Rajasthan Vacancy.';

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
    title: 'राजस्थान सरकारी योजना ब्लॉग 2026 – पात्रता, लाभ एवं ऑनलाइन आवेदन | Rajasthan Vacancy',
    description:
      'राजस्थान सरकारी योजना 2026 हिंदी ब्लॉग: मुख्यमंत्री युवा संबल, लाडो प्रोत्साहन, कालीबाई स्कूटी, पालनहार, MAA आयुष्मान एवं किसान सम्मान निधि की पूरी जानकारी।',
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
  vacancies: VacancyRecord[]
) {
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const canonicalUrl =
    activeSection === 'all' ? baseUrl : `${baseUrl}?category=${encodeURIComponent(activeSection)}`;
  const meta =
    activeSection === 'all'
      ? { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION }
      : CATEGORY_SEO[activeSection];

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setCanonical(canonicalUrl);

  const visibleList =
    activeSection === 'all'
      ? vacancies.slice(0, 12)
      : vacancies.filter((v) => v.category === activeSection).slice(0, 12);

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: baseUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: baseUrl,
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
          url: `${baseUrl}?vacancy=${v.id}`,
        })),
      },
      ...(activeSection === 'all'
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
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const canonicalUrl = `${baseUrl}?vacancy=${vacancy.id}`;
  const title = `${vacancy.shortTitle} (${vacancy.totalPosts}) | ${SITE_NAME}`;
  const description = clampDescription(vacancy.shortInfo);

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setCanonical(canonicalUrl);

  const datePosted = toIsoDate(vacancy.postDate) || '2026-12-09';
  const validThrough = toIsoDate(vacancy.lastDate);
  const categoryName = CATEGORY_SEO[vacancy.category]?.title.split('–')[0].trim() || 'Updates';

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
          datePublished: datePosted,
          dateModified: datePosted,
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
          },
        };

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryName,
            item: `${baseUrl}?category=${vacancy.category}`,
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
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const canonicalUrl = `${baseUrl}?page=${pageId}`;
  const meta = POLICY_SEO[pageId];

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setCanonical(canonicalUrl);

  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: canonicalUrl,
  });
}
