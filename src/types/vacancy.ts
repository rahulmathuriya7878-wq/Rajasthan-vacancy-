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
  yellowHighlight?: boolean;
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

export interface PhysicalStandardMaleRow {
  category: string;
  height: string;
  chest: string;
}

export interface PhysicalStandardFemaleRow {
  category: string;
  height: string;
  minWeight: string;
}

export interface PhysicalEfficiencyRow {
  category: string;
  raceDistance: string;
  timeDuration: string;
}

export interface VacancyFaqItem {
  question: string;
  answer: string;
}

export type YojanaBlogTopic = 'yuva-shiksha' | 'mahila-balika' | 'kisan-swasthya';

export interface YojanaBlogMeta {
  topic: YojanaBlogTopic;
  categoryLabel: string;
  hindiDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  benefitSummary: string;
  departmentHindi: string;
  beneficiaryHindi: string;
  applyModeHindi: string;
  statusHindi: string;
  introParagraphs: string[];
  keyBenefits: string[];
  eligibilityHindi: string[];
  documentsRequired: string[];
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
  paymentModes?: string[];
  feeNote?: string;
  ageLimit: {
    min: number;
    max: number;
    asOn: string;
    relaxationNote: string;
  };
  eligibilitySummary?: {
    postLabel: string;
    bullets: string[];
    importantPoints?: string[];
    preferencePoints?: string[];
  };
  vacancyDetails: VacancyPostRow[];
  physicalStandards?: {
    male?: PhysicalStandardMaleRow[];
    female?: PhysicalStandardFemaleRow[];
  };
  physicalEfficiency?: PhysicalEfficiencyRow[];
  selectionMode?: string[];
  howToApply: string[];
  importantLinks: ImportantLinkItem[];
  faqs?: VacancyFaqItem[];
  blogMeta?: YojanaBlogMeta;
  tags?: string[];
}
