export interface TargetMarketRegion {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface TargetMarketsContent {
  hero: {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  intro: {
    kicker: string;
    title: string;
    description: string;
  };
  regions: TargetMarketRegion[];
  selectionApproach: {
    kicker: string;
    title: string;
    description: string;
  };
  finalCta: {
    headline: string;
    buttonText: string;
  };
}

export const targetMarketsData: TargetMarketsContent = {
  hero: {
    kicker: 'بازارهای هدف',
    kickerEn: 'Target Markets',
    title: 'شناخت بازارهای بین‌المللی برای توسعه فرصت‌ها',
    subtitle:
      'گروه مهام با شناخت بازارهای مختلف و ایجاد ارتباطات بین‌المللی، زمینه بررسی فرصت‌های توسعه کسب‌وکار، فعالیت حرفه‌ای و سرمایه‌گذاری را در کشورهای منتخب فراهم می‌کند.',
    ctaText: 'بررسی بازارهای هدف',
  },
  intro: {
    kicker: 'منطق انتخاب بازار',
    title: 'هر بازار، فرصت‌ها و الزامات خاص خود را دارد',
    description:
      'انتخاب یک بازار بین‌المللی، نیازمند شناخت شرایط اقتصادی، محیط کسب‌وکار، ساختارهای حرفه‌ای و ظرفیت‌های توسعه است. گروه مهام با بررسی این عوامل، زمینه انتخاب مسیرهای متناسب با اهداف و شرایط هر پروژه را فراهم می‌کند.',
  },
  regions: [
    {
      id: 'reg-europe',
      title: 'اروپا',
      subtitle: 'توسعه کسب‌وکار، فعالیت حرفه‌ای و فرصت‌های اقتصادی',
      description:
        'کشورهای اروپایی، به دلیل تنوع اقتصادی، زیرساخت‌های توسعه‌یافته و حضور گسترده شرکت‌ها و مراکز تخصصی، از بازارهای مهم مورد توجه گروه مهام هستند.',
      focusAreas: [
        'توسعه فعالیت اقتصادی',
        'ارتباطات تجاری',
        'برنامه‌های تخصصی',
        'فرصت‌های سرمایه‌گذاری',
      ],
    },
    {
      id: 'reg-east-asia',
      title: 'شرق آسیا (ژاپن و کره جنوبی)',
      subtitle: 'شناخت بازارهای پیشرفته و مدل‌های توسعه',
      description:
        'ژاپن و کره جنوبی از بازارهایی هستند که در حوزه‌های فناوری، صنعت، مدیریت و ساختارهای حرفه‌ای، فرصت‌های قابل بررسی ایجاد می‌کنند.',
      focusAreas: [
        'برنامه‌های تخصصی',
        'ارتباطات حرفه‌ای',
        'شناخت صنایع و فناوری‌ها',
        'فرصت‌های همکاری',
      ],
    },
  ],
  selectionApproach: {
    kicker: 'تناسب هدف و بازار',
    title: 'انتخاب بازار مناسب',
    description:
      'هر مسیر بین‌المللی، به تناسب میان هدف، حوزه فعالیت، ظرفیت‌ها و شرایط بازار نیاز دارد. گروه مهام زمینه بررسی این تناسب و طراحی مسیرهای قابل توسعه را فراهم می‌کند.',
  },
  finalCta: {
    headline: 'بازارهای مناسب برای توسعه فعالیت خود را بررسی کنید',
    buttonText: 'درخواست جلسه تخصصی',
  },
};
