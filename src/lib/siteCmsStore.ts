import { siteConfig } from '../content/siteConfig';
import {
  credibilityData,
  ExecutiveStat,
  OfficialLicense,
  InstitutionalSeal,
  ProjectRecord,
  CongressReport,
  GalleryPhoto,
  TrustedClient,
} from '../content/credibility';
import { editorialMedia } from '../content/editorialMedia';
import {
  internationalServicesData,
  InternationalServiceItem,
} from '../content/internationalServices';
import { audiencesData } from '../content/audiences';
import { journeysData } from '../content/journeys';
import { experiencesData } from '../content/experiences';
import { insightsData } from '../content/insights';
import { faqData } from '../content/faq';
import { aboutData } from '../content/about';
import { opportunitiesData } from '../content/opportunities';
import { specializedProgramsData } from '../content/specializedPrograms';
import { targetMarketsData, TargetMarketsContent } from '../content/targetMarkets';
import { collaborationProcessData, CollaborationProcessContent } from '../content/collaborationProcess';
import { internationalNetworkData, InternationalNetworkContent } from '../content/internationalNetwork';
import {
  AudienceItem,
  JourneyItem,
  ExperienceStory,
  InsightArticle,
  FAQItem,
  OpportunityServiceItem,
  SpecializedProgramItem,
} from '../types';

export interface CmsVisibilityMeta {
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface CmsSubMenuItem extends CmsVisibilityMeta {
  id: string;
  label: string;
  href: string;
  desc?: string;
  description?: string;
  iconName?: string;
  isEnabled?: boolean;
}

export interface CmsMenuItem extends CmsVisibilityMeta {
  id: string;
  label: string;
  href: string;
  isEnabled?: boolean;
  order: number;
  children?: CmsSubMenuItem[];
  submenus?: CmsSubMenuItem[];
  isExternal?: boolean;
  badge?: string;
}

export interface CmsSectionCard extends CmsVisibilityMeta {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  iconName?: string;
  linkText?: string;
  linkUrl?: string;
  tag?: string;
  badge?: string;
  image?: string;
}

export interface CmsSection extends CmsVisibilityMeta {
  id: string;
  sectionKey?: string;
  title: string;
  subtitle?: string;
  content?: string;
  kicker?: string;
  buttonText?: string;
  buttonUrl?: string;
  isVisible?: boolean;
  order?: number;
  bgStyle?: 'white' | 'canvas' | 'navy' | 'surface';
  badge?: string;
  alignment?: 'justify' | 'right' | 'center';
  image?: string;
  cards?: CmsSectionCard[];
}

export interface CmsPageContent {
  slug: string;
  title?: string;
  pageTitle: string;
  metaDescription: string;
  heroVisible?: boolean;
  heroDeleted?: boolean;
  heroDeletedAt?: string;
  heroKicker?: string;
  heroKickerEn?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  heroImage?: string;
  heroAlt?: string;
  heroButtonPrimaryText?: string;
  heroButtonPrimaryUrl?: string;
  heroButtonSecondaryText?: string;
  heroButtonSecondaryUrl?: string;
  sections: CmsSection[];
}

export interface CmsFooterColumnLink extends CmsVisibilityMeta {
  id: string;
  label: string;
  href: string;
  badge?: string;
}

export interface CmsFooterColumn extends CmsVisibilityMeta {
  id: string;
  title: string;
  links: CmsFooterColumnLink[];
}

export interface CmsFooterConfig {
  aboutTitle: string;
  aboutText: string;
  signatureKicker?: string;
  signatureTitle?: string;
  signatureCtaText?: string;
  signatureCtaUrl?: string;
  sealsTitle?: string;
  showSeals?: boolean;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  workingHours: string;
  copyrightText: string;
  confidentialityNote: string;
  hidePrivacyLink?: boolean;
  hideTermsLink?: boolean;
  hideFaqLink?: boolean;
  columns: CmsFooterColumn[];
  contactInfo: {
    address: string;
    workingHours: string;
    email: string;
    phones?: string[];
  };
}

export interface CmsWidgetsConfig {
  eventsTicker: {
    isEnabled: boolean;
    isHidden?: boolean;
    isDeleted?: boolean;
    deletedAt?: string;
    label: string;
    archiveLinkLabel: string;
  };
  socialFloat: {
    isEnabled: boolean;
    telegramId: string;
    telegramText: string;
    whatsappNumber: string;
    whatsappText: string;
    instagramId: string;
    instagramText: string;
    phone1: string;
    phone2: string;
    buttonColor: string;
  };
  shareFloat: {
    isEnabled: boolean;
    shareTitlePrefix: string;
    shareSuccessMessage: string;
  };
  aiChatWidget: {
    isEnabled: boolean;
    botDisplayName: string;
    welcomeMessage: string;
    offlineNotice: string;
  };
  globalCtaButton: {
    text: string;
    url: string;
    subtext: string;
  };
}

export interface CmsSystemMessages {
  assessmentCompleteTitle: string;
  assessmentCompleteSubtitle: string;
  assessmentSuccessNotification: string;
  recommendationLeadText: string;
  recommendationBadgeText: string;
  trackingCodePrefix: string;
  dataSecurityNotice: string;
  formSubmitSuccessText: string;
  generalInquirySuccessText: string;
}

export type FormFieldType = 'text' | 'textarea' | 'phone' | 'email' | 'radio' | 'checkbox' | 'select';

export interface CmsFormField {
  id: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required: boolean;
  options?: string[];
  helpText?: string;
}

export interface CmsFormStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  fields: CmsFormField[];
}

export interface CmsCustomForm {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  isEnabled: boolean;
  steps: CmsFormStep[];
  successMessage: string;
  targetDepartment: string;
  createdAt: string;
  updatedAt: string;
}

export interface FormSubmissionRecord {
  id: string;
  formId: string;
  formTitle: string;
  formSlug?: string;
  trackingCode: string;
  submittedAt: string;
  answers: Record<string, string | string[]>;
  applicantName?: string;
  fullName?: string;
  applicantPhone?: string;
  phone?: string;
  status: 'new' | 'reviewed' | 'in_progress' | 'completed';
  assignedExpert?: string;
}

export interface CmsThemeColors {
  primaryNavy: string;
  darkNavy?: string;
  accentBlue: string;
  accentHoverBlue?: string;
  secondaryGreen: string;
  neutralCanvas: string;
  surfaceCard: string;
  borderSubtle: string;
}

export interface CmsThemeConfig {
  primaryNavy: string;
  darkNavy: string;
  accentBlue: string;
  accentHoverBlue: string;
  secondaryGreen: string;
  neutralCanvas: string;
  surfaceCard: string;
  borderSubtle?: string;
  colors: CmsThemeColors;
  buttonRadius: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  cardRadius: 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  cardShadow: 'none' | 'subtle' | 'soft' | 'elevated';
  cardElevation?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  cardHoverLift?: 'none' | 'subtle' | 'prominent';
  hoverLiftAnimation: boolean;
  textJustify: boolean;
}

export interface ExecutiveLeaderRecord extends CmsVisibilityMeta {
  id?: string;
  name: string;
  role: string;
  bio: string;
}

export interface EcosystemSubsidiaryRecord extends CmsVisibilityMeta {
  id?: string;
  title: string;
  authority: string;
  desc: string;
}

export interface CmsTrashedStringItem {
  id: string;
  group: 'ongoingPartnerships' | 'activeContracts' | 'negotiatingRegions';
  value: string;
  deletedAt: string;
}

export interface CmsCredibilityConfig {
  executiveStats: ExecutiveStat[];
  scientificEvents: CongressReport[];
  completedInternationalProjects: ProjectRecord[];
  completedNationalProjects: ProjectRecord[];
  ongoingPartnerships: string[];
  internationalCommitments: {
    activeContracts: string[];
    negotiatingRegions: string[];
  };
  trustedClients: TrustedClient[];
  officialLicenses: OfficialLicense[];
  institutionalSeals: InstitutionalSeal[];
  delegationGallery: GalleryPhoto[];
  executiveLeadership: ExecutiveLeaderRecord[];
  ecosystemSubsidiaries: EcosystemSubsidiaryRecord[];
  hiddenStrings?: string[];
  trashedStrings?: CmsTrashedStringItem[];
}

export interface CmsCeoMessageConfig extends CmsVisibilityMeta {
  kicker: string;
  kickerEn: string;
  headline: string;
  name: string;
  englishBadge: string;
  roleTitle: string;
  signatureName: string;
  signatureRole: string;
  image: string;
  paragraphs: string[];
  ctaText: string;
  ctaUrl: string;
}

export interface CmsProblemQuestion extends CmsVisibilityMeta {
  id: string;
  num: string;
  q: string;
  a: string;
}

export interface CmsApproachStep extends CmsVisibilityMeta {
  id: string;
  num: string;
  title: string;
  short: string;
  desc: string;
  details: string[];
  caption: string;
  image?: string;
}

export interface CmsWhyPillar extends CmsVisibilityMeta {
  id: string;
  num: string;
  title: string;
  desc: string;
  linkText: string;
  linkUrl: string;
}

export interface CmsOpportunityCard extends CmsVisibilityMeta {
  id: string;
  title: string;
  description: string;
  href: string;
  linkText: string;
}

export interface CmsExperienceNetworkColumn extends CmsVisibilityMeta {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface CmsHomeModulesConfig {
  positioningSection: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaUrl: string;
  };
  opportunityAreasHeader: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    cards: CmsOpportunityCard[];
  };
  experienceNetworkSection: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    columns: CmsExperienceNetworkColumn[];
    primaryLinkText: string;
    primaryLinkUrl: string;
    secondaryLinkText: string;
    secondaryLinkUrl: string;
  };
  programsHomeSection: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    description: string;
    ctaText: string;
    ctaUrl: string;
  };
  selectedExperiencesSection: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    ctaText: string;
    ctaUrl: string;
  };
  ceoHomeHidden?: boolean;
  audienceHeader: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
  };
  problemMeta: {
    kicker: string;
    kickerEn: string;
    ctaText: string;
    ctaUrl: string;
  };
  problemQuestions: CmsProblemQuestion[];
  approachMeta: {
    kicker: string;
    kickerEn: string;
    ctaPrompt: string;
    ctaText: string;
    ctaUrl: string;
  };
  approachSteps: CmsApproachStep[];
  journeyHeader: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    bottomLinkText: string;
  };
  intlServicesHeader: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
  };
  whyMahaam: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    pillars: CmsWhyPillar[];
  };
  credibilityOverview: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    licensesKicker: string;
    licensesTitle: string;
    licensesSubtitle: string;
    clientsKicker: string;
    clientsTitle: string;
    clientsSubtitle: string;
    eventsKicker: string;
    eventsTitle: string;
    eventsSubtitle: string;
  };
  leadMagnet: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    bullets: string[];
    buttonText: string;
    privacyNote: string;
  };
  homeFaq: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    linkText: string;
  };
  finalCta: CmsVisibilityMeta & {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    primaryBtnText: string;
    primaryBtnUrl: string;
    secondaryBtnText: string;
    secondaryBtnUrl: string;
    securityNote: string;
    image?: string;
  };
}

export interface CmsAboutPageContent {
  countersBarHidden?: boolean;
  origin: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    description: string;
  };
  ceoSectionVisibleOnAbout?: boolean;
  principlesSection: CmsVisibilityMeta & {
    kicker: string;
    h2: string;
    description: string;
    items: (CmsVisibilityMeta & { id: string; title: string; description: string })[];
  };
  trackRecord: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    subtitle: string;
    projects: (CmsVisibilityMeta & {
      id: string;
      title: string;
      stats: string;
      destinations: string;
      desc: string;
    })[];
  };
  portfolioVisibleOnAbout?: boolean;
  howMahaamWorks: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    subtitle: string;
    steps: (CmsVisibilityMeta & {
      id: string;
      number: string;
      title: string;
      description: string;
    })[];
  };
  trustAndCredibility: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: (CmsVisibilityMeta & {
      id: string;
      title: string;
      description: string;
    })[];
  };
  bottomCta: CmsVisibilityMeta & {
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface CmsContactPageContent {
  intentsSection: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    subtitle: string;
    items: (CmsVisibilityMeta & {
      id: string;
      badge: string;
      title: string;
      description: string;
      buttonText: string;
      subject: string;
      directToAssessment?: boolean;
    })[];
  };
  formSection: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    subtitle: string;
    securityNote: string;
  };
  afterStepsSection: CmsVisibilityMeta & {
    kicker: string;
    title: string;
    steps: (CmsVisibilityMeta & {
      id: string;
      num: string;
      title: string;
      description: string;
    })[];
  };
  directChannelsSection: CmsVisibilityMeta & {
    kicker: string;
    title: string;
  };
  faqsSection: CmsVisibilityMeta & {
    title: string;
    items: (CmsVisibilityMeta & {
      id: string;
      question: string;
      answer: string;
    })[];
  };
  bottomCta: CmsVisibilityMeta & {
    title: string;
    description: string;
    buttonText: string;
    buttonUrl: string;
  };
}

export interface CmsLegalDocConfig {
  clauses: (CmsVisibilityMeta & {
    id: string;
    title: string;
    body: string;
  })[];
}

export interface CmsLegalPagesConfig {
  privacy: CmsLegalDocConfig;
  terms: CmsLegalDocConfig;
}

export interface CmsDecisionEngineConfig {
  introVisible?: boolean;
  matrixVisible?: boolean;
  durationNote: string;
  introTitle: string;
  introDescription: string;
  introBullets: string[];
  startButtonText: string;
}

export interface FullCmsState {
  menus: CmsMenuItem[];
  pages: Record<string, CmsPageContent>;
  footer: CmsFooterConfig;
  widgets: CmsWidgetsConfig;
  systemMessages: CmsSystemMessages;
  forms: CmsCustomForm[];
  submissions: FormSubmissionRecord[];
  theme: CmsThemeConfig;
  credibility: CmsCredibilityConfig;
  ceoMessage: CmsCeoMessageConfig;
  internationalServices: InternationalServiceItem[];
  homeModules: CmsHomeModulesConfig;
  aboutPageContent: CmsAboutPageContent;
  contactPageContent: CmsContactPageContent;
  audiences: AudienceItem[];
  journeys: JourneyItem[];
  opportunities: OpportunityServiceItem[];
  specializedPrograms: SpecializedProgramItem[];
  targetMarketsContent: TargetMarketsContent;
  collaborationProcessContent: CollaborationProcessContent;
  internationalNetworkContent: InternationalNetworkContent;
  experiences: ExperienceStory[];
  insights: InsightArticle[];
  faqs: FAQItem[];
  legalPages: CmsLegalPagesConfig;
  decisionEngineConfig: CmsDecisionEngineConfig;
  lastUpdated: string;
  version: number;
}

export interface CmsTrashEntry {
  entryId: string;
  category: string;
  title: string;
  subtitle?: string;
  deletedAt: string;
}

const CMS_STORAGE_KEY = 'mahaam_cms_store_v1';
export const CMS_UPDATED_EVENT = 'mahaam_cms_updated';
export const CMS_THEME_EVENT = 'mahaam_theme_updated';

const DEFAULT_CEO_MESSAGE: CmsCeoMessageConfig = {
  kicker: 'پیام مدیرعامل',
  kickerEn: 'Leadership Perspective',
  headline: 'حلقه اتصال هدفمند و دوسویه میان توانمندی تخصصی کشور و فرصت‌های معتبر جهانی',
  name: 'مهندس فرشاد زمان‌پور',
  englishBadge: 'Managing Director',
  roleTitle: 'بنیان‌گذار و مدیرعامل گروه بین‌المللی مهام · دبیر انجمن صنفی مدیران فنی استان تهران',
  signatureName: 'فرشاد زمان‌پور',
  signatureRole: 'مدیرعامل گروه بین‌المللی مهام',
  image: '/mahaam-assets/ceo-farshad-zamanpour.jpg',
  paragraphs: [
    'توسعه روابط بین‌المللی پایدار، همواره زیربنای پیشرفت علمی و اقتصادی کشور در تمام عرصه‌ها بوده است. در جهان امروز، تعاملات سازنده تجاری و اقتصادی با بخش خصوصی سایر کشورها، جذب سرمایه‌گذاری‌های خارجی در پروژه‌های بزرگ، پیوند صمیمانه و حرفه‌ای میان جامعه متخصصان کشور با همتایان بین‌المللی و گسترش همکاری‌های دانشگاهی و طرح‌های علمی–تجاری چندجانبه، نه‌تنها مسیر رشد ملی را هموار می‌سازد، بلکه در تقویت مناسبات بین‌المللی و نزدیکی هرچه بیشتر ملت‌ها نقشی ماندگار ایفا می‌کند.',
    'گروه بین‌المللی مهام پس از بیش از ۲۵ سال سابقه همکاری مستمر با سازمان‌ها، نهادهای تخصصی، مراکز علمی و درمانی کشور، راهبرد خود را بر بهره‌برداری هدفمند از فرصت‌های علمی، صنعتی و تجاری در سطح بین‌الملل متمرکز ساخته است تا هم‌وطنان متخصص، مدیران و صاحبان صنایع بتوانند در کنار حضور شایسته در مجامع علمی، در نمایشگاه‌ها و رویدادهای اقتصادی مطرح جهان شرکت جویند، از صنایع پیشرفته و فناوری‌های روز بازدیدهای تخصصی انجام دهند و در دیدار مستقیم با همتایان خارجی خود، زمینه‌های گسترش همکاری‌های تجاری و سرمایه‌گذاری را رقم بزنند.',
    'گروه مهام به عنوان حلقه اتصال آگاهانه و قابل اتکا میان فضای داخلی کشور با فضای بین‌الملل، افتخار مشارکت در برنامه‌ریزی و اجرای ده‌ها مأموریت و طرح نام‌آور را در کارنامه خود دارد و با توکل به پروردگار متعال، گسترش دامنه این خدمات را در حوزه‌های تخصصی‌تر با جدیت دنبال می‌نماید. سربلندی، ارتقاء سطح دانش، فرهنگ و توانایی روزافزون اقتصادی تمام مردم ایران و میهن عزیزمان را از خداوند منان خواستارم.',
  ],
  ctaText: 'مشاهده کارنامه ۲۵+ ساله و ساختار هلدینگ',
  ctaUrl: '/about',
  isHidden: false,
  isDeleted: false,
};

