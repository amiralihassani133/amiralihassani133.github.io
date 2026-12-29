export type Media = {
  type: 'image' | 'video'
  src: string
  alt: string
  poster?: string
  width?: number
  height?: number
  duration?: string
}

export type ProjectCategoryKey =
  | 'all'
  | 'campaign'
  | 'motion'
  | 'ads'
  | 'content'
  | 'product'
  | 'branding'

export type ProjectMetric = {
  value: string
  label: string
}

export type Project = {
  id: string
  title: string
  category: string
  categories: Exclude<ProjectCategoryKey, 'all'>[]
  status?: string
  period: string
  featured?: boolean
  externalLabel?: string
  externalUrl?: string
  summary: string
  story: string
  contribution: string
  deliverables: string[]
  tools: string[]
  tags: string[]
  metrics?: ProjectMetric[]
  previewFrames: string[]
  cover: string
  coverAlt: string
  media: Media[]
  accent: string
  shape: 'portrait' | 'desktop' | 'mobile'
}

export const projectCategories: { key: ProjectCategoryKey; label: string }[] = [
  { key: 'all', label: 'همهٔ کارها' },
  { key: 'campaign', label: 'کمپین و لندینگ' },
  { key: 'product', label: 'محصول و رابط کاربری' },
  { key: 'motion', label: 'ویدیو و موشن' },
  { key: 'ads', label: 'بنرها و تبلیغات' },
  { key: 'content', label: 'محتوای سوشال' },
  { key: 'branding', label: 'هویت بصری و چاپ' },
]

