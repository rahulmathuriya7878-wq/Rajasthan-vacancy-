import { VacancyRecord } from '../types/vacancy';

export interface DiscoverImageInfo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export function getDiscoverImage(vacancy: VacancyRecord): DiscoverImageInfo {
  if (vacancy.id === 'lado-protsahan-yojana-2026') {
    return {
      src: '/images/discover/lado-protsahan.jpg',
      alt: 'Rajasthan Lado Protsahan Yojana girl child education scholarship scheme',
      caption: 'Rajasthan Lado Protsahan Yojana — Official Scheme Summary & Eligibility Details',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'kalibai-scooty-yojana-2026') {
    return {
      src: '/images/discover/kalibai-scooty.jpg',
      alt: 'Kalibai Medhavi Chhatra Scooty Yojana Rajasthan meritorious college student scheme',
      caption: 'Kalibai Medhavi Chhatra Scooty Yojana — Merit List & Online Form Overview',
      width: 1200,
      height: 675,
    };
  }

  if (
    vacancy.category === 'result' ||
    vacancy.category === 'admit-card' ||
    vacancy.category === 'answer-key' ||
    vacancy.category === 'admission' ||
    vacancy.id === 'yuva-sambal-yojana-2026'
  ) {
    return {
      src: '/images/discover/exam-result.jpg',
      alt: `${vacancy.shortTitle} — Rajasthan aspirants checking official exam notification and updates`,
      caption: `${vacancy.shortTitle} — Official Dates, Verification & Important Links`,
      width: 1200,
      height: 675,
    };
  }

  return {
    src: '/images/discover/rajasthan-jobs.jpg',
    alt: `${vacancy.shortTitle} — Rajasthan Government recruitment department notification`,
    caption: `${vacancy.shortTitle} — Official Recruitment Notification & Online Application`,
    width: 1200,
    height: 675,
  };
}