const DEFAULT_HOME_MODULES: CmsHomeModulesConfig = {
  positioningSection: {
    kicker: 'توسعه فرصت‌های بین‌المللی',
    kickerEn: 'Global Positioning',
    title: 'توسعه فرصت‌ها در بازارهای بین‌المللی',
    subtitle:
      'گروه مهام به عنوان یک مجموعه بین‌المللی در حوزه توسعه کسب‌وکار، برنامه‌های تخصصی و ایجاد فرصت‌های اقتصادی، مسیرهای متنوعی را برای حضور، فعالیت و رشد در بازارهای منتخب فراهم می‌کند.',
    ctaText: 'آشنایی با گروه مهام',
    ctaUrl: '/about',
    isHidden: false,
    isDeleted: false,
  },
  opportunityAreasHeader: {
    kicker: 'حوزه‌های فرصت',
    kickerEn: 'Opportunity Areas',
    title: 'حوزه‌های توسعه فرصت در گروه مهام',
    subtitle:
      'چهار محور کلیدی برای توسعه کسب‌وکار، سرمایه‌گذاری، حضور بین‌المللی و شناخت میدانی بازارها.',
    isHidden: false,
    isDeleted: false,
    cards: [
      {
        id: 'oppcard-1',
        title: 'توسعه کسب‌وکار',
        description: 'توسعه بازار، ایجاد ارتباطات تجاری و گسترش فعالیت‌های اقتصادی در بازارهای جدید.',
        href: '/opportunities/business-development',
        linkText: 'مشاهده مسیر',
        isHidden: false,
        isDeleted: false,
      },
      {
        id: 'oppcard-2',
        title: 'سرمایه‌گذاری و مشارکت',
        description: 'شناسایی فرصت‌های اقتصادی، بررسی پروژه‌های منتخب و شکل‌دهی مشارکت‌های بین‌المللی.',
        href: '/opportunities/investment',
        linkText: 'مشاهده مسیر',
        isHidden: false,
        isDeleted: false,
      },
      {
        id: 'oppcard-3',
        title: 'اقامت و حضور بین‌المللی',
        description: 'اقامت قانونی، حضور بین‌المللی و استقرار فردی و خانوادگی برای توسعه فعالیت در بازارهای هدف.',
        href: '/opportunities/international-presence',
        linkText: 'بررسی شرایط',
        isHidden: false,
        isDeleted: false,
      },
      {
        id: 'oppcard-4',
        title: 'برنامه‌های تخصصی',
        description: 'طراحی و اجرای برنامه‌های تخصصی برای شناخت بازارها، صنایع و ایجاد ارتباطات حرفه‌ای.',
        href: '/programs',
        linkText: 'مشاهده برنامه‌ها',
        isHidden: false,
        isDeleted: false,
      },
    ],
  },
  experienceNetworkSection: {
    kicker: 'زیرساخت و اعتبار اجرایی',
    kickerEn: 'Experience & Network',
    title: 'تجربه و شبکه بین‌المللی',
    subtitle:
      'فعالیت در بازارهای بین‌المللی، نیازمند شناخت بازار، تجربه اجرایی و ارتباطات حرفه‌ای است.',
    isHidden: false,
    isDeleted: false,
    columns: [
      {
        id: 'expnet-1',
        num: '۰۱',
        title: 'شناخت بازارها',
        description: 'اروپا، ژاپن، کره جنوبی و بازارهای منتخب.',
        isHidden: false,
        isDeleted: false,
      },
      {
        id: 'expnet-2',
        num: '۰۲',
        title: 'شبکه ارتباطات',
        description: 'ارتباط با جوامع تخصصی، مجموعه‌ها و فعالان اقتصادی.',
        isHidden: false,
        isDeleted: false,
      },
      {
        id: 'expnet-3',
        num: '۰۳',
        title: 'برنامه‌های اجرایی',
        description: 'طراحی و اجرای برنامه‌های تخصصی و تجاری.',
        isHidden: false,
        isDeleted: false,
      },
    ],
    primaryLinkText: 'مشاهده شبکه بین‌المللی',
    primaryLinkUrl: '/network',
    secondaryLinkText: 'مشاهده تجربه‌ها',
    secondaryLinkUrl: '/experiences',
  },
  programsHomeSection: {
    kicker: 'حوزه‌های تخصصی',
    kickerEn: 'Specialized Programs',
    title: 'برنامه‌های تخصصی بین‌المللی',
    subtitle: 'طراحی‌شده برای شناخت بازارها، صنایع و ایجاد ارتباطات تخصصی',
    description:
      'گروه مهام برنامه‌های تخصصی را در حوزه‌های پزشکی و سلامت، حقوق و خدمات حرفه‌ای، مدیریت و صنعت و رویدادهای تجاری و نمایشگاهی طراحی و اجرا می‌کند.',
    ctaText: 'مشاهده برنامه‌های تخصصی',
    ctaUrl: '/programs',
    isHidden: false,
    isDeleted: false,
  },
  selectedExperiencesSection: {
    kicker: 'تجربه‌های منتخب',
    kickerEn: 'Selected Experiences',
    title: 'برخی تجربه‌های حوزه بین‌الملل',
    subtitle:
      'بخشی از تجربه‌ها و برنامه‌های طراحی و اجراشده توسط گروه مهام در حوزه‌های تخصصی و اقتصادی.',
    ctaText: 'مشاهده همه تجربه‌ها',
    ctaUrl: '/experiences',
    isHidden: false,
    isDeleted: false,
  },
  ceoHomeHidden: true,
  audienceHeader: {
    kicker: 'گروه‌های مخاطب',
    kickerEn: 'Audience Architecture',
    title: 'فرصت‌ها متناسب با حوزه فعالیت شما',
    subtitle:
      'گروه مهام مسیرها و برنامه‌های خود را متناسب با جایگاه حرفه‌ای و اهداف اقتصادی هر گروه از متخصصان، مدیران و سرمایه‌گذاران تنظیم می‌کند.',
    isHidden: false,
    isDeleted: false,
  },
  problemMeta: {
    kicker: 'مسئله بنیادین تصمیم',
    kickerEn: 'Clarity First',
    ctaText: 'مطالعه نگرش و فلسفه گروه مهام',
    ctaUrl: '/about',
  },
  problemQuestions: [
    {
      id: 'pq-1',
      num: '۰۱',
      q: 'کدام فرصت با شرایط من هماهنگ‌تر است؟',
      a: 'تطبیق واقعی سوابق حرفه‌ای، ظرفیت مالی و اهداف شما با فرصت‌های معتبر در بازارهای منتخب بین‌المللی.',
    },
    {
      id: 'pq-2',
      num: '۰۲',
      q: 'از کجا باید شروع کنم؟',
      a: 'تفکیک گام‌های فوری از مراحل بلندمدت و جلوگیری از اقدامات موازی، پرهزینه و سردرگم‌کننده.',
    },
    {
      id: 'pq-3',
      num: '۰۳',
      q: 'چه چیزهایی را باید قبل از تصمیم بدانم؟',
      a: 'شناخت ساختار بازار، الزامات حقوقی و واقعیت‌های حرفه‌ای و اقتصادی پیش از هر تعهد قطعی.',
    },
    {
      id: 'pq-4',
      num: '۰۴',
      q: 'چگونه می‌توانم ریسک تصمیم را کاهش دهم؟',
      a: 'طراحی سناریوهای مرحله‌بندی‌شده و تجربه میدانی محیط مقصد در کنار شبکه تخصصی مهام.',
    },
  ],
  approachMeta: {
    kicker: 'متدولوژی ۴ مرحله‌ای',
    kickerEn: 'Mahaam Method',
    ctaPrompt: 'آماده‌اید بررسی شرایط خود را از گام اول آغاز کنید؟',
    ctaText: 'درخواست جلسه تخصصی',
    ctaUrl: '/contact#contact-form-section',
  },
  approachSteps: [
    {
      id: 'ap-1',
      num: '۰۱',
      title: 'شناخت (Discovery)',
      short: 'بررسی شرایط و اولویت‌ها',
      desc: 'ابتدا شرایط، اهداف و اولویت‌های شما بررسی می‌شود تا زمینه اصلی و ظرفیت‌های واقعی کاملاً شفاف شود.',
      details: [
        'بررسی سوابق حرفه‌ای، مدیریتی یا کسب‌وکار',
        'شناخت اولویت‌ها و محدودیت‌های زمانی',
        'تعریف افق انتظارات و شاخص‌های موفقیت مدنظر شما',
      ],
      caption: 'گام اول · شفاف‌سازی ظرفیت‌های فردی و سازمانی پیش از هر پیشنهاد',
      image: editorialMedia.approachAtrium.src,
    },
    {
      id: 'ap-2',
      num: '۰۲',
      title: 'تحلیل (Analysis)',
      short: 'طراحی مسیر مناسب',
      desc: 'گزینه‌های قابل بررسی و الزامات هر مسیر ارزیابی می‌شوند تا چارچوب متناسب با شرایط شما طراحی گردد.',
      details: [
        'تطبیق با ساختارهای بازار و نظام‌های حرفه‌ای مقصد',
        'بررسی ظرفیت توسعه و ارتباطات اقتصادی',
        'تنظیم چارچوب شفاف مقایسه مسیرها',
      ],
      caption: 'گام دوم · انتخاب گزینه‌های هم‌راستا با ظرفیت واقعی مجموعه',
      image: editorialMedia.approachAtrium.src,
    },
    {
      id: 'ap-3',
      num: '۰۳',
      title: 'تجربه (Experience)',
      short: 'شناخت میدانی و ارتباطات',
      desc: 'از طریق برنامه‌های تخصصی و ارتباط با مجموعه‌های مرتبط، فضا و جامعه حرفه‌ای مقصد را از نزدیک لمس می‌کنید.',
      details: [
        'بازدید میدانی از مراکز درمانی، نهادهای حقوقی یا مجموعه‌های صنعتی',
        'دیدار مستقیم با مدیران، متخصصان و شرکای اجرایی در مقصد',
        'راستی‌آزمایی فرصت‌های واقعی همکاری و توسعه',
      ],
      caption: 'گام سوم · حضور میدانی در محیط‌های واقعی پیش از تصمیم نهایی',
      image: editorialMedia.approachAtrium.src,
    },
    {
      id: 'ap-4',
      num: '۰۴',
      title: 'توسعه (Development)',
      short: 'همکاری و گسترش مسیر',
      desc: 'با در دست داشتن اطلاعات مستند و ارتباطات شکل‌گرفته، مسیر همکاری برای توسعه فرصت‌ها ادامه پیدا می‌کند.',
      details: [
        'تدوین نقشه راه اجرایی گام‌به‌گام',
        'هماهنگی اقدامات اجرایی و ارتباطی',
        'پشتیبانی مستمر برای توسعه همکاری‌های بلندمدت',
      ],
      caption: 'گام چهارم · تبدیل شناخت و ارتباطات به توسعه پایدار',
      image: editorialMedia.approachAtrium.src,
    },
  ],
  journeyHeader: {
    kicker: 'مسیرهای راهبردی ۴ گانه',
    kickerEn: 'Journey Pathway',
    title: 'مسیر شما از کجا شروع می‌شود؟',
    subtitle:
      'در یکی از ۴ مسیر ساختاریافته از کشف اولیه تا استقرار و رشد بین‌المللی گام بردارید.',
    bottomLinkText: 'مشاهده نقشه جامع و مقایسه تفصیلی همه مسیرها',
    isHidden: true,
    isDeleted: false,
  },
  intlServicesHeader: {
    kicker: 'خدمات تخصصی حوزه بین‌الملل',
    kickerEn: 'Global Business & Delegations',
    title: '۴ محور تخصصی دیگر برای توسعه تجارت، سرمایه‌گذاری و حضور جهانی',
    subtitle:
      'گروه بین‌المللی مهام در چهار حوزه اجرایی زیر در کنار مدیران، سرمایه‌گذاران و صاحبان صنایع کشور حضور دارد.',
    primaryCtaText: 'بررسی جامع خدمات حوزه بین‌الملل گروه مهام',
    secondaryCtaText: 'درخواست جلسه تخصصی',
    isHidden: true,
    isDeleted: false,
  },
  whyMahaam: {
    kicker: 'ارزش پیشنهادی مهام',
    kickerEn: 'Why Mahaam',
    title: 'چرا گروه مهام؟',
    subtitle: 'تجربه بین‌المللی، شبکه ارتباطی واقعی و رویکرد توسعه‌محور برای ایجاد فرصت‌های پایدار.',
    isHidden: false,
    isDeleted: false,
    pillars: [
      {
        id: 'why-1',
        num: '۰۱',
        title: 'تجربه بین‌المللی',
        desc: 'شناخت بازارها، رویدادها و ساختارهای حرفه‌ای در اروپا، ژاپن، کره جنوبی و بازارهای منتخب.',
        linkText: 'مشاهده تجربه‌های حوزه بین‌الملل',
        linkUrl: '/experiences',
      },
      {
        id: 'why-2',
        num: '۰۲',
        title: 'شبکه ارتباطی',
        desc: 'ارتباط با متخصصان، جوامع حرفه‌ای، مجموعه‌ها و فعالان اقتصادی در بازارهای منتخب.',
        linkText: 'مشاهده شبکه بین‌المللی مهام',
        linkUrl: '/network',
      },
      {
        id: 'why-3',
        num: '۰۳',
        title: 'رویکرد توسعه‌محور',
        desc: 'تمرکز بر ایجاد فرصت‌های واقعی، طراحی متناسب با شرایط هر پرونده و شکل‌گیری همکاری‌های پایدار.',
        linkText: 'آشنایی با رویکرد گروه مهام',
        linkUrl: '/about',
      },
    ],
  },
  credibilityOverview: {
    kicker: 'کارنامه مستند و پشتوانه حاکمیتی',
    kickerEn: 'Verified Track Record',
    title: 'اعتماد بیش از ۸۱ سازمان، مجوزهای حاکمیتی و بیش از ۲۵ سال سابقه اجرایی',
    subtitle:
      'اعتبار گروه بین‌المللی مهام بر پایه اسناد واقعی، معرفی‌نامه‌های رسمی وزارتخانه‌ها و نهادهای بازرگانی کشور و اجرای ده‌ها پروژه بین‌المللی بنا شده است.',
    licensesKicker: 'اسناد قابل مشاهده و راستی‌آزمایی',
    licensesTitle: 'مجوزها، پروانه‌ها و نامه‌های تأییدیه سازمان‌های رسمی',
    licensesSubtitle:
      'بخشی از مجوزهای اعزام هیأت‌های تجاری، معرفی‌نامه‌های دیپلماتیک و تفاهم‌نامه‌های همکاری گروه بین‌المللی مهام.',
    clientsKicker: 'شبکه مراکز و سازمان‌های طرف قرارداد',
    clientsTitle: 'سازمان‌ها، کلینیک‌ها و برندهایی که به گروه بین‌المللی مهام اعتماد کرده‌اند',
    clientsSubtitle:
      'مجموعه‌ای از بیمارستان‌ها، کلینیک‌های تخصصی پزشکی، شرکت‌های پیشرو و مجموعه‌های صنعتی همکار.',
    eventsKicker: 'حضور مستند در رویدادهای علمی',
    eventsTitle: 'حمایت مادی و معنوی از کنگره‌های بین‌المللی پزشکی و سوابق اعزام جهانی',
    eventsSubtitle:
      'در کنار سوابق ۹ دوره اعزام هیأت‌های حقوقی به لاهه و هیأت‌های تجاری نمایشگاه‌های ژاپن، آلمان و فرانسه.',
    isHidden: true,
    isDeleted: false,
  },
  leadMagnet: {
    kicker: 'راهنمای جامع کارشناسی',
    kickerEn: 'Executive Brief',
    title: 'راهنمای انتخاب مسیر مناسب',
    subtitle:
      'یک راهنمای مدون برای کمک به شما جهت تشخیص اینکه بر اساس حوزه فعالیت، سرمایه و اهداف‌تان، از کدام مسیر بررسی را آغاز کنید.',
    bullets: [
      'بررسی مقایسه‌ای مسیرهای بین‌المللی گروه مهام',
      'شاخص‌های سنجش آمادگی فردی و سازمانی',
      'چارچوب راستی‌آزمایی و شناخت بازار هدف',
    ],
    buttonText: 'دریافت راهنمای انتخاب مسیر',
    privacyNote: 'اطلاعات شما کاملاً محرمانه بوده و تنها برای ارسال راهنما استفاده می‌شود.',
    isHidden: true,
    isDeleted: false,
  },
  homeFaq: {
    kicker: 'پاسخ به پرسش‌های متداول',
    kickerEn: 'FAQ',
    title: 'آنچه معمولاً از گروه مهام می‌پرسند',
    linkText: 'مشاهده همه پرسش‌ها و پاسخ‌های تفصیلی',
    isHidden: true,
    isDeleted: false,
  },
  finalCta: {
    kicker: 'شروع گفت‌وگو',
    kickerEn: 'Next Step',
    title: 'فرصت‌های بین‌المللی خود را بررسی کنید',
    subtitle:
      'بررسی فرصت‌ها با یک گفت‌وگوی تخصصی درباره شرایط، اهداف و ظرفیت‌های شما آغاز می‌شود.',
    primaryBtnText: 'درخواست جلسه تخصصی',
    primaryBtnUrl: '/contact#contact-form-section',
    secondaryBtnText: 'بررسی فرصت‌ها',
    secondaryBtnUrl: '/opportunities',
    securityNote: 'تمام درخواست‌ها و اطلاعات در چارچوب محرمانگی بررسی می‌شوند.',
    image: editorialMedia.ctaLounge.src,
    isHidden: false,
    isDeleted: false,
  },
};

const DEFAULT_ABOUT_CONTENT: CmsAboutPageContent = {
  countersBarHidden: false,
  seoSectionVisible: true,
  origin: {
    kicker: 'ریشه شکل‌گیری',
    title: aboutData.origin.title,
    description: aboutData.origin.description,
    isHidden: false,
    isDeleted: false,
  },
  ceoSectionVisibleOnAbout: true,
  principlesSection: {
    kicker: 'نگاه گروه مهام',
    h2: aboutData.principlesSection.h2,
    description: aboutData.principlesSection.description,
    isHidden: false,
    isDeleted: false,
    items: aboutData.principlesSection.items.map((item, i) => ({
      id: `prin-${i + 1}`,
      ...item,
    })),
  },
  trackRecord: {
    kicker: 'محورهای شاخص بین‌الملل',
    title: aboutData.trackRecord.title,
    subtitle: aboutData.trackRecord.subtitle,
    isHidden: false,
    isDeleted: false,
    projects: aboutData.trackRecord.projects.map((p, i) => ({
      id: `tr-${i + 1}`,
      ...p,
    })),
  },
  portfolioVisibleOnAbout: true,
  howMahaamWorks: {
    kicker: 'فرآیند عملیاتی',
    title: aboutData.howMahaamWorks.title,
    subtitle: aboutData.howMahaamWorks.subtitle,
    isHidden: false,
    isDeleted: false,
    steps: aboutData.howMahaamWorks.steps.map((s, i) => ({
      id: `hmw-${i + 1}`,
      ...s,
    })),
  },
  trustAndCredibility: {
    kicker: 'تعهد به اخلاق حرفه‌ای',
    title: aboutData.trustAndCredibility.title,
    subtitle: aboutData.trustAndCredibility.subtitle,
    isHidden: false,
    isDeleted: false,
    pillars: aboutData.trustAndCredibility.pillars.map((p, i) => ({
      id: `tac-${i + 1}`,
      ...p,
    })),
  },
  bottomCta: {
    title: 'فرصت‌های همکاری با گروه مهام را بررسی کنید',
    description:
      'شروع گفت‌وگو با یک بررسی تخصصی درباره اهداف، حوزه فعالیت و مسیرهای متناسب آغاز می‌شود.',
    buttonText: 'درخواست جلسه تخصصی',
    buttonUrl: '/contact#contact-form-section',
    isHidden: false,
    isDeleted: false,
  },
} as CmsAboutPageContent & { seoSectionVisible?: boolean };

const DEFAULT_CONTACT_CONTENT: CmsContactPageContent = {
  intentsSection: {
    kicker: 'انتخاب موضوع',
    title: 'در چه زمینه‌ای قصد بررسی فرصت‌ها را دارید؟',
    subtitle:
      'برای اینکه گفت‌وگوی شما با کارشناس مرتبط تنظیم شود، موضوع اصلی را انتخاب کنید:',
    isHidden: false,
    isDeleted: false,
    items: [
      {
        id: 'ci-1',
        badge: 'توسعه کسب‌وکار',
        title: 'توسعه کسب‌وکار',
        description: 'توسعه بازار، ایجاد ارتباطات تجاری و گسترش فعالیت‌های اقتصادی در بازارهای منتخب.',
        buttonText: 'انتخاب و ثبت درخواست',
        subject: 'توسعه کسب‌وکار',
      },
      {
        id: 'ci-2',
        badge: 'سرمایه‌گذاری',
        title: 'سرمایه‌گذاری و مشارکت اقتصادی',
        description: 'بررسی فرصت‌های اقتصادی، پروژه‌های منتخب و مدل‌های مشارکت بین‌المللی.',
        buttonText: 'انتخاب و ثبت درخواست',
        subject: 'سرمایه‌گذاری و مشارکت اقتصادی',
      },
      {
        id: 'ci-3',
        badge: 'فعالیت حرفه‌ای',
        title: 'فعالیت حرفه‌ای بین‌المللی',
        description: 'برنامه‌ریزی حضور، آشنایی با ساختارهای تخصصی و مسیرهای فعالیت در بازارهای هدف.',
        buttonText: 'انتخاب و ثبت درخواست',
        subject: 'فعالیت حرفه‌ای بین‌المللی',
      },
      {
        id: 'ci-4',
        badge: 'برنامه‌های تخصصی',
        title: 'برنامه‌های تخصصی',
        description: 'اطلاعات و هماهنگی برنامه‌های سلامت، حقوقی، مدیریتی، صنعتی و نمایشگاهی.',
        buttonText: 'انتخاب و ثبت درخواست',
        subject: 'برنامه‌های تخصصی',
      },
      {
        id: 'ci-5',
        badge: 'ارزیابی هوشمند',
        title: 'ارزیابی هوشمند مسیر (Decision Engine)',
        description: 'پاسخ به ۵ پرسش ساختارمند برای تطبیق شرایط فردی و سازمانی با مسیرهای مهام.',
        buttonText: 'شروع ارزیابی اولیه',
        subject: 'ارزیابی مسیر',
        directToAssessment: true,
        isHidden: true,
      },
    ],
  },
  formSection: {
    kicker: 'درخواست جلسه تخصصی',
    title: 'شروع گفت‌وگو با گروه مهام',
    subtitle: 'لطفاً اطلاعات اولیه خود را وارد کنید تا جهت بررسی شرایط و هماهنگی جلسه با شما تماس گرفته شود.',
    securityNote:
      'کلیه اطلاعات ارسالی در چارچوب حریم خصوصی و محرمانگی گروه بین‌المللی مهام محافظت می‌گردد.',
    isHidden: false,
    isDeleted: false,
  },
  afterStepsSection: {
    kicker: 'فرآیند بررسی درخواست',
    title: 'پس از ارسال درخواست چه اتفاقی می‌افتد؟',
    isHidden: false,
    isDeleted: false,
    steps: [
      {
        id: 'cas-1',
        num: '۰۱',
        title: 'دریافت درخواست',
        description:
          'اطلاعات شما در سامانه دبیرخانه کارشناسی گروه مهام ثبت شده و کد پیگیری اختصاصی صادر می‌گردد.',
      },
      {
        id: 'cas-2',
        num: '۰۲',
        title: 'بررسی شرایط و اهداف',
        description:
          'موضوع و حوزه فعالیت شما توسط تیم مرتبط بررسی می‌شود تا زمینه‌های متناسب همکاری مشخص گردد.',
      },
      {
        id: 'cas-3',
        num: '۰۳',
        title: 'هماهنگی جلسه یا ارتباط',
        description: 'برای تنظیم جلسه تخصصی و بررسی دقیق‌تر فرصت‌های پیش رو با شما ارتباط برقرار می‌شود.',
      },
    ],
  },
  directChannelsSection: {
    kicker: 'اطلاعات تماس مستقیم',
    title: 'راه‌های ارتباطی رسمی گروه مهام',
    isHidden: false,
    isDeleted: false,
  },
  faqsSection: {
    title: 'پرسش‌های رایج پیش از ارتباط',
    isHidden: false,
    isDeleted: false,
    items: [
      {
        id: 'cfaq-1',
        question: 'آیا ثبت درخواست به معنی شروع همکاری یا تعهد مالی است؟',
        answer: 'خیر. ثبت درخواست صرفاً نقطه شروع بررسی اولیه کارشناسی و هماهنگی جلسه گفت‌وگو است.',
      },
      {
        id: 'cfaq-2',
        question: 'در فرم اولیه چه اطلاعاتی نیاز است؟',
        answer: 'در گام نخست تنها اطلاعات پایه شامل نام، حوزه فعالیت، موضوع مورد نظر و راه ارتباطی دریافت می‌شود تا بررسی سریع و کم‌اصطکاک آغاز گردد.',
      },
      {
        id: 'cfaq-3',
        question: 'آیا برای سازمان‌ها فرآیند اختصاصی وجود دارد؟',
        answer: 'بله؛ درخواست‌های سازمانی، شرکت‌ها و پروژه‌های مشترک مستقیماً توسط تیم توسعه راهبردی گروه مهام بررسی می‌شوند.',
      },
    ],
  },
  bottomCta: {
    title: 'شروع مسیر، با یک گفت‌وگوی تخصصی',
    description:
      'فرصت‌های بین‌المللی متناسب با حوزه فعالیت و ظرفیت‌های شما، با یک گفت‌وگوی دقیق قابل بررسی هستند.',
    buttonText: 'درخواست جلسه تخصصی',
    buttonUrl: '/contact#contact-form-section',
    isHidden: false,
    isDeleted: false,
  },
};