export const projects: Project[] = [
  {
    id: 'karafs-yalda',
    title: 'کمپین «افسانهٔ گنج یلدا» کرفس',
    category: 'مطالعهٔ موردی · کمپین و لندینگ تعاملی',
    categories: ['campaign', 'product'],
    period: 'آذر — دی ۱۴۰۵',
    featured: true,
    externalLabel: 'yalda.karafsapp.com',
    summary:
      'اجرای صفر تا صد کمپین یلدای ۱۴۰۵ کرفس؛ از ایدهٔ قصهٔ ۵ پرده‌ای و کارگردانی هنری تا طراحی رابط موبایل و پیاده‌سازی لندینگ تعاملی.',
    story:
      'این پروژه رو از ایدهٔ اولیه تا طراحی و اجرای لندینگ به‌تنهایی پیش بردم. برای این‌که دعوت از دوستان و برگشت روزانه خسته‌کننده نباشه، قصهٔ پنج‌پرده‌ای «میترا و دیو دراز‌شب» رو با الهام از معماری ایران باستان ساختم؛ کاربر با تپ روی انار دونه جمع می‌کنه، توی بازارچه کد تخفیف ۱۳ برند همکار رو می‌گیره و با هر دعوت موفق شانس قرعه‌کشی آویز طلا رو دو برابر می‌کنه.',
    contribution:
      'کارگردانی هنری و شخصیت‌پردازی قصه، نویسندگی ۵ پرده، طراحی لایه‌های پارالاکس انار و مراحل شکستن انار، طراحی جریان کامل موبایل (OTP تا پروفایل) و پیاده‌سازی لندینگ متصل به WebView اپ کرفس.',
    deliverables: [
      'لندینگ تعاملی موبایل با ۵ پرده قصه و ۲ راند رایگان ۳۰ ثانیه‌ای',
      'کارگردانی بصری کاراکترها (میترا، دیو، پیر بازارچه) و ۷ حالت انار',
      'موتور دعوت (۲× شانس در هر دعوت موفق) و بازارچهٔ ۱۳ برند',
      'اینفوگرافیک‌های راهنما، استوری‌ها و ریلزهای کمپین',
    ],
    tools: ['Art Direction', 'UI / UX', 'HTML / CSS / JS', 'After Effects'],
    tags: ['End-to-End Campaign', 'Interactive Landing', 'Gamification', 'WebView'],
    metrics: [
      { value: '۱۳٬۰۵۴', label: 'کاربر یکتای کمپین (۳۴٬۸۰۵ بازدید)' },
      { value: '۱۲٬۱۹۶', label: 'بازیکن با نتیجهٔ ثبت‌شده (۹۳٫۴٪)' },
      { value: '۱٬۹۸۶', label: 'تکمیل حساب کرفس (۷۷۱ دعوت موفق)' },
      { value: '۶٬۷۲۶', label: 'دریافت کد تخفیف از ۱۳ برند بازارچه' },
    ],
    previewFrames: [
      '/work/yalda-key-visual.webp',
      '/work/yalda-hero.webp',
      '/work/yalda-story-1.webp',
      '/work/yalda-game.webp',
    ],
    cover: '/work/yalda-key-visual.webp',
    coverAlt: 'کی‌ویژوال انار طلایی و جواهر کمپین افسانهٔ گنج یلدا',
    accent: '#f4c14a',
    shape: 'mobile',
    media: [
      { type: 'image', src: '/work/yalda-key-visual.webp', alt: 'کی‌ویژوال اصلی «افسانهٔ گنج یلدا» — انار جواهرنشان' },
      { type: 'image', src: '/work/yalda-hero.webp', alt: 'صفحهٔ ورود لندینگ — «انارتو آبلمبو کن و طلا ببر!»' },
      { type: 'image', src: '/work/yalda-pomegranate-stages.webp', alt: '۷ مرحلهٔ تغییر شکل انار با پیشرفت تپ‌های راند بازی' },
      { type: 'image', src: '/work/yalda-char-mitra.webp', alt: 'طراحی کاراکتر «میترا» در قصهٔ گنج یلدا' },
      { type: 'image', src: '/work/yalda-char-div.webp', alt: 'طراحی کاراکتر «دیو دراز‌شب»' },
      { type: 'image', src: '/work/yalda-char-pir.webp', alt: 'طراحی کاراکتر «پیر بازارچه»' },
      { type: 'image', src: '/work/yalda-stage.webp', alt: 'فضاسازی پس‌زمینهٔ معماری باستانی لندینگ' },
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-reel.mp4',
        poster: '/work/posters/karafs-yalda-reel.webp',
        width: 1080,
        height: 1920,
        duration: '۰۱:۰۹',
        alt: 'ریلز داستانی معرفی کمپین افسانهٔ گنج یلدا',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-tutorial.mp4',
        poster: '/work/posters/karafs-yalda-tutorial.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۳۲',
        alt: 'ریلز آموزش سریع بازی، جمع‌آوری دونه و قرعه‌کشی طلا',
      },
      { type: 'image', src: '/work/yalda-story-1.webp', alt: 'پردهٔ اول — «شبی که سپیده نیامد»' },
      { type: 'image', src: '/work/yalda-story-2.webp', alt: 'پردهٔ دوم — «میثاق روشنایی»' },
      { type: 'image', src: '/work/yalda-story-3.webp', alt: 'پردهٔ سوم — «نشان یاران سپیده»' },
      { type: 'image', src: '/work/yalda-story-4.webp', alt: 'پردهٔ چهارم — «بازارچهٔ پشت دروازه»' },
      { type: 'image', src: '/work/yalda-story-5.webp', alt: 'پردهٔ پنجم — «آخرین نگهبان یلدا»' },
      { type: 'image', src: '/work/yalda-otp-form.webp', alt: 'فرم ورود و ثبت شمارهٔ موبایل' },
      { type: 'image', src: '/work/yalda-otp-verify.webp', alt: 'تایید کد پیامکی و اتصال به حساب کرفس' },
      { type: 'image', src: '/work/yalda-game.webp', alt: 'صفحهٔ راند بازی ۳۰ ثانیه‌ای' },
      { type: 'image', src: '/work/yalda-bazaar.webp', alt: 'بازارچهٔ جوایز و کد تخفیف برندهای همکار' },
      { type: 'image', src: '/work/yalda-referral.webp', alt: 'پنل دعوت از دوستان و کد معرف مشترک اپ' },
      { type: 'image', src: '/work/yalda-draw-active.webp', alt: 'پروفایل بازیکن و شانس‌های قرعه‌کشی طلا' },
      { type: 'image', src: '/work/yalda-discount.webp', alt: 'پنل کد هدیهٔ ۷۵٪ تخفیف اشتراک کرفس' },
      { type: 'image', src: '/work/yalda-story-gold.webp', alt: 'استوری کمپین — «کرفس بهت طلا می‌ده!»' },
      { type: 'image', src: '/work/yalda-guide.webp', alt: 'اینفوگرافیک راهنمای کامل بازی گنج یلدا' },
      { type: 'image', src: '/work/yalda-invite-guide.webp', alt: 'پوستر راهنمای دعوت دوستان' },
    ],
  },
  {
    id: 'rhythm-banners',
    title: 'ریتم — هویت برند و بنرهای استور',
    category: 'محصول مستقل · برندینگ و ASO',
    categories: ['ads', 'product'],
    status: 'منتشرشده روی کافه‌بازار',
    period: 'آذر ۱۴۰۵',
    externalLabel: 'rhythmapp.ir',
    summary:
      'طراحی کامل سیستم برند، مسکات «ریتمو»، ۱۰ اسلاید بنر نهایی استور و ۴ بنر عریض معرفی قابلیت‌های اپلیکیشن اندرویدی ریتم.',
    story:
      'ریتم یک محصول مستقل فارسی و راست‌به‌چپ برای مدیریت عادت، کارها، تمرکز و دستیار هوش مصنوعی‌ه که با اشتراک فعال روی کافه‌بازار منتشر شده. علاوه بر طراحی Brandbook v1.0 و مسکات «ریتمو»، کل پکیج بصری معرفی توی استور (۱۰ بنر عمودی اسکرین‌شات و ۴ بنر عریض داخل اپ) رو با موتیف موج بنفش و نمایش رابط واقعی محصول طراحی کردم.',
    contribution:
      'تدوین سیستم برند، طراحی کاراکتر ریتمو، طراحی ۱۰ بنر استور کافه‌بازار، ۴ بنر عریض ویژگی‌ها و هماهنگی کپی تیترها.',
    deliverables: ['۱۰ اسلاید نهایی بنر استور (۱۵۳۰×۲۷۲۰)', '۴ بنر عریض ویژگی‌ها (Pro، تمرکز، عادت، قدم‌شمار)', 'برندبوک و مسکات ریتمو'],
    tools: ['Photoshop', 'Illustrator', 'UI Mockups'],
    tags: ['Brand System', 'ASO Banners', 'Cafe Bazaar'],
    previewFrames: [
      '/work/rhythm-banner-01.webp',
      '/work/rhythm-banner-04.webp',
      '/work/rhythm-banner-08.webp',
    ],
    cover: '/work/rhythm-banner-01.webp',
    coverAlt: 'بنر نهایی استور اپلیکیشن ریتم — «همه کارهای روزت در یک جریان»',
    accent: '#8d6bf5',
    shape: 'mobile',
    media: [
      { type: 'image', src: '/work/rhythm-banner-01.webp', alt: 'اسلاید ۰۱ — «همه کارهای روزت در یک جریان»' },
      { type: 'image', src: '/work/rhythm-banner-02.webp', alt: 'اسلاید ۰۲ — «قدم‌های روزانت رو دنبال کن»' },
      { type: 'image', src: '/work/rhythm-banner-03.webp', alt: 'اسلاید ۰۳ — «بگو، ریتم می‌نویسه» (ثبت صوتی)' },
      { type: 'image', src: '/work/rhythm-banner-04.webp', alt: 'اسلاید ۰۴ — «ساخت تسک با هوش مصنوعی»' },
      { type: 'image', src: '/work/rhythm-banner-05.webp', alt: 'اسلاید ۰۵ — «تسک‌های منظم با اولویت‌بندی هوشمند»' },
      { type: 'image', src: '/work/rhythm-banner-06.webp', alt: 'اسلاید ۰۶ — «تمرکز کن و نشان‌های مسیرت رو بگیر»' },
      { type: 'image', src: '/work/rhythm-banner-07.webp', alt: 'اسلاید ۰۷ — «مسیر و چالش هم‌ریتم خودت رو بساز»' },
      { type: 'image', src: '/work/rhythm-banner-08.webp', alt: 'اسلاید ۰۸ — «با یه لمس، عادت‌های ماندگار بساز»' },
      { type: 'image', src: '/work/rhythm-banner-09.webp', alt: 'اسلاید ۰۹ — «روند پیشرفتت رو شفاف ببین»' },
      { type: 'image', src: '/work/rhythm-banner-10.webp', alt: 'اسلاید ۱۰ — «تحلیل هفتگی و امکانات حرفه‌ای»' },
      { type: 'image', src: '/work/rhythm-wide-01.webp', alt: 'بنر عریض «ریتم پرو؛ امکانات حرفه‌ای»' },
      { type: 'image', src: '/work/rhythm-wide-02.webp', alt: 'بنر عریض «تمرکز و مدیریت؛ تسک‌های روزانه دقیق و منظم»' },
      { type: 'image', src: '/work/rhythm-wide-03.webp', alt: 'بنر عریض «ساخت عادت و پیشرفت روزانه»' },
      { type: 'image', src: '/work/rhythm-wide-04.webp', alt: 'بنر عریض «قدم‌شمار هوشمند؛ پیاده‌روی و تحرک روزانه»' },
    ],
  },
  {
    id: 'rhythm',
    title: 'رابط کاربری اپلیکیشن «ریتم»',
    category: 'محصول اندروید · UI / UX فارسی',
    categories: ['product'],
    status: 'منتشرشده روی کافه‌بازار',
    period: '۱۴۰۵',
    summary:
      'طراحی صفحات واقعی اپ اندرویدی ریتم (امروز، تمرکز و آمار) با تایپوگرافی فارسی و پشتیبانی کامل از حالت روشن و تیره.',
    story:
      'به‌جای طراحی ماکاپ‌های صرفاً نمایشی، رابط کاربری ریتم رو مستقیم روی صفحات واقعی محصول پیش بردم؛ از کارت‌های «قدم‌های امروز» و «نوشیدن آب» در نمای امروز تا صفحهٔ بدون حواس‌پرتی تایمر تمرکز و تقویم پایداری روند در حالت تیره.',
    contribution: 'سیستم رنگ و تایپوگرافی، دیزاین توکن‌های روشن و تیره و طراحی جریان صفحات کلیدی اپلیکیشن.',
    deliverables: ['نمای خانه (امروز) و پیگیری عادت‌ها', 'صفحهٔ تایمر وقت تمرکز', 'نمای آمار و پایداری در حالت تیره'],
    tools: ['Android UI', 'Design System', 'RTL'],
    tags: ['Mobile UI', 'Dark & Light Mode', 'Published'],
    previewFrames: [
      '/work/rhythm-today.webp',
      '/work/rhythm-focus.webp',
      '/work/rhythm-stats.webp',
    ],
    cover: '/work/rhythm-today.webp',
    coverAlt: 'صفحهٔ امروز اپلیکیشن ریتم',
    accent: '#a583ff',
    shape: 'mobile',
    media: [
      { type: 'image', src: '/work/rhythm-today.webp', alt: 'صفحهٔ امروز ریتم — قدم‌های امروز، کارهای من، وقت تمرکز و پیگیری آب' },
      { type: 'image', src: '/work/rhythm-focus.webp', alt: 'صفحهٔ تمرکز ریتم — انتخاب جلسهٔ تمرکز بدون شلوغی بصری' },
      { type: 'image', src: '/work/rhythm-stats.webp', alt: 'صفحهٔ آمار و پایداری روند ریتم در حالت تیره با تقویم رنگی' },
    ],
  },
  {
    id: 'rhythm-videos',
    title: 'ویدیوها و موشن‌های معرفی «ریتم»',
    category: 'موشن UI و معرفی محصول',
    categories: ['motion', 'product'],
    status: 'منتشرشده روی کافه‌بازار',
    period: '۱۴۰۵',
    summary:
      'چهار ویدیوی موشن و دموی محصول برای معرفی قابلیت‌های ریتم؛ ساخت تسک با هوش مصنوعی، عادت‌سازی و چالش‌های روزانه.',
    story:
      'برای معرفی ویژگی‌های جدید ریتم، جریان واقعی کار با اپ رو در ۴ ویدیوی موشن و دمو تدوین کردم؛ از استوری معرفی سریع ۳۰ ثانیه‌ای تا راهنمای کامل ساخت تسک با صدا، تنظیم عادت‌های پیشرفته و چالش‌های هم‌ریتم.',
    contribution: 'موشن‌دیزاین، متحرک‌سازی جریان UI، صداگذاری و تدوین ریتمیک تایپوگرافی.',
    deliverables: ['استوری موشن ۳۰ ثانیه‌ای معرفی ریتم', 'ویدیوی دموی ساخت تسک با AI', 'ویدیوی دموی عادت و چالش'],
    tools: ['After Effects', 'Premiere Pro', 'Android UI'],
    tags: ['Product Motion', 'UI Animation', 'App Demo'],
    previewFrames: [
      '/work/posters/rhythm-story.webp',
      '/work/posters/rhythm-feature-task.webp',
      '/work/posters/rhythm-feature-habit.webp',
    ],
    cover: '/work/posters/rhythm-story.webp',
    coverAlt: 'ویدیوهای معرفی محصول و موشن UI اپلیکیشن ریتم',
    accent: '#9b79ff',
    shape: 'mobile',
    media: [
      {
        type: 'video',
        src: '/work/videos/rhythm-story.mp4',
        poster: '/work/posters/rhythm-story.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۳۰',
        alt: 'استوری موشن معرفی کلی اپلیکیشن ریتم',
      },
      {
        type: 'video',
        src: '/work/videos/rhythm-feature-task.mp4',
        poster: '/work/posters/rhythm-feature-task.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۵۵',
        alt: 'ویدیوی معرفی ویژگی افزودن تسک و ساخت هوشمند با هوش مصنوعی',
      },
      {
        type: 'video',
        src: '/work/videos/rhythm-feature-habit.mp4',
        poster: '/work/posters/rhythm-feature-habit.webp',
        width: 1080,
        height: 1920,
        duration: '۰۱:۰۸',
        alt: 'ویدیوی معرفی ویژگی ساخت عادت و تنظیمات پیشرفته',
      },
      {
        type: 'video',
        src: '/work/videos/rhythm-feature-challenge.mp4',
        poster: '/work/posters/rhythm-feature-challenge.webp',
        width: 1080,
        height: 1920,
        duration: '۰۱:۱۲',
        alt: 'ویدیوی معرفی ویژگی چالش‌ها و ساخت مسیر شخصی',
      },
    ],
  },
  {
    id: 'karafs-ads',
    title: 'معرفی قابلیت‌های هوش مصنوعی و بنرهای کرفس',
    category: 'تبلیغات دیجیتال و Google Ads',
    categories: ['ads'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'اجرای یک پیام واحد در چند قالب تبلیغاتی؛ از پوسترهای ۴:۵ ثبت غذا با عکس و صدا تا بنر عریض وب و بنرهای استور مایکت.',
    story:
      'توی تبلیغات دیجیتال کرفس هدف این بود که کاربر توی یک نگاه کاربرد ثبت غذا با عکس و صدا رو بفهمه. برای همین یک پیام ثابت رو در قالب‌های عمودی ۴:۵ (برگر، سوشی، ته‌چین، پاستا، کاپ‌کیک)، بنر افقی وب و بنرهای استور مایکت اجرا کردم تا ترکیب عکاسی خوراکی، اسکرین واقعی اپ و تیتر خوانا حفظ بشه.',
    contribution:
      'طراحی کانسپت‌های چندفرمتی، ترکیب UI اپلیکیشن با عکاسی غذا، طراحی بنرهای مایکت و آماده‌سازی خروجی رسانه‌ها.',
    deliverables: ['۸ بنر تبلیغاتی عمودی (۴:۵)', 'بنر عریض وب معرفی هوش مصنوعی', 'بنرهای اسکرین‌شات استور مایکت'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Google Ads', 'Store Banners', 'Multi-Format'],
    previewFrames: [
      '/work/karafs-ads-one.webp',
      '/work/karafs-ads-sushi.webp',
      '/work/karafs-ads-tahchin.webp',
    ],
    cover: '/work/karafs-ads-one.webp',
    coverAlt: 'بنر تبلیغات دیجیتال کرفس برای قابلیت ثبت غذا با عکس',
    accent: '#6ed7ff',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/karafs-ads-one.webp', alt: 'نسخهٔ آبی — تمرکز روی آنالیز کالری وعده با یک عکس (برگر)' },
      { type: 'image', src: '/work/karafs-ads-two.webp', alt: 'نسخهٔ تیره — کنتراست بالا برای نمایش صفحهٔ اسکن غذا (پاستا)' },
      { type: 'image', src: '/work/karafs-ads-three.webp', alt: 'نسخهٔ نارنجی — نمایش هم‌زمان ثبت با عکس و ثبت با صدا (سالاد سزار)' },
      { type: 'image', src: '/work/karafs-ads-sushi.webp', alt: 'نسخهٔ سبز — «برای رژیم کمتر زمان بذار اما راحت‌تر ادامه بده» (سوشی)' },
      { type: 'image', src: '/work/karafs-ads-voice-pasta.webp', alt: 'نسخهٔ نارنجی — کالری‌شماری به کمک هوش مصنوعی با ثبت صوتی و تصویری' },
      { type: 'image', src: '/work/karafs-ads-tahchin.webp', alt: 'نسخهٔ زرد — «زندگی سالم، بدون حساب‌وکتاب سخت» (ته‌چین)' },
      { type: 'image', src: '/work/karafs-ads-cupcake.webp', alt: 'نسخهٔ سرخابی — «از غذات عکس بگیر، کالری و ارزش غذاییش رو تحویل بگیر»' },
      { type: 'image', src: '/work/karafs-ads-light.webp', alt: 'نسخهٔ روشن — «کالری‌شماری نباید وقت‌گیر باشه»' },
      { type: 'image', src: '/work/karafs-banner-ai.webp', alt: 'بنر عریض وب — «هوش مصنوعی به کرفس اضافه شد!»' },
      { type: 'image', src: '/work/karafs-banner-myket.webp', alt: 'بنر استور مایکت — «با کرفس، سلامتی فقط یه هدف نیست، سبک زندگیه!»' },
      { type: 'image', src: '/work/karafs-banner-path.webp', alt: 'بنر استور — «کرفس راه میان‌بر نیست، خود مسیر سلامتیه!»' },
    ],
  },
  {
    id: 'karafs-challenges',
    title: 'کمپین «چالش خودتکونی و بادی‌شاک» کرفس',
    category: 'کمپین و هویت چالش',
    categories: ['campaign'],
    period: '۱۴۰۴',
    summary:
      'طراحی خط بصری کمپین چالش‌های کاهش وزن کرفس؛ ۱۱ اجرا از سری «۱۰ هفته، ۱۰ کیلو» تا قوانین چالش بادی‌شاک و سامرفست.',
    story:
      'برای کمپین «خودتکونی» با شعار «هم خونه‌تکونی، هم خودتکونی»، یک هویت بصری یکپارچه ساختم که از تصویر شاخص نئونی و کاپ تا صحنه‌های واقعی ترازو، آینه، چمدان، نان تست و دمبل در چند ترکیب‌بندی مختلف ادامه پیدا کنه.',
    contribution: 'توسعهٔ Key Visual کمپین، طراحی نشان «۱۰ هفته ۱۰ کیلو»، ترکیب عکاسی و تایپوگرافی و اجرای نسخه‌های متعدد.',
    deliverables: ['۹ طرح کمپین خودتکونی کرفس', 'پست قوانین چالش بادی‌شاک', 'پست کمپین رژیم سامرفست (۲ هفته ۲ کیلو)'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Campaign Identity', 'Key Visual', 'Social Media'],
    previewFrames: [
      '/work/karafs-ch-trophy.webp',
      '/work/karafs-ch-suitcase.webp',
      '/work/karafs-ch-scale.webp',
    ],
    cover: '/work/karafs-ch-trophy.webp',
    coverAlt: 'طراحی پست کمپین چالش خودتکونی کرفس با کاپ و نشان ۱۰ هفته ۱۰ کیلو',
    accent: '#9cf04e',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/karafs-ch-trophy.webp', alt: 'کانسپت اصلی چالش خودتکونی با نشان ۱۰ هفته ۱۰ کیلو' },
      { type: 'image', src: '/work/karafs-ch-suitcase.webp', alt: '«هم خونه‌تکونی هم خودتکونی» — بستن لباس‌های قدیمی' },
      { type: 'image', src: '/work/karafs-ch-mirror.webp', alt: '«هم خونه‌تکونی هم خودتکونی» — تغییر جلوی آینه' },
      { type: 'image', src: '/work/karafs-ch-scale.webp', alt: '«چالش خودتکونی کرفس؛ قدم‌به‌قدم تا وزن هدف»' },
      { type: 'image', src: '/work/karafs-ch-toast.webp', alt: 'نسخهٔ مینیمال ترازو روی نان تست با نشان ۱۰ هفته ۱۰ کیلو' },
      { type: 'image', src: '/work/karafs-ch-sneakers.webp', alt: '«چالش خودتکونی کرفس» — اتمسفر تیره با المان‌های تمرینی' },
      { type: 'image', src: '/work/karafs-ch-clock.webp', alt: '«۱۰ هفته، ۱۰ کیلو» — ساعت و ریتم ده هفته‌ای' },
      { type: 'image', src: '/work/karafs-ch-hoodie.webp', alt: '«۱۰ هفته، ۱۰ کیلو» — نسخهٔ نارنجی کاراکتری' },
      { type: 'image', src: '/work/karafs-ch-dumbbells.webp', alt: '«وقت رسیدن به وزن ایده‌آله» — نسخهٔ مینیمال نارنجی' },
      { type: 'image', src: '/work/karafs-ch-bodyshock.webp', alt: 'پست معرفی قوانین چالش بادی‌شاک کرفس' },
      { type: 'image', src: '/work/karafs-ch-summerfast.webp', alt: 'پست کمپین رژیم سامرفست کرفس (۲ هفته ۲ کیلو)' },
    ],
  },
  {
    id: 'karafs-videos',
    title: 'ویدیوها، ریلزها و موشن‌های کرفس',
    category: 'ویدیو، ریلز و موشن‌گرافیک',
    categories: ['motion'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      '۱۲ ویدیوی کمپین، تیزر معرفی قابلیت صوتی/تصویری، موشن تبلیغاتی، سری «اگه غذا موزیک بود» و تدوین ویدیوهای دستورپخت.',
    story:
      'وقتی تصویر ثابت برای انتقال حس یا نمایش یک ویژگی کافی نیست، کار رو توی موشن و تدوین کوتاه ادامه می‌دم. این مجموعه از ریلزهای کمپین یلدا و تخفیف ۷۵٪ تا تیزرهای قابلیت هوشمند، موشن دستگاه چنگک، سرگرمی و ویدیوهای آشپزی رو پوشش می‌ده.',
    contribution: 'کارگردانی، ساخت موشن‌گرافیک در افتر افکتس، تدوین در پریمیر و ترکیب المان‌های کاراکتری و تایپوگرافی.',
    deliverables: ['ریلزهای داستانی و تبلیغاتی کمپین', 'تیزر قابلیت AI و موشن چنگک', 'مجموعهٔ سرگرمی و دستورپخت خوراک'],
    tools: ['After Effects', 'Premiere Pro', 'Runway', 'Kling'],
    tags: ['Motion Graphics', 'Reels', 'Video Editing'],
    previewFrames: [
      '/work/posters/karafs-yalda-reel.webp',
      '/work/posters/karafs-reel-75off.webp',
      '/work/posters/karafs-motion-claw.webp',
    ],
    cover: '/work/posters/karafs-yalda-reel.webp',
    coverAlt: 'ویدیو و موشن‌گرافیک‌های کمپین یلدا، تخفیف و رسپی کرفس',
    accent: '#ff9642',
    shape: 'portrait',
    media: [
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-reel.mp4',
        poster: '/work/posters/karafs-yalda-reel.webp',
        width: 1080,
        height: 1920,
        duration: '۰۱:۰۹',
        alt: 'ریلز داستانی معرفی کمپین یلدای کرفس — «افسانهٔ گنج یلدا»',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-tutorial.mp4',
        poster: '/work/posters/karafs-yalda-tutorial.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۳۲',
        alt: 'ویدیوی آموزش نحوهٔ بازی و دعوت دوستان در گنج یلدا',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-tap-cover.mp4',
        poster: '/work/posters/karafs-yalda-tap-cover.webp',
        width: 1080,
        height: 1350,
        duration: '۰۰:۱۰',
        alt: 'موشن کاور «دونهٔ انار جمع کن و باهاش خرید کن»',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-yalda-tap-counter.mp4',
        poster: '/work/posters/karafs-yalda-tap-counter.webp',
        width: 1080,
        height: 1350,
        duration: '۰۰:۱۰',
        alt: 'موشن کاور تپ انار با شمارندهٔ امتیاز',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-reel-75off.mp4',
        poster: '/work/posters/karafs-reel-75off.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۳۲',
        alt: 'ریلز کمپین ۷۵٪ تخفیف و خرید اقساطی کرفس',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-teaser-ai.mp4',
        poster: '/work/posters/karafs-teaser-ai.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۳۳',
        alt: 'تیزر معرفی قابلیت ثبت غذا با عکس و هوش مصنوعی کرفس',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-motion-claw.mp4',
        poster: '/work/posters/karafs-motion-claw.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۱۲',
        alt: 'موشن کوتاه دستگاه چنگک غذاهای رژیمی کرفس',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-motion-ghormeh.mp4',
        poster: '/work/posters/karafs-motion-ghormeh.webp',
        width: 1080,
        height: 1350,
        duration: '۰۰:۲۰',
        alt: 'موشن پست «اگه قرمه‌سبزی موزیک بود»',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-motion-sambuseh.mp4',
        poster: '/work/posters/karafs-motion-sambuseh.webp',
        width: 1080,
        height: 1350,
        duration: '۰۰:۲۰',
        alt: 'موشن پست «اگه سمبوسه موزیک بود»',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-recipe-melon.mp4',
        poster: '/work/posters/karafs-recipe-melon.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۱۲',
        alt: 'ویدیوی کوتاه رسپی بستنی طالبی',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-recipe-peach.mp4',
        poster: '/work/posters/karafs-recipe-peach.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۱۵',
        alt: 'ویدیوی کوتاه رسپی هلو',
      },
      {
        type: 'video',
        src: '/work/videos/karafs-recipe-chickpea.mp4',
        poster: '/work/posters/karafs-recipe-chickpea.webp',
        width: 720,
        height: 1280,
        duration: '۰۰:۱۰',
        alt: 'ویدیوی کوتاه رسپی سالاد نخود',
      },
    ],
  },
  {
    id: 'luna-banners',
    title: 'لونا — بنرهای معرفی اپلیکیشن',
    category: 'بنرهای استور و معرفی محصول',
    categories: ['ads'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'ست ۹ بنر عمودی معرفی امکانات اپلیکیشن سلامت زنان لونا به همراه موکاپ کارت هدیه؛ طراحی‌شده با استند مینیمال و برچسب‌های شناور.',
    story:
      'برای صفحهٔ معرفی لونا توی مارکت‌ها و تبلیغات، یک ست ۹ تایی یکدست طراحی کردم تا همهٔ قابلیت‌های اصلی اپ — از پیگیری چرخه و تقویم حال‌وهوا تا ثبت خاطره با صدا، هم‌راه، گزارش PDF، تخمک‌گذاری، یادآور و پیگیری بارداری — سریع قابل فهم باشن.',
    contribution: 'نورپردازی و قالب سه‌بعدی گوشی، چیدمان اسکرین‌ها، ساخت استیکرهای شناور و کپی تیترهای ۹ بنر.',
    deliverables: ['۹ اسلاید بنر استور لونا (۱۰۸۰×۱۹۲۰)', 'موکاپ بلیت و کارت هدیهٔ اشتراک'],
    tools: ['Photoshop', 'Illustrator', 'UI Mockups'],
    tags: ['App Store Banners', 'Luna Health', 'Product Showcase'],
    previewFrames: [
      '/work/luna-banner-01.webp',
      '/work/luna-banner-02.webp',
      '/work/luna-banner-05.webp',
    ],
    cover: '/work/luna-banner-01.webp',
    coverAlt: 'بنر معرفی اپلیکیشن لونا — «روزهای مختلف دوره پریودت رو دنبال کن»',
    accent: '#e8a4c9',
    shape: 'mobile',
    media: [
      { type: 'image', src: '/work/luna-banner-01.webp', alt: 'بنر ۰۱ — «روزهای مختلف دوره پریودت رو دنبال کن»' },
      { type: 'image', src: '/work/luna-banner-02.webp', alt: 'بنر ۰۲ — «حال‌وهوای روزهای ماه یک‌جا جلوی چشم‌ته»' },
      { type: 'image', src: '/work/luna-banner-03.webp', alt: 'بنر ۰۳ — «یه خاطره از امروز با نوشته، عکس و صدات»' },
      { type: 'image', src: '/work/luna-banner-04.webp', alt: 'بنر ۰۴ — «با هم‌راهت صمیمی‌تر در ارتباط باش»' },
      { type: 'image', src: '/work/luna-banner-05.webp', alt: 'بنر ۰۵ — «تاریخچه‌ت رو ببین، گزارش وضعیتت رو بگیر»' },
      { type: 'image', src: '/work/luna-banner-06.webp', alt: 'بنر ۰۶ — «امروز چه حالی داری؟ با جزییات ثبتش کن»' },
      { type: 'image', src: '/work/luna-banner-07.webp', alt: 'بنر ۰۷ — «از زمان تخمک‌گذاریت باخبر شو»' },
      { type: 'image', src: '/work/luna-banner-08.webp', alt: 'بنر ۰۸ — «هرچی لازمه یادت بمونه براش یادآور بذار»' },
      { type: 'image', src: '/work/luna-banner-09.webp', alt: 'بنر ۰۹ — «هفته‌به‌هفته با رشد کوچولوت همراه باش»' },
      { type: 'image', src: '/work/luna-ticket-mockup.webp', alt: 'موکاپ بلیت و کارت هدیهٔ اشتراک لونا' },
    ],
  },
  {
    id: 'karafs-campaign',
    title: 'کمپین‌های فصلی و لانچ کرفس',
    category: 'کمپین و شبکه‌های اجتماعی',
    categories: ['campaign'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'استوری‌ها و ویژوال‌های کمپین‌های مناسبتی و محصولی کرفس؛ از پروتئین‌پلاس و نوروز ۸۵٪ تا انار ۵۰٪ و معرفی نسخهٔ هوشمند.',
    story:
      'توی کمپین‌های فصلی و لانچ کرفس هر پیام زبان بصری خودش رو داره؛ از تایپوگرافی غذایی سه‌بعدی توی «پروتئین‌پلاس» و گرافیک سه‌بعدی انار تا چیدمان فیش تعویض پکیج و تخفیف‌های نوروزی.',
    contribution: 'ایده‌پردازی بصری، طراحی کی‌ویژوال و استوری‌های کمپین و آماده‌سازی فایل‌های نهایی انتشار.',
    deliverables: ['استوری‌های کمپین (۹:۱۶)', 'کی‌ویژوال تخفیف نوروز و فصلی', 'موکاپ کارت تخفیف'],
    tools: ['Photoshop', 'Illustrator', 'Midjourney'],
    tags: ['Campaign Design', 'Social Media', 'Art Direction'],
    previewFrames: [
      '/work/karafs-campaign-one.webp',
      '/work/karafs-campaign-three.webp',
      '/work/karafs-camp-nowruz85.webp',
    ],
    cover: '/work/karafs-campaign-one.webp',
    coverAlt: 'استوری کمپین چالش پروتئین‌پلاس کرفس با عدد ۷۵ درصد',
    accent: '#d9ff52',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/karafs-campaign-one.webp', alt: 'استوری کمپین پروتئین‌پلاس — تایپوگرافی غذایی سه‌بعدی و ۷۵٪ تخفیف' },
      { type: 'image', src: '/work/karafs-campaign-two.webp', alt: 'استوری کمپین ۷۰٪ تخفیف اشتراک کرفس' },
      { type: 'image', src: '/work/karafs-campaign-three.webp', alt: 'استوری معرفی قابلیت هوش مصنوعی ثبت صوتی و تصویری غذا' },
      { type: 'image', src: '/work/karafs-camp-50off.webp', alt: 'پست تخفیف ۵۰٪ به همراه ۳ ماه اشتراک اضافه' },
      { type: 'image', src: '/work/karafs-camp-nowruz85.webp', alt: 'پست کمپین نوروز — «تا ۸۵٪ تخفیف روی اشتراک‌های کرفس»' },
      { type: 'image', src: '/work/karafs-camp-basket.webp', alt: 'استوری «هر چی تو سبدت باشه توی کرفس هم هست»' },
      { type: 'image', src: '/work/karafs-camp-receipt.webp', alt: 'استوری «انعطاف‌پذیری در هر وعده غذایی» با فیش تعویض پکیج' },
      { type: 'image', src: '/work/karafs-camp-ticket.webp', alt: 'موکاپ کارت و بلیت تخفیف نوروزی کرفس' },
    ],
  },
  {
    id: 'karafs-content',
    title: 'طراحی محتوای آموزشی کرفس',
    category: 'محتوای سوشال و اینفوگرافیک',
    categories: ['content'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      '۱۵ طراحی از اینفوگرافیک‌های تغذیه و مقایسهٔ کالری تا کاورهای خوراک و سبک زندگی با چیدمان خوانا و قابل ذخیره در فید.',
    story:
      'محتوای آموزشی تغذیه اگه زیادی شلوغ باشه توی اسکرول دیده نمی‌شه. توی این مجموعه موضوعاتی مثل قند نوشابه، زمان پخت تخم‌مرغ، سفارش‌های ۱۰۰ کالری کافه، روش‌های فستینگ و مقایسهٔ برنج کته و آبکش رو با استعارهٔ بصری ساده و تایپوگرافی خوانا طراحی کردم.',
    contribution: 'طراحی کاور کاروسل‌ها، اینفوگرافیک‌های مقایسه‌ای، فتوکلاژ و حفظ انسجام بصری پیج.',
    deliverables: ['اینفوگرافیک‌های آموزشی و مقایسه‌ای', 'کاور پست‌ها و استوری‌های خوراک', 'پست‌های تایپوگرافی'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Editorial Design', 'Infographic', 'Social Content'],
    previewFrames: [
      '/work/karafs-ed-cafe100.webp',
      '/work/karafs-ed-egg.webp',
      '/work/karafs-ed-soda.webp',
    ],
    cover: '/work/karafs-ed-cafe100.webp',
    coverAlt: 'طراحی پست آموزشی ۱۰۰ کالری یعنی چقدر در کرفس',
    accent: '#59d5ae',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/karafs-ed-cafe100.webp', alt: 'پست «۱۰۰ کالری یعنی چقدر؟ سفارش‌های کافه»' },
      { type: 'image', src: '/work/karafs-ed-egg.webp', alt: 'اینفوگرافیک «تخم‌مرغ رو چقدر می‌پزی؟» (۵ تا ۱۴ دقیقه)' },
      { type: 'image', src: '/work/karafs-ed-soda.webp', alt: 'اینفوگرافیک «یه لیوان نوشابه چقدر قند داره؟»' },
      { type: 'image', src: '/work/karafs-content-one.webp', alt: 'کاور کاروسل «دو روش فستینگ ۵:۲ و ۶:۱»' },
      { type: 'image', src: '/work/karafs-content-two.webp', alt: 'کاور آموزشی «مراقب باش توی فستینگ بدنت کم‌آب نشه!»' },
      { type: 'image', src: '/work/karafs-content-three.webp', alt: 'اینفوگرافیک مقایسه‌ای «برنج کته در مقابل برنج آبکش»' },
      { type: 'image', src: '/work/karafs-ed-fasting-signs.webp', alt: 'پست «۳ نشونه که امروز بهتره فستینگ نکنی»' },
      { type: 'image', src: '/work/karafs-ed-injections.webp', alt: 'پست «هر ۴ نفر آمپول لاغری زدن اما با نتیجه‌های متفاوت!»' },
      { type: 'image', src: '/work/karafs-ed-cake.webp', alt: 'استوری «کیک رژیمی بدون شکر و روغن و آرد»' },
      { type: 'image', src: '/work/karafs-ed-watermelon.webp', alt: 'استوری یلدایی «هندونهٔ شب یلدا رو چطوری بخوریم؟!»' },
      { type: 'image', src: '/work/karafs-ed-greentea.webp', alt: 'استوری «لاغری با چای سبز»' },
      { type: 'image', src: '/work/karafs-ed-walking.webp', alt: 'استوری «تاثیر پیاده‌روی روی لاغری من»' },
      { type: 'image', src: '/work/karafs-ed-snack.webp', alt: 'استوری «اسنک قیفی»' },
      { type: 'image', src: '/work/karafs-ed-burger-details.webp', alt: 'استوری «جزئیات غذات رو فراموش نکن!»' },
      { type: 'image', src: '/work/karafs-ed-1404.webp', alt: 'پست تایپوگرافی «سال ۱۴۰۴ سال دوام آوردن بود»' },
    ],
  },
  {
    id: 'luna',
    title: 'محتوای سوشال و تصویرسازی لونا',
    category: 'محتوای سوشال و تصویرسازی',
    categories: ['content'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'طراحی پست‌ها و استوری‌های تصویرسازی‌شده دربارهٔ سلامت زنان؛ ترکیب نمودارهای طنز، تصویرسازی خطی و پالت رنگی یکدست.',
    story:
      'توی لونا موضوعات چرخهٔ قاعدگی، PMS، رضایت و بهداشت قاعدگی رو با ترکیب تصویرسازی کاراکتری، تصویرسازی خطی مینیمال، نمودارهای طنز و رنگ‌های بنفش و فیروزه‌ای و صورتی کار کردم تا لحن برند صمیمی و قابل اعتماد بمونه.',
    contribution: 'طراحی پست‌های فید (۴:۵)، کاور استوری (۹:۱۶)، کارگردانی تصویرسازی‌ها و تایپوگرافی فارسی.',
    deliverables: ['پست‌های آموزشی و نموداری اینستاگرام', 'کاورهای ۹:۱۶ استوری و ریلز', 'تصویرسازی خطی و کاراکتری'],
    tools: ['Photoshop', 'Illustrator', 'Midjourney'],
    tags: ['Social Content', 'Illustration Direction', 'Editorial'],
    previewFrames: [
      '/work/luna-post-products.webp',
      '/work/luna-post-contraception.webp',
      '/work/luna-post-consent.webp',
    ],
    cover: '/work/luna-post-products.webp',
    coverAlt: 'طراحی کاور آموزشی نواربهداشتی، تامپون یا کاپ لونا',
    accent: '#be9dff',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/luna-post-products.webp', alt: 'پست آموزشی — «نواربهداشتی، تامپون یا کاپ؟ چیزهایی که باید بدونی!»' },
      { type: 'image', src: '/work/luna-post-contraception.webp', alt: 'پست آموزشی — «انواع روش‌های جلوگیری از بارداری»' },
      { type: 'image', src: '/work/luna-post-consent.webp', alt: 'پست تصویرسازی خطی — «سکوت علامت رضایت نیست»' },
      { type: 'image', src: '/work/luna-cover-purple.webp', alt: 'کاور ۹:۱۶ لونا — «مشکل همیشگی من با نواربهداشتی»' },
      { type: 'image', src: '/work/luna-cover-teal.webp', alt: 'کاور ۹:۱۶ لونا — تصویرسازی «من، روز اول پریود»' },
      { type: 'image', src: '/work/luna-cover-pink.webp', alt: 'کاور ۹:۱۶ لونا — تصویرسازی «وقتی ازت می‌پرسن: پریودی؟»' },
      { type: 'image', src: '/work/luna-two.webp', alt: 'پست مقایسهٔ طنز نمودار نوسانات خلقی «من توی یه روز عادی در مقابل PMS»' },
      { type: 'image', src: '/work/luna-one.webp', alt: 'پست تعاملی «کدوم باور غلط جامعه دربارهٔ زن‌ها تو رو اذیت می‌کنه؟»' },
      { type: 'image', src: '/work/luna-three.webp', alt: 'استوری تصویرسازی‌شده «خواب بعد از اثر کردن قرص برای درد پریود»' },
    ],
  },
  {
    id: 'luna-videos',
    title: 'موشن‌های کوتاه لونا',
    category: 'موشن سوشال',
    categories: ['motion'],
    period: '۱۴۰۴',
    summary:
      'ساخت دو موشن کوتاه کاراکتری برای شبکه‌های اجتماعی لونا؛ انتقال نکات سلامت زنان و طنز روزمره توی زیر ۱۰ ثانیه.',
    story:
      'به‌جای توضیح طولانی دربارهٔ PMS و محصولات بهداشتی، توی این دو موشن کوتاه با حرکت کاراکتر، تایپوگرافی بولد و ریتم تند تدوین، پیام رو توی چند ثانیهٔ اول منتقل کردم.',
    contribution: 'آماده‌سازی لایه‌ها، انیمیشن کاراکتر و تایپوگرافی متحرک.',
    deliverables: ['۲ موشن کوتاه سوشال و ریلز'],
    tools: ['After Effects', 'Illustrator', 'Photoshop'],
    tags: ['Character Motion', 'Social Reels', 'Typography'],
    previewFrames: [
      '/work/posters/luna-motion-period-mood.webp',
      '/work/posters/luna-motion-pads.webp',
    ],
    cover: '/work/posters/luna-motion-period-mood.webp',
    coverAlt: 'موشن کوتاه لونا دربارهٔ کارهایی که پریود رو عصبانی می‌کنن',
    accent: '#f082b4',
    shape: 'mobile',
    media: [
      {
        type: 'video',
        src: '/work/videos/luna-motion-period-mood.mp4',
        poster: '/work/posters/luna-motion-period-mood.webp',
        width: 720,
        height: 1280,
        duration: '۰۰:۱۰',
        alt: 'موشن کاراکتری «با این ۶ تا کار پریودت رو عصبانی می‌کنی!»',
      },
      {
        type: 'video',
        src: '/work/videos/luna-motion-pads.mp4',
        poster: '/work/posters/luna-motion-pads.webp',
        width: 1080,
        height: 1920,
        duration: '۰۰:۰۷',
        alt: 'موشن کوتاه طنز دربارهٔ طراحی نواربهداشتی',
      },
    ],
  },
  {
    id: 'branding-identity',
    title: 'از نشانه تا هویت بصری و بسته‌بندی',
    category: 'لوگو، برندینگ و بسته‌بندی',
    categories: ['branding'],
    period: '۱۳۹۹–۱۴۰۵',
    summary:
      'طراحی لوگو و مونوگرام، ست اداری و کارت ویزیت، موکاپ محیطی، منو، بروشور و طراحی بسته‌بندی محصول (تیمااسپا، معظمی، روال، آپادانا و ...).',
    story:
      'بخش مهمی از پروژه‌های مستقلم روی ساخت هویت بصری، نشانه و کاربردش توی دنیای واقعی بوده؛ از طراحی لوگوهای «روال»، «مجموعهٔ معظمی»، «آپادانا»، «تیمااسپا» و «URN» تا پیاده‌سازی روی تابلوی فضا، اتیکت لباس (برمودا)، کارت ویزیت، منوی ویکتور لانژ، بروشور کلون‌کلود و کانسپت بسته‌بندی قوطی و اسنک.',
    contribution: 'طراحی نشانه و تایپوگرافی دوزبانه، ساخت موکاپ‌های چاپی و محیطی، طراحی بسته‌بندی و آماده‌سازی فایل چاپ.',
    deliverables: ['لوگو و مونوگرام برندها', 'کارت ویزیت، تگ، بروشور و ست اداری', 'طراحی بسته‌بندی و موکاپ قوطی'],
    tools: ['Illustrator', 'Photoshop', 'Prepress'],
    tags: ['Logo Design', 'Brand Identity', 'Packaging'],
    previewFrames: [
      '/work/brand-reval-logo.webp',
      '/work/brand-timaspa-logo.webp',
      '/work/pack-chips-front.webp',
    ],
    cover: '/work/brand-timaspa-logo.webp',
    coverAlt: 'طراحی هویت بصری تیمااسپا، نشان‌ها و بسته‌بندی',
    accent: '#638cff',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/brand-reval-logo.webp', alt: 'لوگو و مونوگرام دوزبانهٔ «روال / REVAL»' },
      { type: 'image', src: '/work/brand-moazamy-logo.webp', alt: 'طراحی نشان «مجموعه معظمی / MOAZAMY COMPANY»' },
      { type: 'image', src: '/work/brand-moazamy-sign.webp', alt: 'پیاده‌سازی و کاربرد نشان معظمی روی تابلوی فضای داخلی' },
      { type: 'image', src: '/work/brand-apadana-logo.webp', alt: 'طراحی نشان «آپادانا / APADANA» در دو ترکیب رنگ' },
      { type: 'image', src: '/work/brand-urn-logo.webp', alt: 'طراحی لوگوتایپ «URN»' },
      { type: 'image', src: '/work/brand-senfi-logo.webp', alt: 'طراحی نشان صنفی' },
      { type: 'image', src: '/work/brand-timaspa-logo.webp', alt: 'هویت بصری و نشان گلدوزی‌شدهٔ «تیمااسپا / TIMA SPA»' },
      { type: 'image', src: '/work/brand-timaspa-cards.webp', alt: 'طراحی کارت‌های «تیمااسپا»' },
      { type: 'image', src: '/work/brand-bermuda-tags.webp', alt: 'طراحی اتیکت آویز برند پوشاک «برمودا»' },
      { type: 'image', src: '/work/brand-cortex-cards.webp', alt: 'طراحی کارت ویزیت «CORTEX»' },
      { type: 'image', src: '/work/brand-cafe-cards.webp', alt: 'طراحی کارت ویزیت بافت‌دار کافه' },
      { type: 'image', src: '/work/brand-stationery.webp', alt: 'ست اوراق اداری و پاکت نامه' },
      { type: 'image', src: '/work/pack-chips-front.webp', alt: 'طراحی بسته‌بندی اسنک با طعم پودر پنیر' },
      { type: 'image', src: '/work/pack-chips-pair.webp', alt: 'تنوع رنگی بسته‌بندی اسنک' },
      { type: 'image', src: '/work/pack-coca-cans.webp', alt: 'کانسپت بسته‌بندی قوطی کوکاکولا با تایپوگرافی فارسی و لاتین' },
      { type: 'image', src: '/work/pack-coca-angle.webp', alt: 'نمای دوم کانسپت بسته‌بندی قوطی' },
      { type: 'image', src: '/work/brand-keloncloud.webp', alt: 'بروشور و اقلام برند «کلون کلود / keloncloud»' },
      { type: 'image', src: '/work/brand-raika-flyer.webp', alt: 'بروشور و کاتالوگ گروه تاسیساتی «رایکا تهویه»' },
      { type: 'image', src: '/work/brand-menu-victor.webp', alt: 'طراحی منوی چاپی کافه و لانژ «Victor Lounge»' },
    ],
  },
  {
    id: 'print-publishing',
    title: 'نشر، جلد کتاب و اقلام چاپی تجاری',
    category: 'چاپ، نشر و تبلیغات تجاری',
    categories: ['branding'],
    period: '۱۳۹۷–۱۴۰۵',
    summary:
      'طراحی جلد و عطف کتاب «زیباترین خیال»، بنرهای کتاب‌های مرجع در انتشارات کتاب امیر، پوسترهای فینوتک/راشا و کوپن‌های چاپی نوروزی.',
    story:
      'شروع حرفه‌ای من از نشر و طراحی چاپی توی «انتشارات کتاب امیر» بود؛ جایی که جلد کتاب، بنرهای معرفی رفرنس‌های پزشکی، بروشور و فایل‌های آمادهٔ چاپ (Prepress) می‌ساختم و بعدها توی پروژه‌های تبلیغاتی تجاری مثل پوستر راشا فینوتک و اقلام چاپی نوروزی کرفس و لونا ادامه‌ش دادم.',
    contribution: 'طراحی جلد و صفحهٔ عطف کتاب، بنرهای کتاب‌های تخصصی، لی‌اوت چاپی A5، پوستر و کنترل کیفیت فنی چاپ.',
    deliverables: ['جلد کتاب «زیباترین خیال»', 'بنرهای Martindale و Orthopaedics و USMLE', 'فلایر چاپی نوروزی A5 و پوستر راشا'],
    tools: ['Photoshop', 'Illustrator', 'Prepress QC'],
    tags: ['Book Cover', 'Print Design', 'Commercial Ads'],
    previewFrames: [
      '/work/pub-zibatarin-cover.webp',
      '/work/brand-nowruz-flyer.webp',
      '/work/brand-rasha-poster.webp',
    ],
    cover: '/work/pub-zibatarin-cover.webp',
    coverAlt: 'طراحی جلد کتاب زیباترین خیال',
    accent: '#48b0ff',
    shape: 'portrait',
    media: [
      { type: 'image', src: '/work/pub-zibatarin-cover.webp', alt: 'طراحی جلد کتاب «زیباترین خیال»' },
      { type: 'image', src: '/work/pub-zibatarin-spine.webp', alt: 'نمای عطف و صحافی کتاب «زیباترین خیال»' },
      { type: 'image', src: '/work/pub-martindale.webp', alt: 'بنر معرفی کتاب مرجع دارویی Martindale 2020 در کتاب امیر' },
      { type: 'image', src: '/work/pub-orthopaedics.webp', alt: 'بنر معرفی کتاب تخصصی Operative Orthopaedics 2021' },
      { type: 'image', src: '/work/pub-usmle.webp', alt: 'بنر معرفی مجموعه کتاب‌های USMLE Step 1 2021' },
      { type: 'image', src: '/work/pub-mosbat100.webp', alt: 'پوستر معرفی مدرس رویداد «پروژه مثبت ۱۰۰»' },
      { type: 'image', src: '/work/pub-ketabamir-web.webp', alt: 'طرح تبلیغاتی تخفیف خرید از وب‌سایت کتاب امیر' },
      { type: 'image', src: '/work/pub-ketabamir-tg.webp', alt: 'طرح تبلیغاتی عضویت کانال کتب پاتولوژی کتاب امیر' },
      { type: 'image', src: '/work/brand-nowruz-flyer.webp', alt: 'لی‌اوت چاپی فلایر نوروزی A5 — «نوروز، طعم آغازهای تازه» (کرفس × لونا)' },
      { type: 'image', src: '/work/brand-karafs-ticket.webp', alt: 'کوپن چاپی نوروزی کرفس' },
      { type: 'image', src: '/work/brand-rasha-poster.webp', alt: 'پوستر معرفی سرویس‌های استعلامی راشا (فینوتک)' },
      { type: 'image', src: '/work/col-partybox.webp', alt: 'طراحی مقایسهٔ محصول پارتی‌باکس ۱۱۰ و بوم‌باکس ۳' },
      { type: 'image', src: '/work/col-hamahang.webp', alt: 'پوستر تبریک و فروش ویژهٔ گروه هماهنگ' },
      { type: 'image', src: '/work/col-yalda-stand.webp', alt: 'طراحی استند تبلیغاتی شب یلدا' },
    ],
  },
  {
    id: 'jagir',
    title: 'جاگیر — تقویم و رزرو جلسه فارسی',
    category: 'محصول وب · کانسپت UI',
    categories: ['product'],
    status: 'کانسپت · متوقف فعلی',
    period: '۱۴۰۴',
    summary:
      'ایده و طراحی اولیهٔ یک وب‌اپ راست‌به‌چپ برای تقویم شمسی و مدیریت اتاق جلسه‌ها؛ در حال حاضر در وضعیت کانسپت و متوقف.',
    story:
      'جاگیر یک تجربهٔ اولیه برای حل شلوغی هماهنگی اتاق جلسه‌ها توی تیم‌های فارسی‌زبان بود. ابزارهای آماده معمولاً برای تقویم میلادی و زبان چپ‌به‌راست طراحی شدن؛ توی این کانسپت ساختار تقویم شمسی، لیست اتاق‌ها و داشبورد گزارش‌ها رو از صفر برای RTL طراحی کردم.',
    contribution: 'ایدهٔ اولیه، معماری اطلاعات، طراحی UI تقویم شمسی، صفحهٔ اتاق‌ها و نمای گزارش.',
    deliverables: ['نمای تقویم هفتگی شمسی', 'صفحهٔ مدیریت اتاق‌ها', 'داشبورد گزارش استفاده از فضا'],
    tools: ['UI / UX', 'RTL Systems', 'Dashboard'],
    tags: ['Concept', 'SaaS RTL', 'On Hold'],
    previewFrames: ['/work/jagir-calendar.webp'],
    cover: '/work/jagir-calendar.webp',
    coverAlt: 'نمای تقویم جلسات هفتگی در کانسپت جاگیر',
    accent: '#ff7e2a',
    shape: 'desktop',
    media: [
      { type: 'image', src: '/work/jagir-calendar.webp', alt: 'تقویم جلسات شمسی جاگیر همراه با تایید رزرو' },
      { type: 'image', src: '/work/jagir-rooms.webp', alt: 'صفحهٔ اتاق‌های جلسه با وضعیت ظرفیت و امکانات' },
      { type: 'image', src: '/work/jagir-reports.webp', alt: 'داشبورد گزارش‌های سازمان — نرخ استفاده و ساعات شلوغ' },
    ],
  },
]

export const highlightPillars = [
  { label: 'حدود ۸ سال تجربه', detail: 'برند، تبلیغات و چاپ · از ۱۳۹۷' },
  { label: 'هویت بصری و کمپین', detail: 'Key Visual، گیمیفیکیشن و Google Ads' },
  { label: 'محصول دیجیتال و وب', detail: 'ریتم (کافه‌بازار)، لندینگ و وردپرس' },
  { label: 'AI + Art Direction', detail: 'اتود سریع با کنترل کیفیت انسانی' },
]

export const workflowSteps = [
  {
    n: '۰۱',
    title: 'تحلیل و جهت‌گیری بصری',
    text: 'بررسی بریف، شناخت مخاطب، تدوین مودبورد و تعریف مسیر هنری مناسب برای رسانهٔ هدف.',
    output: 'مودبورد و بریف بصری',
  },
  {
    n: '۰۲',
    title: 'کانسپت و نمونه‌سازی',
    text: 'ایده‌پردازی و ساخت نسخه‌های اولیه با ترکیب طراحی دستی و ابزارهای AI برای تست سریع مسیرها.',
    output: 'اتود و کانسپت اولیه',
  },
  {
    n: '۰۳',
    title: 'اجرا و پرداخت تخصصی',
    text: 'اصلاح ترکیب‌بندی، گرید، نور و تایپوگرافی فارسی توی فتوشاپ، ایلوستریتور، افتر افکتس یا رابط محصول.',
    output: 'فایل لایه‌باز و استاندارد',
  },
  {
    n: '۰۴',
    title: 'کنترل کیفیت و تحویل',
    text: 'چک کردن انطباق با هویت برند، خوانایی در موبایل/چاپ و آماده‌سازی فنی خروجی نهایی (Digital & Prepress QC).',
    output: 'خروجی آمادهٔ انتشار',
  },
]

export const resumeProducts = [
  {
    title: 'افسانهٔ گنج یلدا — کرفس ۱۴۰۵',
    status: 'کمپین اجرایی · آذر–دی ۱۴۰۵',
    linkLabel: 'yalda.karafsapp.com',
    text: 'وب‌اپ گیمیفایشدهٔ متصل به WebView اپ کرفس با ۵ پرده داستان اساطیری، جریان موبایل OTP تا پروفایل، موتور دعوت ۲× و بازارچهٔ ۱۳ برند (۱۳٬۰۵۴ کاربر یکتا).',
  },
  {
    title: 'ریتم (Rhythm) — اپلیکیشن اندرویدی',
    status: 'منتشرشده روی کافه‌بازار · دارای مشترک فعال',
    linkLabel: 'rhythmapp.ir',
    text: 'محصول مستقل فارسی و RTL برای مدیریت عادت، کارها، تمرکز و دستیار AI؛ طراحی کامل Brandbook v1.0، مسکات «ریتمو»، رابط اپ، ۱۰ بنر استور و ۴ ویدیوی معرفی.',
  },
  {
    title: 'amiranbook.ir — فروشگاه کتاب تخصصی',
    status: 'وردپرس · MVP',
    linkLabel: 'amiranbook.ir',
    text: 'طراحی و راه‌اندازی نسخهٔ اولیهٔ فروشگاه آنلاین کتاب‌های دانشگاهی و پزشکی روی وردپرس برای نوسازی فروش نشر (در مرحلهٔ تکمیل درگاه پرداخت).',
  },
  {
    title: 'جاگیر (Jagir) — تقویم و رزرو جلسه',
    status: 'کانسپت · متوقف فعلی',
    text: 'ایده و طراحی اولیهٔ وب‌اپ راست‌به‌چپ برای مدیریت تقویم شمسی و رزرو اتاق جلسه‌ها؛ در حال حاضر در وضعیت کانسپت و متوقف.',
  },
]

export const designSoftware = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe After Effects',
  'Adobe Premiere Pro',
  'WordPress',
]

