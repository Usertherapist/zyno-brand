export type Lang = 'en' | 'fa';

export interface VoiceItem {
  id: string;
  label: string;
  quote: string;
  image: string;
  sparkle?: boolean;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  darkText?: boolean;
}

export interface BrandContent {
  nav: {
    brand: string;
    presence: string;
    mark: string;
    photos: string;
    color: string;
    type: string;
    motion: string;
    downloadSvg: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scroll: string;
  };
  presence: {
    index: string;
    title: string;
    subtitle: string;
    voices: VoiceItem[];
  };
  mark: {
    index: string;
    title: string;
    subtitle: string;
    downloadHint: string;
    gridCaption: string;
    specs: { value: string; label: string }[];
  };
  photography: {
    index: string;
    title: string;
    subtitle: string;
    frames: { src: string; caption: string; span?: 'wide' | 'tall' | 'normal' }[];
  };
  color: {
    index: string;
    title: string;
    note: string;
    copied: string;
    swatches: ColorSwatch[];
  };
  typography: {
    index: string;
    title: string;
    subtitle: string;
    specimen: string;
    primaryName: string;
    primaryMeta: string;
    scale: { label: string; size: string; sample: string; cls: string }[];
  };
  motion: {
    index: string;
    title: string;
    subtitle: string;
    elasticHint: string;
    items: {
      id: 'orbit' | 'stretch' | 'elastic' | 'ai';
      title: string;
      desc: string;
    }[];
  };
  closing: {
    quote: string;
    visit: string;
    download: string;
    edition: string;
  };
}

