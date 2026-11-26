export interface NetworkConnectionArea {
  id: string;
  title: string;
  description: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface InternationalNetworkContent {
  hero: {
    kicker: string;
    kickerEn: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  infrastructureSection: {
    kicker: string;
    title: string;
    description: string;
  };
  connectionAreasTitle: string;
  connectionAreas: NetworkConnectionArea[];
  marketsSection: {
    kicker: string;
    title: string;
    description: string;
    markets: string[];
  };
  conversionSection: {
    kicker: string;
    title: string;
    description: string;
  };
  finalCta: {
    headline: string;
    buttonText: string;
  };
}

export const internationalNetworkData: InternationalNetworkContent = {
  hero: {
    kicker: 'شبکه بین‌المللی مهام',
    kickerEn: 'International Network',
    title: 'ارتباطات بین‌المللی برای ایجاد فرصت‌های جدید',
    subtitle:
      'گروه مهام با توسعه ارتباطات حرفه‌ای و همکاری با مجموعه‌های تخصصی در بازارهای مختلف، زمینه شناخت فرصت‌ها و شکل‌گیری همکاری‌های بین‌المللی را فراهم می‌کند.',
    ctaText: 'توسعه ارتباطات',
  },
  infrastructureSection: {
    kicker: 'کارکرد شبکه',
    title: 'شبکه، زیرساخت توسعه فرصت‌ها',
    description:
      'فعالیت در بازارهای بین‌المللی، علاوه بر شناخت بازار، به دسترسی به ارتباطات مناسب و شناخت محیط فعالیت نیاز دارد. گروه مهام با ایجاد و توسعه ارتباطات حرفه‌ای، زمینه تعامل میان متخصصان، مدیران، شرکت‌ها و مجموعه‌های مرتبط را فراهم می‌کند.',
  },
  connectionAreasTitle: 'حوزه‌های ارتباطی شبکه مهام',
  connectionAreas: [
    {
      id: 'net-1',
      title: 'جوامع تخصصی',
      description: 'ایجاد ارتباط با متخصصان و مجموعه‌های فعال در حوزه‌های حرفه‌ای مختلف.',
    },
    {
      id: 'net-2',
      title: 'شرکت‌ها و مجموعه‌های اقتصادی',
      description: 'فراهم کردن زمینه ارتباط با کسب‌وکارها و فعالان اقتصادی در بازارهای هدف.',
    },
    {
      id: 'net-3',
      title: 'مراکز آموزشی و حرفه‌ای',
      description: 'ایجاد امکان شناخت ساختارها، برنامه‌ها و ظرفیت‌های تخصصی در کشورهای مختلف.',
    },
    {
      id: 'net-4',
      title: 'شرکای اجرایی',
      description: 'هماهنگی با مجموعه‌های مرتبط برای توسعه مسیرهای همکاری.',
    },
  ],
  marketsSection: {
    kicker: 'جغرافیای تعامل',
    title: 'بازارهای مورد توجه',
    description:
      'گروه مهام با تمرکز بر بازارهای منتخب، زمینه شناخت فرصت‌ها و ایجاد ارتباطات مرتبط را فراهم می‌کند:',
    markets: ['اروپا', 'ژاپن', 'کره جنوبی', 'سایر بازارهای منتخب'],
  },
  conversionSection: {
    kicker: 'نتیجه تعامل',
    title: 'از ارتباط تا فرصت',
    description:
      'یک ارتباط مؤثر، زمانی ارزش ایجاد می‌کند که بتواند به شناخت بهتر، همکاری جدید یا توسعه یک مسیر اقتصادی و حرفه‌ای منجر شود. گروه مهام این ارتباطات را در مسیر ایجاد فرصت‌های قابل توسعه قرار می‌دهد.',
  },
  finalCta: {
    headline: 'فرصت‌های جدید را از مسیر ارتباطات بین‌المللی بررسی کنید',
    buttonText: 'شروع گفت‌وگو',
  },
};