export type AiToolItem = {
  id:
    | 'chatgpt'
    | 'claude'
    | 'gemini'
    | 'antigravity'
    | 'grok'
    | 'midjourney'
    | 'nanobanana'
    | 'seedance'
    | 'runway'
    | 'kling'
  name: string
  category: 'llm' | 'image' | 'video'
  modelNote: string
  roleFa: string
  roleEn: string
}

export const aiToolStack: AiToolItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'llm',
    modelNote: 'GPT Models',
    roleFa: 'ایده‌پردازی، سناریو و بازنویسی کپی',
    roleEn: 'Ideation, scripting & copy iteration',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'llm',
    modelNote: 'Anthropic Models',
    roleFa: 'ساختاردهی بریف، داستان‌سرایی و نمونه‌سازی',
    roleEn: 'Brief architecture, storytelling & UI logic',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'llm',
    modelNote: 'Google Models',
    roleFa: 'تحلیل چندرسانه‌ای، پژوهش و جریان کمپین',
    roleEn: 'Multimodal research & campaign flow',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'llm',
    modelNote: 'Agentic Workflow',
    roleFa: 'اجرای سریع لندینگ، رابط تعاملی و مستندسازی',
    roleEn: 'Agentic web/landing prototyping & iteration',
  },
  {
    id: 'grok',
    name: 'Grok',
    category: 'llm',
    modelNote: 'xAI',
    roleFa: 'زاویه‌دید سریع و ایده‌های سوشال',
    roleEn: 'Fast creative angles & social hooks',
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    category: 'image',
    modelNote: 'Image Models',
    roleFa: 'کانسپت کارگردانی هنری، نور و فضا',
    roleEn: 'Art direction moodboards & lighting concepts',
  },
  {
    id: 'nanobanana',
    name: 'Nano Banana',
    category: 'image',
    modelNote: 'Gemini Image',
    roleFa: 'ساخت و ویرایش دقیق کاراکتر و المان صحنه',
    roleEn: 'Character consistency & targeted image edits',
  },
  {
    id: 'seedance',
    name: 'Seedance',
    category: 'video',
    modelNote: 'Video Gen',
    roleFa: 'تست حرکت و کانسپت‌های ویدیویی',
    roleEn: 'Motion studies & video concepting',
  },
  {
    id: 'runway',
    name: 'Runway',
    category: 'video',
    modelNote: 'Gen Video',
    roleFa: 'شات‌های آزمایشی و افکت‌های حرکتی',
    roleEn: 'Experimental shots & visual motion',
  },
  {
    id: 'kling',
    name: 'Kling',
    category: 'video',
    modelNote: 'Video Gen',
    roleFa: 'انیمیشن کاراکتری و ریتم سکانس',
    roleEn: 'Character motion & sequence pacing',
  },
]

