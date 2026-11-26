export interface CollaborationProcessStep {
  id: string;
  num: string;
  title: string;
  description: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface CollaborationProcessContent {
  hero: {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  stepsSection: {
    kicker: string;
    title: string;
    steps: CollaborationProcessStep[];
  };
  rationaleSection: {
    kicker: string;
    title: string;
    description: string;
  };
  reviewableAreas: string[];
  finalCta: {
    headline: string;
    description: string;
    buttonText: string;
  };
}

export const collaborationProcessData: CollaborationProcessContent = {
  hero: {
    kicker: 'فرآیند همکاری',
    kickerEn: 'Collaboration Process',
    title: 'از شناخت فرصت تا توسعه مسیر',
    subtitle:
      'هر مسیر بین‌المللی با شناخت دقیق شرایط آغاز می‌شود. گروه مهام با بررسی اهداف، ظرفیت‌ها و فرصت‌های موجود، زمینه طراحی و توسعه مسیرهای مناسب را فراهم می‌کند.',
    ctaText: 'شروع گفت‌وگو',
  },
  stepsSection: {
    kicker: 'مراحل چهارگانه',
    title: 'یک فرآیند روشن برای توسعه فرصت‌ها',
    steps: [
      {
        id: 'cp-1',
        num: '۰۱',
        title: 'شناخت شرایط و اهداف',
        description:
          'در ابتدا، حوزه فعالیت، اهداف، ظرفیت‌ها و مسیرهای مورد نظر بررسی می‌شود تا تصویر دقیق‌تری از فرصت‌های قابل توسعه شکل بگیرد.',
      },
      {
        id: 'cp-2',
        num: '۰۲',
        title: 'طراحی مسیر مناسب',
        description:
          'بر اساس شرایط موجود، فرصت‌ها و گزینه‌های قابل بررسی شناسایی می‌شوند و چارچوب مناسب برای ادامه مسیر طراحی می‌شود.',
      },
      {
        id: 'cp-3',
        num: '۰۳',
        title: 'ایجاد ارتباطات و هماهنگی‌ها',
        description:
          'گروه مهام زمینه ارتباط با مجموعه‌ها، متخصصان و ظرفیت‌های مرتبط را فراهم می‌کند و هماهنگی‌های لازم را انجام می‌دهد.',
      },
      {
        id: 'cp-4',
        num: '۰۴',
        title: 'توسعه همکاری',
        description:
          'پس از شکل‌گیری مسیر مناسب، همکاری برای پیشبرد اهداف و توسعه فرصت‌های ایجادشده ادامه پیدا می‌کند.',
      },
    ],
  },
  rationaleSection: {
    kicker: 'تناسب اختصاصی',
    title: 'چرا این رویکرد؟',
    description:
      'فرصت‌های بین‌المللی، برای افراد و کسب‌وکارهای مختلف شرایط یکسانی ندارند. به همین دلیل، گروه مهام مسیرها را بر اساس شرایط، اهداف و ظرفیت‌های هر مجموعه طراحی و توسعه می‌کند.',
  },
  reviewableAreas: [
    'توسعه کسب‌وکار',
    'سرمایه‌گذاری',
    'فعالیت حرفه‌ای',
    'برنامه‌های تخصصی',
    'حضور بین‌المللی',
  ],
  finalCta: {
    headline: 'فرصت‌های پیش روی خود را بررسی کنید',
    description: 'شروع همکاری با یک گفت‌وگوی تخصصی درباره شرایط و اهداف آغاز می‌شود.',
    buttonText: 'درخواست جلسه تخصصی',
  },
};