export const CONTENT: Record<Lang, BrandContent> = {
  en: {
    nav: {
      brand: 'Zyno',
      presence: 'Presence',
      mark: 'Mark',
      photos: 'Imagery',
      color: 'Color',
      type: 'Type',
      motion: 'Motion',
      downloadSvg: 'SVG',
    },
    hero: {
      eyebrow: 'BRAND BOOK · VOL 01',
      title: 'Presence in motion.',
      subtitle: 'Visual identity for remote rehabilitation.',
      scroll: 'Scroll',
    },
    presence: {
      index: '01',
      title: 'I Am Here.',
      subtitle: 'One raised hand. Four voices in continuous care.',
      voices: [
        {
          id: 'patient',
          label: 'Patient',
          quote: '“I am here — ready to move.”',
          image: '/images/physio-band.jpg',
        },
        {
          id: 'physio',
          label: 'Physiotherapist',
          quote: '“I am here — guiding every rep.”',
          image: '/images/human-hands.jpg',
        },
        {
          id: 'doctor',
          label: 'Doctor',
          quote: '“I am here — overseeing recovery.”',
          image: '/images/clinic-overhead.jpg',
        },
        {
          id: 'ai',
          label: 'AI Agent',
          quote: '“I am here too — tracking pain and pace.”',
          image: '/images/digital-care.jpg',
          sparkle: true,
        },
      ],
    },
    mark: {
      index: '02',
      title: 'The Mark',
      subtitle: 'Three geometric primitives. Asymmetric stretch. Instant clarity.',
      downloadHint: 'Click any lockup to download SVG',
      gridCaption: '14x × 14x Metric Construction Grid',
      specs: [
        { value: '45°', label: 'Dynamic ascent angle' },
        { value: '1X', label: 'Minimum clear space' },
        { value: '0.8x', label: 'Off-center kinetic split' },
      ],
    },
    photography: {
      index: '03',
      title: 'Visual World',
      subtitle: 'Warm clinical light. Real hands. Quiet momentum.',
      frames: [
        { src: '/images/clinic-corridor.jpg', caption: 'Clarity', span: 'wide' },
        { src: '/images/elderly-care.jpg', caption: 'Support', span: 'tall' },
        { src: '/images/ankle-teal.jpg', caption: 'Precision', span: 'normal' },
        { src: '/images/ankle-light.jpg', caption: 'Care', span: 'normal' },
        { src: '/images/physio-band.jpg', caption: 'Movement', span: 'normal' },
      ],
    },
    color: {
      index: '04',
      title: 'Color',
      note: 'No red spectrum — removing pain, alarm, and clinical stress.',
      copied: 'Copied',
      swatches: [
        { name: 'Calming Mint', hex: '#16D3A5', role: 'Mark & Vitality', darkText: true },
        { name: 'Forest Green', hex: '#226B57', role: 'Primary UI & Trust', darkText: false },
        { name: 'Mint Glow', hex: '#2DD4B0', role: 'Digital Accent', darkText: true },
        { name: 'Warm Paper', hex: '#F7F4EE', role: 'Primary Canvas', darkText: true },
        { name: 'Deep Paper', hex: '#F1ECE2', role: 'Secondary Surface', darkText: true },
        { name: 'Deep Ink', hex: '#1D2924', role: 'Typography', darkText: false },
      ],
    },
    typography: {
      index: '05',
      title: 'Typography',
      subtitle: 'Vazirmatn for Persian. Clean geometric sans for English.',
      specimen: 'Aa',
      primaryName: 'Vazirmatn + Plus Jakarta Sans',
      primaryMeta: '400 Regular · 500 Medium · 600 SemiBold · 700 Bold',
      scale: [
        {
          label: 'Display · 48 / 1.15',
          size: '48px',
          sample: 'Movement restores confidence.',
          cls: 'type-display',
        },
        {
          label: 'Heading · 26 / 1.3',
          size: '26px',
          sample: 'Online physiotherapy, tailored to you.',
          cls: 'type-heading',
        },
        {
          label: 'Body · 15 / 1.6',
          size: '15px',
          sample: 'Calm, structured daily care between clinic visits.',
          cls: 'type-body',
        },
      ],
    },
    motion: {
      index: '06',
      title: 'Motion',
      subtitle: 'Minimal geometry built to breathe in product UI.',
      elasticHint: 'Pull or click',
      items: [
        {
          id: 'orbit',
          title: 'Loading Orbit',
          desc: 'Resolves into the raised hand.',
        },
        {
          id: 'stretch',
          title: 'Active Stretch',
          desc: 'Alternating arms in rhythm.',
        },
        {
          id: 'elastic',
          title: 'Elastic Pull',
          desc: 'Stretches down, snaps back.',
        },
        {
          id: 'ai',
          title: 'AI Presence',
          desc: 'Subtle sparkle beside the mark.',
        },
      ],
    },
    closing: {
      quote: 'I am here.',
      visit: 'zyno.me',
      download: 'Download Mark (.SVG)',
      edition: 'Zyno Brand Identity · 2026',
    },
  },
  fa: {
    nav: {
      brand: 'زینو',
      presence: 'حضور',
      mark: 'نشان',
      photos: 'تصویر',
      color: 'رنگ',
      type: 'تایپوگرافی',
      motion: 'حرکت',
      downloadSvg: 'SVG',
    },
    hero: {
      eyebrow: 'برند بوک · نسخه ۰۱',
      title: 'حضور در حرکت.',
      subtitle: 'هویت بصری فیزیوتراپی و توانبخشی آنلاین.',
      scroll: 'اسکرول',
    },
    presence: {
      index: '۰۱',
      title: 'من اینجام.',
      subtitle: 'یک دستِ بالا؛ چهار صدا در مراقبت پیوسته.',
      voices: [
        {
          id: 'patient',
          label: 'بیمار',
          quote: '«من اینجام؛ آماده برای حرکت.»',
          image: '/images/physio-band.jpg',
        },
        {
          id: 'physio',
          label: 'فیزیوتراپیست',
          quote: '«من اینجام؛ همراهِ هر تمرین.»',
          image: '/images/human-hands.jpg',
        },
        {
          id: 'doctor',
          label: 'پزشک',
          quote: '«من اینجام؛ ناظر بر روند بهبود.»',
          image: '/images/clinic-overhead.jpg',
        },
        {
          id: 'ai',
          label: 'هوش مصنوعی',
          quote: '«منم اینجام؛ پیگیر درد و ریتم تمرین.»',
          image: '/images/digital-care.jpg',
          sparkle: true,
        },
      ],
    },
    mark: {
      index: '۰۲',
      title: 'نشان زینو',
      subtitle: 'سه فرم هندسی ساده. کشش نامتقارن. وضوح در هر مقیاس.',
      downloadHint: 'برای دانلود SVG روی هر نشان کلیک کنید',
      gridCaption: 'شبکه هندسی ساخت لوگو · ۱۴x × ۱۴x',
      specs: [
        { value: '۴۵°', label: 'زاویه پویای صعود' },
        { value: '1X', label: 'حداقل حریم امن' },
        { value: '0.8x', label: 'شکاف نامتقارن حرکتی' },
      ],
    },
    photography: {
      index: '۰۳',
      title: 'جهان بصری',
      subtitle: 'نور آرام کلینیکی. لمس انسانی. حرکت واقعی.',
      frames: [
        { src: '/images/clinic-corridor.jpg', caption: 'شفافیت', span: 'wide' },
        { src: '/images/elderly-care.jpg', caption: 'همراهی', span: 'tall' },
        { src: '/images/ankle-teal.jpg', caption: 'دقت', span: 'normal' },
        { src: '/images/ankle-light.jpg', caption: 'مراقبت', span: 'normal' },
        { src: '/images/physio-band.jpg', caption: 'حرکت', span: 'normal' },
      ],
    },
    color: {
      index: '۰۴',
      title: 'پالت رنگی',
      note: 'حذف کامل طیف قرمز؛ برای دوری از حس درد، اضطرار و استرس.',
      copied: 'کپی شد',
      swatches: [
        { name: 'سبز نعنایی', hex: '#16D3A5', role: 'نشان و سرزندگی', darkText: true },
        { name: 'سبز جنگلی', hex: '#226B57', role: 'رنگ اصلی و اعتماد', darkText: false },
        { name: 'درخشش نعنایی', hex: '#2DD4B0', role: 'تأکید دیجیتال', darkText: true },
        { name: 'کاغذی گرم', hex: '#F7F4EE', role: 'بوم اصلی صفحه', darkText: true },
        { name: 'کاغذی عمیق', hex: '#F1ECE2', role: 'سطح دوم', darkText: true },
        { name: 'جوهر عمیق', hex: '#1D2924', role: 'تایپوگرافی', darkText: false },
      ],
    },
    typography: {
      index: '۰۵',
      title: 'تایپوگرافی',
      subtitle: 'وزیرمتن (Vazirmatn)؛ فونت رسمی سایت زینو.',
      specimen: 'آ ب',
      primaryName: 'Vazirmatn',
      primaryMeta: '۴۰۰ عادی · ۵۰۰ متوسط · ۶۰۰ نیمه‌ضخیم · ۷۰۰ ضخیم',
      scale: [
        {
          label: 'تیتر اصلی · ۴۸px',
          size: '48px',
          sample: 'فیزیوتراپی آنلاین؛ تمرین در خانه.',
          cls: 'type-display',
        },
        {
          label: 'زیرتیتر · ۲۶px',
          size: '26px',
          sample: 'متناسب با شرایط و ریتم بهبود شما.',
          cls: 'type-heading',
        },
        {
          label: 'متن · ۱۵px',
          size: '15px',
          sample: 'مراقبت آرام و ساختاریافته، در فاصله بین جلسات کلینیک.',
          cls: 'type-body',
        },
      ],
    },
    motion: {
      index: '۰۶',
      title: 'میکروانیمیشن',
      subtitle: 'هندسه‌ای مینیمال که در رابط کاربری نفس می‌کشد.',
      elasticHint: 'بکشید یا کلیک کنید',
      items: [
        {
          id: 'orbit',
          title: 'مدار بارگذاری',
          desc: 'چرخش و رسیدن به فرم دستِ بالا.',
        },
        {
          id: 'stretch',
          title: 'کشش پویا',
          desc: 'تغییر ریتمیک دو بازو در تمرین.',
        },
        {
          id: 'elastic',
          title: 'کشش کشسان',
          desc: 'کشیده می‌شود و برمی‌گردد.',
        },
        {
          id: 'ai',
          title: 'حضور هوشمند',
          desc: 'درخشش ظریف کنار نشان اصلی.',
        },
      ],
    },
    closing: {
      quote: 'من اینجام.',
      visit: 'zyno.me',
      download: 'دانلود لوگو (.SVG)',
      edition: 'هویت بصری زینو · ۱۴۰۵',
    },
  },
};