const DEFAULT_LEGAL_PAGES: CmsLegalPagesConfig = {
  privacy: {
    clauses: [
      {
        id: 'priv-1',
        title: '۱. تعهد بنیادین به محرمانگی (Confidentiality)',
        body: 'گروه بین‌المللی مهام حفاظت از اطلاعات، مدارک شغلی، سوابق بالینی، اسناد شرکتی و اهداف تجاری مراجعان را بالاترین اصل اخلاقی و حرفه‌ای خود می‌داند. تمامی اطلاعات ثبت‌شده در پرسش‌نامه‌های ارزیابی و فرم‌های ارتباطی در سرورهای امن رمزنگاری‌شده نگهداری می‌شوند.',
      },
      {
        id: 'priv-2',
        title: '۲. عدم واگذاری به اشخاص ثالث',
        body: 'گروه مهام هیچ‌گونه اطلاعات شخصی یا تجاری مراجعان را تحت هیچ شرایطی برای مقاصد تبلیغاتی، بازاریابی بیرونی یا مؤسسات مهاجرتی متفرقه افشا نکرده و به اشتراک نمی‌گذارد. هرگونه دسترسی به داده‌ها صرفاً توسط تیم کارشناسی بررسی اولیه و تحت موافقت‌نامه عدم افشا (NDA) صورت می‌پذیرد.',
      },
      {
        id: 'priv-3',
        title: '۳. حق دسترسی و اصلاح اطلاعات',
        body: 'کاربران در هر زمان می‌توانند با ارسال ایمیل به privacy@mahaam.ir درخواست حذف کامل اطلاعات یا به‌روزرسانی سوابق ارسالی خود را ارائه نمایند.',
      },
    ],
  },
  terms: {
    clauses: [
      {
        id: 'term-1',
        title: '۱. ماهیت خدمات مشاوره‌ای و تصمیم‌گیری',
        body: 'وب‌سایت و ابزارهای گروه بین‌المللی مهام از جمله «موتور تصمیم‌گیری» پلتفرم ارزیابی، تحلیل گزینه‌ها و تسهیل تصمیم‌گیری هستند. تکمیل پرسش‌نامه‌ها یا ارسال فرم به منزله آغاز قرارداد تجاری یا تعهد حقوقی دوجانبه نبوده و صرفاً برای بررسی کارشناسی اولیه است.',
      },
      {
        id: 'term-2',
        title: '۲. عدم صدور ادعاها و نتایج تضمینی',
        body: 'طبق منشور سازمانی گروه بین‌المللی مهام، کلیه تحلیل‌ها، برآوردها و پیشنهادات بر مبنای قوانین و نظام‌های حاکم بر بازارهای مقصد تنظیم می‌شوند. تصمیم‌گیری نهایی همواره بر عهده مخاطب بوده و قوانین مراجع دولتی و رگولاتوری کشورهای مقصد در اولویت قرار دارد.',
      },
      {
        id: 'term-3',
        title: '۳. حقوق مالکیت معنوی',
        body: 'کلیه محتویات، ماتریس‌های تصمیم، نشان تجاری و چارچوب‌های طبقه‌بندی ارائه شده در این پایگاه مشمول حمایت‌های قانونی مالکیت معنوی گروه بین‌المللی مهام بوده و هرگونه بازنشر تجاری بدون اجازه مکتوب ممنوع است.',
      },
    ],
  },
};

const DEFAULT_DECISION_ENGINE: CmsDecisionEngineConfig = {
  introVisible: true,
  matrixVisible: true,
  durationNote: 'مدت زمان تکمیل: حدود ۳ الی ۴ دقیقه',
  introTitle: 'ابتدا شرایط خود را بشناسید، سپس مسیر مناسب را بررسی کنید.',
  introDescription:
    'هر فرد یا سازمان شرایط کاملاً متفاوتی دارد. برای اینکه بتوانیم سناریوهای قابل بررسی را بهتر مشخص کنیم، ۵ پرسش ساختارمند درباره وضعیت، تخصص، هدف و اولویت‌های شما مطرح می‌شود و در گام بعد، خواسته‌ها و مشخصات ارتباطی شما برای کارشناسان ثبت خواهد شد.',
  introBullets: [
    'بررسی ساختاریافته در ۵ محور تخصصی و یک مرحله تکمیلی',
    'تطبیق هوشمند با سفرها و تجارب موفق گروه مهام در اروپا',
    'امکان ثبت رسمی پرونده و ارسال جهت بررسی اختصاصی توسط کارشناسان ارشد',
  ],
  startButtonText: 'شروع ارزیابی شرایط من',
};

