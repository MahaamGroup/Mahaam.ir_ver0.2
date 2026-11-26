/**
 * Global Site Configuration & Master Copy
 * Mahaam International Group
 */

export const siteConfig = {
  name: 'گروه بین‌المللی مهام',
  englishName: 'Mahaam International Group',
  tagline: 'توسعه فرصت‌های بین‌المللی برای متخصصان، مدیران و سرمایه‌گذاران',
  description:
    'گروه مهام با تجربه بین‌المللی و شبکه ارتباطی خود، زمینه توسعه کسب‌وکار، فعالیت حرفه‌ای و فرصت‌های اقتصادی در بازارهای منتخب را فراهم می‌کند.',
  logo: '/site_logo.png',

  navigation: [
    {
      label: 'فرصت‌های بین‌المللی',
      href: '/opportunities',
      children: [
        {
          label: 'توسعه کسب‌وکار بین‌المللی',
          href: '/opportunities/business-development',
          desc: 'توسعه بازار، ایجاد ارتباطات تجاری و ورود به بازارهای جدید',
        },
        {
          label: 'سرمایه‌گذاری و مشارکت اقتصادی',
          href: '/opportunities/investment',
          desc: 'فرصت‌های اقتصادی، پروژه‌های منتخب و مدل‌های مشارکت',
        },
        {
          label: 'ارتباطات تجاری و حرفه‌ای',
          href: '/opportunities/business-relations',
          desc: 'شبکه‌سازی، ایجاد ارتباط و توسعه همکاری بین‌المللی',
        },
        {
          label: 'اقامت و حضور بین‌المللی',
          href: '/opportunities/international-presence',
          desc: 'اقامت قانونی، حضور بین‌المللی و استقرار فردی و خانوادگی در بازارهای هدف',
        },
      ],
    },
    {
      label: 'حوزه‌های تخصصی',
      href: '/programs',
      children: [
        {
          label: 'پزشکی و سلامت',
          href: '/programs/healthcare',
          desc: 'برنامه‌های تخصصی پزشکی و ارتباطات حوزه سلامت',
        },
        {
          label: 'حقوق و خدمات حرفه‌ای',
          href: '/programs/legal',
          desc: 'شناخت ساختارهای حقوقی و ارتباطات تخصصی',
        },
        {
          label: 'مدیریت و صنعت',
          href: '/programs/management-industry',
          desc: 'شناخت صنایع، برنامه‌های مدیریتی و ارتباطات اقتصادی',
        },
        {
          label: 'تجارت و نمایشگاه‌ها',
          href: '/programs/business-exhibitions',
          desc: 'رویدادهای تخصصی، شناخت بازار و ارتباطات تجاری',
        },
      ],
    },
    {
      label: 'مخاطبان',
      href: '/audiences',
      children: [
        {
          label: 'پزشکان و متخصصان سلامت',
          href: '/audiences/health',
          desc: 'توسعه فرصت‌های حرفه‌ای و اقتصادی حوزه سلامت',
        },
        {
          label: 'وکلا و متخصصان حقوقی',
          href: '/audiences/law',
          desc: 'توسعه ارتباطات و فعالیت‌های بین‌المللی حقوقی',
        },
        {
          label: 'مدیران و صاحبان کسب‌وکار',
          href: '/audiences/management',
          desc: 'توسعه بازار، ارتباطات تجاری و فرصت‌های کسب‌وکار',
        },
        {
          label: 'سرمایه‌گذاران و کارآفرینان',
          href: '/audiences/investors',
          desc: 'بررسی فرصت‌های اقتصادی و مشارکت بین‌المللی',
        },
      ],
    },
    {
      label: 'تجربه و شبکه مهام',
      href: '/experiences',
      children: [
        {
          label: 'برخی تجربه‌های حوزه بین‌الملل',
          href: '/experiences',
          desc: 'برنامه‌های اجراشده، حوزه‌های تجربه و نمونه مسیرها',
        },
        {
          label: 'شبکه بین‌المللی',
          href: '/network',
          desc: 'ارتباطات، شرکای اجرایی و دسترسی به ظرفیت‌ها',
        },
      ],
    },
    {
      label: 'درباره مهام',
      href: '/about',
      children: [
        {
          label: 'معرفی گروه مهام',
          href: '/about#origin',
          desc: 'هویت، تجربه و زیرساخت فعالیت بین‌المللی',
        },
        {
          label: 'رویکرد فعالیت',
          href: '/about#how-it-works',
          desc: 'اصول شناخت، طراحی و توسعه مسیرهای همکاری',
        },
        {
          label: 'همکاری با مهام',
          href: '/about#collaboration-process',
          desc: 'فرآیند چهارمرحله‌ای همکاری و بررسی فرصت‌ها',
        },
      ],
    },
    { label: 'ارتباط با مهام', href: '/contact' },
  ],

  contact: {
    phone: '۰۲۱-۲۲۶۶۳۰۰۱',
    phoneSecondary: '۰۲۱-۲۲۶۶۳۰۰۲',
    rawPhone: '+982122663001',
    rawPhoneSecondary: '+982122663002',
    email: 'info@mahaam.ir',
    inquiryEmail: 'inquiry@mahaam.ir',
    address: 'تهران، خیابان جردن (نلسون ماندلا)، خیابان سلطانی (سایه)، پلاک ۸۲، طبقه چهارم',
    workingHours: 'شنبه تا چهارشنبه ۹:۳۰ الی ۱۷:۳۰',
    social: [
      { name: 'Telegram', href: 'https://t.me/MahaamGroup' },
      { name: 'Instagram', href: 'https://instagram.com/Mahaam.Group' },
      { name: 'WhatsApp', href: 'https://wa.me/MahaamGroup' },
      { name: 'LinkedIn', href: 'https://linkedin.com/company/mahaam-group' },
      { name: 'Aparat', href: 'https://aparat.com/mahaam' },
    ]
  },

  principles: [
    {
      title: 'Audience Driven',
      desc: 'ابتدا هویت و مسئله واقعی مخاطب شناخته می‌شود، نه تحمیل خدمات.'
    },
    {
      title: 'Journey Driven',
      desc: 'مخاطب در یک سیر تحلیلی و مرحله‌بندی‌شده قرار می‌گیرد.'
    },
    {
      title: 'Decision Driven',
      desc: 'هدف غایی، توانمندسازی مخاطب در تصمیم‌گیری آگاهانه و کاهش ریسک است.'
    }
  ]
};
