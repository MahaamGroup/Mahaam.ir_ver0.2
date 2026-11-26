export type ClientCategory = 'all' | 'health' | 'brands' | 'home_industry';

export interface ExecutiveStat {
  id?: string;
  value: string;
  label: string;
  sublabel: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface OfficialLicense {
  id: string;
  title: string;
  authority: string;
  category: 'تجاری و صادراتی' | 'دیپلماتیک و دولتی' | 'صنفی و گردشگری' | 'بانکی و بیمه‌ای';
  context: string;
  image: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface InstitutionalSeal {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href?: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  date: string;
  participants: string;
  location: string;
  scope: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface CongressReport {
  id: string;
  title: string;
  edition: string;
  venue: string;
  organizer: string;
  summary: string;
  image: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  region: string;
  image: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export interface TrustedClient {
  id: string;
  name: string;
  category: Exclude<ClientCategory, 'all'>;
  categoryLabel: string;
  image: string;
  isHidden?: boolean;
  isDeleted?: boolean;
  deletedAt?: string;
}

export const credibilityData = {
  executiveStats: [
    {
      value: '۲۵+ سال',
      label: 'سابقه علمی، فناوری و بین‌الملل',
      sublabel: 'بیش از ربع قرن سابقه اجرایی در پروژه‌های ملی، علمی و توسعه روابط بین‌الملل'
    },
    {
      value: '۸۱+ مجموعه',
      label: 'سازمان‌ها و مراکز طرف قرارداد',
      sublabel: 'بیمارستان‌ها، کلینیک‌های تخصصی، پلتفرم‌های ملی و برندهای معتبر کشور'
    },
    {
      value: '۹ دوره پیاپی',
      label: 'اعزام هیأت‌های حقوقی به لاهه',
      sublabel: 'بیش از ۳۸۰ قاضی، وکیل و استاد حقوق در نهادهای قضایی و بین‌المللی اروپا'
    },
    {
      value: '۳۱ استان',
      label: 'معرفی‌نامه رسمی شهرک‌های صنعتی',
      sublabel: 'همکاری با سازمان صنایع کوچک و شهرک‌های صنعتی و سازمان توسعه تجارت'
    },
    {
      value: '۳۳۰+ متخصص',
      label: 'برنامه‌های تخصصی خانوادگی اروپا',
      sublabel: 'اجرا شده در ۹ کشور اروپایی ویژه خانواده جامعه پزشکی و نخبگان'
    },
    {
      value: '۱۲+ مجوز',
      label: 'تأییدیه و قرارداد رسمی حاکمیتی',
      sublabel: 'وزارت امور خارجه، سازمان توسعه تجارت، میراث فرهنگی، بیمه ملت و صنوف'
    }
  ] as ExecutiveStat[],

  institutionalSeals: [
    {
      id: 'seal-tourism',
      title: 'وزارت میراث فرهنگی، گردشگری و صنایع دستی',
      subtitle: 'پروانه رسمی خدمات مسافرتی و گردشگری «گردشگران دنیای مهام»',
      image: '/mahaam-assets/seals/seal-ministry-tourism.png',
      href: '/about#official-licenses'
    },
    {
      id: 'seal-anjoman',
      title: 'انجمن صنفی مدیران فنی دفاتر خدمات مسافرتی',
      subtitle: 'دبیرخانه رسمی انجمن صنفی استان تهران',
      image: '/mahaam-assets/seals/seal-anjoman.png',
      href: '/about#official-licenses'
    },
    {
      id: 'seal-enamad',
      title: 'نماد اعتماد الکترونیکی (اینماد)',
      subtitle: 'وزارت صنعت، معدن و تجارت',
      image: '/mahaam-assets/seals/seal-enamad.png',
      href: '/about#official-licenses'
    },
    {
      id: 'seal-samandehi',
      title: 'نشان ملی ثبت رسانه‌های دیجیتال',
      subtitle: 'ستاد ساماندهی پایگاه‌های اینترنتی',
      image: '/mahaam-assets/seals/seal-samandehi.png',
      href: '/about#official-licenses'
    }
  ] as InstitutionalSeal[],

  officialLicenses: [
    {
      id: 'lic-tpo-france-expo',
      title: 'مجوز رسمی اعزام هیأت تجاری به فرانسه',
      authority: 'سازمان توسعه تجارت ایران (وزارت صمت)',
      category: 'تجاری و صادراتی',
      context: 'مجوز رسمی برنامه‌ریزی و اعزام هیأت‌های تجاری و بازاریابی تخصصی به کشور فرانسه با هدف توسعه صادرات و نشست‌های B2B.',
      image: '/mahaam-assets/licenses/lic-tpo-france-expo.jpg'
    },
    {
      id: 'lic-tpo-sival-france',
      title: 'معرفی‌نامه اعزام هیأت بازاریابی نمایشگاه SIVAL فرانسه',
      authority: 'سازمان توسعه تجارت ایران',
      category: 'تجاری و صادراتی',
      context: 'مجوز اعزام هیأت ۲۰ تا ۳۰ نفره از مدیران و کارشناسان صنعت باغبانی به شهر آنژه فرانسه (دی ۱۳۹۶).',
      image: '/mahaam-assets/licenses/lic-tpo-sival-france.jpg'
    },
    {
      id: 'lic-tpo-anuga-germany',
      title: 'مجوز اعزام هیأت تجاری نمایشگاه ANUGA آلمان',
      authority: 'سازمان توسعه تجارت ایران',
      category: 'تجاری و صادراتی',
      context: 'مجوز رسمی اعزام صاحبان صنایع و مدیران صنایع غذایی به نمایشگاه بین‌المللی کلن آلمان (مهر ۱۳۹۶).',
      image: '/mahaam-assets/licenses/lic-tpo-anuga-germany.jpg'
    },
    {
      id: 'lic-mfa-france-embassy',
      title: 'معرفی‌نامه رسمی به سفارت جمهوری اسلامی ایران در فرانسه',
      authority: 'وزارت امور خارجه جمهوری اسلامی ایران',
      category: 'دیپلماتیک و دولتی',
      context: 'معرفی‌نامه رسمی دیپلماتیک جهت تسهیل امور کنسولی، دیدارهای تخصصی و هماهنگی‌های اجرایی هیأت‌های گروه بین‌المللی مهام.',
      image: '/mahaam-assets/licenses/lic-mfa-france-embassy.jpg'
    },
    {
      id: 'lic-tpo-general',
      title: 'معرفی‌نامه رسمی سازمان توسعه تجارت ایران',
      authority: 'سازمان توسعه تجارت ایران',
      category: 'تجاری و صادراتی',
      context: 'تأییدیه صلاحیت گروه بین‌المللی مهام در برگزاری پاویون‌ها، کارگاه‌های بازاریابی و اعزام هیأت‌های تجاری.',
      image: '/mahaam-assets/licenses/lic-tpo-general.jpg'
    },
    {
      id: 'lic-isipo-31-provinces',
      title: 'ابلاغیه معرفی گروه مهام به شرکت‌های شهرک‌های صنعتی ۳۱ استان',
      authority: 'سازمان صنایع کوچک و شهرک‌های صنعتی ایران',
      category: 'دیپلماتیک و دولتی',
      context: 'معرفی‌نامه سراسری به مدیران کل شهرک‌های صنعتی تمام استان‌های کشور در خصوص توانمندی‌های اعزام و توانمندسازی بین‌المللی واحدهای تولیدی.',
      image: '/mahaam-assets/licenses/lic-isipo-31-provinces.jpg'
    },
    {
      id: 'lic-mimt-tunisia',
      title: 'معرفی‌نامه توسعه روابط تجاری با کشور تونس',
      authority: 'وزارت صنعت، معدن و تجارت و اتاق اصناف',
      category: 'تجاری و صادراتی',
      context: 'همکاری رسمی جهت تسهیل ارتباطات تجاری و بررسی بازارهای هدف شمال آفریقا و حوزه مدیترانه.',
      image: '/mahaam-assets/licenses/lic-mimt-tunisia.jpg'
    },
    {
      id: 'lic-anjoman-reg',
      title: 'مجوز ثبت انجمن صنفی مدیران فنی دفاتر خدمات مسافرتی',
      authority: 'وزارت تعاون، کار و رفاه اجتماعی',
      category: 'صنفی و گردشگری',
      context: 'آگهی و مجوز رسمی ثبت انجمن صنفی مدیران فنی استان تهران به میزبانی و تولی‌گری مجموعه مدیریتی گروه مهام.',
      image: '/mahaam-assets/licenses/lic-anjoman-reg.jpg'
    },
    {
      id: 'lic-anjoman-decree',
      title: 'حکم دبیر انجمن صنفی مدیران فنی دفاتر خدمات مسافرتی',
      authority: 'انجمن صنفی کارگری مدیران فنی استان تهران',
      category: 'صنفی و گردشگری',
      context: 'حکم رسمی انتصاب مهندس فرشاد زمانپور (مدیرعامل گروه بین‌المللی مهام) به عنوان دبیر انجمن صنفی.',
      image: '/mahaam-assets/licenses/lic-anjoman-decree.jpg'
    },
    {
      id: 'lic-agency-renewal',
      title: 'پروانه بهره‌برداری شرکت خدمات مسافرتی «گردشگران دنیای مهام»',
      authority: 'وزارت میراث فرهنگی، گردشگری و صنایع دستی',
      category: 'صنفی و گردشگری',
      context: 'مجوز رسمی و تمدیدشده فعالیت بازوی اجرایی گردشگری و لجستیک بین‌المللی گروه مهام.',
      image: '/mahaam-assets/licenses/lic-agency-renewal.jpg'
    },
    {
      id: 'lic-bimeh-mellat',
      title: 'توافق‌نامه همکاری رسمی با شرکت بیمه ملت',
      authority: 'شرکت سهامی بیمه ملت',
      category: 'بانکی و بیمه‌ای',
      context: 'همکاری ساختاری در ارائه پوشش‌های بیمه‌ای و خدمات رفاهی-اعتباری سازمانی در قالب شبکه مشترک.',
      image: '/mahaam-assets/licenses/lic-bimeh-mellat.jpg'
    },
    {
      id: 'lic-kanoon-bankdari',
      title: 'تفاهم‌نامه همکاری با کانون بانک‌داری اجتماعی',
      authority: 'کانون بانک‌داری اجتماعی',
      category: 'بانکی و بیمه‌ای',
      context: 'همکاری راهبردی در توسعه سامانه اعتبار شهروندی و ابزارهای تسهیلات سازمانی ویژه پرسنل نهادها.',
      image: '/mahaam-assets/licenses/lic-kanoon-bankdari.jpeg'
    }
  ] as OfficialLicense[],

  completedInternationalProjects: [
    {
      id: 'intl-1',
      title: 'هیأت تجاری صنعت چاپ، کاغذ و بسته‌بندی در نمایشگاه جهانی IGAS 2018 ژاپن',
      date: 'مرداد ۱۳۹۷',
      participants: '۱۲ نفر از اعضای اتحادیه صادرکنندگان صنعت چاپ ایران',
      location: 'توکیو، ژاپن',
      scope: 'بازاریابی، بازارسنجی، آشنایی با پیشرفته‌ترین تجهیزات چاپ و برگزاری نشست‌های مستقیم B2B با تأمین‌کنندگان ژاپنی.'
    },
    {
      id: 'intl-2',
      title: 'برنامه بازدید تخصصی وکلا و حقوق‌دانان ایران از نظام قضایی اروپا (دوره نهم)',
      date: 'تیر ۱۳۹۷',
      participants: '۷۳ نفر از وکلا و حقوق‌دانان کشور',
      location: 'سوئیس، بلژیک، فرانسه و هلند (دیوان بین‌المللی لاهه)',
      scope: 'شناخت میدانی ساختار قضایی بین‌الملل، بازدید از دیوان داوری لاهه، مقر سازمان ملل و نهادهای حقوقی اروپا.'
    },
    {
      id: 'intl-3',
      title: 'برنامه بازدید تخصصی وکلا و حقوق‌دانان از نظام قضایی اروپا (دوره‌های هفتم و هشتم)',
      date: 'آبان و بهمن ۱۳۹۶',
      participants: '۳۰ نفر از اساتید، قضات، وکلا و حقوق‌دانان',
      location: 'سوئیس، بلژیک، فرانسه و هلند',
      scope: 'تعامل حقوقی و کسب تجربیات ملموس درباره فرآیندهای حقوق بین‌الملل و رویه‌های قضایی اروپا.'
    },
    {
      id: 'intl-4',
      title: 'اعزام هیأت تجاری و بازاریابی نمایشگاه باغبانی و گل و گیاه SIVAL 2018',
      date: 'دی ۱۳۹۶',
      participants: '۲۰ تا ۳۰ نفر از صاحبان صنایع و مدیران باغبانی',
      location: 'آنژه، فرانسه',
      scope: 'بازارسنجی تجهیزات کشاورزی مدرن و برپایی نشست‌های تجاری مشترک با شرکت‌های اروپایی.'
    },
    {
      id: 'intl-5',
      title: 'اعزام هیأت تجاری نمایشگاه بین‌المللی مواد غذایی ANUGA 2017',
      date: 'مهر ۱۳۹۶',
      participants: '۲۰ تا ۳۰ نفر از صاحبان صنایع و فعالان صنعت غذا',
      location: 'کلن، آلمان',
      scope: 'بازاریابی صادراتی، ارزیابی فناوری‌های بسته‌بندی و زنجیره تأمین مواد غذایی اروپا و نشست‌های B2B.'
    },
    {
      id: 'intl-6',
      title: 'برنامه بازدید تخصصی وکلا و حقوق‌دانان از نظام قضایی اروپا (دوره‌های پنجم و ششم)',
      date: 'شهریور و مهر ۱۳۹۶',
      participants: '۲۰ نفر از اساتید، قضات و وکلا',
      location: 'سوئیس، بلژیک، فرانسه و هلند',
      scope: 'بررسی نظام داوری تجاری، حقوق قراردادهای بین‌المللی و سازمان‌های اروپایی.'
    },
    {
      id: 'intl-7',
      title: 'دوره آموزشی (Workshop) باغبانی و بازدید تخصصی از جشنواره گل کوکنهوف',
      date: 'اردیبهشت ۱۳۹۶',
      participants: '۲۳ نفر از فعالان و اعضای انجمن گل و گیاه',
      location: 'هلند',
      scope: 'کارگاه تخصصی زنجیره ارزش گل و گیاه و بازدید میدانی از مراکز پرورش هلند.'
    },
    {
      id: 'intl-8',
      title: 'بازدید اختصاصی (VIP) پزشکان استان قم از سیستم درمانی و بیمارستان‌های اروپا',
      date: 'مهر ۱۳۹۵',
      participants: 'مدیران ارشد مراکز بهداشتی و درمانی استان',
      location: 'ایتالیا، اسپانیا و فرانسه',
      scope: 'ارتقاء روابط حرفه‌ای و بررسی میدانی استانداردهای مدیریت بیمارستانی و کلینیکی.'
    },
    {
      id: 'intl-9',
      title: 'بازدید اختصاصی (VIP) پزشکان استان خوزستان از مراکز درمانی اروپا',
      date: 'مرداد ۱۳۹۵',
      participants: 'متخصصین و مدیران مراکز درمانی استان',
      location: 'سوئیس و هلند',
      scope: 'آشنایی با استانداردهای بالینی و فناوری‌های نوین تشخیص و درمان.'
    },
    {
      id: 'intl-10',
      title: 'بازدید اختصاصی (VIP) مدیران ارشد حقوقی قطار شهری مشهد',
      date: 'مهر ۱۳۹۵',
      participants: 'مدیران ارشد حقوقی شهرداری و قطار شهری مشهد',
      location: 'سوئیس، فرانسه و هلند',
      scope: 'مطالعه قوانین و حقوق حمل‌ونقل ریلی شهری پیشرفته جهت تدوین طرح‌ها و لوایح پیشنهادی قانونگذاری.'
    },
    {
      id: 'intl-11',
      title: 'بازدید اختصاصی (VIP) مدیران ارشد حقوقی شرکت توزیع نیروی برق استان تهران',
      date: 'شهریور ۱۳۹۵',
      participants: '۵ نفر از مدیران ارشد دایره حقوقی توزیع برق تهران',
      location: 'سوئیس، فرانسه و هلند',
      scope: 'مطالعه تطبیقی حقوق انرژی و مقررات بین‌المللی شبکه‌های توزیع نیرو.'
    },
    {
      id: 'intl-12',
      title: 'بازدید تخصصی وکلا و حقوق‌دانان کانون مرکزی وکلای دادگستری ایران',
      date: 'شهریور ۱۳۹۴',
      participants: '۲۵ نفر از اساتید، وکلا و حقوق‌دانان کانون مرکز',
      location: 'اتریش، فرانسه و هلند',
      scope: 'آشنایی عمیق با نظام قضایی قاره‌ای و مؤسسات داوری بین‌المللی.'
    },
    {
      id: 'intl-13',
      title: 'بازدید تخصصی مدیران آموزش ایران از نظام مدارس آلمان و اتریش',
      date: 'آذر ۱۳۹۳',
      participants: '۴۳ نفر از مدیران مراکز آموزشی کشور',
      location: 'آلمان و اتریش',
      scope: 'انتقال تجربیات مدیریت آموزشی، مهارت‌آموزی و الگوسازی مدارس پیشرو اروپا.'
    },
    {
      id: 'intl-14',
      title: 'طرح بازدید از نظام آموزشی و سیستم‌های یادگیری کشور ژاپن',
      date: 'بهمن ۱۳۹۲',
      participants: '۴۵ نفر از مدیران مراکز آموزشی و وزارت آموزش و پرورش',
      location: 'توکیو، ژاپن',
      scope: 'بررسی دقیق استانداردهای تعلیم و تربیت و ساختار یادگیری در مدارس ژاپن.'
    },
    {
      id: 'intl-15',
      title: 'برنامه‌های تخصصی-رفاهی ویژه خانواده جامعه متخصصین در اروپا',
      date: 'از سال ۱۳۹۱ تاکنون',
      participants: 'بیش از ۳۳۰ نفر از پزشکان، متخصصان و خانواده‌ها',
      location: 'اتریش، آلمان، سوئیس، فرانسه، بلژیک، هلند، ایتالیا، پرتغال، اسپانیا',
      scope: 'طراحی سفرهای اختصاصی و محیط‌شناسی امن و هدفمند ویژه نخبگان و خانواده‌های ایشان.'
    }
  ] as ProjectRecord[],

  completedNationalProjects: [
    {
      id: 'nat-1',
      title: 'متولی ایجاد «مرکز مطالعات استراتژیک گردشگری»',
      date: 'مستمر',
      participants: 'موسسه علم و اندیشه مهام و سازمان میراث فرهنگی',
      location: 'سراسر کشور',
      scope: 'انجام پژوهش‌های کاربردی، مطالعات بنیادین و ارائه مشاوره‌های راهبردی به سطوح تصمیم‌گیری کلان کشور.'
    },
    {
      id: 'nat-2',
      title: 'طراحی سامانه مرکزی مخزن اشیاء یادگیری «سازمان بنادر و کشتیرانی کشور»',
      date: 'سال ۱۳۹۵',
      participants: 'مدیران، اساتید و فراگیران سازمان بنادر',
      location: 'تهران و بنادر کشور',
      scope: 'معماری نظام یاددهی-یادگیری الکترونیکی (LOR) با گزارش‌های توصیفی تحلیلی.'
    },
    {
      id: 'nat-3',
      title: 'پیاده‌سازی مخزن اشیاء یادگیری الکترونیکی «سازمان نظام مهندسی ایران»',
      date: 'سال ۱۳۹۴',
      participants: 'اعضای سازمان نظام مهندسی سراسر کشور',
      location: 'ایران',
      scope: 'توسعه بستر استاندارد Distance-Learning مبتنی بر زیرساخت‌های بومی.'
    },
    {
      id: 'nat-4',
      title: 'مشاوره سیستم یکپارچه ارتباط با کارشناسان آموزشی «دفتر تألیف کتب درسی»',
      date: 'سال ۱۳۹۴',
      participants: 'دفتر تألیف کتب آموزشی آموزش و پرورش',
      location: 'ایران',
      scope: 'یکپارچه‌سازی تعامل علمی میان مؤلفان و کارشناسان آموزشی کشور.'
    },
    {
      id: 'nat-5',
      title: 'طراحی جامع‌ترین مخزن اشیاء یادگیری آموزشی «دفتر تکنولوژی آموزشی کشور»',
      date: 'سال ۱۳۹۴',
      participants: 'طرح مشترک با شرکت ملی صنایع آموزشی ایران',
      location: 'سراسر مدارس کشور',
      scope: 'راه‌اندازی، توسعه و بهره‌برداری از بانک جامع محتوای استاندارد آموزشی.'
    },
    {
      id: 'nat-6',
      title: 'تشکیل و توسعه کمیته آموزش، پژوهش و بهسازی منابع انسانی «خانه صنعتکاران ایران»',
      date: 'سال ۱۳۹۴',
      participants: 'صاحبان صنایع و مدیران صنعتی کشور',
      location: 'ایران',
      scope: 'ارتقاء سرمایه انسانی واحدهای صنعتی و توانمندسازی مدیران تولید.'
    },
    {
      id: 'nat-7',
      title: 'بزرگ‌ترین مخزن اشیاء یادگیری ریاضی خاورمیانه در «خانه ریاضی آموزش و پرورش»',
      date: '۱۳۹۱ تا ۱۳۹۶ (۵ سال)',
      participants: 'دبیران و دانش‌آموزان سراسر کشور',
      location: 'ایران',
      scope: 'مشاور و مجری انحصاری طرح مهام در تولید محتوای تعاملی و مخزن دانش ریاضی.'
    },
    {
      id: 'nat-8',
      title: 'طرح هوشمندسازی مدارس کشور با «شرکت صنایع آموزشی ایران»',
      date: '۱۳۹۲ تا ۱۳۹۷ (۵ سال)',
      participants: 'شبکه مدارس هوشمند ایران',
      location: 'ایران',
      scope: 'مشاوره و اجرای پروژه‌های کلان تولید محتوای الکترونیکی استاندارد.'
    },
    {
      id: 'nat-9',
      title: 'مشاور و مجری انحصاری محتوای الکترونیکی «شرکت ملی خدمات انفورماتیک ایران»',
      date: '۱۳۹۱ تا ۱۳۹۴ (۳ سال)',
      participants: 'شرکت خدمات انفورماتیک (بانکداری و پرداخت)',
      location: 'تهران',
      scope: 'طراحی و تولید سامانه‌های آموزش سازمانی تخصصی حوزه بانکی و IT.'
    },
    {
      id: 'nat-10',
      title: 'طرح هما با «مجتمع فنی تهران» (برنده جایزه ستاره فناوری ایران)',
      date: '۱۳۹۰ تا ۱۳۹۳ (۳ سال)',
      participants: 'مراکز آموزشی مجتمع فنی تهران',
      location: 'تهران',
      scope: 'اجرای انحصاری پروژه تحول دیجیتال یادگیری که موفق به کسب جایزه ستاره فناوری ایران گردید.'
    },
    {
      id: 'nat-11',
      title: 'طراحی و استقرار سامانه و محتوای الکترونیکی دانشگاه‌های پیام نور و آزاد اسلامی',
      date: '۱۳۸۹ تا ۱۳۹۱',
      participants: 'دانشگاه پیام نور، آزاد تهران غرب و تهران جنوب',
      location: 'تهران و شعب سراسری',
      scope: 'تقدیر شده به عنوان برترین مجموعه تولیدکننده محتوای الکترونیکی آموزشی کشور.'
    },
    {
      id: 'nat-12',
      title: 'مشاوره و اجرای آموزش الکترونیکی «شرکت ملی صنایع پتروشیمی ایران»',
      date: '۱۳۸۶ تا ۱۳۹۱ (۵ سال)',
      participants: 'صنایع پتروشیمی ایران',
      location: 'عسلویه، ماهشهر و تهران',
      scope: 'تقدیر شده به عنوان برترین تولیدکننده محتوای الکترونیکی آموزشی تخصصی صنعت نفت و پتروشیمی.'
    },
    {
      id: 'nat-13',
      title: 'برگزاری و مدیریت ده‌ها کنگره آموزش مدون پزشکی (CME) و همایش‌های سراسری',
      date: 'از سال ۱۳۸۱ و ۱۳۸۲ تاکنون',
      participants: 'انجمن‌های تخصصی پزشکی، تجاری و فرهنگی',
      location: 'مراکز همایش بین‌المللی کشور',
      scope: 'مدیریت اجرایی کنگره‌های پزشکی، پورتال‌های نرم‌افزاری، ثبت‌نام علمی و حمایت‌های تخصصی.'
    }
  ] as ProjectRecord[],

  ongoingPartnerships: [
    'اتاق بازرگانی، صنایع، معادن و کشاورزی ایران و اتاق‌های بازرگانی استان‌ها',
    'اتاق‌های دوستی مشترک ایران و کشورهای خارجی',
    'شرکت شهرک‌های صنعتی ایران و ۳۱ شرکت شهرک‌های صنعتی استانی',
    'اتحادیه‌ها و انجمن‌های صنفی تخصصی کشور',
    'تعدادی از فدراسیون‌های ورزشی ملی',
    'وزارت‌خانه‌ها و معاونت‌های ذی‌ربط دولتی',
    'شرکت ملی نفت ایران و زیرمجموعه‌های صنعت انرژی',
    'سازمان میراث فرهنگی ایران، استان تهران و چندین استان دیگر',
    'دانشگاه‌ها و مراکز تحقیقاتی معتبر داخلی و خارجی',
    'بیمارستان‌ها و مراکز درمانی پیشرو در حوزه گردشگری درمانی و سلامت (IPD)'
  ],

  medicalCongressSupports1403: [
    {
      id: 'cong-spine',
      title: 'کنگره سالانه جراحی ستون فقرات',
      edition: 'هفتمین دوره',
      venue: 'سالن همایش دکتر قرضی، بیمارستان میلاد تهران',
      organizer: 'انجمن جراحان مغز و اعصاب ایران',
      summary: 'حمایت مادی و معنوی گروه بین‌المللی مهام و ارائه مشاوره‌های اختصاصی ویزا و سفرهای علمی-خانوادگی به جراحان ستون فقرات.',
      image: '/mahaam-assets/gallery/congress-01.jpg'
    },
    {
      id: 'cong-plastic',
      title: 'کنگره بین‌المللی جراحان پلاستیک و زیبایی ایران',
      edition: 'بیست و چهارمین دوره',
      venue: 'هتل اسپیناس پالاس تهران',
      organizer: 'انجمن جراحان پلاستیک و زیبایی ایران',
      summary: 'پنج روز حضور فعال کارشناسان گروه مهام جهت معرفی تورهای کنگره‌های جهانی و راهنمایی دریافت روادید تخصصی پزشکان.',
      image: '/mahaam-assets/gallery/congress-02.jpg'
    },
    {
      id: 'cong-gp',
      title: 'همایش سالانه انجمن پزشکان عمومی ایران',
      edition: 'دوره سالانه',
      venue: 'مرکز همایش‌های بین‌المللی رازی تهران',
      organizer: 'انجمن پزشکان عمومی ایران',
      summary: 'حمایت مادی و معنوی و انتقال تجربیات تخصصی در زمینه بازدیدهای علمی-درمانی و برنامه‌های خانوادگی ویژه جامعه پزشکی.',
      image: '/mahaam-assets/gallery/congress-03.jpg'
    },
    {
      id: 'cong-endo',
      title: 'کنگره بین‌المللی اندودانتیست‌های ایران',
      edition: 'بیست و یکمین دوره',
      venue: 'مرکز همایش‌های بین‌المللی برج میلاد تهران',
      organizer: 'انجمن اندودانتیست‌های ایران',
      summary: 'معرفی برنامه‌های شرکت در سمپوزیوم‌های دندانپزشکی دنیا و پاسخگویی مستقیم به پرسش‌های متخصصین درمان ریشه از سراسر کشور.',
      image: '/mahaam-assets/gallery/congress-04.jpg'
    },
    {
      id: 'cong-breast',
      title: 'کنگره بین‌المللی سرطان پستان',
      edition: 'هجدهمین دوره',
      venue: 'مرکز همایش‌های هتل قلب تهران',
      organizer: 'مرکز تحقیقات سرطان دانشگاه علوم پزشکی شهید بهشتی',
      summary: 'حمایت رسمی از این رویداد علمی با حضور متخصصین انکولوژی، جراحی و ژنتیک سراسر کشور و مشاوره برنامه‌های علمی بین‌المللی.',
      image: '/mahaam-assets/gallery/congress-05.jpg'
    }
  ] as CongressReport[],

  delegationGallery: [
    {
      id: 'gal-01',
      title: 'حضور هیأت تخصصی در کلاس علمی دانشگاه سوربون پاریس',
      region: 'پاریس، فرانسه',
      image: '/mahaam-assets/gallery/delegation-01.jpg'
    },
    {
      id: 'gal-09',
      title: 'مقر سازمان ملل متحد و نهادهای بین‌المللی',
      region: 'ژنو، سوئیس',
      image: '/mahaam-assets/gallery/delegation-09.jpg'
    },
    {
      id: 'gal-10',
      title: 'ساختمان رسمی سازمان ملل متحد در ژنو',
      region: 'ژنو، سوئیس',
      image: '/mahaam-assets/gallery/delegation-10.jpg'
    },
    {
      id: 'gal-02',
      title: 'بازدید میدانی گروه اعزامی از صحن دانشگاه سوربون',
      region: 'پاریس، فرانسه',
      image: '/mahaam-assets/gallery/delegation-02.jpg'
    },
    {
      id: 'gal-03',
      title: 'سردر تاریخی دانشگاه سوربون پاریس',
      region: 'پاریس، فرانسه',
      image: '/mahaam-assets/gallery/delegation-03.jpg'
    },
    {
      id: 'gal-04',
      title: 'بخش آثار هخامنشی در موزه لوور پاریس',
      region: 'پاریس، فرانسه',
      image: '/mahaam-assets/gallery/delegation-04.jpg'
    },
    {
      id: 'gal-11',
      title: 'موزه تاریخ طبیعی وین در برنامه مدیران آموزشی و متخصصان',
      region: 'وین، اتریش',
      image: '/mahaam-assets/gallery/delegation-11.jpg'
    },
    {
      id: 'gal-05',
      title: 'بازدید صنعتی-توریستی از کارخانه و خانه شکلات سوئیس',
      region: 'سوئیس',
      image: '/mahaam-assets/gallery/delegation-05.jpg'
    }
  ] as GalleryPhoto[],

  executiveLeadership: [
    {
      name: 'مهندس فرشاد زمانپور',
      role: 'مدیرعامل گروه بین‌المللی مهام · دبیر انجمن صنفی مدیران فنی استان تهران',
      bio: 'بیش از ۲۵ سال فعالیت راهبردی در پروژه‌های ملی آموزش الکترونیکی، پیوند میان صنعت و علم، و طراحی نظام اعزام هیأت‌های تخصصی و تجاری به اروپا و ژاپن.'
    },
    {
      name: 'مهندس بهروز امیری',
      role: 'معاون بازرگانی',
      bio: 'هدایت قراردادهای سازمانی، توسعه شبکه شرکای تجاری داخلی و بین‌المللی و هماهنگی اتاق‌های بازرگانی و سندیکاهای صنعتی.'
    },
    {
      name: 'خانم حدیث امینی',
      role: 'مدیریت روابط امور مشتریان و سازمان‌ها',
      bio: 'پشتیبانی ارتباطات سازمانی با بیش از ۸۰ کلینیک، بیمارستان و برند طرف قرارداد و پیگیری مستمر کیفیت تجربه مراجعان.'
    },
    {
      name: 'خانم ساناز سعادت',
      role: 'کارشناس ارشد آموزش و هماهنگی علمی',
      bio: 'برنامه‌ریزی کارگاه‌های تخصصی، تعاملات دانشگاهی و تنظیم محتوای برنامه‌های بازدید علمی-حرفه‌ای.'
    }
  ],

  ecosystemSubsidiaries: [
    {
      title: 'شرکت خدمات مسافرتی «گردشگران دنیای مهام»',
      authority: 'مجوز رسمی از وزارت میراث فرهنگی، گردشگری و صنایع دستی',
      desc: 'بازوی رسمی اجرایی در امور روادید، لجستیک بین‌المللی، رزرواسیون سازمانی و برگزاری سفرهای علمی، تجاری و خانوادگی نخبگان.'
    },
    {
      title: 'موسسه علم و اندیشه مهام (مرکز مطالعات استراتژیک گردشگری)',
      authority: 'با مشارکت سازمان میراث فرهنگی، صنایع دستی و گردشگری',
      desc: 'متولی پژوهش‌های کاربردی، مطالعات زیربنایی و تدوین الگوریتم‌های تصمیم‌گیری تخصصی در مقیاس ملی و فرامرزی.'
    },
    {
      title: 'دبیرخانه انجمن صنفی مدیران فنی استان تهران',
      authority: 'ثبت رسمی وزارت تعاون، کار و رفاه اجتماعی',
      desc: 'تنظیم استانداردهای حرفه‌ای مدیریت فنی دفاتر خدمات مسافرتی و آموزش کادر اجرایی متخصص کشور.'
    },
    {
      title: 'سامانه اعتبار شهروندی و رفاهی سازمان‌ها (CartApp)',
      authority: 'تسهیلات اعتباری متصل به ۸۱+ مرکز طرف قرارداد',
      desc: 'ارائه اعتبارات نقدی و تسهیلات قرض‌الحسنه جهت ارتقاء قدرت خرید کارکنان سازمان‌ها در حوزه‌های درمان، خدمات، کالا و سفر.'
    }
  ],

  internationalCommitments: {
    activeContracts: ['کره جنوبی', 'ترکیه', 'گرجستان', 'اوکراین'],
    negotiatingRegions: ['ژاپن', 'آلمان', 'فرانسه', 'هلند', 'سوئیس', 'بلژیک', 'اسپانیا', 'نروژ', 'ایرلند', 'مجارستان', 'هند', 'اتحادیه اروپا و آمریکای شمالی']
  },

  trustedClients: [
    // سلامت، بیمارستان‌ها و کلینیک‌ها
    { id: 'client-01', name: 'کلینیک عرفان سعادت‌آباد', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-01.png' },
    { id: 'client-02', name: 'کلینیک عرفان نیایش', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-02.png' },
    { id: 'client-03', name: 'کلینیک دندانپزشکی عرفان نیایش', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-03.png' },
    { id: 'client-04', name: 'رادیولوژی ساعی', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-04.png' },
    { id: 'client-05', name: 'مرکز درمان ناباروری مام', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-05.png' },
    { id: 'client-06', name: 'کلینیک یادمان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-06.png' },
    { id: 'client-15', name: 'کلینیک مغز و اعصاب ذهن برتر ایرانیان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-15.png' },
    { id: 'client-25', name: 'کلینیک مغز و شناخت', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-25.png' },
    { id: 'client-26', name: 'کلینیک مغز و اعصاب ذهن رها', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-26.png' },
    { id: 'client-27', name: 'کلینیک کودکان پگاه', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-27.png' },
    { id: 'client-28', name: 'کلینیک قلب شما', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-28.png' },
    { id: 'client-30', name: 'کلینیک فیزیوتراپی یاسین', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-30.png' },
    { id: 'client-31', name: 'کلینیک فیزیوتراپی مریم راستگو', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-31.png' },
    { id: 'client-33', name: 'کلینیک فیزیوتراپی بمانی', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-33.png' },
    { id: 'client-34', name: 'کلینیک فیزیوتراپی پارمین', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-34.png' },
    { id: 'client-36', name: 'کلینیک فیزیوتراپی اریکه پرسپولیس', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-36.png' },
    { id: 'client-37', name: 'کلینیک فیزیوتراپی افق روشن', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-37.png' },
    { id: 'client-38', name: 'کلینیک فیزیوتراپی آلفا', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-38.png' },
    { id: 'client-39', name: 'کلینیک فیزیوتراپی آرکا', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-39.png' },
    { id: 'client-40', name: 'کلینیک شنوایی‌سنجی آواج', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-40.png' },
    { id: 'client-41', name: 'کلینیک سپید ارتوپدی', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-41.png' },
    { id: 'client-42', name: 'کلینیک روانشناسی ذهن‌آرا', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-42.png' },
    { id: 'client-43', name: 'کلینیک روانشناسی مهر', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-43.png' },
    { id: 'client-44', name: 'کلینیک روانشناسی سعادت', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-44.png' },
    { id: 'client-45', name: 'کلینیک روانشناسی حال خوب', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-45.png' },
    { id: 'client-46', name: 'کلینیک روانشناسی بهارنو', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-46.png' },
    { id: 'client-47', name: 'کلینیک دیابت تابان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-47.png' },
    { id: 'client-48', name: 'کلینیک دندانپزشکی لبخند سپید شرق', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-48.png' },
    { id: 'client-49', name: 'کلینیک دندانپزشکی کام', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-49.png' },
    { id: 'client-50', name: 'کلینیک دندانپزشکی سلامت', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-50.png' },
    { id: 'client-51', name: 'کلینیک دندانپزشکی زهره', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-51.png' },
    { id: 'client-52', name: 'کلینیک دندانپزشکی ایران‌زمین', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-52.png' },
    { id: 'client-53', name: 'کلینیک درد مهرگان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-53.png' },
    { id: 'client-54', name: 'کلینیک دکتر احمدی', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-54.png' },
    { id: 'client-55', name: 'کلینیک دندانپزشکی ارکیده', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-55.png' },
    { id: 'client-56', name: 'کلینیک بینایی‌سنجی آسمان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-56.png' },
    { id: 'client-57', name: 'کلینیک چشم‌پزشکی بصیر', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-57.png' },
    { id: 'client-58', name: 'کلینیک چشم سلامت غرب', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-58.png' },
    { id: 'client-59', name: 'کلینیک ارتوپدی فنی سیاتیک', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-59.png' },
    { id: 'client-60', name: 'کلینیک ارتوپدی آرمان', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-60.png' },
    { id: 'client-61', name: 'کلینیک آرمان الهیه', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-61.png' },
    { id: 'client-63', name: 'فیزیوتراپی سلامت شرق', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-63.png' },
    { id: 'client-64', name: 'عینک کمال', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-64.png' },
    { id: 'client-65', name: 'عینک بست اپتیک', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-65.png' },
    { id: 'client-67', name: 'رادیولوژی صدری', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-67.png' },
    { id: 'client-68', name: 'دندانپزشکی حکیم', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-68.png' },
    { id: 'client-69', name: 'درمانگاه نیاوران', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-69.png' },
    { id: 'client-79', name: 'آزمایشگاه کلینیک سعادت‌آباد', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-79.png' },
    { id: 'client-80', name: 'آزمایشگاه فرجام', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-80.png' },
    { id: 'client-81', name: 'آزمایشگاه پاتوبیولوژی سعادت‌آباد', category: 'health', categoryLabel: 'سلامت و کلینیک‌ها', image: '/mahaam-assets/clients/client-81.png' },

    // پلتفرم‌ها و برندهای ملی
    { id: 'client-09', name: 'سوپرمارکت دیجی‌کالا', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-09.png' },
    { id: 'client-10', name: 'دیجی‌استایل', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-10.png' },
    { id: 'client-77', name: 'پلتفرم خدماتی آچاره', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-77.png' },
    { id: 'client-08', name: 'گراد', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-08.png' },
    { id: 'client-07', name: 'آقای فرش', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-07.png' },
    { id: 'client-13', name: 'موتور بنلی', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-13.png' },
    { id: 'client-14', name: 'پوشاک یقه', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-14.png' },
    { id: 'client-23', name: 'گنجینه', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-23.png' },
    { id: 'client-62', name: 'کاسیولاین', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-62.png' },
    { id: 'client-66', name: 'رانوبا', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-66.png' },
    { id: 'client-70', name: 'ترندی‌تد', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-70.png' },
    { id: 'client-74', name: 'اترو', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-74.png' },
    { id: 'client-75', name: 'آریس اسپورت', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-75.png' },
    { id: 'client-78', name: 'آب و جارو', category: 'brands', categoryLabel: 'پلتفرم‌ها و برندهای ملی', image: '/mahaam-assets/clients/client-78.png' },

    // صنعت، دکوراسیون و لوازم منزل
    { id: 'client-11', name: 'موندریان هوم', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-11.png' },
    { id: 'client-12', name: 'وودو هوم', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-12.png' },
    { id: 'client-16', name: 'مبلمان آی‌تک', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-16.png' },
    { id: 'client-17', name: 'لیتاما', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-17.png' },
    { id: 'client-18', name: 'مبلمان سکویا', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-18.png' },
    { id: 'client-19', name: 'مبل خانه آرمانی', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-19.png' },
    { id: 'client-20', name: 'لوازم خانگی حامد', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-20.png' },
    { id: 'client-21', name: 'لوازم خانگی خانه جهیزیه', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-21.png' },
    { id: 'client-22', name: 'لوازم خانگی رها', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-22.png' },
    { id: 'client-24', name: 'لوازم خانگی آسمان', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-24.png' },
    { id: 'client-29', name: 'لوستر آنتیک', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-29.png' },
    { id: 'client-32', name: 'لوستر پاسارگارد', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-32.png' },
    { id: 'client-35', name: 'لوستر تابان', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-35.png' },
    { id: 'client-71', name: 'پرده نصیری', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-71.png' },
    { id: 'client-72', name: 'پرده نانسی', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-72.png' },
    { id: 'client-73', name: 'ایران گلیم', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-73.png' },
    { id: 'client-76', name: 'آرامیس دکور', category: 'home_industry', categoryLabel: 'صنعت و دکوراسیون', image: '/mahaam-assets/clients/client-76.png' }
  ] as TrustedClient[]
};
