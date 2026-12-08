export type VacancyCategory =
  | 'result'
  | 'admit-card'
  | 'jobs'
  | 'answer-key'
  | 'syllabus'
  | 'admission'
  | 'yojana';

export type DepartmentKey =
  | 'RPSC'
  | 'RSSB'
  | 'Police'
  | 'High Court'
  | 'Education'
  | 'Medical & Energy'
  | 'Central / Railway'
  | 'State Govt';

export type QualificationLevel =
  | '10th Pass'
  | '12th Pass'
  | 'Graduate'
  | 'Diploma / ITI'
  | 'B.Ed / Professional';

export interface DateEntry {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface FeeEntry {
  category: string;
  amount: string;
}

export interface VacancyPostRow {
  postName: string;
  totalPosts: string;
  eligibility: string;
}

export interface ImportantLinkItem {
  label: string;
  actionLabel: string;
  url: string;
  kind: 'apply' | 'admit' | 'result' | 'notification' | 'syllabus' | 'official';
}

export interface VacancyRecord {
  id: string;
  title: string;
  shortTitle: string;
  featuredSubtitle?: string;
  featuredColor?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  category: VacancyCategory;
  department: DepartmentKey;
  qualification: QualificationLevel;
  postDate: string;
  lastDate: string;
  totalPosts: string;
  advtNo: string;
  shortInfo: string;
  importantDates: DateEntry[];
  applicationFee: FeeEntry[];
  feeNote?: string;
  ageLimit: {
    min: number;
    max: number;
    asOn: string;
    relaxationNote: string;
  };
  vacancyDetails: VacancyPostRow[];
  howToApply: string[];
  importantLinks: ImportantLinkItem[];
}