const DEFAULT_PAGES: Record<string, CmsPageContent> = {
  home: {
    slug: 'home',
    title: 'صفحه اصلی',
    pageTitle: 'صفحه اصلی',
    metaDescription:
      'گروه بین‌المللی مهام؛ توسعه فرصت‌های بین‌المللی برای متخصصان، مدیران، صاحبان کسب‌وکار و سرمایه‌گذاران.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'توسعه کسب‌وکار، برنامه‌های تخصصی و فرصت‌های اقتصادی',
    heroKickerEn: 'Mahaam International Group',
    heroTitle: 'فرصت‌های بین‌المللی برای توسعه فعالیت، کسب‌وکار و سرمایه‌گذاری',
    heroSubtitle:
      'گروه مهام با تجربه بین‌المللی و شبکه ارتباطی خود، زمینه توسعه کسب‌وکار، فعالیت حرفه‌ای و فرصت‌های اقتصادی در بازارهای منتخب را فراهم می‌کند.',
    heroImage: editorialMedia.heroPavilion.src,
    heroAlt: editorialMedia.heroPavilion.alt,
    heroButtonPrimaryText: 'درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    heroButtonSecondaryText: 'بررسی فرصت‌ها',
    heroButtonSecondaryUrl: '/opportunities',
    sections: [
      {
        id: 'sec-home-problem',
        sectionKey: 'problem_solution',
        title: 'مسئله‌ای که گروه مهام حل می‌کند',
        subtitle:
          'در بسیاری از تصمیم‌های مهم، مشکل اصلی کمبود اطلاعات نیست؛ بلکه نداشتن یک تصویر روشن از گزینه‌ها و شرایط است.',
        content:
          'انبوه تبلیغات مهاجرتی، قوانین متغیر بین‌المللی و توصیه‌های تجربی دیگران معمولاً موجب سردرگمی می‌شود. گروه مهام کمک می‌کند این پرسش‌ها ساختارمند و با آرامش بررسی شوند.',
        isVisible: false,
        isHidden: true,
        isDeleted: false,
        order: 1,
        bgStyle: 'surface',
        alignment: 'justify',
      },
      {
        id: 'sec-home-audiences',
        sectionKey: 'audiences_preview',
        title: 'فرصت‌ها متناسب با حوزه فعالیت شما',
        subtitle:
          'گروه مهام مسیرها و برنامه‌های خود را متناسب با جایگاه حرفه‌ای و اهداف اقتصادی هر گروه تنظیم می‌کند.',
        isVisible: true,
        isHidden: false,
        isDeleted: false,
        order: 2,
        bgStyle: 'canvas',
        alignment: 'justify',
      },
      {
        id: 'sec-home-approach',
        sectionKey: 'four_steps',
        title: 'رویکرد گروه مهام؛ چهار گام تا تصمیم آگاهانه',
        subtitle:
          'تفاوت رویکرد گروه مهام در این است که هرگز پیش از شناخت و تحلیل عمیق، نسخه‌ای صادر نمی‌شود.',
        isVisible: false,
        isHidden: true,
        isDeleted: false,
        order: 3,
        bgStyle: 'navy',
        alignment: 'justify',
      },
    ],
  },
  opportunities: {
    slug: 'opportunities',
    title: 'فرصت‌های بین‌المللی',
    pageTitle: 'فرصت‌های بین‌المللی برای توسعه فعالیت، کسب‌وکار و سرمایه‌گذاری',
    metaDescription:
      'توسعه کسب‌وکار بین‌المللی، سرمایه‌گذاری و مشارکت اقتصادی، ارتباطات تجاری و حرفه‌ای و اقامت و حضور بین‌المللی.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'فرصت‌های بین‌المللی',
    heroKickerEn: 'International Opportunities',
    heroTitle: 'فرصت‌های بین‌المللی برای توسعه فعالیت، کسب‌وکار و سرمایه‌گذاری',
    heroSubtitle:
      'گروه مهام با تکیه بر تجربه بین‌المللی، شبکه ارتباطی و شناخت بازارهای مختلف، زمینه توسعه و ایجاد فرصت‌های جدید برای متخصصان، مدیران، صاحبان کسب‌وکار و سرمایه‌گذاران را فراهم می‌کند.',
    heroImage: editorialMedia.heroPavilion.src,
    heroAlt: editorialMedia.heroPavilion.alt,
    heroButtonPrimaryText: 'درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    heroButtonSecondaryText: 'بررسی فرصت‌ها',
    heroButtonSecondaryUrl: '/opportunities#opportunities-grid',
    sections: [],
  },
  programs: {
    slug: 'programs',
    title: 'حوزه‌های تخصصی و برنامه‌ها',
    pageTitle: 'برنامه‌های تخصصی بین‌المللی گروه مهام',
    metaDescription:
      'برنامه‌های تخصصی پزشکی و سلامت، حقوقی، مدیریتی و صنعتی و حضور هدفمند در نمایشگاه‌ها و رویدادهای بین‌المللی.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'حوزه‌های تخصصی',
    heroKickerEn: 'Specialized Programs',
    heroTitle: 'شناخت بازارها، ایجاد ارتباطات و توسعه فرصت‌های بین‌المللی',
    heroSubtitle:
      'گروه مهام برنامه‌های تخصصی بین‌المللی را برای متخصصان، مدیران و فعالان اقتصادی طراحی و اجرا می‌کند تا زمینه شناخت محیط، ارتباط با مجموعه‌های مرتبط و بررسی فرصت‌های جدید فراهم شود.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    heroButtonPrimaryText: 'مشاهده برنامه‌های تخصصی',
    heroButtonPrimaryUrl: '/programs#programs-grid',
    heroButtonSecondaryText: 'درخواست اطلاعات برنامه‌ها',
    heroButtonSecondaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  network: {
    slug: 'network',
    title: 'شبکه بین‌المللی مهام',
    pageTitle: 'ارتباطات بین‌المللی برای ایجاد فرصت‌های جدید',
    metaDescription:
      'شبکه بین‌المللی گروه مهام؛ ارتباط با جوامع تخصصی، شرکت‌ها، مراکز آموزشی و شرکای اجرایی در بازارهای منتخب.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'شبکه بین‌المللی مهام',
    heroKickerEn: 'International Network',
    heroTitle: 'ارتباطات بین‌المللی برای ایجاد فرصت‌های جدید',
    heroSubtitle:
      'گروه مهام با توسعه ارتباطات حرفه‌ای و همکاری با مجموعه‌های تخصصی در بازارهای مختلف، زمینه شناخت فرصت‌ها و شکل‌گیری همکاری‌های بین‌المللی را فراهم می‌کند.',
    heroImage: editorialMedia.proofColonnade.src,
    heroAlt: editorialMedia.proofColonnade.alt,
    heroButtonPrimaryText: 'توسعه ارتباطات',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  'target-markets': {
    slug: 'target-markets',
    title: 'بازارهای هدف',
    pageTitle: 'شناخت بازارهای بین‌المللی برای توسعه فرصت‌ها',
    metaDescription: 'بررسی فرصت‌های توسعه کسب‌وکار و فعالیت حرفه‌ای در اروپا، ژاپن، کره جنوبی و بازارهای منتخب.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'بازارهای هدف',
    heroKickerEn: 'Target Markets',
    heroTitle: 'شناخت بازارهای بین‌المللی برای توسعه فرصت‌ها',
    heroSubtitle:
      'گروه مهام با شناخت بازارهای مختلف و ایجاد ارتباطات بین‌المللی، زمینه بررسی فرصت‌های توسعه کسب‌وکار، فعالیت حرفه‌ای و سرمایه‌گذاری را در کشورهای منتخب فراهم می‌کند.',
    heroImage: editorialMedia.heroPavilion.src,
    heroAlt: editorialMedia.heroPavilion.alt,
    heroButtonPrimaryText: 'درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  'collaboration-process': {
    slug: 'collaboration-process',
    title: 'فرآیند همکاری',
    pageTitle: 'از شناخت فرصت تا توسعه مسیر همکاری با مهام',
    metaDescription: 'فرآیند چهارمرحله‌ای همکاری با گروه مهام از شناخت شرایط و اهداف تا توسعه همکاری.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'فرآیند همکاری',
    heroKickerEn: 'Collaboration Process',
    heroTitle: 'از شناخت فرصت تا توسعه مسیر',
    heroSubtitle:
      'هر مسیر بین‌المللی با شناخت دقیق شرایط آغاز می‌شود. گروه مهام با بررسی اهداف، ظرفیت‌ها و فرصت‌های موجود، زمینه طراحی و توسعه مسیرهای مناسب را فراهم می‌کند.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    heroButtonPrimaryText: 'شروع گفت‌وگو',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  about: {
    slug: 'about',
    title: 'درباره گروه مهام',
    pageTitle: 'درباره گروه مهام',
    metaDescription:
      'آشنایی با گروه بین‌المللی مهام؛ تجربه، شبکه و شناخت بازار در توسعه فرصت‌های بین‌المللی با بیش از ۲۵ سال سابقه.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'درباره گروه مهام',
    heroKickerEn: 'About Mahaam',
    heroTitle: aboutData.hero.h1,
    heroSubtitle: aboutData.hero.subheadline,
    heroDescription: aboutData.hero.description,
    heroImage: editorialMedia.proofColonnade.src,
    heroAlt: editorialMedia.proofColonnade.alt,
    heroButtonPrimaryText: aboutData.hero.ctaPrimary,
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    heroButtonSecondaryText: aboutData.hero.ctaSecondary,
    heroButtonSecondaryUrl: '/about#collaboration-process',
    sections: [],
  },
  'international-services': {
    slug: 'international-services',
    title: 'خدمات بین‌الملل',
    pageTitle: 'خدمات تخصصی حوزه بین‌الملل',
    metaDescription:
      'سرمایه‌گذاری و خرید بیزینس بین‌المللی، حضور در نمایشگاه‌های مطرح دنیا، بازدید حرفه‌ای از صنایع پیشرفته و نشست‌های تجاری B2B.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'خدمات تخصصی تجارت، سرمایه‌گذاری و اعزام هیأت',
    heroKickerEn: 'International Services',
    heroTitle: 'توسعه کسب‌وکار فرامرزی، حضور در اکسپوها و نشست‌های تجاری بین‌المللی',
    heroSubtitle:
      'گروه بین‌المللی مهام با اتکا به بیش از ۲۵ سال سابقه اجرایی، چهار خدمت کلیدی را برای مدیران، سرمایه‌گذاران و متخصصان کشور راهبری می‌نماید.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    sections: [],
  },
  audiences: {
    slug: 'audiences',
    title: 'گروه‌های مخاطب',
    pageTitle: 'فرصت‌ها متناسب با حوزه فعالیت شما',
    metaDescription:
      'مسیرها و برنامه‌های تخصصی گروه مهام برای پزشکان و متخصصان سلامت، وکلا، مدیران و صاحبان کسب‌وکار و سرمایه‌گذاران.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'مخاطبان گروه مهام',
    heroKickerEn: 'Target Audiences',
    heroTitle: 'فرصت‌ها متناسب با حوزه فعالیت شما',
    heroSubtitle:
      'گروه مهام مسیرها و برنامه‌های خود را متناسب با جایگاه حرفه‌ای و اهداف اقتصادی هر گروه از متخصصان، مدیران، صاحبان کسب‌وکار و سرمایه‌گذاران طراحی می‌کند.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    heroButtonPrimaryText: 'درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  journeys: {
    slug: 'journeys',
    title: 'مسیرهای ۴گانه',
    pageTitle: 'مسیرهای بین‌المللی و چارچوب‌های اقدام',
    metaDescription:
      '۴ مسیر هدایت‌شده برای ورود قانونمند و ساختاریافته به سیستم‌های بین‌المللی سلامت، رهبری، حقوق و مشارکت تجاری.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'نقشه جامع تصمیم‌گیری',
    heroKickerEn: 'Journey Architecture',
    heroTitle: 'مسیرهای ۴ گانه گروه بین‌المللی مهام',
    heroSubtitle:
      'ما به جای ارائه منویی نامنسجم از خدمات پراکنده، شما را در یک پیوستار ساختاریافته از کشف تا رشد قرار می‌دهیم.',
    heroImage: editorialMedia.proofColonnade.src,
    heroAlt: editorialMedia.proofColonnade.alt,
    sections: [],
  },
  'decision-engine': {
    slug: 'decision-engine',
    title: 'ارزیابی مسیر',
    pageTitle: 'ارزیابی مسیر و تطبیق شایستگی هوشمند',
    metaDescription:
      'ابزار سنجش شایستگی و تطبیق اختصاصی برای انتخاب بهینه‌ترین مسیر فرامرزی و ثبت پرونده برای کارشناسان.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'ارزیابی شایستگی و تطبیق شرایط',
    heroKickerEn: 'Mahaam Decision Engine',
    heroTitle: 'تصمیم‌های مهم، با شناخت بهتر شروع می‌شوند.',
    heroSubtitle:
      'وقتی چند مسیر مختلف پیش روی شما قرار دارد، انتخاب درست زمانی اتفاق می‌افتد که شرایط، اولویت‌ها و خواسته اصلی شما شفاف شود.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    sections: [],
  },
  experiences: {
    slug: 'experiences',
    title: 'تجربه‌ها',
    pageTitle: 'برخی تجربه‌های حوزه بین‌الملل',
    metaDescription:
      'نگاهی به بخشی از تجربه‌ها، برنامه‌ها و همکاری‌های طراحی و اجراشده توسط گروه مهام در حوزه‌های پزشکی، حقوقی، مدیریتی و تجاری.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'تجربه و شبکه مهام',
    heroKickerEn: 'International Experiences',
    heroTitle: 'برخی تجربه‌های حوزه بین‌الملل',
    heroSubtitle:
      'نگاهی به بخشی از تجربه‌ها، برنامه‌ها و همکاری‌های گروه مهام در حوزه‌های پزشکی و سلامت، حقوقی، مدیریتی، صنعتی و تجاری.',
    heroImage: editorialMedia.heroPavilion.src,
    heroAlt: editorialMedia.heroPavilion.alt,
    heroButtonPrimaryText: 'درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  insights: {
    slug: 'insights',
    title: 'بینش‌ها',
    pageTitle: 'بینش‌ها و تحلیل‌های راهبردی',
    metaDescription:
      'مجموعه تحلیل‌ها و یادداشت‌های تخصصی گروه بین‌المللی مهام در حوزه تصمیم‌گیری، سیستم‌های سلامت و توسعه فرامرزی.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'اتاق فکر و تحلیل راهبردی',
    heroKickerEn: 'Mahaam Insights',
    heroTitle: 'بینش‌ها، تحلیل‌ها و جایگاه فکری',
    heroSubtitle:
      'مجموعه یادداشت‌های تحلیلی پیرامون الگوهای تصمیم‌گیری، سیستم‌های سلامت، بازارهای بین‌المللی و قواعد پایداری حضور فرامرزی.',
    heroImage: editorialMedia.ctaLounge.src,
    heroAlt: editorialMedia.ctaLounge.alt,
    sections: [],
  },
  contact: {
    slug: 'contact',
    title: 'ارتباط با مهام',
    pageTitle: 'شروع گفت‌وگو با گروه مهام',
    metaDescription:
      'اگر به دنبال بررسی فرصت‌های بین‌المللی، توسعه کسب‌وکار، سرمایه‌گذاری یا شرکت در برنامه‌های تخصصی هستید، با گروه مهام ارتباط برقرار کنید.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'ارتباط با مهام',
    heroKickerEn: 'Contact Mahaam',
    heroTitle: 'شروع گفت‌وگو با گروه مهام',
    heroSubtitle:
      'اگر به دنبال بررسی فرصت‌های بین‌المللی، توسعه کسب‌وکار، سرمایه‌گذاری یا شرکت در برنامه‌های تخصصی هستید، می‌توانید از طریق فرم زیر درخواست خود را ثبت کنید.',
    heroImage: editorialMedia.ctaLounge.src,
    heroAlt: editorialMedia.ctaLounge.alt,
    heroButtonPrimaryText: 'ثبت درخواست جلسه تخصصی',
    heroButtonPrimaryUrl: '/contact#contact-form-section',
    sections: [],
  },
  faq: {
    slug: 'faq',
    title: 'پرسش‌های متداول',
    pageTitle: 'آنچه معمولاً از گروه مهام می‌پرسند | گروه بین‌المللی مهام',
    metaDescription:
      'پاسخ به پرسش‌های رایج درباره فعالیت‌های گروه بین‌المللی مهام، بازارهای هدف، اقامت قانونی و فرآیند همکاری.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'پرسش‌های متداول',
    heroKickerEn: 'Frequently Asked Questions',
    heroTitle: 'آنچه معمولاً از گروه مهام می‌پرسند',
    heroSubtitle:
      'پاسخ‌های شفاف به پرسش‌های رایج درباره توسعه کسب‌وکار، بازارهای هدف، اقامت قانونی و نحوه همکاری با گروه مهام.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    sections: [],
  },
  privacy: {
    slug: 'privacy',
    title: 'حریم خصوصی',
    pageTitle: 'بیانیه حریم خصوصی و محرمانگی اطلاعات',
    metaDescription: 'اصول حاکم بر مدیریت داده‌ها، مشاوره‌ها و ارتباطات در گروه بین‌المللی مهام.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'اسناد حقوقی و انطباق سازمانی',
    heroKickerEn: 'Privacy Policy',
    heroTitle: 'بیانیه حریم خصوصی و محرمانگی اطلاعات',
    heroSubtitle: 'اصول حاکم بر مدیریت داده‌ها، مشاوره‌ها و ارتباطات در گروه بین‌المللی مهام.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    sections: [],
  },
  terms: {
    slug: 'terms',
    title: 'شرایط و قوانین',
    pageTitle: 'شرایط، مقررات و تعهدات متقابل',
    metaDescription: 'چارچوب حقوقی و تعهدات متقابل بهره‌برداری از خدمات و ابزارهای گروه بین‌المللی مهام.',
    heroVisible: true,
    heroDeleted: false,
    heroKicker: 'اسناد حقوقی و انطباق سازمانی',
    heroKickerEn: 'Terms & Compliance',
    heroTitle: 'شرایط، مقررات و تعهدات متقابل',
    heroSubtitle: 'اصول حاکم بر مدیریت داده‌ها، مشاوره‌ها و ارتباطات در گروه بین‌المللی مهام.',
    heroImage: editorialMedia.approachAtrium.src,
    heroAlt: editorialMedia.approachAtrium.alt,
    sections: [],
  },
};

// Default initial state based on verified brand assets and site structure
export const DEFAULT_CMS_STATE: FullCmsState = {
  version: 5,
  lastUpdated: new Date().toISOString(),
  theme: {
    primaryNavy: '#0C2340',
    darkNavy: '#081525',
    accentBlue: '#3658B6',
    accentHoverBlue: '#2B4696',
    secondaryGreen: '#6DA616',
    neutralCanvas: '#F8F6F1',
    surfaceCard: '#FFFFFF',
    borderSubtle: '#BAC3CE',
    colors: {
      primaryNavy: '#0C2340',
      darkNavy: '#081525',
      accentBlue: '#3658B6',
      accentHoverBlue: '#2B4696',
      secondaryGreen: '#6DA616',
      neutralCanvas: '#F8F6F1',
      surfaceCard: '#FFFFFF',
      borderSubtle: '#BAC3CE',
    },
    buttonRadius: 'xl',
    cardRadius: '2xl',
    cardShadow: 'soft',
    cardElevation: 'md',
    cardHoverLift: 'subtle',
    hoverLiftAnimation: true,
    textJustify: true,
  },
  menus: [
    {
      id: 'm-opportunities',
      label: 'فرصت‌های بین‌المللی',
      href: '/opportunities',
      isEnabled: true,
      order: 1,
      children: [
        {
          id: 'sub-opp-bd',
          label: 'توسعه کسب‌وکار بین‌المللی',
          href: '/opportunities/business-development',
          desc: 'توسعه بازار، ایجاد ارتباطات تجاری و ورود به بازارهای جدید',
          isEnabled: true,
        },
        {
          id: 'sub-opp-setup',
          label: 'راه‌اندازی و توسعه کسب‌وکار',
          href: '/opportunities/business-setup',
          desc: 'ایجاد شرایط برای راه‌اندازی و توسعه فعالیت اقتصادی در بازارهای هدف',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-opp-inv',
          label: 'سرمایه‌گذاری و مشارکت اقتصادی',
          href: '/opportunities/investment',
          desc: 'فرصت‌های اقتصادی، پروژه‌های منتخب و مدل‌های مشارکت',
          isEnabled: true,
        },
        {
          id: 'sub-opp-rel',
          label: 'ارتباطات تجاری و حرفه‌ای',
          href: '/opportunities/business-relations',
          desc: 'شبکه‌سازی، ایجاد ارتباط و توسعه همکاری بین‌المللی',
          isEnabled: true,
        },
        {
          id: 'sub-opp-pres',
          label: 'اقامت و حضور بین‌المللی',
          href: '/opportunities/international-presence',
          desc: 'اقامت قانونی، حضور بین‌المللی و استقرار فردی و خانوادگی در بازارهای هدف',
          isEnabled: true,
        },
      ],
    },
    {
      id: 'm-programs',
      label: 'حوزه‌های تخصصی',
      href: '/programs',
      isEnabled: true,
      order: 2,
      children: [
        {
          id: 'sub-prog-hc',
          label: 'پزشکی و سلامت',
          href: '/programs/healthcare',
          desc: 'برنامه‌های تخصصی پزشکی و ارتباطات حوزه سلامت',
          isEnabled: true,
        },
        {
          id: 'sub-prog-lg',
          label: 'حقوق و خدمات حرفه‌ای',
          href: '/programs/legal',
          desc: 'شناخت ساختارهای حقوقی و ارتباطات تخصصی',
          isEnabled: true,
        },
        {
          id: 'sub-prog-mi',
          label: 'مدیریت و صنعت',
          href: '/programs/management-industry',
          desc: 'شناخت صنایع، برنامه‌های مدیریتی و ارتباطات اقتصادی',
          isEnabled: true,
        },
        {
          id: 'sub-prog-be',
          label: 'تجارت و نمایشگاه‌ها',
          href: '/programs/business-exhibitions',
          desc: 'رویدادهای تخصصی، شناخت بازار و ارتباطات تجاری',
          isEnabled: true,
        },
      ],
    },
    {
      id: 'm-audiences',
      label: 'مخاطبان',
      href: '/audiences',
      isEnabled: true,
      order: 3,
      children: [
        {
          id: 'sub-health',
          label: 'پزشکان و متخصصان سلامت',
          href: '/audiences/health',
          desc: 'توسعه فرصت‌های حرفه‌ای و اقتصادی حوزه سلامت',
          isEnabled: true,
        },
        {
          id: 'sub-law',
          label: 'وکلا و متخصصان حقوقی',
          href: '/audiences/law',
          desc: 'توسعه ارتباطات و فعالیت‌های بین‌المللی حقوقی',
          isEnabled: true,
        },
        {
          id: 'sub-mgmt',
          label: 'مدیران و صاحبان کسب‌وکار',
          href: '/audiences/management',
          desc: 'توسعه بازار، ارتباطات تجاری و فرصت‌های کسب‌وکار',
          isEnabled: true,
        },
        {
          id: 'sub-investors',
          label: 'سرمایه‌گذاران و کارآفرینان',
          href: '/audiences/investors',
          desc: 'بررسی فرصت‌های اقتصادی و مشارکت بین‌المللی',
          isEnabled: true,
        },
        {
          id: 'sub-biz',
          label: 'صاحبان کسب‌وکار (آرشیو)',
          href: '/audiences/business',
          desc: 'برای کارآفرینان و توسعه بازار',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-spec',
          label: 'متخصصان و پژوهشگران (آرشیو)',
          href: '/audiences/specialists',
          desc: 'برای مهندسان، پژوهشگران و اساتید',
          isEnabled: true,
          isHidden: true,
        },
      ],
    },
    {
      id: 'm-experience-network',
      label: 'تجربه و شبکه مهام',
      href: '/experiences',
      isEnabled: true,
      order: 4,
      children: [
        {
          id: 'sub-exp-intl',
          label: 'برخی تجربه‌های حوزه بین‌الملل',
          href: '/experiences',
          desc: 'برنامه‌های اجراشده، حوزه‌های تجربه و نمونه مسیرها',
          isEnabled: true,
        },
        {
          id: 'sub-network',
          label: 'شبکه بین‌المللی',
          href: '/network',
          desc: 'ارتباطات، شرکای اجرایی و دسترسی به ظرفیت‌ها',
          isEnabled: true,
        },
      ],
    },
    {
      id: 'm-about',
      label: 'درباره مهام',
      href: '/about',
      isEnabled: true,
      order: 5,
      children: [
        {
          id: 'sub-about-intro',
          label: 'معرفی گروه مهام',
          href: '/about#origin',
          desc: 'هویت، تجربه و زیرساخت فعالیت بین‌المللی',
          isEnabled: true,
        },
        {
          id: 'sub-about-approach',
          label: 'رویکرد فعالیت',
          href: '/about#how-it-works',
          desc: 'اصول شناخت، طراحی و توسعه مسیرهای همکاری',
          isEnabled: true,
        },
        {
          id: 'sub-about-collab',
          label: 'همکاری با مهام',
          href: '/about#collaboration-process',
          desc: 'فرآیند چهارمرحله‌ای همکاری و بررسی فرصت‌ها',
          isEnabled: true,
        },
        {
          id: 'sub-about-events',
          label: 'حضور مستند در رویدادهای علمی',
          href: '/about#scientific-events',
          desc: 'کنگره‌های پزشکی و علمی حمایت‌شده',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-about-projects',
          label: 'برخی از پروژه‌های انجام‌شده',
          href: '/about#projects-archive',
          desc: '۲۸ پروژه بین‌المللی و ملی و تفاهم‌نامه‌ها',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-about-clients',
          label: 'شبکه مراکز و سازمان‌های طرف قرارداد',
          href: '/about#trusted-clients',
          desc: '۸۱ کلینیک، بیمارستان و برند همکار',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-about-licenses',
          label: 'مجوزها و تأییدیه‌ها',
          href: '/about#official-licenses',
          desc: 'اسناد رسمی وزارتخانه‌ها و نهادهای حاکمیتی',
          isEnabled: true,
          isHidden: true,
        },
        {
          id: 'sub-about-gallery',
          label: 'گزارش تصویری مأموریت‌های بین‌المللی',
          href: '/about#delegation-gallery',
          desc: 'تصاویر هیأت‌های اعزامی به اروپا و نهادهای جهانی',
          isEnabled: true,
          isHidden: true,
        },
      ],
    },
    { id: 'm-contact', label: 'ارتباط با مهام', href: '/contact', isEnabled: true, order: 6 },
    // Legacy top menus kept hidden & restorable via Admin CMS
    { id: 'm-home', label: 'خانه', href: '/', isEnabled: true, isHidden: true, order: 7 },
    { id: 'm-target-markets', label: 'بازارهای هدف', href: '/target-markets', isEnabled: true, isHidden: true, order: 8 },
    { id: 'm-collaboration-process', label: 'فرآیند همکاری', href: '/collaboration-process', isEnabled: true, isHidden: true, order: 9 },
    {
      id: 'm-journeys',
      label: 'مسیرها',
      href: '/journeys',
      isEnabled: true,
      isHidden: true,
      order: 10,
      children: [
        { id: 'sub-disc', label: 'کشف فرصت‌ها', href: '/journeys/discovery', desc: 'شناخت گزینه‌ها و تحلیل شرایط', isEnabled: true },
        { id: 'sub-exp', label: 'تجربه‌های بین‌المللی', href: '/journeys/experience', desc: 'شناخت میدانی محیط‌ها و مجموعه‌ها', isEnabled: true },
        { id: 'sub-dev', label: 'استقرار و توسعه', href: '/journeys/development', desc: 'زیرساخت‌های شروع فعالیت', isEnabled: true },
        { id: 'sub-growth', label: 'رشد و همکاری بلندمدت', href: '/journeys/growth', desc: 'توسعه ارتباطات و پروژه‌های مشترک', isEnabled: true },
      ],
    },
    { id: 'm-decision', label: 'ارزیابی مسیر', href: '/decision-engine', isEnabled: true, isHidden: true, order: 11 },
    { id: 'm-insights', label: 'بینش‌ها', href: '/insights', isEnabled: true, isHidden: true, order: 12 },
    {
      id: 'm-intl-services',
      label: 'خدمات بین‌الملل',
      href: '/international-services',
      isEnabled: true,
      isHidden: true,
      order: 13,
      children: [
        { id: 'sub-intl-invest', label: 'سرمایه‌گذاری و خرید بیزینس بین‌المللی', href: '/international-services#international-investment', desc: 'تملک و توسعه کسب‌وکار در اقتصادهای امن و پیشرفته', isEnabled: true },
        { id: 'sub-intl-expo', label: 'حضور در نمایشگاه‌ها و اکسپوهای تخصصی', href: '/international-services#international-exhibitions', desc: 'برپایی غرفه و اعزام هیأت‌های تجاری به رویدادهای جهان', isEnabled: true },
        { id: 'sub-intl-visits', label: 'بازدید از مراکز تخصصی و صنایع پیشرفته', href: '/international-services#specialized-visits', desc: 'بازدید مدیریتی، علمی و فناوری در کشورهای پیشتاز', isEnabled: true },
        { id: 'sub-intl-b2b', label: 'نشست‌های B2B و قراردادهای بین‌المللی', href: '/international-services#b2b-contracts', desc: 'هماهنگی ملاقات‌های ویژه و مشاوره عقد قرارداد', isEnabled: true },
      ],
    },
  ],
  footer: {
    aboutTitle: 'گروه بین‌المللی مهام',
    aboutText:
      'گروه مهام با بیش از ۲۵ سال تجربه بین‌المللی و شبکه ارتباطی خود، زمینه توسعه کسب‌وکار، فعالیت حرفه‌ای و فرصت‌های اقتصادی در بازارهای منتخب را برای متخصصان، مدیران، صاحبان کسب‌وکار و سرمایه‌گذاران فراهم می‌کند.',
    signatureKicker: 'شروع گفت‌وگو با گروه مهام',
    signatureTitle: 'فرصت‌های بین‌المللی خود را بررسی کنید',
    signatureCtaText: 'درخواست جلسه تخصصی',
    signatureCtaUrl: '/contact#contact-form-section',
    sealsTitle: 'مجوزها و نمادهای رسمی ثبت و نظارت',
    showSeals: true,
    phone1: '021-22663001',
    phone2: '021-22663002',
    email: 'info@mahaam.ir',
    address: 'تهران، خیابان جردن (نلسون ماندلا)، خیابان سلطانی (سایه)، پلاک ۸۲، طبقه چهارم',
    workingHours: 'شنبه تا چهارشنبه ۹:۳۰ الی ۱۷:۳۰',
    copyrightText: 'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به گروه بین‌المللی مهام است.',
    confidentialityNote:
      'تمامی داده‌ها و اطلاعات مراجعین در چارچوب محرمانگی و استانداردهای حقوقی محافظت می‌گردد.',
    hidePrivacyLink: true,
    hideTermsLink: true,
    hideFaqLink: false,
    contactInfo: {
      address: 'تهران، خیابان جردن (نلسون ماندلا)، خیابان سلطانی (سایه)، پلاک ۸۲، طبقه چهارم',
      workingHours: 'شنبه تا چهارشنبه ۹:۳۰ الی ۱۷:۳۰',
      email: 'info@mahaam.ir',
      phones: ['021-22663001', '021-22663002'],
    },
    columns: [
      {
        id: 'col-opportunities',
        title: 'فرصت‌های بین‌المللی',
        links: [
          { id: 'fl-opp-1', label: 'توسعه کسب‌وکار بین‌المللی', href: '/opportunities/business-development' },
          { id: 'fl-opp-2', label: 'سرمایه‌گذاری و مشارکت اقتصادی', href: '/opportunities/investment' },
          { id: 'fl-opp-4', label: 'ارتباطات تجاری و حرفه‌ای', href: '/opportunities/business-relations' },
          { id: 'fl-opp-3', label: 'اقامت و حضور بین‌المللی', href: '/opportunities/international-presence' },
          { id: 'fl-opp-5', label: 'راه‌اندازی کسب‌وکار', href: '/opportunities/business-setup', isHidden: true },
        ],
      },
      {
        id: 'col-programs',
        title: 'حوزه‌های تخصصی',
        links: [
          { id: 'fl-prog-1', label: 'پزشکی و سلامت', href: '/programs/healthcare' },
          { id: 'fl-prog-2', label: 'حقوق و خدمات حرفه‌ای', href: '/programs/legal' },
          { id: 'fl-prog-3', label: 'مدیریت و صنعت', href: '/programs/management-industry' },
          { id: 'fl-prog-4', label: 'تجارت و نمایشگاه‌ها', href: '/programs/business-exhibitions' },
        ],
      },
      {
        id: 'col-audiences',
        title: 'مخاطبان',
        links: [
          { id: 'fl-1', label: 'پزشکان و متخصصان سلامت', href: '/audiences/health' },
          { id: 'fl-2', label: 'وکلا و متخصصان حقوقی', href: '/audiences/law' },
          { id: 'fl-3', label: 'مدیران و صاحبان کسب‌وکار', href: '/audiences/management' },
          { id: 'fl-4', label: 'سرمایه‌گذاران و کارآفرینان', href: '/audiences/investors' },
        ],
      },
      {
        id: 'col-about',
        title: 'تجربه، شبکه و مهام',
        links: [
          { id: 'fl-ab-1', label: 'درباره مهام', href: '/about' },
          { id: 'fl-ab-2', label: 'برخی تجربه‌های حوزه بین‌الملل', href: '/experiences' },
          { id: 'fl-ab-3', label: 'شبکه بین‌المللی', href: '/network' },
          { id: 'fl-ab-4', label: 'ارتباط با مهام', href: '/contact' },
        ],
      },
      {
        id: 'col-journeys',
        title: 'مسیرها و خدمات بین‌الملل (آرشیو)',
        isHidden: true,
        links: [
          { id: 'fl-6', label: 'کشف فرصت‌ها و تحلیل اولیه', href: '/journeys/discovery' },
          { id: 'fl-7', label: 'تجربه میدانی و شناخت محیطی', href: '/journeys/experience' },
          { id: 'fl-8', label: 'استقرار حقوقی و زیرساخت', href: '/journeys/development' },
          { id: 'fl-9', label: 'رشد و همکاری بین‌المللی', href: '/journeys/growth' },
          { id: 'fl-9b', label: 'خدمات تخصصی کسب‌وکار و نمایشگاه‌ها', href: '/international-services' },
        ],
      },
      {
        id: 'col-resources',
        title: 'دسترسی و منابع (آرشیو)',
        isHidden: true,
        links: [
          { id: 'fl-10', label: 'موتور ارزیابی و تصمیم‌گیری', href: '/decision-engine' },
          { id: 'fl-11', label: 'روایت تجربه‌های واقعی', href: '/experiences' },
          { id: 'fl-12', label: 'بینش‌ها و مقالات تحلیلی', href: '/insights' },
          { id: 'fl-13', label: 'پرسش‌های متداول (FAQ)', href: '/faq' },
          { id: 'fl-14', label: 'خط مشی محرمانگی و حریم خصوصی', href: '/privacy', isHidden: true },
        ],
      },
    ],
  },
  widgets: {
    eventsTicker: {
      isEnabled: true,
      isHidden: false,
      isDeleted: false,
      label: 'رویدادهای گروه مهام',
      archiveLinkLabel: 'آرشیو رویدادها',
    },
    socialFloat: {
      isEnabled: true,
      telegramId: 'MahaamGroup',
      telegramText: 'با سلام و احترام، جهت دریافت راهنمایی و بررسی شرایط با گروه بین‌المللی مهام ارتباط برقرار می‌نمایم.',
      whatsappNumber: '021-22663001',
      whatsappText: 'با سلام و احترام، جهت دریافت راهنمایی و بررسی شرایط با گروه بین‌المللی مهام ارتباط برقرار می‌نمایم.',
      instagramId: 'Mahaam.Group',
      instagramText: 'با سلام و احترام، جهت دریافت راهنمایی و بررسی شرایط با گروه بین‌المللی مهام ارتباط برقرار می‌نمایم.',
      phone1: '021-22663001',
      phone2: '021-22663002',
      buttonColor: '#6DA616',
    },
    shareFloat: {
      isEnabled: true,
      shareTitlePrefix: 'گروه بین‌المللی مهام | مطالعه این صفحه:',
      shareSuccessMessage: 'لینک این بخش با موفقیت در کلیپ‌بورد کپی شد.',
    },
    aiChatWidget: {
      isEnabled: true,
      botDisplayName: 'دستیار هوشمند گروه مهام',
      welcomeMessage:
        'درود بر شما. من دستیار هوشمند گروه بین‌المللی مهام هستم. آماده‌ام به پرسش‌های شما درباره مسیرها و شرایط پاسخ دهم.',
      offlineNotice:
        'در حال حاضر کارشناسان گروه مهام آنلاین نیستند. لطفاً پیامتون رو ثبت کنید و شماره‌تون رو وارد نمایید. کارشناسان گروه مهام در اولین فرصت به پیام شما پاسخ خواهند داد.',
    },
    globalCtaButton: {
      text: 'درخواست جلسه تخصصی',
      url: '/contact#contact-form-section',
      subtext: 'گفت‌وگو درباره فرصت‌های پیش روی شما',
    },
  },
  systemMessages: {
    assessmentCompleteTitle: 'ثبت نهایی و تخصیص کارشناس ارشد',
    assessmentCompleteSubtitle: 'اطلاعات پرونده با موفقیت در سامانه ثبت و به کارشناس ارشد ارجاع گردید.',
    assessmentSuccessNotification:
      'پاسخ‌های تشخیصی به همراه خواسته اصلی شما جهت ممیزی اولیه به کارشناس دپارتمان تخصصی گروه مهام ارسال شد.',
    recommendationLeadText: 'هم‌راستا با شرایط شما مطالعه این صفحه می‌تواند مفید باشد:',
    recommendationBadgeText: 'مسیر پیشنهادی متناظر با شرایط شما',
    trackingCodePrefix: 'MHM',
    dataSecurityNotice:
      'کلیه اطلاعات ثبت‌شده با رعایت پروتکل‌های محرمانگی و ضوابط حاکمیتی گروه مهام ارزیابی می‌گردد.',
    formSubmitSuccessText: 'درخواست شما با موفقیت ثبت شد و کد پیگیری صادر گردید.',
    generalInquirySuccessText: 'پیام شما به دبیرخانه دپارتمان ارتباطات گروه مهام ارسال شد.',
  },
  pages: DEFAULT_PAGES,
  forms: [
    {
      id: 'form-assessment-standard',
      slug: 'decision-engine',
      title: 'ارزیابی ساختارمند مسیر و تطبیق شرایط',
      description: 'فرم جامع ۵ محوری برای تحلیل شایستگی و شناسایی سناریوهای بهینه بین‌المللی.',
      category: 'ارزیابی عمومی',
      isEnabled: true,
      targetDepartment: 'دپارتمان ممیزی و ارزیابی شایستگی',
      successMessage: 'اطلاعات با موفقیت ثبت شد و به کارشناس ارشد ارجاع گردید.',
      createdAt: '۱۴۰۳/۰۱/۰۱',
      updatedAt: '۱۴۰۳/۰۸/۰۱',
      steps: [
        {
          id: 'step-1',
          stepNumber: 1,
          title: 'گروه مخاطب و هویت حرفه‌ای',
          description: 'لطفاً مشخص کنید در کدام جامعه تخصصی فعالیت دارید:',
          fields: [
            {
              id: 'q-audience-role',
              label: 'حوزه فعالیت اصلی شما کدام است؟',
              type: 'radio',
              required: true,
              options: [
                'پزشک، دندان‌پزشک یا کادر درمان',
                'وکیل، مشاور حقوقی یا داور تجاری',
                'مدیر ارشد، مدیرعامل یا تصمیم‌گیرنده سازمان',
                'صاحب کسب‌وکار، تولیدکننده یا کارآفرین',
                'متخصص فنی، مهندس، دانشمند داده یا پژوهشگر',
              ],
            },
          ],
        },
        {
          id: 'step-2',
          stepNumber: 2,
          title: 'هدف و اولویت اصلی شما',
          description: 'بزرگ‌ترین انگیزه‌ای که برای بررسی گزینه‌های بین‌المللی دارید چیست؟',
          fields: [
            {
              id: 'q-primary-goal',
              label: 'اولویت نخست شما در این مقطع زمانی:',
              type: 'radio',
              required: true,
              options: [
                'توسعه بالینی، فلوشیپ یا معادل‌سازی مدرک',
                'حضور بین‌المللی با حفظ مطب، دفتر یا پایگاه در ایران',
                'تأسیس شعبه، صادرات، ثبت شرکت و رفع موانع بانکی',
                'استقرار، جابجایی خانوادگی و آرامش درازمدت',
                'شناخت میدانی گزینه‌ها بدون تعهد عجولانه',
              ],
            },
          ],
        },
        {
          id: 'step-3',
          stepNumber: 3,
          title: 'افق زمانی و آمادگی اقدام',
          description: 'برنامه‌ریزی شما برای اقدام در چه بازه زمانی است؟',
          fields: [
            {
              id: 'q-timeline',
              label: 'بازه زمانی مدنظر:',
              type: 'radio',
              required: true,
              options: [
                'فوری و در کمتر از ۳ ماه آینده',
                'میان‌مدت (بین ۳ تا ۱۲ ماه آینده)',
                'بلندمدت و مرحله‌ای (بیش از یک سال)',
                'صرفاً در مرحله تحقیق و شناخت هستم',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'form-vip-business',
      slug: 'business-expansion-inquiry',
      title: 'درخواست ارزیابی اختصاصی توسعه تجاری و بازوی صادراتی',
      description: 'ویژه صاحبان صنایع و مدیران عامل جهت امکان‌سنجی حقوقی، مالیاتی و افتتاح حساب شرکتی در اروپا و منطقه.',
      category: 'کسب‌وکار و سرمایه‌گذاری',
      isEnabled: true,
      targetDepartment: 'دپارتمان توسعه تجاری و بازارهای مالی بین‌الملل',
      successMessage: 'پرونده کسب‌وکار شما با موفقیت ثبت شد و با شما تماس گرفته خواهد شد.',
      createdAt: '۱۴۰۳/۰۶/۱۵',
      updatedAt: '۱۴۰۳/۰۸/۱۰',
      steps: [
        {
          id: 'bstep-1',
          stepNumber: 1,
          title: 'مشخصات شرکت و صنعت',
          description: 'لطفاً اطلاعات اولیه مجموعه خود را وارد نمایید:',
          fields: [
            { id: 'company-name', label: 'نام مجموعه یا شرکت تجاری', type: 'text', required: true, placeholder: 'مثال: صنایع فولاد البرز' },
            { id: 'industry-type', label: 'حوزه صنعت / خدمات', type: 'text', required: true, placeholder: 'تولیدی، فناوری، بازرگانی...' },
            {
              id: 'turnover',
              label: 'گردش مالی تقریبی سالانه (ریالی یا ارزی)',
              type: 'select',
              required: false,
              options: ['کمتر از ۵۰ میلیارد تومان', '۵۰ تا ۲۰۰ میلیارد تومان', 'بیش از ۲۰۰ میلیارد تومان', 'دارای گردش ارزی مستقل'],
            },
          ],
        },
        {
          id: 'bstep-2',
          stepNumber: 2,
          title: 'نیاز کلیدی و مقصد تجاری',
          description: 'مهم‌ترین خروجی مورد انتظار:',
          fields: [
            { id: 'target-market', label: 'کشورها یا مناطق هدف', type: 'text', required: true, placeholder: 'مثال: آلمان، امارات (دبی)، عمان، ترکیه...' },
            {
              id: 'primary-challenge',
              label: 'بزرگ‌ترین مانع فعلی',
              type: 'textarea',
              required: true,
              placeholder: 'مسائل انطباق بانکی، اخذ اقامت تجاری مدیران، ثبت برند، استاندارد CE...',
            },
          ],
        },
      ],
    },
  ],
  submissions: [
    {
      id: 'sub-demo-1',
      formId: 'form-assessment-standard',
      formTitle: 'ارزیابی ساختارمند مسیر و تطبیق شرایط',
      trackingCode: 'MHM-849102',
      submittedAt: '۱۴۰۳/۰۸/۱۰ - ۱۱:۳۰',
      applicantName: 'دکتر محمدرضا پارسا',
      applicantPhone: '09121112233',
      status: 'new',
      answers: {
        'q-audience-role': 'پزشک، دندان‌پزشک یا کادر درمان',
        'q-primary-goal': 'حضور بین‌المللی با حفظ مطب، دفتر یا پایگاه در ایران',
        'q-timeline': 'میان‌مدت (بین ۳ تا ۱۲ ماه آینده)',
      },
    },
  ],
  credibility: {
    executiveStats: credibilityData.executiveStats.map((item, i) => ({ id: `stat-${i + 1}`, ...item })),
    scientificEvents: credibilityData.medicalCongressSupports1403.map((item) => ({ ...item })),
    completedInternationalProjects: credibilityData.completedInternationalProjects.map((item) => ({ ...item })),
    completedNationalProjects: credibilityData.completedNationalProjects.map((item) => ({ ...item })),
    ongoingPartnerships: [...credibilityData.ongoingPartnerships],
    internationalCommitments: {
      activeContracts: [...credibilityData.internationalCommitments.activeContracts],
      negotiatingRegions: [...credibilityData.internationalCommitments.negotiatingRegions],
    },
    trustedClients: credibilityData.trustedClients.map((item) => ({ ...item })),
    officialLicenses: credibilityData.officialLicenses.map((item) => ({ ...item })),
    institutionalSeals: credibilityData.institutionalSeals.map((item) => ({ ...item })),
    delegationGallery: credibilityData.delegationGallery.map((item) => ({ ...item })),
    executiveLeadership: credibilityData.executiveLeadership.map((item, i) => ({ id: `lead-${i + 1}`, ...item })),
    ecosystemSubsidiaries: credibilityData.ecosystemSubsidiaries.map((item, i) => ({ id: `sub-${i + 1}`, ...item })),
    hiddenStrings: [],
    trashedStrings: [],
  },
  ceoMessage: DEFAULT_CEO_MESSAGE,
  internationalServices: internationalServicesData.map((s) => ({ ...s })),
  homeModules: DEFAULT_HOME_MODULES,
  aboutPageContent: DEFAULT_ABOUT_CONTENT,
  contactPageContent: DEFAULT_CONTACT_CONTENT,
  audiences: audiencesData.map((a) => JSON.parse(JSON.stringify(a))),
  journeys: journeysData.map((j) => JSON.parse(JSON.stringify(j))),
  opportunities: opportunitiesData.map((o) => JSON.parse(JSON.stringify(o))),
  specializedPrograms: specializedProgramsData.map((p) => JSON.parse(JSON.stringify(p))),
  targetMarketsContent: JSON.parse(JSON.stringify(targetMarketsData)),
  collaborationProcessContent: JSON.parse(JSON.stringify(collaborationProcessData)),
  internationalNetworkContent: JSON.parse(JSON.stringify(internationalNetworkData)),
  experiences: experiencesData.map((e) => JSON.parse(JSON.stringify(e))),
  insights: insightsData.map((i) => JSON.parse(JSON.stringify(i))),
  faqs: faqData.map((f) => ({ ...f })),
  legalPages: DEFAULT_LEGAL_PAGES,
  decisionEngineConfig: DEFAULT_DECISION_ENGINE,
};

function mergeCredibilityState(rawCred: any): CmsCredibilityConfig {
  const def = DEFAULT_CMS_STATE.credibility;
  if (!rawCred || typeof rawCred !== 'object') {
    return JSON.parse(JSON.stringify(def));
  }
  return {
    executiveStats: Array.isArray(rawCred.executiveStats)
      ? rawCred.executiveStats.map((s: ExecutiveStat, i: number) => ({ id: s.id || `stat-${i + 1}`, ...s }))
      : def.executiveStats,
    scientificEvents: Array.isArray(rawCred.scientificEvents)
      ? rawCred.scientificEvents
      : Array.isArray(rawCred.medicalCongressSupports1403)
        ? rawCred.medicalCongressSupports1403
        : def.scientificEvents,
    completedInternationalProjects: Array.isArray(rawCred.completedInternationalProjects)
      ? rawCred.completedInternationalProjects
      : def.completedInternationalProjects,
    completedNationalProjects: Array.isArray(rawCred.completedNationalProjects)
      ? rawCred.completedNationalProjects
      : def.completedNationalProjects,
    ongoingPartnerships: Array.isArray(rawCred.ongoingPartnerships)
      ? rawCred.ongoingPartnerships
      : def.ongoingPartnerships,
    internationalCommitments: {
      activeContracts: Array.isArray(rawCred.internationalCommitments?.activeContracts)
        ? rawCred.internationalCommitments.activeContracts
        : def.internationalCommitments.activeContracts,
      negotiatingRegions: Array.isArray(rawCred.internationalCommitments?.negotiatingRegions)
        ? rawCred.internationalCommitments.negotiatingRegions
        : def.internationalCommitments.negotiatingRegions,
    },
    trustedClients: Array.isArray(rawCred.trustedClients) ? rawCred.trustedClients : def.trustedClients,
    officialLicenses: Array.isArray(rawCred.officialLicenses) ? rawCred.officialLicenses : def.officialLicenses,
    institutionalSeals: Array.isArray(rawCred.institutionalSeals)
      ? rawCred.institutionalSeals
      : def.institutionalSeals,
    delegationGallery: Array.isArray(rawCred.delegationGallery) ? rawCred.delegationGallery : def.delegationGallery,
    executiveLeadership: Array.isArray(rawCred.executiveLeadership)
      ? rawCred.executiveLeadership.map((l: ExecutiveLeaderRecord, i: number) => ({ id: l.id || `lead-${i + 1}`, ...l }))
      : def.executiveLeadership,
    ecosystemSubsidiaries: Array.isArray(rawCred.ecosystemSubsidiaries)
      ? rawCred.ecosystemSubsidiaries.map((s: EcosystemSubsidiaryRecord, i: number) => ({ id: s.id || `sub-${i + 1}`, ...s }))
      : def.ecosystemSubsidiaries,
    hiddenStrings: Array.isArray(rawCred.hiddenStrings) ? rawCred.hiddenStrings : [],
    trashedStrings: Array.isArray(rawCred.trashedStrings) ? rawCred.trashedStrings : [],
  };
}

function mergePages(rawPages: any): Record<string, CmsPageContent> {
  const result: Record<string, CmsPageContent> = {};
  const allSlugs = new Set([
    ...Object.keys(DEFAULT_PAGES),
    ...(rawPages && typeof rawPages === 'object' ? Object.keys(rawPages) : []),
  ]);

  allSlugs.forEach((slug) => {
    const defPage = DEFAULT_PAGES[slug];
    const parsedPage = rawPages?.[slug];
    if (defPage && parsedPage) {
      result[slug] = {
        ...defPage,
        ...parsedPage,
        sections:
          Array.isArray(parsedPage.sections) && parsedPage.sections.length > 0
            ? parsedPage.sections
            : defPage.sections,
      };
    } else if (defPage) {
      result[slug] = JSON.parse(JSON.stringify(defPage));
    } else if (parsedPage) {
      result[slug] = parsedPage;
    }
  });
  return result;
}

function isVisibleActive(item?: CmsVisibilityMeta | null): boolean {
  if (!item) return false;
  return !item.isHidden && !item.isDeleted;
}

class SiteCmsStore {
  private state: FullCmsState;

  constructor() {
    this.state = this.loadState();
    this.applyThemeCssVariables(this.state.theme);
  }

  private loadState(): FullCmsState {
    if (typeof window === 'undefined') return DEFAULT_CMS_STATE;
    try {
      const raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(DEFAULT_CMS_STATE));
        return DEFAULT_CMS_STATE;
      }
      const parsed = JSON.parse(raw);
      const parsedVersion = typeof parsed.version !== 'number' ? 1 : parsed.version;
      const isPreV4 = parsedVersion < 4;
      const isPreV5 = parsedVersion < 5;

      let mergedMenus: CmsMenuItem[];
      if (isPreV4) {
        const defaultIds = new Set(DEFAULT_CMS_STATE.menus.map((m) => m.id));
        const customMenus = Array.isArray(parsed.menus)
          ? parsed.menus.filter((m: CmsMenuItem) => !defaultIds.has(m.id))
          : [];
        mergedMenus = [...DEFAULT_CMS_STATE.menus, ...customMenus];
      } else {
        const defaultAboutMenu = DEFAULT_CMS_STATE.menus.find((m) => m.id === 'm-about');
        const defaultOppMenu = DEFAULT_CMS_STATE.menus.find((m) => m.id === 'm-opportunities');
        mergedMenus = Array.isArray(parsed.menus)
          ? parsed.menus.map((m: CmsMenuItem) => {
              if (m.id === 'm-about' && (!m.children || m.children.length === 0) && !m.submenus?.length && defaultAboutMenu?.children) {
                return { ...m, children: defaultAboutMenu.children };
              }
              if (isPreV5 && m.id === 'm-opportunities' && defaultOppMenu?.children) {
                const defaultSubIds = new Set(defaultOppMenu.children.map((c) => c.id));
                const customSubs = (m.children || m.submenus || []).filter((c) => !defaultSubIds.has(c.id));
                return { ...m, children: [...defaultOppMenu.children, ...customSubs], submenus: undefined };
              }
              return m;
            })
          : DEFAULT_CMS_STATE.menus;
      }

      const mergedCred = mergeCredibilityState(parsed.credibility);
      mergedCred.executiveStats = mergedCred.executiveStats.map((stat) =>
        stat.value === '۲۰+ سال'
          ? {
              ...stat,
              value: '۲۵+ سال',
              sublabel: stat.sublabel.includes('۱۳۸۱')
                ? 'بیش از ربع قرن سابقه اجرایی در پروژه‌های ملی، علمی و توسعه روابط بین‌الملل'
                : stat.sublabel,
            }
          : stat
      );
      mergedCred.executiveLeadership = mergedCred.executiveLeadership.map((leader) =>
        leader.bio.includes('بیش از دو دهه فعالیت راهبردی')
          ? {
              ...leader,
              bio: leader.bio.replace('بیش از دو دهه فعالیت راهبردی', 'بیش از ۲۵ سال فعالیت راهبردی'),
            }
          : leader
      );

      const mergedHomeModules: CmsHomeModulesConfig = isPreV4
        ? JSON.parse(JSON.stringify(DEFAULT_HOME_MODULES))
        :        {
          ...DEFAULT_HOME_MODULES,
          ...(parsed.homeModules || {}),
          positioningSection: { ...DEFAULT_HOME_MODULES.positioningSection, ...(parsed.homeModules?.positioningSection || {}) },
          opportunityAreasHeader: {
            ...DEFAULT_HOME_MODULES.opportunityAreasHeader,
            ...(parsed.homeModules?.opportunityAreasHeader || {}),
            cards: Array.isArray(parsed.homeModules?.opportunityAreasHeader?.cards)
              ? parsed.homeModules.opportunityAreasHeader.cards.map((c: any) =>
                  isPreV5 && c.id === 'oppcard-3'
                    ? DEFAULT_HOME_MODULES.opportunityAreasHeader.cards.find((d) => d.id === 'oppcard-3') || c
                    : c
                )
              : DEFAULT_HOME_MODULES.opportunityAreasHeader.cards,
          },
          experienceNetworkSection: {
            ...DEFAULT_HOME_MODULES.experienceNetworkSection,
            ...(parsed.homeModules?.experienceNetworkSection || {}),
            columns: Array.isArray(parsed.homeModules?.experienceNetworkSection?.columns)
              ? parsed.homeModules.experienceNetworkSection.columns
              : DEFAULT_HOME_MODULES.experienceNetworkSection.columns,
          },
          programsHomeSection: { ...DEFAULT_HOME_MODULES.programsHomeSection, ...(parsed.homeModules?.programsHomeSection || {}) },
          selectedExperiencesSection: {
            ...DEFAULT_HOME_MODULES.selectedExperiencesSection,
            ...(parsed.homeModules?.selectedExperiencesSection || {}),
          },
          audienceHeader: { ...DEFAULT_HOME_MODULES.audienceHeader, ...(parsed.homeModules?.audienceHeader || {}) },
          problemMeta: { ...DEFAULT_HOME_MODULES.problemMeta, ...(parsed.homeModules?.problemMeta || {}) },
          problemQuestions: Array.isArray(parsed.homeModules?.problemQuestions)
            ? parsed.homeModules.problemQuestions
            : DEFAULT_HOME_MODULES.problemQuestions,
          approachMeta: { ...DEFAULT_HOME_MODULES.approachMeta, ...(parsed.homeModules?.approachMeta || {}) },
          approachSteps: Array.isArray(parsed.homeModules?.approachSteps)
            ? parsed.homeModules.approachSteps
            : DEFAULT_HOME_MODULES.approachSteps,
          journeyHeader: { ...DEFAULT_HOME_MODULES.journeyHeader, ...(parsed.homeModules?.journeyHeader || {}) },
          intlServicesHeader: { ...DEFAULT_HOME_MODULES.intlServicesHeader, ...(parsed.homeModules?.intlServicesHeader || {}) },
          whyMahaam: {
            ...DEFAULT_HOME_MODULES.whyMahaam,
            ...(parsed.homeModules?.whyMahaam || {}),
            pillars: Array.isArray(parsed.homeModules?.whyMahaam?.pillars)
              ? parsed.homeModules.whyMahaam.pillars
              : DEFAULT_HOME_MODULES.whyMahaam.pillars,
          },
          credibilityOverview: { ...DEFAULT_HOME_MODULES.credibilityOverview, ...(parsed.homeModules?.credibilityOverview || {}) },
          leadMagnet: { ...DEFAULT_HOME_MODULES.leadMagnet, ...(parsed.homeModules?.leadMagnet || {}) },
          homeFaq: {
            ...DEFAULT_HOME_MODULES.homeFaq,
            ...(parsed.homeModules?.homeFaq || {}),
            ...(isPreV5 ? { title: DEFAULT_HOME_MODULES.homeFaq.title, kicker: DEFAULT_HOME_MODULES.homeFaq.kicker } : {}),
          },
          finalCta: { ...DEFAULT_HOME_MODULES.finalCta, ...(parsed.homeModules?.finalCta || {}) },
        };

      const mergedAbout: CmsAboutPageContent = isPreV4
        ? {
            ...DEFAULT_ABOUT_CONTENT,
            countersBarHidden: parsed.aboutPageContent?.countersBarHidden ?? DEFAULT_ABOUT_CONTENT.countersBarHidden,
            ceoSectionVisibleOnAbout: parsed.aboutPageContent?.ceoSectionVisibleOnAbout ?? true,
            portfolioVisibleOnAbout: parsed.aboutPageContent?.portfolioVisibleOnAbout ?? true,
          }
        : {
            ...DEFAULT_ABOUT_CONTENT,
            ...(parsed.aboutPageContent || {}),
            origin: { ...DEFAULT_ABOUT_CONTENT.origin, ...(parsed.aboutPageContent?.origin || {}) },
            principlesSection: {
              ...DEFAULT_ABOUT_CONTENT.principlesSection,
              ...(parsed.aboutPageContent?.principlesSection || {}),
              items: Array.isArray(parsed.aboutPageContent?.principlesSection?.items)
                ? parsed.aboutPageContent.principlesSection.items
                : DEFAULT_ABOUT_CONTENT.principlesSection.items,
            },
            trackRecord: {
              ...DEFAULT_ABOUT_CONTENT.trackRecord,
              ...(parsed.aboutPageContent?.trackRecord || {}),
              projects: Array.isArray(parsed.aboutPageContent?.trackRecord?.projects)
                ? parsed.aboutPageContent.trackRecord.projects
                : DEFAULT_ABOUT_CONTENT.trackRecord.projects,
            },
            howMahaamWorks: {
              ...DEFAULT_ABOUT_CONTENT.howMahaamWorks,
              ...(parsed.aboutPageContent?.howMahaamWorks || {}),
              steps: Array.isArray(parsed.aboutPageContent?.howMahaamWorks?.steps)
                ? parsed.aboutPageContent.howMahaamWorks.steps
                : DEFAULT_ABOUT_CONTENT.howMahaamWorks.steps,
            },
            trustAndCredibility: {
              ...DEFAULT_ABOUT_CONTENT.trustAndCredibility,
              ...(parsed.aboutPageContent?.trustAndCredibility || {}),
              pillars: Array.isArray(parsed.aboutPageContent?.trustAndCredibility?.pillars)
                ? parsed.aboutPageContent.trustAndCredibility.pillars
                : DEFAULT_ABOUT_CONTENT.trustAndCredibility.pillars,
            },
            bottomCta: { ...DEFAULT_ABOUT_CONTENT.bottomCta, ...(parsed.aboutPageContent?.bottomCta || {}) },
          };

      const mergedContact: CmsContactPageContent = isPreV4
        ? JSON.parse(JSON.stringify(DEFAULT_CONTACT_CONTENT))
        : {
            ...DEFAULT_CONTACT_CONTENT,
            ...(parsed.contactPageContent || {}),
            intentsSection: {
              ...DEFAULT_CONTACT_CONTENT.intentsSection,
              ...(parsed.contactPageContent?.intentsSection || {}),
              items: Array.isArray(parsed.contactPageContent?.intentsSection?.items)
                ? parsed.contactPageContent.intentsSection.items
                : DEFAULT_CONTACT_CONTENT.intentsSection.items,
            },
            formSection: { ...DEFAULT_CONTACT_CONTENT.formSection, ...(parsed.contactPageContent?.formSection || {}) },
            afterStepsSection: {
              ...DEFAULT_CONTACT_CONTENT.afterStepsSection,
              ...(parsed.contactPageContent?.afterStepsSection || {}),
              steps: Array.isArray(parsed.contactPageContent?.afterStepsSection?.steps)
                ? parsed.contactPageContent.afterStepsSection.steps
                : DEFAULT_CONTACT_CONTENT.afterStepsSection.steps,
            },
            directChannelsSection: {
              ...DEFAULT_CONTACT_CONTENT.directChannelsSection,
              ...(parsed.contactPageContent?.directChannelsSection || {}),
            },
            faqsSection: {
              ...DEFAULT_CONTACT_CONTENT.faqsSection,
              ...(parsed.contactPageContent?.faqsSection || {}),
              items: Array.isArray(parsed.contactPageContent?.faqsSection?.items)
                ? parsed.contactPageContent.faqsSection.items
                : DEFAULT_CONTACT_CONTENT.faqsSection.items,
            },
            bottomCta: { ...DEFAULT_CONTACT_CONTENT.bottomCta, ...(parsed.contactPageContent?.bottomCta || {}) },
          };

      const mergedPages = isPreV4
        ? (() => {
            const base = mergePages(parsed.pages);
            const v4Slugs = ['home', 'opportunities', 'programs', 'network', 'target-markets', 'collaboration-process', 'about', 'audiences', 'experiences', 'contact'];
            v4Slugs.forEach((slug) => {
              const existingSections = base[slug]?.sections || [];
              const customSections = existingSections.filter((s) => !s.id.startsWith('sec-home-'));
              base[slug] = {
                ...JSON.parse(JSON.stringify(DEFAULT_PAGES[slug])),
                sections: [...JSON.parse(JSON.stringify(DEFAULT_PAGES[slug].sections)), ...customSections],
              };
            });
            return base;
          })()
        : mergePages(parsed.pages);

      if (isPreV5) {
        mergedPages.faq = {
          ...JSON.parse(JSON.stringify(DEFAULT_PAGES.faq)),
          sections: mergedPages.faq?.sections || [],
        };
      }

      const mergedFooter: CmsFooterConfig = isPreV4
        ? {
            ...DEFAULT_CMS_STATE.footer,
            phone1: parsed.footer?.phone1 || DEFAULT_CMS_STATE.footer.phone1,
            phone2: parsed.footer?.phone2 || DEFAULT_CMS_STATE.footer.phone2,
            email: parsed.footer?.email || DEFAULT_CMS_STATE.footer.email,
            address: parsed.footer?.address || DEFAULT_CMS_STATE.footer.address,
            workingHours: parsed.footer?.workingHours || DEFAULT_CMS_STATE.footer.workingHours,
            showSeals: parsed.footer?.showSeals ?? DEFAULT_CMS_STATE.footer.showSeals,
            hidePrivacyLink: true,
            hideTermsLink: true,
            contactInfo: {
              ...DEFAULT_CMS_STATE.footer.contactInfo,
              ...(parsed.footer?.contactInfo || {}),
            },
          }
        : {
            ...DEFAULT_CMS_STATE.footer,
            ...(parsed.footer || {}),
            ...(isPreV5 ? { hidePrivacyLink: true, hideTermsLink: true } : {}),
            columns:
              isPreV5 && Array.isArray(parsed.footer?.columns)
                ? parsed.footer.columns.map((col: CmsFooterColumn) =>
                    col.id === 'col-opportunities'
                      ? {
                          ...col,
                          links: JSON.parse(
                            JSON.stringify(
                              DEFAULT_CMS_STATE.footer.columns.find((d) => d.id === 'col-opportunities')?.links || col.links
                            )
                          ),
                        }
                      : col
                  )
                : Array.isArray(parsed.footer?.columns)
                  ? parsed.footer.columns
                  : DEFAULT_CMS_STATE.footer.columns,
            contactInfo: {
              ...DEFAULT_CMS_STATE.footer.contactInfo,
              ...(parsed.footer?.contactInfo || {}),
            },
          };

      const migratedState: FullCmsState = {
        ...DEFAULT_CMS_STATE,
        ...parsed,
        version: 5,
        menus: mergedMenus,
        pages: mergedPages,
        footer: mergedFooter,
        theme: { ...DEFAULT_CMS_STATE.theme, ...(parsed.theme || {}) },
        widgets: {
          ...DEFAULT_CMS_STATE.widgets,
          ...(parsed.widgets || {}),
          eventsTicker: {
            ...DEFAULT_CMS_STATE.widgets.eventsTicker,
            ...(parsed.widgets?.eventsTicker || {}),
            ...(isPreV5 ? { isEnabled: true, isHidden: false, isDeleted: false } : {}),
          },
          socialFloat: { ...DEFAULT_CMS_STATE.widgets.socialFloat, ...(parsed.widgets?.socialFloat || {}) },
          shareFloat: { ...DEFAULT_CMS_STATE.widgets.shareFloat, ...(parsed.widgets?.shareFloat || {}) },
          aiChatWidget: { ...DEFAULT_CMS_STATE.widgets.aiChatWidget, ...(parsed.widgets?.aiChatWidget || {}) },
          globalCtaButton: isPreV4
            ? { ...DEFAULT_CMS_STATE.widgets.globalCtaButton }
            : { ...DEFAULT_CMS_STATE.widgets.globalCtaButton, ...(parsed.widgets?.globalCtaButton || {}) },
        },
        systemMessages: { ...DEFAULT_CMS_STATE.systemMessages, ...(parsed.systemMessages || {}) },
        credibility: mergedCred,
        ceoMessage: { ...DEFAULT_CEO_MESSAGE, ...(parsed.ceoMessage || {}) },
        internationalServices: Array.isArray(parsed.internationalServices)
          ? parsed.internationalServices
          : DEFAULT_CMS_STATE.internationalServices,
        homeModules: mergedHomeModules,
        aboutPageContent: mergedAbout,
        contactPageContent: mergedContact,
        audiences: isPreV5 || !Array.isArray(parsed.audiences)
          ? DEFAULT_CMS_STATE.audiences
          : parsed.audiences,
        journeys: Array.isArray(parsed.journeys) ? parsed.journeys : DEFAULT_CMS_STATE.journeys,
        opportunities: isPreV5 || !Array.isArray(parsed.opportunities) || parsed.opportunities.length === 0
          ? DEFAULT_CMS_STATE.opportunities
          : parsed.opportunities,
        specializedPrograms: isPreV4 || !Array.isArray(parsed.specializedPrograms) || parsed.specializedPrograms.length === 0
          ? DEFAULT_CMS_STATE.specializedPrograms
          : parsed.specializedPrograms,
        targetMarketsContent: isPreV4 || !parsed.targetMarketsContent
          ? DEFAULT_CMS_STATE.targetMarketsContent
          : {
              ...DEFAULT_CMS_STATE.targetMarketsContent,
              ...parsed.targetMarketsContent,
              regions: Array.isArray(parsed.targetMarketsContent?.regions)
                ? parsed.targetMarketsContent.regions
                : DEFAULT_CMS_STATE.targetMarketsContent.regions,
            },
        collaborationProcessContent: isPreV4 || !parsed.collaborationProcessContent
          ? DEFAULT_CMS_STATE.collaborationProcessContent
          : {
              ...DEFAULT_CMS_STATE.collaborationProcessContent,
              ...parsed.collaborationProcessContent,
              stepsSection: {
                ...DEFAULT_CMS_STATE.collaborationProcessContent.stepsSection,
                ...(parsed.collaborationProcessContent?.stepsSection || {}),
                steps: Array.isArray(parsed.collaborationProcessContent?.stepsSection?.steps)
                  ? parsed.collaborationProcessContent.stepsSection.steps
                  : DEFAULT_CMS_STATE.collaborationProcessContent.stepsSection.steps,
              },
            },
        internationalNetworkContent: isPreV4 || !parsed.internationalNetworkContent
          ? DEFAULT_CMS_STATE.internationalNetworkContent
          : {
              ...DEFAULT_CMS_STATE.internationalNetworkContent,
              ...parsed.internationalNetworkContent,
              connectionAreas: Array.isArray(parsed.internationalNetworkContent?.connectionAreas)
                ? parsed.internationalNetworkContent.connectionAreas
                : DEFAULT_CMS_STATE.internationalNetworkContent.connectionAreas,
            },
        experiences: isPreV4 || !Array.isArray(parsed.experiences)
          ? DEFAULT_CMS_STATE.experiences
          : parsed.experiences,
        insights: Array.isArray(parsed.insights) ? parsed.insights : DEFAULT_CMS_STATE.insights,
        faqs: isPreV5 || !Array.isArray(parsed.faqs) ? DEFAULT_CMS_STATE.faqs : parsed.faqs,
        legalPages: {
          privacy: {
            clauses: Array.isArray(parsed.legalPages?.privacy?.clauses)
              ? parsed.legalPages.privacy.clauses
              : DEFAULT_LEGAL_PAGES.privacy.clauses,
          },
          terms: {
            clauses: Array.isArray(parsed.legalPages?.terms?.clauses)
              ? parsed.legalPages.terms.clauses
              : DEFAULT_LEGAL_PAGES.terms.clauses,
          },
        },
        decisionEngineConfig: {
          ...DEFAULT_DECISION_ENGINE,
          ...(parsed.decisionEngineConfig || {}),
        },
      };

      if (isPreV4 || isPreV5) {
        try {
          localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(migratedState));
        } catch {
          // ignore storage quota errors on migration
        }
      }

      return migratedState;
    } catch {
      return DEFAULT_CMS_STATE;
    }
  }

  private saveState(): { ok: boolean; error?: string } {
    if (typeof window === 'undefined') return { ok: true };
    this.state.lastUpdated = new Date().toISOString();
    let result: { ok: boolean; error?: string } = { ok: true };
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      result = {
        ok: false,
        error:
          'حجم داده‌های ذخیره‌شده (احتمالاً تصاویر آپلودی حجیم) از سقف حافظه مرورگر بیشتر شده است؛ تغییرات موقتاً در نشست جاری اعمال شد ولی برای ماندگاری لطفاً تصویر با حجم کمتر یا آدرس URL ثبت کنید.',
      };
    }
    window.dispatchEvent(new CustomEvent(CMS_UPDATED_EVENT, { detail: this.state }));
    return result;
  }

  public applyThemeCssVariables(themeConfig?: CmsThemeConfig) {
    if (typeof document === 'undefined') return;
    const theme = themeConfig || this.state.theme;
    const root = document.documentElement;
    const primaryNavy = theme.colors?.primaryNavy || theme.primaryNavy;
    const accentBlue = theme.colors?.accentBlue || theme.accentBlue;
    const secondaryGreen = theme.colors?.secondaryGreen || theme.secondaryGreen;
    const neutralCanvas = theme.colors?.neutralCanvas || theme.neutralCanvas;
    const surfaceCard = theme.colors?.surfaceCard || theme.surfaceCard;

    root.style.setProperty('--color-primary-navy', primaryNavy);
    root.style.setProperty('--color-accent-blue', accentBlue);
    root.style.setProperty('--color-secondary-green', secondaryGreen);
    root.style.setProperty('--color-neutral-canvas', neutralCanvas);
    root.style.setProperty('--color-surface-card', surfaceCard);

    const radiusMap: Record<string, string> = {
      sm: '0.25rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      full: '9999px',
    };
    root.style.setProperty('--app-btn-radius', radiusMap[theme.buttonRadius] || '0.75rem');

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(CMS_THEME_EVENT, { detail: theme }));
    }
  }

  // Getters
  public getState(): FullCmsState {
    return this.state;
  }

  public getMenus(): CmsMenuItem[] {
    return this.state.menus
      .filter((m) => m.isEnabled !== false && !m.isHidden && !m.isDeleted)
      .sort((a, b) => a.order - b.order);
  }

  public getAllMenus(includeDeleted = false): CmsMenuItem[] {
    const list = includeDeleted ? this.state.menus : this.state.menus.filter((m) => !m.isDeleted);
    return [...list].sort((a, b) => a.order - b.order);
  }

  public getFooter(): CmsFooterConfig {
    return this.state.footer;
  }

  public getWidgets(): CmsWidgetsConfig {
    return this.state.widgets;
  }

  public getSystemMessages(): CmsSystemMessages {
    return this.state.systemMessages;
  }

  public getTheme(): CmsThemeConfig {
    return this.state.theme;
  }

  public getCredibility(): CmsCredibilityConfig {
    return this.state.credibility || DEFAULT_CMS_STATE.credibility;
  }

  public getActiveCredibility(): CmsCredibilityConfig {
    const raw = this.getCredibility();
    const hidden = new Set(raw.hiddenStrings || []);
    return {
      ...raw,
      executiveStats: raw.executiveStats.filter(isVisibleActive),
      scientificEvents: raw.scientificEvents.filter(isVisibleActive),
      completedInternationalProjects: raw.completedInternationalProjects.filter(isVisibleActive),
      completedNationalProjects: raw.completedNationalProjects.filter(isVisibleActive),
      ongoingPartnerships: raw.ongoingPartnerships.filter((s) => !hidden.has(`ongoingPartnerships::${s}`)),
      internationalCommitments: {
        activeContracts: raw.internationalCommitments.activeContracts.filter(
          (s) => !hidden.has(`activeContracts::${s}`)
        ),
        negotiatingRegions: raw.internationalCommitments.negotiatingRegions.filter(
          (s) => !hidden.has(`negotiatingRegions::${s}`)
        ),
      },
      trustedClients: raw.trustedClients.filter(isVisibleActive),
      officialLicenses: raw.officialLicenses.filter(isVisibleActive),
      institutionalSeals: raw.institutionalSeals.filter(isVisibleActive),
      delegationGallery: raw.delegationGallery.filter(isVisibleActive),
      executiveLeadership: raw.executiveLeadership.filter(isVisibleActive),
      ecosystemSubsidiaries: raw.ecosystemSubsidiaries.filter(isVisibleActive),
    };
  }

  public getCeoMessage(): CmsCeoMessageConfig {
    return this.state.ceoMessage || DEFAULT_CEO_MESSAGE;
  }

  public getInternationalServices(): InternationalServiceItem[] {
    return this.state.internationalServices || DEFAULT_CMS_STATE.internationalServices;
  }

  public getActiveInternationalServices(): InternationalServiceItem[] {
    return this.getInternationalServices().filter(isVisibleActive);
  }

  public getHomeModules(): CmsHomeModulesConfig {
    return this.state.homeModules || DEFAULT_HOME_MODULES;
  }

  public getAboutPageContent(): CmsAboutPageContent {
    return this.state.aboutPageContent || DEFAULT_ABOUT_CONTENT;
  }

  public getContactPageContent(): CmsContactPageContent {
    return this.state.contactPageContent || DEFAULT_CONTACT_CONTENT;
  }

  public getAudiences(): AudienceItem[] {
    return this.state.audiences || DEFAULT_CMS_STATE.audiences;
  }

  public getActiveAudiences(): AudienceItem[] {
    return this.getAudiences().filter(isVisibleActive);
  }

  public getJourneys(): JourneyItem[] {
    return this.state.journeys || DEFAULT_CMS_STATE.journeys;
  }

  public getActiveJourneys(): JourneyItem[] {
    return this.getJourneys().filter(isVisibleActive);
  }

  public getOpportunities(): OpportunityServiceItem[] {
    return this.state.opportunities || DEFAULT_CMS_STATE.opportunities;
  }

  public getActiveOpportunities(): OpportunityServiceItem[] {
    return this.getOpportunities().filter(isVisibleActive);
  }

  public getSpecializedPrograms(): SpecializedProgramItem[] {
    return this.state.specializedPrograms || DEFAULT_CMS_STATE.specializedPrograms;
  }

  public getActiveSpecializedPrograms(): SpecializedProgramItem[] {
    return this.getSpecializedPrograms().filter(isVisibleActive);
  }

  public getTargetMarketsContent(): TargetMarketsContent {
    return this.state.targetMarketsContent || DEFAULT_CMS_STATE.targetMarketsContent;
  }

  public getCollaborationProcessContent(): CollaborationProcessContent {
    return this.state.collaborationProcessContent || DEFAULT_CMS_STATE.collaborationProcessContent;
  }

  public getInternationalNetworkContent(): InternationalNetworkContent {
    return this.state.internationalNetworkContent || DEFAULT_CMS_STATE.internationalNetworkContent;
  }

  public getExperiences(): ExperienceStory[] {
    return this.state.experiences || DEFAULT_CMS_STATE.experiences;
  }

  public getActiveExperiences(): ExperienceStory[] {
    return this.getExperiences().filter(isVisibleActive);
  }

  public getInsights(): InsightArticle[] {
    return this.state.insights || DEFAULT_CMS_STATE.insights;
  }

  public getActiveInsights(): InsightArticle[] {
    return this.getInsights().filter(isVisibleActive);
  }

  public getFaqs(): FAQItem[] {
    return this.state.faqs || DEFAULT_CMS_STATE.faqs;
  }

  public getActiveFaqs(): FAQItem[] {
    return this.getFaqs().filter(isVisibleActive);
  }

  public getLegalPages(): CmsLegalPagesConfig {
    return this.state.legalPages || DEFAULT_LEGAL_PAGES;
  }

  public getDecisionEngineConfig(): CmsDecisionEngineConfig {
    return this.state.decisionEngineConfig || DEFAULT_DECISION_ENGINE;
  }

  public getPageContent(slug: string): CmsPageContent {
    return (
      this.state.pages[slug] || {
        slug,
        pageTitle: siteConfig.name,
        title: siteConfig.name,
        metaDescription: siteConfig.description,
        heroVisible: true,
        sections: [],
      }
    );
  }

  public getAllPages(): CmsPageContent[] {
    return Object.values(this.state.pages);
  }

  public getForms(): CmsCustomForm[] {
    return this.state.forms.filter((f) => f.isEnabled);
  }

  public getAllForms(): CmsCustomForm[] {
    return this.state.forms;
  }

  public getFormBySlug(slug: string): CmsCustomForm | undefined {
    return this.state.forms.find((f) => f.slug === slug || f.id === slug);
  }

  public getSubmissions(): FormSubmissionRecord[] {
    return this.state.submissions;
  }

  // Mutators
  public updateMenus(menus: CmsMenuItem[]) {
    this.state.menus = menus;
    this.saveState();
  }

  public updateFooter(footer: CmsFooterConfig) {
    this.state.footer = footer;
    this.saveState();
  }

  public updateWidgets(widgets: CmsWidgetsConfig) {
    this.state.widgets = widgets;
    this.saveState();
  }

  public updateSystemMessages(messages: CmsSystemMessages) {
    this.state.systemMessages = messages;
    this.saveState();
  }

  public updateTheme(theme: CmsThemeConfig) {
    this.state.theme = theme;
    this.applyThemeCssVariables(theme);
    this.saveState();
  }

  public updateCredibility(credibility: CmsCredibilityConfig): { ok: boolean; error?: string } {
    this.state.credibility = credibility;
    return this.saveState();
  }

  public updateCeoMessage(ceoMessage: CmsCeoMessageConfig): { ok: boolean; error?: string } {
    this.state.ceoMessage = ceoMessage;
    return this.saveState();
  }

  public updateInternationalServices(services: InternationalServiceItem[]): { ok: boolean; error?: string } {
    this.state.internationalServices = services;
    return this.saveState();
  }

  public updateHomeModules(modules: CmsHomeModulesConfig): { ok: boolean; error?: string } {
    this.state.homeModules = modules;
    return this.saveState();
  }

  public updateAboutPageContent(content: CmsAboutPageContent): { ok: boolean; error?: string } {
    this.state.aboutPageContent = content;
    return this.saveState();
  }

  public updateContactPageContent(content: CmsContactPageContent): { ok: boolean; error?: string } {
    this.state.contactPageContent = content;
    return this.saveState();
  }

  public updateAudiences(audiences: AudienceItem[]): { ok: boolean; error?: string } {
    this.state.audiences = audiences;
    return this.saveState();
  }

  public updateJourneys(journeys: JourneyItem[]): { ok: boolean; error?: string } {
    this.state.journeys = journeys;
    return this.saveState();
  }

  public updateOpportunities(opportunities: OpportunityServiceItem[]): { ok: boolean; error?: string } {
    this.state.opportunities = opportunities;
    return this.saveState();
  }

  public updateSpecializedPrograms(programs: SpecializedProgramItem[]): { ok: boolean; error?: string } {
    this.state.specializedPrograms = programs;
    return this.saveState();
  }

  public updateTargetMarketsContent(content: TargetMarketsContent): { ok: boolean; error?: string } {
    this.state.targetMarketsContent = content;
    return this.saveState();
  }

  public updateCollaborationProcessContent(content: CollaborationProcessContent): { ok: boolean; error?: string } {
    this.state.collaborationProcessContent = content;
    return this.saveState();
  }

  public updateInternationalNetworkContent(content: InternationalNetworkContent): { ok: boolean; error?: string } {
    this.state.internationalNetworkContent = content;
    return this.saveState();
  }

  public updateExperiences(experiences: ExperienceStory[]): { ok: boolean; error?: string } {
    this.state.experiences = experiences;
    return this.saveState();
  }

  public updateInsights(insights: InsightArticle[]): { ok: boolean; error?: string } {
    this.state.insights = insights;
    return this.saveState();
  }

  public updateFaqs(faqs: FAQItem[]): { ok: boolean; error?: string } {
    this.state.faqs = faqs;
    return this.saveState();
  }

  public updateLegalPages(legalPages: CmsLegalPagesConfig): { ok: boolean; error?: string } {
    this.state.legalPages = legalPages;
    return this.saveState();
  }

  public updateDecisionEngineConfig(config: CmsDecisionEngineConfig): { ok: boolean; error?: string } {
    this.state.decisionEngineConfig = config;
    return this.saveState();
  }

  public updatePageContent(slugOrPage: string | CmsPageContent, maybeContent?: CmsPageContent) {
    if (typeof slugOrPage === 'string') {
      if (maybeContent) {
        this.state.pages[slugOrPage] = {
          ...maybeContent,
          slug: slugOrPage,
          pageTitle: maybeContent.pageTitle || maybeContent.title || slugOrPage,
        };
      }
    } else {
      this.state.pages[slugOrPage.slug] = slugOrPage;
    }
    this.saveState();
  }

  public saveForm(form: CmsCustomForm) {
    const idx = this.state.forms.findIndex((f) => f.id === form.id);
    form.updatedAt = new Date().toLocaleDateString('fa-IR');
    if (idx >= 0) {
      this.state.forms[idx] = form;
    } else {
      this.state.forms.push(form);
    }
    this.saveState();
  }

  public deleteForm(formId: string) {
    this.state.forms = this.state.forms.filter((f) => f.id !== formId);
    this.saveState();
  }

  public addSubmission(submission: Omit<FormSubmissionRecord, 'id' | 'submittedAt'>): FormSubmissionRecord {
    const record: FormSubmissionRecord = {
      ...submission,
      id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      submittedAt:
        new Date().toLocaleDateString('fa-IR') +
        ' - ' +
        new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };
    this.state.submissions.unshift(record);
    this.saveState();
    return record;
  }

  public updateSubmissionStatus(subId: string, status: FormSubmissionRecord['status']) {
    const sub = this.state.submissions.find((s) => s.id === subId);
    if (sub) {
      sub.status = status;
      this.saveState();
    }
  }

  // =========================================================================
  // UNIVERSAL SOFT-DELETE TRASH & RECOVERY SYSTEM
  // =========================================================================
  public getTrashedCmsItems(): CmsTrashEntry[] {
    const list: CmsTrashEntry[] = [];
    const ts = () => new Date().toLocaleDateString('fa-IR');

    // Menus & submenus
    this.state.menus.forEach((m) => {
      if (m.isDeleted) {
        list.push({ entryId: `menu:${m.id}`, category: 'منوها و هدر', title: m.label, subtitle: m.href, deletedAt: m.deletedAt || ts() });
      }
      (m.children || m.submenus || []).forEach((s) => {
        if (s.isDeleted) {
          list.push({ entryId: `submenu:${m.id}:${s.id}`, category: 'منوها و هدر', title: s.label, subtitle: `زیرمنوی ${m.label}`, deletedAt: s.deletedAt || ts() });
        }
      });
    });

    if (this.state.widgets.eventsTicker?.isDeleted) {
      list.push({
        entryId: 'widget:eventsTicker',
        category: 'منوها و هدر',
        title: `نوار «${this.state.widgets.eventsTicker.label}»`,
        subtitle: 'نوار متحرک رویدادهای علمی در هدر',
        deletedAt: this.state.widgets.eventsTicker.deletedAt || ts(),
      });
    }

    // Footer columns & links
    this.state.footer.columns.forEach((col) => {
      if (col.isDeleted) {
        list.push({ entryId: `fcol:${col.id}`, category: 'فوتر', title: col.title, subtitle: `${col.links.length} لینک`, deletedAt: col.deletedAt || ts() });
      }
      col.links.forEach((lnk) => {
        if (lnk.isDeleted) {
          list.push({ entryId: `flink:${col.id}:${lnk.id}`, category: 'فوتر', title: lnk.label, subtitle: `ستون ${col.title}`, deletedAt: lnk.deletedAt || ts() });
        }
      });
    });

    // Pages Hero, Sections & Cards
    Object.values(this.state.pages).forEach((page) => {
      if (page.heroDeleted) {
        list.push({ entryId: `hero:${page.slug}`, category: 'صفحات و بنرها', title: `بخش Hero صفحه «${page.pageTitle}»`, subtitle: page.heroTitle, deletedAt: page.heroDeletedAt || ts() });
      }
      page.sections.forEach((sec) => {
        if (sec.isDeleted) {
          list.push({ entryId: `section:${page.slug}:${sec.id}`, category: 'صفحات و بنرها', title: sec.title, subtitle: `سکشن در صفحه «${page.pageTitle}»`, deletedAt: sec.deletedAt || ts() });
        }
        (sec.cards || []).forEach((c) => {
          if (c.isDeleted) {
            list.push({ entryId: `card:${page.slug}:${sec.id}:${c.id}`, category: 'صفحات و بنرها', title: c.title, subtitle: `کارت در سکشن «${sec.title}»`, deletedAt: c.deletedAt || ts() });
          }
        });
      });
    });

    // CEO Message
    if (this.state.ceoMessage.isDeleted) {
      list.push({ entryId: 'ceo:main', category: 'صفحه اصلی و مدیرعامل', title: `بخش پیام مدیرعامل (${this.state.ceoMessage.name})`, subtitle: this.state.ceoMessage.headline, deletedAt: this.state.ceoMessage.deletedAt || ts() });
    }

    // International Services
    this.state.internationalServices.forEach((srv) => {
      if (srv.isDeleted) {
        list.push({ entryId: `intl:${srv.id}`, category: 'خدمات بین‌الملل', title: srv.title, subtitle: srv.shortTitle, deletedAt: srv.deletedAt || ts() });
      }
    });

    // Home modules
    const hm = this.state.homeModules;
    if (hm.positioningSection?.isDeleted) list.push({ entryId: 'hm:positioningSection', category: 'ماژول‌های صفحه اصلی', title: hm.positioningSection.title, deletedAt: hm.positioningSection.deletedAt || ts() });
    if (hm.opportunityAreasHeader?.isDeleted) list.push({ entryId: 'hm:opportunityAreasHeader', category: 'ماژول‌های صفحه اصلی', title: hm.opportunityAreasHeader.title, deletedAt: hm.opportunityAreasHeader.deletedAt || ts() });
    if (hm.experienceNetworkSection?.isDeleted) list.push({ entryId: 'hm:experienceNetworkSection', category: 'ماژول‌های صفحه اصلی', title: hm.experienceNetworkSection.title, deletedAt: hm.experienceNetworkSection.deletedAt || ts() });
    if (hm.programsHomeSection?.isDeleted) list.push({ entryId: 'hm:programsHomeSection', category: 'ماژول‌های صفحه اصلی', title: hm.programsHomeSection.title, deletedAt: hm.programsHomeSection.deletedAt || ts() });
    if (hm.selectedExperiencesSection?.isDeleted) list.push({ entryId: 'hm:selectedExperiencesSection', category: 'ماژول‌های صفحه اصلی', title: hm.selectedExperiencesSection.title, deletedAt: hm.selectedExperiencesSection.deletedAt || ts() });
    if (hm.audienceHeader.isDeleted) list.push({ entryId: 'hm:audienceHeader', category: 'ماژول‌های صفحه اصلی', title: hm.audienceHeader.title, deletedAt: hm.audienceHeader.deletedAt || ts() });
    if (hm.journeyHeader.isDeleted) list.push({ entryId: 'hm:journeyHeader', category: 'ماژول‌های صفحه اصلی', title: hm.journeyHeader.title, deletedAt: hm.journeyHeader.deletedAt || ts() });
    if (hm.intlServicesHeader.isDeleted) list.push({ entryId: 'hm:intlServicesHeader', category: 'ماژول‌های صفحه اصلی', title: hm.intlServicesHeader.title, deletedAt: hm.intlServicesHeader.deletedAt || ts() });
    if (hm.whyMahaam.isDeleted) list.push({ entryId: 'hm:whyMahaam', category: 'ماژول‌های صفحه اصلی', title: hm.whyMahaam.title, deletedAt: hm.whyMahaam.deletedAt || ts() });
    if (hm.credibilityOverview.isDeleted) list.push({ entryId: 'hm:credibilityOverview', category: 'ماژول‌های صفحه اصلی', title: hm.credibilityOverview.title, deletedAt: hm.credibilityOverview.deletedAt || ts() });
    if (hm.leadMagnet.isDeleted) list.push({ entryId: 'hm:leadMagnet', category: 'ماژول‌های صفحه اصلی', title: hm.leadMagnet.title, deletedAt: hm.leadMagnet.deletedAt || ts() });
    if (hm.homeFaq.isDeleted) list.push({ entryId: 'hm:homeFaq', category: 'ماژول‌های صفحه اصلی', title: hm.homeFaq.title, deletedAt: hm.homeFaq.deletedAt || ts() });
    if (hm.finalCta.isDeleted) list.push({ entryId: 'hm:finalCta', category: 'ماژول‌های صفحه اصلی', title: hm.finalCta.title, deletedAt: hm.finalCta.deletedAt || ts() });

    (hm.opportunityAreasHeader?.cards || []).forEach((c) => {
      if (c.isDeleted) list.push({ entryId: `oppcard:${c.id}`, category: 'ماژول‌های صفحه اصلی', title: c.title, subtitle: 'کارت حوزه فرصت', deletedAt: c.deletedAt || ts() });
    });
    (hm.experienceNetworkSection?.columns || []).forEach((c) => {
      if (c.isDeleted) list.push({ entryId: `expnet:${c.id}`, category: 'ماژول‌های صفحه اصلی', title: c.title, subtitle: 'ستون تجربه و شبکه', deletedAt: c.deletedAt || ts() });
    });

    hm.problemQuestions.forEach((pq) => {
      if (pq.isDeleted) list.push({ entryId: `pq:${pq.id}`, category: 'ماژول‌های صفحه اصلی', title: pq.q, subtitle: 'سوال بخش مسئله‌شناسی', deletedAt: pq.deletedAt || ts() });
    });
    hm.approachSteps.forEach((st) => {
      if (st.isDeleted) list.push({ entryId: `ap:${st.id}`, category: 'ماژول‌های صفحه اصلی', title: st.title, subtitle: 'گام رویکرد گروه مهام', deletedAt: st.deletedAt || ts() });
    });
    hm.whyMahaam.pillars.forEach((pil) => {
      if (pil.isDeleted) list.push({ entryId: `whypil:${pil.id}`, category: 'ماژول‌های صفحه اصلی', title: pil.title, subtitle: 'ستون چرایی گروه مهام', deletedAt: pil.deletedAt || ts() });
    });

    // About Page
    const ab = this.state.aboutPageContent;
    if (ab.origin.isDeleted) list.push({ entryId: 'about:origin', category: 'درباره گروه مهام', title: ab.origin.title, deletedAt: ab.origin.deletedAt || ts() });
    if (ab.principlesSection.isDeleted) list.push({ entryId: 'about:principles', category: 'درباره گروه مهام', title: ab.principlesSection.h2, deletedAt: ab.principlesSection.deletedAt || ts() });
    if (ab.trackRecord.isDeleted) list.push({ entryId: 'about:trackRecord', category: 'درباره گروه مهام', title: ab.trackRecord.title, deletedAt: ab.trackRecord.deletedAt || ts() });
    if (ab.howMahaamWorks.isDeleted) list.push({ entryId: 'about:howWorks', category: 'درباره گروه مهام', title: ab.howMahaamWorks.title, deletedAt: ab.howMahaamWorks.deletedAt || ts() });
    if (ab.trustAndCredibility.isDeleted) list.push({ entryId: 'about:trust', category: 'درباره گروه مهام', title: ab.trustAndCredibility.title, deletedAt: ab.trustAndCredibility.deletedAt || ts() });
    if (ab.bottomCta.isDeleted) list.push({ entryId: 'about:bottomCta', category: 'درباره گروه مهام', title: ab.bottomCta.title, deletedAt: ab.bottomCta.deletedAt || ts() });
    ab.principlesSection.items.forEach((p) => { if (p.isDeleted) list.push({ entryId: `abprin:${p.id}`, category: 'درباره گروه مهام', title: p.title, deletedAt: p.deletedAt || ts() }); });
    ab.trackRecord.projects.forEach((p) => { if (p.isDeleted) list.push({ entryId: `abproj:${p.id}`, category: 'درباره گروه مهام', title: p.title, deletedAt: p.deletedAt || ts() }); });
    ab.howMahaamWorks.steps.forEach((s) => { if (s.isDeleted) list.push({ entryId: `abstep:${s.id}`, category: 'درباره گروه مهام', title: s.title, deletedAt: s.deletedAt || ts() }); });
    ab.trustAndCredibility.pillars.forEach((p) => { if (p.isDeleted) list.push({ entryId: `abpil:${p.id}`, category: 'درباره گروه مهام', title: p.title, deletedAt: p.deletedAt || ts() }); });

    // Contact Page
    const ct = this.state.contactPageContent;
    if (ct.intentsSection.isDeleted) list.push({ entryId: 'ct:intents', category: 'ارتباط با ما', title: ct.intentsSection.title, deletedAt: ct.intentsSection.deletedAt || ts() });
    if (ct.formSection.isDeleted) list.push({ entryId: 'ct:form', category: 'ارتباط با ما', title: ct.formSection.title, deletedAt: ct.formSection.deletedAt || ts() });
    if (ct.afterStepsSection.isDeleted) list.push({ entryId: 'ct:after', category: 'ارتباط با ما', title: ct.afterStepsSection.title, deletedAt: ct.afterStepsSection.deletedAt || ts() });
    if (ct.directChannelsSection.isDeleted) list.push({ entryId: 'ct:channels', category: 'ارتباط با ما', title: ct.directChannelsSection.title, deletedAt: ct.directChannelsSection.deletedAt || ts() });
    if (ct.faqsSection.isDeleted) list.push({ entryId: 'ct:faqs', category: 'ارتباط با ما', title: ct.faqsSection.title, deletedAt: ct.faqsSection.deletedAt || ts() });
    if (ct.bottomCta.isDeleted) list.push({ entryId: 'ct:cta', category: 'ارتباط با ما', title: ct.bottomCta.title, deletedAt: ct.bottomCta.deletedAt || ts() });
    ct.intentsSection.items.forEach((it) => { if (it.isDeleted) list.push({ entryId: `ctintent:${it.id}`, category: 'ارتباط با ما', title: it.title, deletedAt: it.deletedAt || ts() }); });
    ct.afterStepsSection.steps.forEach((st) => { if (st.isDeleted) list.push({ entryId: `ctstep:${st.id}`, category: 'ارتباط با ما', title: st.title, deletedAt: st.deletedAt || ts() }); });
    ct.faqsSection.items.forEach((fq) => { if (fq.isDeleted) list.push({ entryId: `ctfaq:${fq.id}`, category: 'ارتباط با ما', title: fq.question, deletedAt: fq.deletedAt || ts() }); });

    // Collections: Opportunities, Programs, Markets, Process, Network, Audiences, Journeys, Experiences, Insights, FAQs, Legal
    (this.state.opportunities || []).forEach((o) => { if (o.isDeleted) list.push({ entryId: `opp:${o.id}`, category: 'فرصت‌های بین‌المللی', title: o.title, subtitle: o.slug, deletedAt: o.deletedAt || ts() }); });
    (this.state.specializedPrograms || []).forEach((p) => { if (p.isDeleted) list.push({ entryId: `prog:${p.id}`, category: 'حوزه‌های تخصصی', title: p.title, subtitle: p.slug, deletedAt: p.deletedAt || ts() }); });
    (this.state.targetMarketsContent?.regions || []).forEach((r) => { if (r.isDeleted) list.push({ entryId: `tmarket:${r.id}`, category: 'بازارهای هدف', title: r.title, deletedAt: r.deletedAt || ts() }); });
    (this.state.collaborationProcessContent?.stepsSection?.steps || []).forEach((s) => { if (s.isDeleted) list.push({ entryId: `cproc:${s.id}`, category: 'فرآیند همکاری', title: s.title, deletedAt: s.deletedAt || ts() }); });
    (this.state.internationalNetworkContent?.connectionAreas || []).forEach((n) => { if (n.isDeleted) list.push({ entryId: `netarea:${n.id}`, category: 'شبکه بین‌المللی', title: n.title, deletedAt: n.deletedAt || ts() }); });
    this.state.audiences.forEach((a) => { if (a.isDeleted) list.push({ entryId: `aud:${a.id}`, category: 'گروه‌های مخاطب', title: a.title, subtitle: a.slug, deletedAt: a.deletedAt || ts() }); });
    this.state.journeys.forEach((j) => { if (j.isDeleted) list.push({ entryId: `jrn:${j.id}`, category: 'مسیرهای ۴گانه', title: j.title, subtitle: j.slug, deletedAt: j.deletedAt || ts() }); });
    this.state.experiences.forEach((e) => { if (e.isDeleted) list.push({ entryId: `exp:${e.id}`, category: 'تجربه‌ها', title: e.title, subtitle: e.persona, deletedAt: e.deletedAt || ts() }); });
    this.state.insights.forEach((i) => { if (i.isDeleted) list.push({ entryId: `ins:${i.id}`, category: 'بینش‌ها و مقالات', title: i.title, subtitle: i.category, deletedAt: i.deletedAt || ts() }); });
    this.state.faqs.forEach((f) => { if (f.isDeleted) list.push({ entryId: `faq:${f.id}`, category: 'پرسش‌های متداول', title: f.question, deletedAt: f.deletedAt || ts() }); });
    this.state.legalPages.privacy.clauses.forEach((c) => { if (c.isDeleted) list.push({ entryId: `legp:${c.id}`, category: 'اسناد حقوقی', title: c.title, subtitle: 'حریم خصوصی', deletedAt: c.deletedAt || ts() }); });
    this.state.legalPages.terms.clauses.forEach((c) => { if (c.isDeleted) list.push({ entryId: `legt:${c.id}`, category: 'اسناد حقوقی', title: c.title, subtitle: 'شرایط و قوانین', deletedAt: c.deletedAt || ts() }); });

    // Credibility
    const cred = this.state.credibility;
    cred.scientificEvents.forEach((ev) => { if (ev.isDeleted) list.push({ entryId: `credev:${ev.id}`, category: 'رویدادهای علمی', title: ev.title, subtitle: ev.edition, deletedAt: ev.deletedAt || ts() }); });
    cred.completedInternationalProjects.forEach((p) => { if (p.isDeleted) list.push({ entryId: `credip:${p.id}`, category: 'پروژه‌های بین‌المللی', title: p.title, subtitle: p.location, deletedAt: p.deletedAt || ts() }); });
    cred.completedNationalProjects.forEach((p) => { if (p.isDeleted) list.push({ entryId: `crednp:${p.id}`, category: 'پروژه‌های ملی', title: p.title, subtitle: p.location, deletedAt: p.deletedAt || ts() }); });
    cred.trustedClients.forEach((c) => { if (c.isDeleted) list.push({ entryId: `credcl:${c.id}`, category: 'مشتریان و همکاران', title: c.name, subtitle: c.categoryLabel, deletedAt: c.deletedAt || ts() }); });
    cred.officialLicenses.forEach((l) => { if (l.isDeleted) list.push({ entryId: `credlic:${l.id}`, category: 'مجوزها و تأییدیه‌ها', title: l.title, subtitle: l.authority, deletedAt: l.deletedAt || ts() }); });
    cred.institutionalSeals.forEach((s) => { if (s.isDeleted) list.push({ entryId: `credseal:${s.id}`, category: 'نمادهای رسمی فوتر', title: s.title, subtitle: s.subtitle, deletedAt: s.deletedAt || ts() }); });
    cred.delegationGallery.forEach((g) => { if (g.isDeleted) list.push({ entryId: `credgal:${g.id}`, category: 'گزارش تصویری', title: g.title, subtitle: g.region, deletedAt: g.deletedAt || ts() }); });
    cred.executiveStats.forEach((s, idx) => { if (s.isDeleted) list.push({ entryId: `credstat:${s.id || idx}`, category: 'شاخص‌های آماری', title: `${s.value} — ${s.label}`, deletedAt: s.deletedAt || ts() }); });
    cred.executiveLeadership.forEach((l, idx) => { if (l.isDeleted) list.push({ entryId: `credlead:${l.id || idx}`, category: 'تیم راهبری', title: l.name, subtitle: l.role, deletedAt: l.deletedAt || ts() }); });
    cred.ecosystemSubsidiaries.forEach((s, idx) => { if (s.isDeleted) list.push({ entryId: `credsub:${s.id || idx}`, category: 'ساختار هلدینگ', title: s.title, subtitle: s.authority, deletedAt: s.deletedAt || ts() }); });
    (cred.trashedStrings || []).forEach((tsItem) => {
      list.push({
        entryId: `credstr:${tsItem.id}`,
        category: 'تفاهم‌نامه‌ها و تعهدات',
        title: tsItem.value,
        subtitle:
          tsItem.group === 'ongoingPartnerships'
            ? 'سازمان همکار'
            : tsItem.group === 'activeContracts'
              ? 'قرارداد فعال بین‌المللی'
              : 'حوزه در حال مذاکره',
        deletedAt: tsItem.deletedAt,
      });
    });

    return list;
  }

  private mutateByEntryId(entryId: string, action: 'restore' | 'purge') {
    const [kind, ...rest] = entryId.split(':');
    const id1 = rest[0];
    const id2 = rest[1];
    const id3 = rest[2];

    const clearDel = <T extends CmsVisibilityMeta>(item: T): T => ({ ...item, isDeleted: false, deletedAt: undefined });

    switch (kind) {
      case 'menu':
        this.state.menus = action === 'restore'
          ? this.state.menus.map((m) => (m.id === id1 ? clearDel(m) : m))
          : this.state.menus.filter((m) => m.id !== id1);
        break;
      case 'submenu':
        this.state.menus = this.state.menus.map((m) => {
          if (m.id !== id1) return m;
          const upd = (arr?: CmsSubMenuItem[]) =>
            arr
              ? action === 'restore'
                ? arr.map((s) => (s.id === id2 ? clearDel(s) : s))
                : arr.filter((s) => s.id !== id2)
              : undefined;
          return { ...m, children: upd(m.children), submenus: upd(m.submenus) };
        });
        break;
      case 'widget':
        if (id1 === 'eventsTicker') {
          this.state.widgets.eventsTicker = {
            ...this.state.widgets.eventsTicker,
            isDeleted: false,
            deletedAt: undefined,
            isEnabled: action === 'restore' ? true : false,
          };
        }
        break;
      case 'fcol':
        this.state.footer.columns = action === 'restore'
          ? this.state.footer.columns.map((c) => (c.id === id1 ? clearDel(c) : c))
          : this.state.footer.columns.filter((c) => c.id !== id1);
        break;
      case 'flink':
        this.state.footer.columns = this.state.footer.columns.map((c) => {
          if (c.id !== id1) return c;
          return {
            ...c,
            links: action === 'restore' ? c.links.map((l) => (l.id === id2 ? clearDel(l) : l)) : c.links.filter((l) => l.id !== id2),
          };
        });
        break;
      case 'hero': {
        const p = this.state.pages[id1];
        if (p) {
          this.state.pages[id1] = { ...p, heroDeleted: false, heroDeletedAt: undefined, heroVisible: action === 'restore' ? true : false };
        }
        break;
      }
      case 'section': {
        const p = this.state.pages[id1];
        if (p) {
          p.sections = action === 'restore' ? p.sections.map((s) => (s.id === id2 ? clearDel(s) : s)) : p.sections.filter((s) => s.id !== id2);
        }
        break;
      }
      case 'card': {
        const p = this.state.pages[id1];
        if (p) {
          p.sections = p.sections.map((s) => {
            if (s.id !== id2 || !s.cards) return s;
            return {
              ...s,
              cards: action === 'restore' ? s.cards.map((c) => (c.id === id3 ? clearDel(c) : c)) : s.cards.filter((c) => c.id !== id3),
            };
          });
        }
        break;
      }
      case 'ceo':
        this.state.ceoMessage = action === 'restore' ? clearDel(this.state.ceoMessage) : { ...DEFAULT_CEO_MESSAGE, isHidden: true, isDeleted: false };
        break;
      case 'intl':
        this.state.internationalServices = action === 'restore'
          ? this.state.internationalServices.map((s) => (s.id === id1 ? clearDel(s) : s))
          : this.state.internationalServices.filter((s) => s.id !== id1);
        break;
      case 'hm': {
        const hm = this.state.homeModules as any;
        if (hm[id1]) {
          hm[id1] = action === 'restore' ? clearDel(hm[id1]) : { ...hm[id1], isDeleted: false, isHidden: true };
        }
        break;
      }
      case 'pq':
        this.state.homeModules.problemQuestions = action === 'restore'
          ? this.state.homeModules.problemQuestions.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.homeModules.problemQuestions.filter((x) => x.id !== id1);
        break;
      case 'ap':
        this.state.homeModules.approachSteps = action === 'restore'
          ? this.state.homeModules.approachSteps.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.homeModules.approachSteps.filter((x) => x.id !== id1);
        break;
      case 'whypil':
        this.state.homeModules.whyMahaam.pillars = action === 'restore'
          ? this.state.homeModules.whyMahaam.pillars.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.homeModules.whyMahaam.pillars.filter((x) => x.id !== id1);
        break;
      case 'oppcard':
        if (this.state.homeModules.opportunityAreasHeader?.cards) {
          this.state.homeModules.opportunityAreasHeader.cards = action === 'restore'
            ? this.state.homeModules.opportunityAreasHeader.cards.map((x) => (x.id === id1 ? clearDel(x) : x))
            : this.state.homeModules.opportunityAreasHeader.cards.filter((x) => x.id !== id1);
        }
        break;
      case 'expnet':
        if (this.state.homeModules.experienceNetworkSection?.columns) {
          this.state.homeModules.experienceNetworkSection.columns = action === 'restore'
            ? this.state.homeModules.experienceNetworkSection.columns.map((x) => (x.id === id1 ? clearDel(x) : x))
            : this.state.homeModules.experienceNetworkSection.columns.filter((x) => x.id !== id1);
        }
        break;
      case 'about': {
        const ab = this.state.aboutPageContent;
        const map: Record<string, keyof CmsAboutPageContent> = {
          origin: 'origin',
          principles: 'principlesSection',
          trackRecord: 'trackRecord',
          howWorks: 'howMahaamWorks',
          trust: 'trustAndCredibility',
          bottomCta: 'bottomCta',
        };
        const key = map[id1];
        if (key && ab[key] && typeof ab[key] === 'object') {
          (ab as any)[key] = action === 'restore' ? clearDel(ab[key] as any) : { ...(ab[key] as any), isDeleted: false, isHidden: true };
        }
        break;
      }
      case 'abprin':
        this.state.aboutPageContent.principlesSection.items = action === 'restore'
          ? this.state.aboutPageContent.principlesSection.items.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.aboutPageContent.principlesSection.items.filter((x) => x.id !== id1);
        break;
      case 'abproj':
        this.state.aboutPageContent.trackRecord.projects = action === 'restore'
          ? this.state.aboutPageContent.trackRecord.projects.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.aboutPageContent.trackRecord.projects.filter((x) => x.id !== id1);
        break;
      case 'abstep':
        this.state.aboutPageContent.howMahaamWorks.steps = action === 'restore'
          ? this.state.aboutPageContent.howMahaamWorks.steps.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.aboutPageContent.howMahaamWorks.steps.filter((x) => x.id !== id1);
        break;
      case 'abpil':
        this.state.aboutPageContent.trustAndCredibility.pillars = action === 'restore'
          ? this.state.aboutPageContent.trustAndCredibility.pillars.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.aboutPageContent.trustAndCredibility.pillars.filter((x) => x.id !== id1);
        break;
      case 'ct': {
        const ct = this.state.contactPageContent;
        const map: Record<string, keyof CmsContactPageContent> = {
          intents: 'intentsSection',
          form: 'formSection',
          after: 'afterStepsSection',
          channels: 'directChannelsSection',
          faqs: 'faqsSection',
          cta: 'bottomCta',
        };
        const key = map[id1];
        if (key && ct[key]) {
          (ct as any)[key] = action === 'restore' ? clearDel(ct[key] as any) : { ...(ct[key] as any), isDeleted: false, isHidden: true };
        }
        break;
      }
      case 'ctintent':
        this.state.contactPageContent.intentsSection.items = action === 'restore'
          ? this.state.contactPageContent.intentsSection.items.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.contactPageContent.intentsSection.items.filter((x) => x.id !== id1);
        break;
      case 'ctstep':
        this.state.contactPageContent.afterStepsSection.steps = action === 'restore'
          ? this.state.contactPageContent.afterStepsSection.steps.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.contactPageContent.afterStepsSection.steps.filter((x) => x.id !== id1);
        break;
      case 'ctfaq':
        this.state.contactPageContent.faqsSection.items = action === 'restore'
          ? this.state.contactPageContent.faqsSection.items.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.contactPageContent.faqsSection.items.filter((x) => x.id !== id1);
        break;
      case 'aud':
        this.state.audiences = action === 'restore' ? this.state.audiences.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.audiences.filter((x) => x.id !== id1);
        break;
      case 'opp':
        this.state.opportunities = action === 'restore' ? this.state.opportunities.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.opportunities.filter((x) => x.id !== id1);
        break;
      case 'prog':
        this.state.specializedPrograms = action === 'restore' ? this.state.specializedPrograms.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.specializedPrograms.filter((x) => x.id !== id1);
        break;
      case 'tmarket':
        this.state.targetMarketsContent.regions = action === 'restore'
          ? this.state.targetMarketsContent.regions.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.targetMarketsContent.regions.filter((x) => x.id !== id1);
        break;
      case 'cproc':
        this.state.collaborationProcessContent.stepsSection.steps = action === 'restore'
          ? this.state.collaborationProcessContent.stepsSection.steps.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.collaborationProcessContent.stepsSection.steps.filter((x) => x.id !== id1);
        break;
      case 'netarea':
        this.state.internationalNetworkContent.connectionAreas = action === 'restore'
          ? this.state.internationalNetworkContent.connectionAreas.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.internationalNetworkContent.connectionAreas.filter((x) => x.id !== id1);
        break;
      case 'jrn':
        this.state.journeys = action === 'restore' ? this.state.journeys.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.journeys.filter((x) => x.id !== id1);
        break;
      case 'exp':
        this.state.experiences = action === 'restore' ? this.state.experiences.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.experiences.filter((x) => x.id !== id1);
        break;
      case 'ins':
        this.state.insights = action === 'restore' ? this.state.insights.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.insights.filter((x) => x.id !== id1);
        break;
      case 'faq':
        this.state.faqs = action === 'restore' ? this.state.faqs.map((x) => (x.id === id1 ? clearDel(x) : x)) : this.state.faqs.filter((x) => x.id !== id1);
        break;
      case 'legp':
        this.state.legalPages.privacy.clauses = action === 'restore'
          ? this.state.legalPages.privacy.clauses.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.legalPages.privacy.clauses.filter((x) => x.id !== id1);
        break;
      case 'legt':
        this.state.legalPages.terms.clauses = action === 'restore'
          ? this.state.legalPages.terms.clauses.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.legalPages.terms.clauses.filter((x) => x.id !== id1);
        break;
      case 'credev':
        this.state.credibility.scientificEvents = action === 'restore'
          ? this.state.credibility.scientificEvents.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.scientificEvents.filter((x) => x.id !== id1);
        break;
      case 'credip':
        this.state.credibility.completedInternationalProjects = action === 'restore'
          ? this.state.credibility.completedInternationalProjects.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.completedInternationalProjects.filter((x) => x.id !== id1);
        break;
      case 'crednp':
        this.state.credibility.completedNationalProjects = action === 'restore'
          ? this.state.credibility.completedNationalProjects.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.completedNationalProjects.filter((x) => x.id !== id1);
        break;
      case 'credcl':
        this.state.credibility.trustedClients = action === 'restore'
          ? this.state.credibility.trustedClients.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.trustedClients.filter((x) => x.id !== id1);
        break;
      case 'credlic':
        this.state.credibility.officialLicenses = action === 'restore'
          ? this.state.credibility.officialLicenses.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.officialLicenses.filter((x) => x.id !== id1);
        break;
      case 'credseal':
        this.state.credibility.institutionalSeals = action === 'restore'
          ? this.state.credibility.institutionalSeals.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.institutionalSeals.filter((x) => x.id !== id1);
        break;
      case 'credgal':
        this.state.credibility.delegationGallery = action === 'restore'
          ? this.state.credibility.delegationGallery.map((x) => (x.id === id1 ? clearDel(x) : x))
          : this.state.credibility.delegationGallery.filter((x) => x.id !== id1);
        break;
      case 'credstat':
        this.state.credibility.executiveStats = action === 'restore'
          ? this.state.credibility.executiveStats.map((x, idx) => ((x.id || String(idx)) === id1 ? clearDel(x) : x))
          : this.state.credibility.executiveStats.filter((x, idx) => (x.id || String(idx)) !== id1);
        break;
      case 'credlead':
        this.state.credibility.executiveLeadership = action === 'restore'
          ? this.state.credibility.executiveLeadership.map((x, idx) => ((x.id || String(idx)) === id1 ? clearDel(x) : x))
          : this.state.credibility.executiveLeadership.filter((x, idx) => (x.id || String(idx)) !== id1);
        break;
      case 'credsub':
        this.state.credibility.ecosystemSubsidiaries = action === 'restore'
          ? this.state.credibility.ecosystemSubsidiaries.map((x, idx) => ((x.id || String(idx)) === id1 ? clearDel(x) : x))
          : this.state.credibility.ecosystemSubsidiaries.filter((x, idx) => (x.id || String(idx)) !== id1);
        break;
      case 'credstr': {
        const trashed = this.state.credibility.trashedStrings || [];
        const target = trashed.find((t) => t.id === id1);
        if (target && action === 'restore') {
          if (target.group === 'ongoingPartnerships') {
            this.state.credibility.ongoingPartnerships.push(target.value);
          } else if (target.group === 'activeContracts') {
            this.state.credibility.internationalCommitments.activeContracts.push(target.value);
          } else {
            this.state.credibility.internationalCommitments.negotiatingRegions.push(target.value);
          }
        }
        this.state.credibility.trashedStrings = trashed.filter((t) => t.id !== id1);
        break;
      }
      default:
        break;
    }
  }

  public restoreCmsEntry(entryId: string) {
    this.mutateByEntryId(entryId, 'restore');
    this.saveState();
  }

  public purgeCmsEntry(entryId: string) {
    this.mutateByEntryId(entryId, 'purge');
    this.saveState();
  }

  public restoreAllCmsEntries() {
    const all = this.getTrashedCmsItems();
    all.forEach((e) => this.mutateByEntryId(e.entryId, 'restore'));
    this.saveState();
  }

  // Backup & Restore
  public exportBackupJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  public importBackupJson(jsonString: string): { success: boolean; error?: string } {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object') {
        return { success: false, error: 'ساختار فایل پشتیبان نامعتبر است.' };
      }
      this.state = {
        ...DEFAULT_CMS_STATE,
        ...parsed,
        pages: mergePages(parsed.pages),
        credibility: mergeCredibilityState(parsed.credibility),
        opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : DEFAULT_CMS_STATE.opportunities,
        specializedPrograms: Array.isArray(parsed.specializedPrograms)
          ? parsed.specializedPrograms
          : DEFAULT_CMS_STATE.specializedPrograms,
        targetMarketsContent: parsed.targetMarketsContent || DEFAULT_CMS_STATE.targetMarketsContent,
        collaborationProcessContent: parsed.collaborationProcessContent || DEFAULT_CMS_STATE.collaborationProcessContent,
        internationalNetworkContent: parsed.internationalNetworkContent || DEFAULT_CMS_STATE.internationalNetworkContent,
        lastUpdated: new Date().toISOString(),
      };
      this.applyThemeCssVariables(this.state.theme);
      const saveRes = this.saveState();
      if (!saveRes.ok) {
        return { success: false, error: saveRes.error };
      }
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e?.message || 'خطا در بازخوانی فایل JSON' };
    }
  }

  public resetToFactoryDefaults(): FullCmsState {
    this.state = JSON.parse(JSON.stringify(DEFAULT_CMS_STATE));
    this.applyThemeCssVariables(this.state.theme);
    this.saveState();
    return this.state;
  }
}

export const siteCmsStore = new SiteCmsStore();