export const aiTools = aiToolStack.map((t) => t.name)

export const experience = [
  {
    role: 'طراح گرافیک',
    place: 'کرفس | فناوری سلامت و سبک زندگی',
    period: 'بهمن ۱۴۰۳ — اکنون',
    bullets: [
      'توسعهٔ Key Visual و طراحی سیستم‌های بصری کمپین‌ها، کاروسل‌های آموزشی و محتوای شبکهٔ اجتماعی هماهنگ با هویت برند.',
      'طراحی تبلیغات دیجیتال و Google Ads توی فرمت‌های متنوع با حفظ خوانایی و انسجام بصری.',
      'کارگردانی بصری، طراحی محتوا و موشن کوتاه برای اپلیکیشن سلامت زنان «لونا».',
      'اجرای صفر تا صد کانسپت، جریان کاربری و سیستم بصری لندینگ تعاملی کمپین یلدای ۱۴۰۵ («افسانهٔ گنج یلدا»).',
    ],
  },
  {
    role: 'طراح گرافیک مستقل',
    place: 'همکاری پروژه‌ای با برندها و کسب‌وکارها',
    period: 'فروردین ۱۴۰۱ — اکنون',
    bullets: [
      'طراحی لوگو، هویت بصری، بسته‌بندی، اقلام چاپی و دارایی‌های دیجیتال برای برندها و کسب‌وکارهای مختلف.',
      'تبدیل نیاز کسب‌وکار به طرح قابل اجرا، مدیریت چرخهٔ بازخورد و کنترل کیفیت فنی پیش از چاپ و انتشار (Prepress & Digital QC).',
    ],
  },
  {
    role: 'طراح گرافیک',
    place: 'انتشارات کتاب امیر',
    period: 'مهر ۱۳۹۷ — فروردین ۱۴۰۱',
    bullets: [
      'طراحی جلد کتاب، پوستر، بروشور و دارایی‌های بصری وب‌سایت و شبکه‌های اجتماعی نشر با تمرکز بر تایپوگرافی و صفحه‌آرایی.',
      'آماده‌سازی فنی چاپ (Prepress)، تفکیک رنگ و کنترل کیفیت فایل‌ها پیش از چاپ و انتشار دیجیتال.',
    ],
  },
]

export const education = [
  {
    title: 'کارشناسی ارشد مدیریت فناوری (گرایش کسب‌وکارهای فناورانه)',
    place: 'دانشگاه آزاد اسلامی واحد علوم و تحقیقات',
    period: '۱۴۰۵ — اکنون',
  },
  {
    title: 'کارشناسی فناوری اطلاعات',
    place: 'مؤسسه آموزش عالی آزاد انفورماتیک ایران',
    period: '۱۴۰۱–۱۴۰۳',
  },
  {
    title: 'کاردانی فناوری اطلاعات',
    place: 'دانشگاه علمی کاربردی آموزش و صنایع ایران',
    period: '۱۳۹۹–۱۴۰۱',
  },
]

export const certificates = [
  { title: 'Adobe Photoshop', place: 'آموزش‌های تخصصی دانشگاه صنعتی شریف', year: '۱۳۹۸' },
  { title: 'طراحی وب', place: 'سماتک', year: '۱۴۰۱' },
  { title: 'Network+', place: 'سماتک', year: '۱۴۰۳' },
]
