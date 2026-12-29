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
  | 'ads'
  | 'content'
  | 'motion'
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
  summary: string
  story: string
  contribution: string
  deliverables: string[]
  tools: string[]
  tags: string[]
  metrics?: ProjectMetric[]
  cover: string
  coverAlt: string
  media: Media[]
  accent: string
  shape: 'portrait' | 'desktop' | 'mobile'
}

export const projectCategories: { key: ProjectCategoryKey; label: string }[] = [
  { key: 'all', label: 'همهٔ پروژه‌ها' },
  { key: 'campaign', label: 'کمپین و لندینگ' },
  { key: 'motion', label: 'ویدیو و موشن' },
  { key: 'ads', label: 'بنرها و تبلیغات' },
  { key: 'content', label: 'محتوای سوشال' },
  { key: 'product', label: 'محصول و رابط کاربری' },
  { key: 'branding', label: 'هویت بصری و چاپ' },
]

export const projects: Project[] = [
  {
    id: 'karafs-yalda',
    title: 'کمپین «افسانهٔ گنج یلدا» کرفس',
    category: 'کمپین ۳۶۰° و لندینگ تعاملی',
    categories: ['campaign', 'product'],
    period: 'آذر — دی ۱۴۰۵',
    summary:
      'اجرای صفر تا صد کمپین یلدای ۱۴۰۵ کرفس؛ از ایدهٔ قصه‌محور «افسانهٔ گنج یلدا» و کارگردانی هنری تا طراحی رابط و پیاده‌سازی لندینگ تعاملی وب‌اپ.',
    story:
      'این کمپین رو از ایدهٔ اولیه تا طراحی و اجرای لندینگ به‌تنهایی پیش بردم. برای این‌که جذب کاربر از مسیر دعوت و بازگشت روزانه خسته‌کننده نشه، یک قصهٔ پنج‌پرده‌ای («میترا و دیو دراز‌شب») با الهام از معماری ایران باستان ساختیم که کاربر با تپ روی انار دونه جمع می‌کنه، توی بازارچه کد تخفیف برندها رو می‌گیره و با هر دعوت موفق شانس قرعه‌کشی آویز طلا رو دو برابر می‌کنه.',
    contribution:
      'ایده‌پردازی مکانیک گیمیفیکیشن، نویسندگی و کارگردانی ۵ پرده قصه، طراحی کل رابط موبایل‌محور و انیمیشن‌ها، پیاده‌سازی لندینگ و اتصال جریان دعوت و گزارش‌گیری.',
    deliverables: [
      'بریف اجرایی و سند کامل تجربهٔ کاربر',
      'لندینگ تعاملی موبایل با ۵ پرده قصه و گیم‌پلی ۳۰ ثانیه‌ای',
      'جریان کد معرف مشترک اپ، بازارچهٔ ۱۳ برند و پروفایل خودکار',
      'اینفوگرافیک‌های راهنما، استوری‌ها و ریلزهای کمپین',
    ],
    tools: ['Product Design', 'HTML / CSS / JS', 'Art Direction', 'After Effects'],
    tags: ['End-to-End Campaign', 'Interactive Landing', 'Gamification', 'WebView'],
    metrics: [
      { value: '۱۳٬۰۵۴', label: 'کاربر یکتای کمپین (۳۴٬۸۰۵ بازدید)' },
      { value: '۱۲٬۱۹۶', label: 'بازیکن با نتیجهٔ ثبت‌شده (۹۳٫۴٪)' },
      { value: '۱٬۹۸۶', label: 'تکمیل حساب کرفس (۷۷۱ دعوت موفق)' },
      { value: '۶٬۷۲۶', label: 'دریافت کد تخفیف از ۱۳ برند بازارچه' },
    ],
    accent: '#f4c14a',
    shape: 'mobile',
    cover: '/work/yalda-hero.webp',
    coverAlt: 'صفحهٔ شروع لندینگ تعاملی افسانهٔ گنج یلدا با انار و تایپوگرافی اختصاصی',
    media: [
      {
        type: 'image',
        src: '/work/yalda-hero.webp',
        alt: 'صفحهٔ شروع لندینگ — «افسانهٔ گنج یلدا؛ انارتو آبلمبو کن و طلا ببر!»',
      },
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
      {
        type: 'image',
        src: '/work/yalda-story-gold.webp',
        alt: 'استوری کمپین — «کرفس بهت طلا می‌ده!»',
      },
      {
        type: 'image',
        src: '/work/yalda-guide.webp',
        alt: 'اینفوگرافیک راهنمای کامل مراحل بازی گنج یلدا',
      },
      {
        type: 'image',
        src: '/work/yalda-invite-guide.webp',
        alt: 'پوستر راهنمای دعوت دوستان و دو برابر شدن شانس قرعه‌کشی',
      },
      {
        type: 'image',
        src: '/work/yalda-otp-form.webp',
        alt: 'فرم ورود و ثبت شمارهٔ موبایل روی پس‌زمینهٔ تعاملی انار',
      },
      {
        type: 'image',
        src: '/work/yalda-otp-verify.webp',
        alt: 'تایید کد پیامکی و اتصال خودکار به وضعیت عضویت کرفس',
      },
      {
        type: 'image',
        src: '/work/yalda-story-1.webp',
        alt: 'پردهٔ اول قصه — «شبی که سپیده نیامد» (دیو دراز‌شب روی پس‌زمینهٔ مستقل)',
      },
      {
        type: 'image',
        src: '/work/yalda-story-2.webp',
        alt: 'پردهٔ دوم قصه — «میثاق روشنایی» و معرفی میترا',
      },
      {
        type: 'image',
        src: '/work/yalda-story-3.webp',
        alt: 'پردهٔ سوم قصه — «نشان یاران سپیده» و وزن شانس قرعه‌کشی',
      },
      {
        type: 'image',
        src: '/work/yalda-story-4.webp',
        alt: 'پردهٔ چهارم قصه — «بازارچهٔ پشت دروازه» و تبدیل دونه‌ها به تخفیف',
      },
      {
        type: 'image',
        src: '/work/yalda-story-5.webp',
        alt: 'پردهٔ پنجم قصه — «آخرین نگهبان یلدا» و هدیهٔ ۷۵٪ اشتراک',
      },
      {
        type: 'image',
        src: '/work/yalda-game.webp',
        alt: 'صفحهٔ راند بازی — تپ متوالی روی انار و جمع‌آوری دونه',
      },
      {
        type: 'image',
        src: '/work/yalda-bazaar.webp',
        alt: 'بازارچهٔ جوایز — دریافت کد تخفیف برندهای همکار با دونه‌های جمع‌شده',
      },
      {
        type: 'image',
        src: '/work/yalda-referral.webp',
        alt: 'پنل دعوت از دوستان با کد معرف مشترک اپ و متن آمادهٔ اشتراک‌گذاری',
      },
      {
        type: 'image',
        src: '/work/yalda-draw-active.webp',
        alt: 'پروفایل بازیکن — شمارشگر معکوس، وضعیت قرعه‌کشی آویز طلا و شانس‌های دعوت',
      },
      {
        type: 'image',
        src: '/work/yalda-discount.webp',
        alt: 'پنل دریافت کد هدیهٔ ۷۵٪ تخفیف اشتراک کرفس از پروفایل',
      },
    ],
  },
  {
    id: 'karafs-challenges',
    title: 'کمپین «چالش خودتکونی و بادی‌شاک» کرفس',
    category: 'کمپین و هویت چالش',
    categories: ['campaign'],
    period: '۱۴۰۴',
    summary:
      'طراحی هویت بصری و پست‌های کمپین «چالش خودتکونی (۱۰ هفته، ۱۰ کیلو)» به همراه گرافیک معرفی چالش بادی‌شاک و سامرفست.',
    story:
      'برای کمپین‌های چالش‌محور کرفس باید فضا طوری طراحی می‌شد که حس شروع و تغییر واقعی رو بده، نه صرفاً یک پست تخفیف تکراری. توی مجموعهٔ «خودتکونی» با شعار «هم خونه‌تکونی، هم خودتکونی» و «۱۰ هفته، ۱۰ کیلو»، از ترازو، چمدان، آینه و نان تست تا ساعت و دمبل رو در پالت سبز و نارنجی کرفس کنار هم چیدم.',
    contribution:
      'طراحی کانسپت‌های مختلف کلیدی‌ویژوال، ترکیب عکاسی و تایپوگرافی فارسی، ساخت نشان «۱۰ هفته ۱۰ کیلو» و اجرای نسخه‌های متعدد کمپین.',
    deliverables: ['مجموعهٔ ۱۰ پست کمپین خودتکونی', 'پست معرفی قوانین چالش بادی‌شاک', 'پست کمپین رژیم سامرفست (۲ هفته ۲ کیلو)'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Campaign Identity', 'Key Visual', 'Social Media'],
    accent: '#9cf04e',
    shape: 'portrait',
    cover: '/work/karafs-ch-trophy.webp',
    coverAlt: 'طراحی پست کمپین چالش خودتکونی کرفس با کاپ و نشان ۱۰ هفته ۱۰ کیلو',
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
    id: 'karafs-campaign',
    title: 'کمپین‌های تخفیف و لانچ کرفس',
    category: 'کمپین و شبکه‌های اجتماعی',
    categories: ['campaign'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'طراحی استوری‌ها و ویژوال‌های کمپین کرفس؛ از تخفیف‌های فصلی، نوروز و پروتئین‌پلاس تا معرفی قابلیت‌های جدید اپلیکیشن.',
    story:
      'توی کمپین‌های مناسبتی و لانچ کرفس، وقت انتشار کمه و پیام باید توی همون چند ثانیهٔ اول دیده شدن استوری یا پست منتقل بشه. برای هر کمپین یک فضای بصری مشخص ساختم؛ از تایپوگرافی سه‌بعدی غذایی و انار ۵۰٪ تا نمایش اسکرین واقعی اپ، فیش تعویض پکیج و تخفیف نوروزی.',
    contribution:
      'ایده‌پردازی بصری، طراحی کی‌ویژوال و استوری‌های کمپین، ترکیب صفحه‌های واقعی اپ با فضای کمپین و آماده‌سازی فایل‌های نهایی.',
    deliverables: ['استوری‌های کمپین (۹:۱۶)', 'کی‌ویژوال تخفیف و لانچ قابلیت', 'موکاپ کارت و بلیت تخفیف کمپین'],
    tools: ['Photoshop', 'Illustrator', 'Midjourney'],
    tags: ['Campaign Design', 'Social Media', 'Art Direction'],
    accent: '#d9ff52',
    shape: 'portrait',
    cover: '/work/karafs-campaign-one.webp',
    coverAlt: 'استوری کمپین چالش پروتئین‌پلاس کرفس با عدد ۷۵ درصد',
    media: [
      { type: 'image', src: '/work/karafs-campaign-one.webp', alt: 'استوری کمپین پروتئین‌پلاس — تایپوگرافی غذایی سه‌بعدی و ۷۵٪ تخفیف' },
      { type: 'image', src: '/work/karafs-campaign-two.webp', alt: 'استوری کمپین ۷۰٪ تخفیف اشتراک کرفس با فضای یخی و ورزشی' },
      { type: 'image', src: '/work/karafs-campaign-three.webp', alt: 'استوری معرفی قابلیت هوش مصنوعی ثبت صوتی و تصویری غذا' },
      { type: 'image', src: '/work/karafs-camp-50off.webp', alt: 'پست تخفیف ۵۰٪ به همراه ۳ ماه اشتراک اضافه' },
      { type: 'image', src: '/work/karafs-camp-nowruz85.webp', alt: 'پست کمپین نوروز — «تا ۸۵٪ تخفیف روی اشتراک‌های کرفس»' },
      { type: 'image', src: '/work/karafs-camp-basket.webp', alt: 'استوری «هر چی تو سبدت باشه توی کرفس هم هست»' },
      { type: 'image', src: '/work/karafs-camp-receipt.webp', alt: 'استوری «انعطاف‌پذیری در هر وعده غذایی» با فیش تعویض پکیج' },
      { type: 'image', src: '/work/karafs-camp-ticket.webp', alt: 'موکاپ کارت و بلیت تخفیف نوروزی کرفس' },
    ],
  },
  {
    id: 'karafs-videos',
    title: 'ویدیوها، ریلزها و موشن‌های کرفس',
    category: 'ویدیو، ریلز و موشن‌گرافیک',
    categories: ['motion'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'ساخت ریلزهای داستانی کمپین (یلدا و تخفیف ۷۵٪)، تیزر معرفی هوش مصنوعی کرفس، موشن‌گرافیک‌های فید و ویدیوهای رسپی.',
    story:
      'وقتی تصویر ثابت برای نشون دادن یک قابلیت یا داستان کافی نیست، کار رو توی قالب موشن و تدوین کوتاه ادامه می‌دم. این مجموعه شامل ریلزهای کمپین یلدای کرفس و تخفیف قسطی، تیزر معرفی ثبت غذا با عکس و AI، موشن‌های طنز «اگه غذا موزیک بود» و ریلزهای کوتاه رسپی‌های رژیمی‌ه.',
    contribution:
      'کارگردانی بصری، ساخت موشن‌گرافیک در افتر افکتس، تدوین ریلزها در پریمیر، ترکیب صحنه‌های کاراکتری/AI و تایپوگرافی متحرک فارسی.',
    deliverables: ['ریلزهای داستانی و آموزشی کمپین', 'تیزر معرفی قابلیت AI و چنگک جایزه', 'موشن‌گرافیک و ویدیوهای رسپی'],
    tools: ['After Effects', 'Premiere Pro', 'Runway', 'Kling'],
    tags: ['Motion Graphics', 'Reels', 'Video Editing'],
    accent: '#ff9642',
    shape: 'portrait',
    cover: '/work/posters/karafs-yalda-reel.webp',
    coverAlt: 'ویدیو و موشن‌گرافیک‌های کمپین یلدا، تخفیف و رسپی کرفس',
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
        alt: 'موشن کاور «دونهٔ انار جمع کن و باهاش خرید کن» (نسخهٔ ترکیدن انار)',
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
    id: 'rhythm-videos',
    title: 'ویدیوها و موشن‌های معرفی «ریتم»',
    category: 'موشن UI و معرفی محصول',
    categories: ['motion', 'product'],
    status: 'در حال توسعه',
    period: '۱۴۰۵',
    summary:
      'چهار ویدیوی موشن و دموی تعاملی از محصول در حال توسعهٔ ریتم؛ نمایش دقیق جریان ساخت تسک با AI، ساخت عادت و مسیرهای چالش.',
    story:
      'برای معرفی قابلیت‌های اپلیکیشن اندرویدی «ریتم»، به‌جای اسلایدهای تئوری، جریان واقعی کار با صفحه‌های اپ رو در قالب ۴ ویدیوی موشن‌گرافیک و دموی محصول آماده کردم؛ از استوری معرفی سریع ریتم تا دموی کامل ساخت تسک با صدا، عادت‌سازی و چالش‌های روزانه.',
    contribution:
      'موشن‌دیزاین، ضبط و متحرک‌سازی جریان واقعی UI اپلیکیشن ریتم، صداگذاری و تدوین ریتمیک تایپوگرافی.',
    deliverables: ['استوری موشن معرفی ۳۰ ثانیه‌ای ریتم', 'ویدیوی دموی ویژگی ساخت تسک', 'ویدیوی دموی ساخت عادت و چالش'],
    tools: ['After Effects', 'Premiere Pro', 'Android UI'],
    tags: ['Product Motion', 'UI Animation', 'App Demo'],
    accent: '#9b79ff',
    shape: 'mobile',
    cover: '/work/posters/rhythm-story.webp',
    coverAlt: 'ویدیوهای معرفی محصول و موشن UI اپلیکیشن ریتم',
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
    id: 'luna-videos',
    title: 'موشن‌های کوتاه لونا',
    category: 'موشن سوشال',
    categories: ['motion'],
    period: '۱۴۰۴',
    summary:
      'ساخت موشن‌های کوتاه و ریتمیک برای شبکه‌های اجتماعی لونا؛ انتقال نکات سلامت زنان با کاراکتر و لحن طنز.',
    story:
      'توی این دو موشن کوتاه برای لونا، به‌جای توضیح‌های طولانی دربارهٔ PMS و محصولات بهداشتی، از حرکت کاراکتر، تایپوگرافی بولد و ریتم سریع تدوین استفاده کردم تا پیام توی زیر ۱۰ ثانیه مخاطب رو نگه داره.',
    contribution: 'تصویرسازی و آماده‌سازی لایه‌ها، انیمیشن کاراکتر و تایپوگرافی متحرک.',
    deliverables: ['موشن استوری و ریلز زیر ۱۰ ثانیه', 'انیمیشن کاراکتری و تایپوگرافی'],
    tools: ['After Effects', 'Illustrator', 'Photoshop'],
    tags: ['Character Motion', 'Social Reels', 'Typography'],
    accent: '#f082b4',
    shape: 'mobile',
    cover: '/work/posters/luna-motion-period-mood.webp',
    coverAlt: 'موشن کوتاه لونا دربارهٔ کارهایی که پریود رو عصبانی می‌کنن',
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
    id: 'rhythm-banners',
    title: 'بنرهای نهایی معرفی و استور «ریتم»',
    category: 'بنرهای استور و معرفی محصول',
    categories: ['ads', 'product'],
    status: 'در حال توسعه',
    period: '۱۴۰۵',
    summary:
      'سری کامل ۱۰ بنر عمودی اسکرین‌شات استور و ۴ بنر عریض معرفی قابلیت‌های ریتم؛ با کاراکتر ابر اختصاصی و پالت بنفش و روشن.',
    story:
      'برای معرفی صفحهٔ فروشگاه اپ (کافه‌بازار / مایکت / گوگل‌پلی) و بنرهای عریض داخل اپ ریتم، یک سیستم بصری یکپارچه ساختم. هر بنر یک قابلیت مشخص (ساخت تسک با هوش مصنوعی، قدم‌شمار، تمرکز و نشان‌ها، چالش هم‌ریتم، تقویم پیشرفت و ریتم پرو) رو با موکاپ گوشی، برچسب‌های شناور و کاراکتر اختصاصی ریتم نشون می‌ده.',
    contribution:
      'طراحی سیستم اسکرین‌شات استور (۱۰ اسلاید ۱۵۳۰×۲۷۲۰)، طراحی ۴ بنر عریض ویژگی‌ها با کاراکتر ابر، چیدمان موکاپ و کپی هدلاین‌ها.',
    deliverables: ['۱۰ اسلاید نهایی بنر استور ریتم', '۴ بنر عریض معرفی قابلیت‌ها (Pro، تمرکز، عادت، قدم‌شمار)'],
    tools: ['Photoshop', 'Illustrator', 'UI Mockups'],
    tags: ['ASO Banners', 'Store Screenshots', 'Product Showcase'],
    accent: '#8d6bf5',
    shape: 'mobile',
    cover: '/work/rhythm-banner-01.webp',
    coverAlt: 'بنر نهایی استور اپلیکیشن ریتم — «همه کارهای روزت در یک جریان»',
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
    id: 'karafs-ads',
    title: 'تبلیغات دیجیتال و بنرهای استور کرفس',
    category: 'تبلیغات دیجیتال و بنر استور',
    categories: ['ads'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'طراحی بنرهای تبلیغات دیجیتال (گوگل ادز و شبکه‌ها) و بنرهای استور مایکت برای معرفی ثبت غذا با عکس و صدا و سبک زندگی کرفس.',
    story:
      'توی تبلیغ دیجیتال مخاطب وقت خوندن متن طولانی رو نداره؛ همون لحظه باید ببینه اپ چطور کار می‌کنه. این مجموعه هم شامل سری بنرهای رنگارنگ ۴:۵ معرفی ثبت وعده با عکس و صداست (سوشی، ته‌چین، پاستا، برگر، کاپ‌کیک) و هم بنرهای عریض وب و استور مایکت.',
    contribution:
      'طراحی کانسپت‌های تبلیغاتی، ترکیب UI اپلیکیشن با عکاسی غذا، طراحی بنرهای استور و آماده‌سازی خروجی برای رسانه‌های دیجیتال.',
    deliverables: ['۸ بنر عمودی تبلیغات دیجیتال (۴:۵)', 'بنر عریض معرفی قابلیت هوش مصنوعی کرفس', 'بنرهای اسکرین‌شات استور مایکت'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Digital Ads', 'Store Banners', 'Visual System'],
    accent: '#6ed7ff',
    shape: 'portrait',
    cover: '/work/karafs-ads-one.webp',
    coverAlt: 'بنر تبلیغات دیجیتال کرفس با زمینهٔ آبی برای قابلیت ثبت غذا با عکس',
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
    id: 'luna-banners',
    title: 'بنرهای معرفی اپلیکیشن «لونا»',
    category: 'بنرهای استور و معرفی محصول',
    categories: ['ads'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'طراحی مجموعهٔ ۹ بنر اسکرین‌شات استور و معرفی امکانات اپلیکیشن سلامت زنان لونا؛ از تقویم پریود تا همراهی بارداری و گزارش PDF.',
    story:
      'برای صفحهٔ معرفی اپلیکیشن لونا توی مارکت‌ها و تبلیغات، یک ست ۹ تایی یکدست با استند مینیمال و برچسب‌های شناور طراحی کردم که تمام قابلیت‌های کلیدی اپ — پیگیری چرخه، تقویم حال‌وهوا، ثبت خاطره با صدا، ارتباط با همراه، گزارش وضعیت، تخمک‌گذاری، یادآور و پیگیری هفته به هفتهٔ بارداری — رو شفاف نشون بده.',
    contribution:
      'طراحی قالب سه‌بعدی و نورپردازی صحنهٔ گوشی، انتخاب اسکرین‌های کلیدی اپ، ساخت استیکرهای شناور و کپی تیترهای ۹ بنر.',
    deliverables: ['۹ اسلاید بنر اسکرین‌شات استور (۱۰۸۰×۱۹۲۰)', 'موکاپ بلیت و معرفی سرویس لونا'],
    tools: ['Photoshop', 'Illustrator', 'UI Mockups'],
    tags: ['App Store Banners', 'Luna Health', 'Product Showcase'],
    accent: '#e8a4c9',
    shape: 'mobile',
    cover: '/work/luna-banner-01.webp',
    coverAlt: 'بنر معرفی اپلیکیشن لونا — «روزهای مختلف دوره پریودت رو دنبال کن»',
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
    id: 'karafs-content',
    title: 'محتوای آموزشی و اینفوگرافیک کرفس',
    category: 'محتوای سوشال و اینفوگرافیک',
    categories: ['content'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'ساده‌سازی موضوعات تغذیه، فستینگ و مقایسهٔ کالری در قالب کاورهای فید، استوری و اینفوگرافیک‌های قابل ذخیره.',
    story:
      'خیلی از پست‌های آموزشی تغذیه به‌خاطر شلوغی عدد و متن وسط اسکرول رد می‌شن. توی این مجموعه موضوعاتی مثل میزان قند نوشابه، پخت تخم‌مرغ، سفارش‌های ۱۰۰ کالری کافه، فستینگ، برنج کته و آبکش، آمپول‌های لاغری و اسنک‌های روزمره رو با استعارهٔ بصری ساده و چیدمان تمیز تبدیل به پست‌ها و استوری‌هایی کردم که کاربر راحت بخونه و سیو کنه.',
    contribution:
      'طراحی کاور کاروسل‌ها، تبدیل داده‌های تغذیه‌ای به اینفوگرافیک مقایسه‌ای، فتوکلاژ خلاقانه و حفظ انسجام رنگ برند.',
    deliverables: ['اینفوگرافیک‌های آموزشی و مقایسه‌ای (۴:۵)', 'کاور پست‌ها و استوری‌های روزمره (۹:۱۶)', 'پست‌های تایپوگرافی و مفهومی'],
    tools: ['Photoshop', 'Illustrator'],
    tags: ['Editorial Design', 'Infographic', 'Social Content'],
    accent: '#59d5ae',
    shape: 'portrait',
    cover: '/work/karafs-content-one.webp',
    coverAlt: 'کاور پست آموزشی دو روش فستینگ ۵:۲ و ۶:۱ در کرفس',
    media: [
      { type: 'image', src: '/work/karafs-content-one.webp', alt: 'کاور کاروسل «دو روش فستینگ ۵:۲ و ۶:۱» با تقویم سه‌بعدی' },
      { type: 'image', src: '/work/karafs-content-two.webp', alt: 'کاور آموزشی «مراقب باش توی فستینگ بدنت کم‌آب نشه!»' },
      { type: 'image', src: '/work/karafs-content-three.webp', alt: 'اینفوگرافیک مقایسه‌ای «انتخابت کدومه؟ برنج کته در مقابل برنج آبکش»' },
      { type: 'image', src: '/work/karafs-ed-egg.webp', alt: 'اینفوگرافیک «تخم‌مرغ رو چقدر می‌پزی؟» (۵ تا ۱۴ دقیقه)' },
      { type: 'image', src: '/work/karafs-ed-soda.webp', alt: 'اینفوگرافیک «یه لیوان نوشابه چقدر قند داره؟»' },
      { type: 'image', src: '/work/karafs-ed-cafe100.webp', alt: 'پست «۱۰۰ کالری یعنی چقدر؟ سفارش‌های کافه»' },
      { type: 'image', src: '/work/karafs-ed-fasting-signs.webp', alt: 'پست «۳ نشونه که امروز بهتره فستینگ نکنی»' },
      { type: 'image', src: '/work/karafs-ed-injections.webp', alt: 'پست «هر ۴ نفر آمپول لاغری زدن اما با نتیجه‌های متفاوت!»' },
      { type: 'image', src: '/work/karafs-ed-cake.webp', alt: 'استوری «کیک رژیمی بدون شکر و روغن و آرد»' },
      { type: 'image', src: '/work/karafs-ed-watermelon.webp', alt: 'استوری یلدایی «هندونهٔ شب یلدا رو چطوری بخوریم؟!»' },
      { type: 'image', src: '/work/karafs-ed-greentea.webp', alt: 'استوری «لاغری با چای سبز» — مقایسهٔ کالری پنهان کنار چای' },
      { type: 'image', src: '/work/karafs-ed-walking.webp', alt: 'استوری «تاثیر پیاده‌روی روی لاغری من» با ساعت و ساندویچ' },
      { type: 'image', src: '/work/karafs-ed-snack.webp', alt: 'استوری «اسنک قیفی» — چیدمان دسته گل اسنک' },
      { type: 'image', src: '/work/karafs-ed-burger-details.webp', alt: 'استوری «جزئیات غذات رو فراموش نکن!»' },
      { type: 'image', src: '/work/karafs-ed-1404.webp', alt: 'پست مفهومی تایپوگرافی «سال ۱۴۰۴ سال رشد نبود، سال دوام آوردن بود»' },
    ],
  },
  {
    id: 'luna',
    title: 'محتوای سوشال و تصویرسازی لونا',
    category: 'محتوای سوشال و تصویرسازی',
    categories: ['content'],
    period: '۱۴۰۴–۱۴۰۵',
    summary:
      'طراحی پست‌ها و استوری‌های تصویرسازی‌شده برای اپلیکیشن سلامت زنان «لونا»؛ ترکیب نمودارهای طنز، تصویرسازی خطی و آموزش بدون کلیشه.',
    story:
      'محتوای سلامت زنان اگه زیادی خشک و کتابی باشه ارتباط نمی‌گیره. برای لونا، موضوعات مربوط به چرخهٔ قاعدگی، PMS، رضایت و بهداشت قاعدگی رو با ترکیب تصویرسازی کاراکتری، فتوکلاژ، نمودارهای طنز و پالت بنفش، صورتی و فیروزه‌ای طراحی کردم تا هم هویت پیج یکدست بمونه، هم مخاطب راحت ارتباط بگیره.',
    contribution:
      'طراحی پست‌های فید (۴:۵)، کاور ریلز و استوری (۹:۱۶)، کارگردانی تصویرسازی‌ها و تایپوگرافی فارسی.',
    deliverables: ['پست‌های آموزشی و نموداری اینستاگرام', 'کاورهای ۹:۱۶ استوری و ریلز', 'تصویرسازی خطی و کاراکتری'],
    tools: ['Photoshop', 'Illustrator', 'Midjourney'],
    tags: ['Social Content', 'Illustration Direction', 'Editorial'],
    accent: '#be9dff',
    shape: 'portrait',
    cover: '/work/luna-cover-purple.webp',
    coverAlt: 'طراحی کاور بنفش لونا دربارهٔ چالش‌های نوار بهداشتی',
    media: [
      { type: 'image', src: '/work/luna-cover-purple.webp', alt: 'کاور ۹:۱۶ لونا — «مشکل همیشگی من با نواربهداشتی»' },
      { type: 'image', src: '/work/luna-cover-teal.webp', alt: 'کاور ۹:۱۶ لونا — تصویرسازی «من، روز اول پریود»' },
      { type: 'image', src: '/work/luna-cover-pink.webp', alt: 'کاور ۹:۱۶ لونا — تصویرسازی «وقتی ازت می‌پرسن: پریودی؟»' },
      { type: 'image', src: '/work/luna-two.webp', alt: 'پست مقایسهٔ طنز نمودار نوسانات خلقی «من توی یه روز عادی در مقابل PMS»' },
      { type: 'image', src: '/work/luna-one.webp', alt: 'پست تعاملی «کدوم باور غلط جامعه دربارهٔ زن‌ها تو رو اذیت می‌کنه؟»' },
      { type: 'image', src: '/work/luna-three.webp', alt: 'استوری تصویرسازی‌شده «خواب بعد از اثر کردن قرص برای درد پریود»' },
      { type: 'image', src: '/work/luna-post-consent.webp', alt: 'پست تصویرسازی خطی — «سکوت علامت رضایت نیست»' },
      { type: 'image', src: '/work/luna-post-contraception.webp', alt: 'پست آموزشی — «انواع روش‌های جلوگیری از بارداری»' },
      { type: 'image', src: '/work/luna-post-products.webp', alt: 'پست آموزشی — «نواربهداشتی، تامپون یا کاپ؟ چیزهایی که باید بدونی!»' },
    ],
  },
  {
    id: 'jagir',
    title: 'جاگیر',
    category: 'وب‌اپ سازمانی',
    categories: ['product'],
    status: 'در حال توسعه',
    period: 'در حال توسعه',
    summary:
      'طراحی وب‌اپ رزرو اتاق جلسه با تقویم شمسی و چیدمان راست‌به‌چپ؛ متمرکز روی کاهش خطا و سرعت رزرو توی تیم‌ها.',
    story:
      'جاگیر وب‌اپیه که هنوز دارم توسعه‌ش می‌دم. ایده‌ش از شلوغی هماهنگی اتاق جلسه‌ها توی تیم‌ها اومد؛ ابزارهای آماده معمولاً برای تقویم میلادی و چیدمان چپ‌به‌راست ساخته شدن. توی جاگیر، ساختار سایدبار، فیلتر روز/هفته/ماه، وضعیت اتاق‌های آزاد و داشبورد گزارش مصرف اتاق‌ها رو از صفر برای کاربر فارسی‌زبان طراحی کردم.',
    contribution:
      'طراحی هویت اولیه، معماری صفحات، رابط وب‌اپ توی حالت‌های خالی و پر، تقویم شمسی و نمای گزارش‌ها.',
    deliverables: ['نمای تقویم هفتگی و نوار وضعیت بالا', 'صفحهٔ مدیریت و وضعیت اتاق‌ها', 'داشبورد گزارش‌های استفاده از فضا'],
    tools: ['UI / UX', 'RTL Systems', 'Prototyping'],
    tags: ['Product Design', 'SaaS RTL', 'Dashboard'],
    accent: '#ff7e2a',
    shape: 'desktop',
    cover: '/work/jagir-calendar.webp',
    coverAlt: 'نمای تقویم جلسات هفتگی در وب‌اپ در حال توسعهٔ جاگیر',
    media: [
      { type: 'image', src: '/work/jagir-calendar.webp', alt: 'تقویم جلسات شمسی جاگیر همراه با نوتیفیکیشن تایید رزرو' },
      { type: 'image', src: '/work/jagir-rooms.webp', alt: 'صفحهٔ اتاق‌های جلسه با وضعیت ظرفیت، امکانات و دسترسی سریع' },
      { type: 'image', src: '/work/jagir-reports.webp', alt: 'داشبورد گزارش‌های سازمان — نرخ استفاده، ساعات شلوغ و جلسات روزانه' },
    ],
  },
  {
    id: 'rhythm',
    title: 'ریتم',
    category: 'اپلیکیشن اندروید',
    categories: ['product'],
    status: 'در حال توسعه',
    period: 'در حال توسعه',
    summary:
      'اپلیکیشن عادت‌سازی، کارهای روزانه و تایمر تمرکز برای اندروید؛ طراحی‌شده توی حالت روشن و تیره با تایپوگرافی فارسی.',
    story:
      'ریتم اپلیکیشنیه که هنوز در حال توسعه‌ست و برای پیگیری عادت‌ها، کارهای روزانه و زمان تمرکز طراحی می‌شه. به‌جای موندن روی وایرفریم نمایشی، رابط کاربری رو مستقیم روی صفحه‌های واقعی اندروید توی حالت روشن و تیره کار کردم؛ از کارت «قدم‌های امروز» و «نوشیدن آب» تا تقویم پایداری عادت و تایمر تمرکز.',
    contribution:
      'طراحی سیستم بصری، حالت‌های روشن و تیره، تصویرسازی کارت‌ها و طراحی جریان صفحات امروز، تمرکز و آمار.',
    deliverables: ['صفحهٔ خانه (امروز) و ردیابی عادت‌ها', 'تایمر و فضای وقت تمرکز', 'تقویم و نمودار پایداری روند در حالت تیره'],
    tools: ['Android UI', 'Design System', 'Illustration'],
    tags: ['Mobile UI', 'Dark & Light Mode', 'RTL'],
    accent: '#a583ff',
    shape: 'mobile',
    cover: '/work/rhythm-today.webp',
    coverAlt: 'صفحهٔ امروز اپلیکیشن در حال توسعهٔ ریتم',
    media: [
      { type: 'image', src: '/work/rhythm-today.webp', alt: 'صفحهٔ امروز ریتم — قدم‌های امروز، کارهای من، وقت تمرکز و پیگیری آب' },
      { type: 'image', src: '/work/rhythm-focus.webp', alt: 'صفحهٔ تمرکز ریتم — انتخاب جلسهٔ تمرکز بدون شلوغی بصری' },
      { type: 'image', src: '/work/rhythm-stats.webp', alt: 'صفحهٔ آمار و پایداری روند ریتم در حالت تیره با تقویم رنگی' },
    ],
  },
  {
    id: 'branding-print',
    title: 'هویت بصری، پوستر و اقلام چاپی',
    category: 'لوگو، پوستر و طراحی چاپی',
    categories: ['branding'],
    period: '۱۴۰۳–۱۴۰۵',
    summary:
      'نمونه‌هایی از طراحی لوگو («روال»)، پوستر معرفی سرویس‌های استعلامی راشا (فینوتک)، بروشور چاپی نوروزی کرفس × لونا و موکاپ کارت‌های هدیه.',
    story:
      'در کنار کمپین‌های دیجیتال و رابط کاربری، بخشی از کارهام طراحی نشان تجاری، پوسترهای محصول B2B و اقلام چاپی بسته‌های هدیه‌ست. توی لوگوی «روال (REVAL)» حرف R انگلیسی و تیک انجام کار رو با تایپوگرافی فارسی «روال» ترکیب کردم، و برای بستهٔ نوروزی مشترک کرفس و لونا یک فلایر روایت‌محور A5 برای چاپ آماده شد.',
    contribution:
      'طراحی لوگوتایپ و مونوگرام، لی‌اوت چاپی A5، طراحی پوستر ایزومتریک سرویس‌های API راشا و موکاپ‌های چاپی.',
    deliverables: ['لوگوی دوزبانهٔ «روال / REVAL»', 'پوستر معرفی سرویس‌های راشا فینوتک', 'فلایر چاپی نوروزی A5 کرفس و لونا'],
    tools: ['Illustrator', 'Photoshop', 'Print Layout'],
    tags: ['Logo Design', 'Print', 'Poster'],
    accent: '#5280ff',
    shape: 'portrait',
    cover: '/work/brand-reval-logo.webp',
    coverAlt: 'طراحی لوگو و مونوگرام دوزبانه روال REVAL',
    media: [
      { type: 'image', src: '/work/brand-reval-logo.webp', alt: 'لوگو و لوگوتایپ دوزبانهٔ «روال / REVAL»' },
      { type: 'image', src: '/work/brand-rasha-poster.webp', alt: 'پوستر معرفی سرویس‌های استعلامی راشا (فینوتک)' },
      { type: 'image', src: '/work/brand-nowruz-flyer.webp', alt: 'طراحی و لی‌اوت چاپی فلایر نوروزی A5 — «نوروز، طعم آغازهای تازه» (کرفس و لونا)' },
      { type: 'image', src: '/work/brand-karafs-ticket.webp', alt: 'موکاپ کارت هدیه و تخفیف کمپین کرفس' },
    ],
  },
]

export type Capability = {
  n: string
  title: string
  filterKey: Exclude<ProjectCategoryKey, 'all'>
  text: string
  deliverables: string[]
}

export const capabilities: Capability[] = [
  {
    n: '۰۱',
    title: 'کمپین و لندینگ تعاملی',
    filterKey: 'campaign',
    text: 'طراحی مسیر بصری و مکانیک کمپین از ایده تا خروجی؛ از استوری‌های چالشی و مناسبتی تا طراحی و اجرای کامل لندینگ وب‌اپ.',
    deliverables: ['لندینگ تعاملی و گیمیفیکیشن', 'استوری و ویژوال کمپین', 'هویت چالش‌های فصلی'],
  },
  {
    n: '۰۲',
    title: 'ویدیو، ریلز و موشن‌گرافیک',
    filterKey: 'motion',
    text: 'وقتی تصویر ثابت کافی نیست، ایده رو با موشن‌گرافیک، دموی رابط کاربری و تدوین کوتاه ریتمیک ادامه می‌دم.',
    deliverables: ['موشن دموی UI و معرفی اپ', 'ریلزهای داستانی و تبلیغاتی', 'انیمیشن کاراکتری و رسپی'],
  },
  {
    n: '۰۳',
    title: 'بنرهای استور و تبلیغات دیجیتال',
    filterKey: 'ads',
    text: 'طراحی بنرهای معرفی محصول برای کافه‌بازار، مایکت و گوگل‌پلی و بنرهای تبلیغاتی با خوانایی بالا و پیام روشن.',
    deliverables: ['سری اسکرین‌شات استور (ASO)', 'بنرهای تبلیغاتی ۴:۵', 'بنرهای عریض وب و داخل اپ'],
  },
  {
    n: '۰۴',
    title: 'محتوای برند، رابط کاربری و چاپ',
    filterKey: 'content',
    text: 'از اینفوگرافیک‌های فید، لوگو و اقلام چاپی تا طراحی رابط فارسی (RTL) وب‌اپ و موبایل در حالت روشن و تیره.',
    deliverables: ['اینفوگرافیک و پست سوشال', 'رابط وب‌اپ و موبایل RTL', 'لوگو، پوستر و بروشور چاپی'],
  },
]

export const toolStack = [
  {
    area: 'گرافیک، کلاژ و هویت بصری',
    tools: 'Photoshop · Illustrator',
    context: 'طراحی کلیدی‌ویژوال کمپین‌ها، بنرهای تبلیغاتی، کاروسل‌های آموزشی، لوگو، جلد کتاب و کارهای چاپی.',
  },
  {
    area: 'موشن‌گرافیک و تدوین ویدیو',
    tools: 'After Effects · Premiere Pro',
    context: 'ساخت ریلزهای کمپین، تیزرهای معرفی محصول، دموی متحرک رابط کاربری و موشن‌های سوشال.',
  },
  {
    area: 'طراحی رابط، لندینگ و محصول RTL',
    tools: 'UI / UX · HTML / CSS / JS · Design Systems',
    context: 'از طراحی رابط وب‌اپ جاگیر و اپ اندرویدی ریتم تا پیاده‌سازی کامل لندینگ تعاملی افسانهٔ گنج یلدا.',
  },
  {
    area: 'کمپین و بنرهای مارکت (ASO)',
    tools: 'Campaign Direction · Store Banners · Digital Ads',
    context: 'طراحی سری اسکرین‌شات استور برای ریتم، لونا و کرفس، بنرهای تبلیغات دیجیتال و بریف‌های اجرایی کمپین.',
  },
]

export const aiWorkflow = [
  {
    stage: 'ایده‌پردازی، سناریو و بازنگری کپی',
    tools: 'ChatGPT · Gemini · Grok',
  },
  {
    stage: 'اتود اولیه، رفرنس نوری و المان تصویری',
    tools: 'Midjourney',
  },
  {
    stage: 'تست حرکت و کانسپت‌های ویدیویی',
    tools: 'Seedance 2.5 · Runway · Kling',
  },
]

export const experience = [
  {
    role: 'طراح گرافیک',
    place: 'کرفس',
    period: 'بهمن ۱۴۰۳ — اکنون',
    text: 'طراحی کمپین‌ها (از جمله اجرای صفر تا صد لندینگ و کمپین یلدای ۱۴۰۵)، بنرهای تبلیغات دیجیتال، محتوای آموزشی و ریلزهای شبکه‌های اجتماعی.',
  },
  {
    role: 'طراح پروژه‌ای',
    place: 'همکاری با برندها (لونا، راشا، روال و ...)',
    period: '۱۴۰۱ — اکنون',
    text: 'طراحی هویت بصری و لوگو، بنرهای استور، پست و استوری‌های تصویرسازی‌شده، موشن کوتاه و پوستر متناسب با نیاز هر پروژه.',
  },
  {
    role: 'طراح گرافیک',
    place: 'کتاب امیر',
    period: 'مهر ۱۳۹۷ — فروردین ۱۴۰۱',
    text: 'طراحی جلد کتاب، پوستر، بنر و آماده‌سازی فایل‌های چاپی و تبلیغاتی.',
  },
]

export const education = [
  {
    title: 'کارشناسی ارشد مدیریت فناوری',
    place: 'در حال تحصیل',
    period: 'اکنون',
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
