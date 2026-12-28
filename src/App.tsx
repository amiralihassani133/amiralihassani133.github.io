import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Film,
  Images,
  LayoutGrid,
  Linkedin,
  Mail,
  Maximize2,
  Menu,
  Play,
  Send,
  X,
} from 'lucide-react'
import {
  aiWorkflow,
  capabilities,
  education,
  experience,
  projectCategories,
  projects,
  toolStack,
  type Project,
  type ProjectCategoryKey,
} from './projects'

const toPersianNumber = (n: number, pad = false) => {
  const s = pad ? String(n).padStart(2, '0') : String(n)
  return s.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 30 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const links = [
    ['درباره من', '#about'],
    ['حوزه‌های کار', '#services'],
    ['نمونه‌کارها', '#work'],
    ['ابزار و فرایند', '#skills'],
    ['سوابق', '#resume'],
    ['تماس', '#contact'],
  ]

  return (
    <header className="header wrap">
      <a className="brand" href="#top" aria-label="امیرعلی حسنی، بازگشت به ابتدا">
        <span className="brand-symbol">A/H</span>
        <span>
          امیرعلی حسنی
          <small>طراح گرافیک، کمپین و محصول</small>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="منوی اصلی">
        {links.map(([label, href]) => (
          <a href={href} key={href}>
            {label}
          </a>
        ))}
      </nav>

      <a className="header-resume" href="/resume-print.html" target="_blank" rel="noreferrer">
        <Download size={16} /> نسخهٔ چاپی رزومه
      </a>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'بستن منو' : 'باز کردن منو'}
      >
        {open ? <X /> : <Menu />}
      </button>

      <div className={`mobile-navigation ${open ? 'open' : ''}`} id="mobile-navigation" aria-hidden={!open}>
        <nav aria-label="منوی موبایل">
          {links.map(([label, href], i) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              <small>{toPersianNumber(i + 1, true)}</small>
              {label}
              <ArrowUpLeft size={18} />
            </a>
          ))}
        </nav>
        <a href="mailto:amiralihassani69@gmail.com">amiralihassani69@gmail.com</a>
      </div>
    </header>
  )
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <Header />
      <div className="hero-rings" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="hero-grid wrap">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="live-dot" /> طراح گرافیک، کمپین و محصول دیجیتال
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1>
              سلام،
              <br />
              <span>امیرعلی‌ام.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="hero-description">
              طراحم و کارم تبدیل ایده‌ها به تصویرهایی‌ه که سریع دیده بشن و پیامشون رو درست برسونن. از کمپین و محتوای
              برند تا طراحی رابط محصول، کنار تیم‌های استارتاپی کار می‌کنم.
            </p>
          </Reveal>
          <Reveal className="hero-actions" delay={0.15}>
            <a className="primary-button" href="#work">
              دیدن پروژه‌ها <ArrowDownLeft size={18} />
            </a>
            <a className="outline-button" href="/resume-print.html" target="_blank" rel="noreferrer">
              مشاهده و چاپ رزومه <Download size={17} />
            </a>
          </Reveal>
          <Reveal className="hero-footnote" delay={0.2}>
            <span>طراحی گرافیک و کمپین</span>
            <span>محتوای برند و موشن</span>
            <span>طراحی رابط فارسی (RTL)</span>
          </Reveal>
        </div>

        <div className="hero-visual">
          <div className="portrait-glow" />
          <motion.div className="portrait-parallax" style={reducedMotion ? undefined : { y: portraitY }}>
            <div className="portrait-float">
              <motion.img
                src="/amirali-portrait-cutout.webp"
                alt="پرترهٔ امیرعلی حسنی"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
          <div className="hero-visual-note">طراح گرافیک و محصول</div>
        </div>
      </div>

      <a className="scroll-hint" href="#about">
        ادامهٔ صفحه <ArrowDownLeft size={16} />
      </a>
    </section>
  )
}

function Marquee() {
  const words = [
    'طراحی کمپین و لندینگ',
    'بنرهای استور و تبلیغات',
    'محتوای شبکه‌های اجتماعی',
    'ویدیو و موشن‌گرافیک',
    'رابط کاربری فارسی',
    'جریان کار با AI',
  ]
  return (
    <div className="marquee" aria-label="حوزه‌های فعالیت">
      <div className="marquee-track">
        {[...words, ...words].map((word, i) => (
          <span key={`${word}-${i}`}>
            <i />
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

function Meta({ number, label, light = false }: { number: string; label: string; light?: boolean }) {
  return (
    <div className={`section-meta ${light ? 'dark-meta' : ''}`}>
      <span>{number}</span>
      {label}
    </div>
  )
}

function About() {
  const quickFacts = [
    { label: 'شروع فعالیت حرفه‌ای', value: 'مهر ۱۳۹۷ — کتاب امیر' },
    { label: 'موقعیت فعلی', value: 'طراح گرافیک در کرفس (از بهمن ۱۴۰۳)' },
    { label: 'مسیر تحصیلی', value: 'دانشجوی کارشناسی ارشد مدیریت فناوری' },
  ]

  return (
    <section className="about section-dark" id="about">
      <div className="wrap">
        <Meta number="۰۱" label="درباره من" />
        <div className="about-layout">
          <div>
            <Reveal>
              <h2 className="section-title">
                از کار چاپی تا
                <br />
                <em>کمپین و رابط محصول.</em>
              </h2>
            </Reveal>
            <div className="about-facts">
              {quickFacts.map((fact) => (
                <div className="about-fact" key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="about-copy">
            <p>
              توی طراحی دو تا چیز برام از همه مهم‌تره: پیام توی همون چند ثانیهٔ اول گرفته بشه و خروجی نهایی توی
              جزئیات — از تایپوگرافی فارسی تا کادربندی و رنگ — دقیق و تمیز باشه.
            </p>
            <p>
              کار با تیم‌های محتوا و مارکتینگ یادم داده با ددلاین‌های سریع کمپین راحت باشم و از ایده تا فایل نهایی
              انتشار پای کار بمونم. کنار ابزارهای اصلی طراحی، از AI هم برای اتود سریع، ساخت رفرنس و تست ایده کمک
              می‌گیرم؛ ولی ترکیب‌بندی، تایپوگرافی و پرداخت نهایی رو همیشه دستی جمع می‌کنم.
            </p>
            <a className="text-link" href="#resume">
              بیشتر دربارهٔ مسیرم <ArrowUpLeft size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Capabilities({ onFilterWork }: { onFilterWork: (category: Exclude<ProjectCategoryKey, 'all'>) => void }) {
  return (
    <section className="services section-light" id="services">
      <div className="wrap">
        <Meta number="۰۲" label="حوزه‌های تخصصی" light />
        <div className="split-heading">
          <Reveal>
            <h2 className="section-title">
              روی چه چیزهایی
              <br />
              کار می‌کنم.
            </h2>
          </Reveal>
          <p>
            بسته به نیاز تیم یا پروژه، از ایده‌پردازی بصری و طراحی کمپین تا تولید محتوای روزمره، موشن و طراحی رابط
            فارسی همراه کار هستم.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <Reveal className="capability-card" key={item.n}>
              <div className="capability-head">
                <span className="capability-number">{item.n}</span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.text}</p>
              <ul className="capability-deliverables">
                {item.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <button
                type="button"
                className="capability-jump"
                onClick={() => {
                  onFilterWork(item.filterKey)
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                دیدن نمونه‌های مرتبط <ArrowDownLeft size={16} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function getMediaSummary(project: Project) {
  const images = project.media.filter((m) => m.type === 'image').length
  const videos = project.media.filter((m) => m.type === 'video').length
  if (videos > 0 && images > 0) {
    return `${toPersianNumber(images)} تصویر · ${toPersianNumber(videos)} ویدیو`
  }
  if (videos > 0) {
    return `${toPersianNumber(videos)} ویدیو و موشن`
  }
  return `${toPersianNumber(images)} تصویر`
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const second = project.media.find((item) => item.type === 'image' && item.src !== project.cover)
  const secondPoster =
    second?.src ?? project.media.find((item) => item.type === 'video' && item.poster && item.poster !== project.cover)?.poster
  const videoCount = project.media.filter((item) => item.type === 'video').length

  return (
    <article className="project-card" style={{ '--project-accent': project.accent } as CSSProperties}>
      <div className={`project-image ${project.shape}`}>
        <img className="cover-backdrop" src={project.cover} alt="" aria-hidden="true" loading="lazy" />
        {secondPoster && <img className="cover-secondary" src={secondPoster} alt="" aria-hidden="true" loading="lazy" />}
        <img className="cover-primary" src={project.cover} alt={project.coverAlt} loading="lazy" />
        <div className="project-badges">
          <span>{project.category}</span>
          {project.status && <span className="status-badge">{project.status}</span>}
          {videoCount > 0 && (
            <span className="video-badge">
              <Play size={12} fill="currentColor" /> {toPersianNumber(videoCount)} ویدیو
            </span>
          )}
        </div>
        <b aria-hidden="true">{toPersianNumber(index + 1, true)}</b>
      </div>

      <div className="project-info">
        <div className="project-topline">
          <span>{toPersianNumber(index + 1, true)}</span>
          <span>
            {project.period} · {getMediaSummary(project)}
          </span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-card-tags">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <button type="button" onClick={onOpen}>
          {videoCount > 0 ? 'تماشای ویدیوها و بررسی پروژه' : 'بررسی کامل پروژه'} <ArrowUpLeft size={18} />
        </button>
      </div>
    </article>
  )
}

function Projects({
  filter,
  onFilterChange,
  onOpen,
}: {
  filter: ProjectCategoryKey
  onFilterChange: (next: ProjectCategoryKey) => void
  onOpen: (project: Project, list: Project[]) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const [active, setActive] = useState(0)
  const rail = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  )

  useEffect(() => {
    setActive(0)
    if (rail.current) rail.current.scrollTo({ left: 0 })
  }, [filter])

  const move = (offset: number) => {
    if (filtered.length === 0) return
    const next = (active + offset + filtered.length) % filtered.length
    const card = rail.current?.children.item(next) as HTMLElement | null
    card?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
    setActive(next)
  }

  const onScroll = () => {
    if (!rail.current || expanded) return
    const bounds = rail.current.getBoundingClientRect()
    let nearest = 0
    let distance = Infinity
    Array.from(rail.current.children).forEach((child, i) => {
      const d = Math.abs((child as HTMLElement).getBoundingClientRect().right - bounds.right)
      if (d < distance) {
        distance = d
        nearest = i
      }
    })
    setActive(nearest)
  }

  return (
    <section className="projects section-light" id="work">
      <div className="wrap">
        <Meta number="۰۳" label="نمونه‌کارها و پروژه‌ها" light />
        <div className="split-heading projects-heading">
          <Reveal>
            <h2 className="section-title">
              نمونه‌کارهای
              <br />
              منتخب.
            </h2>
          </Reveal>
          <p>
            پروژه‌ها بر اساس نوع کار دسته‌بندی شدن؛ از کمپین ۳۶۰ درجه و لندینگ یلدای کرفس تا ویدیو و موشن‌گرافیک،
            بنرهای استور، محتوای سوشال و محصولات در حال توسعه. روی هر کارت بزن تا تمام فایل‌ها و ویدیوهاش رو ببینی.
          </p>
        </div>

        <div className="project-toolbar">
          <div className="project-filters" role="group" aria-label="فیلتر دسته‌بندی پروژه‌ها">
            {projectCategories.map((cat) => {
              const key = cat.key
              const count =
                key === 'all' ? projects.length : projects.filter((p) => p.categories.includes(key)).length
              return (
                <button
                  key={cat.key}
                  type="button"
                  className={`filter-pill ${filter === cat.key ? 'active' : ''}`}
                  aria-pressed={filter === cat.key}
                  onClick={() => onFilterChange(cat.key)}
                >
                  {cat.label}
                  <small>{toPersianNumber(count, true)}</small>
                </button>
              )
            })}
          </div>

          <div className="project-controls">
            {!expanded && filtered.length > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label="پروژهٔ قبلی">
                  <ChevronRight />
                </button>
                <span aria-live="polite">
                  {toPersianNumber(active + 1, true)} / {toPersianNumber(filtered.length, true)}
                </span>
                <button type="button" onClick={() => move(1)} aria-label="پروژهٔ بعدی">
                  <ChevronLeft />
                </button>
              </>
            )}
            <button
              className="all-projects"
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              <LayoutGrid size={17} />
              {expanded ? 'نمای اسلایدی' : 'نمایش شبکه‌ای'}
            </button>
          </div>
        </div>

        <div ref={rail} onScroll={onScroll} className={`project-rail ${expanded ? 'expanded' : ''}`}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={() => onOpen(project, filtered)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="skills section-dark" id="skills">
      <div className="wrap">
        <Meta number="۰۴" label="ابزارها و روش کار" />
        <div className="skills-header">
          <Reveal>
            <h2 className="section-title">
              ابزارهای اصلی و
              <br />
              <em>جریان کار.</em>
            </h2>
          </Reveal>
          <Reveal>
            <p className="skills-intro">
              به‌جای درصدهای نمایشی، ابزارها رو بر اساس نقشی که توی خروجی واقعی کارها دارن چیدم؛ از فایل‌های چاپ و
              سوشال تا موشن و طراحی رابط فارسی.
            </p>
          </Reveal>
        </div>

        <div className="tool-matrix">
          {toolStack.map((item, i) => (
            <Reveal className="tool-card" key={item.area} delay={i * 0.04}>
              <div className="tool-card-top">
                <h3>{item.area}</h3>
                <span dir="ltr">{item.tools}</span>
              </div>
              <p>{item.context}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="ai-panel">
          <div className="ai-panel-copy">
            <p className="ai-eyebrow">نقش هوش مصنوعی در جریان کار</p>
            <h3>ابزار کمکی برای اتود و تست ایده، نه جایگزین طراحی.</h3>
            <p>
              توی مرحلهٔ اول از ابزارهای AI برای بررسی ایده‌ها، ساخت رفرنس نوری و تست حرکت کمک می‌گیرم؛ ولی چیدمان،
              تایپوگرافی فارسی، ویرایش لایه‌ای توی فتوشاپ و ایلوستریتور و خروجی نهایی رو همیشه دستی جمع می‌کنم.
            </p>
          </div>
          <div className="ai-tool-groups">
            {aiWorkflow.map((row) => (
              <div className="ai-tool-row" key={row.stage}>
                <span>{row.stage}</span>
                <strong dir="ltr">{row.tools}</strong>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Resume() {
  return (
    <section className="resume section-light" id="resume">
      <div className="wrap">
        <Meta number="۰۵" label="سوابق و تحصیلات" light />
        <div className="split-heading resume-heading">
          <Reveal>
            <h2 className="section-title">
              مسیر کاری و
              <br />
              تحصیلات.
            </h2>
          </Reveal>
          <p>
            ترکیب بیش از هفت سال تجربهٔ عملی توی طراحی گرافیک و کمپین، کنار تحصیلات فناوری اطلاعات و ارشد مدیریت
            فناوری.
          </p>
        </div>

        <div className="resume-grid">
          <section className="resume-panel" aria-labelledby="experience-title">
            <div className="resume-panel-heading">
              <span>۰۱ / EXPERIENCE</span>
              <h3 id="experience-title">تجربهٔ کاری</h3>
              <p>مسیر همکاری با مجموعه‌ها، تیم‌های محتوا و پروژه‌های مستقل.</p>
            </div>
            {experience.map((item) => (
              <Reveal className="resume-item" key={`${item.place}-${item.period}`}>
                <time>{item.period}</time>
                <div>
                  <h4>{item.role}</h4>
                  <strong>{item.place}</strong>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </section>

          <section className="resume-panel education-panel" aria-labelledby="education-title">
            <div className="resume-panel-heading">
              <span>۰۲ / EDUCATION</span>
              <h3 id="education-title">تحصیلات</h3>
              <p>پایهٔ فنی و مدیریتی در کنار تجربهٔ طراحی.</p>
            </div>
            {education.map((item) => (
              <Reveal className="resume-item education-item" key={item.title}>
                <time>{item.period}</time>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.place}</p>
                </div>
              </Reveal>
            ))}
          </section>
        </div>

        <div className="resume-actions">
          <p>اگه دنبال نسخهٔ قابل چاپ یا فایل PDF رزومه هستی، می‌تونی نسخهٔ دوصفحه‌ایش رو باز کنی و ذخیره بگیری.</p>
          <a className="resume-download" href="/resume-print.html" target="_blank" rel="noreferrer">
            مشاهده و ذخیرهٔ PDF رزومه <Download size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'amiralihassani69@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <footer className="contact section-dark" id="contact">
      <div className="wrap">
        <Meta number="۰۶" label="راه‌های ارتباطی" />
        <div className="contact-layout">
          <Reveal>
            <p className="eyebrow">تماس و همکاری</p>
            <h2 className="section-title">
              برای همکاری یا پروژهٔ جدید
              <br />
              <em>در تماس باشیم.</em>
            </h2>
          </Reveal>
          <Reveal className="contact-copy">
            <p>
              اگه روی کمپین، محتوای بصری برند یا طراحی رابط یک محصول کار می‌کنی و دنبال یک طراح هستی، از ایمیل، تلگرام
              یا لینکدین بهم پیام بده.
            </p>
            <div className="contact-buttons">
              <a className="primary-button" href={`mailto:${email}`}>
                ارسال ایمیل <ArrowUpLeft size={18} />
              </a>
              <button type="button" className="outline-button" onClick={copyEmail}>
                {copied ? (
                  <>
                    کپی شد <Check size={17} />
                  </>
                ) : (
                  <>
                    کپی آدرس ایمیل <Copy size={16} />
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>

        <div className="footer-links">
          <a href={`mailto:${email}`}>
            <Mail size={18} />
            <span dir="ltr">{email}</span>
          </a>
          <a href="https://t.me/amirali_ha79" target="_blank" rel="noopener noreferrer">
            <Send size={18} /> تلگرام (<span dir="ltr">@amirali_ha79</span>)
          </a>
          <a href="https://www.linkedin.com/in/amirali-hassani-14981a341/" target="_blank" rel="noopener noreferrer">
            <Linkedin size={18} /> لینکدین
          </a>
        </div>

        <div className="footer-bottom">
          <span>© ۱۴۰۵ امیرعلی حسنی</span>
          <a href="#top">
            بازگشت به بالا <ArrowUpLeft size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

function ProjectModal({
  project,
  onClose,
  onNavigate,
}: {
  project: Project | null
  onClose: () => void
  onNavigate: (direction: -1 | 1) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null)
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all')

  const pauseAllVideos = () => {
    dialogRef.current?.querySelectorAll('video').forEach((v) => v.pause())
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      setZoomedSrc(null)
      setMediaFilter('all')
      pauseAllVideos()
      if (!dialog.open) dialog.showModal()
      dialog.scrollTop = 0
      if (bodyRef.current) bodyRef.current.scrollTop = 0
    } else {
      pauseAllVideos()
      if (dialog.open) dialog.close()
    }
  }, [project])

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    let pressedOutside = false
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom
    }

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const mediaStats = useMemo(() => {
    if (!project) return { images: 0, videos: 0 }
    return {
      images: project.media.filter((m) => m.type === 'image').length,
      videos: project.media.filter((m) => m.type === 'video').length,
    }
  }, [project])

  const visibleMedia = useMemo(() => {
    if (!project) return []
    return mediaFilter === 'all' ? project.media : project.media.filter((item) => item.type === mediaFilter)
  }, [project, mediaFilter])

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby={project ? 'modal-project-title' : undefined}
      onClose={() => {
        pauseAllVideos()
        onClose()
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="modal-head">
            <div className="modal-meta">
              <span>
                {project.category} · {project.period}
              </span>
              {project.status && <span className="modal-status">{project.status}</span>}
            </div>

            <div className="modal-actions">
              <button type="button" className="modal-nav-btn" onClick={() => onNavigate(-1)} aria-label="پروژهٔ قبلی">
                <ChevronRight size={17} /> قبلی
              </button>
              <button type="button" className="modal-nav-btn" onClick={() => onNavigate(1)} aria-label="پروژهٔ بعدی">
                بعدی <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => dialogRef.current?.close()}
                aria-label="بستن جزئیات پروژه"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="modal-body" ref={bodyRef}>
            <div className="modal-intro">
              <h1 id="modal-project-title">{project.title}</h1>
              <p>{project.story}</p>

              {project.metrics && project.metrics.length > 0 && (
                <div className="modal-metrics" aria-label="آمار ثبت‌شدهٔ کمپین">
                  <strong>گزارش عملکرد ثبت‌شده</strong>
                  <div className="modal-metrics-grid">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="modal-metric-item">
                        <b>{metric.value}</b>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="modal-block">
                <strong>نقش من در پروژه</strong>
                <p>{project.contribution}</p>
              </div>

              <div className="modal-block">
                <strong>خروجی‌ها</strong>
                <ul>
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-block">
                <strong>ابزارها و برچسب‌ها</strong>
                <div className="modal-tags">
                  {project.tools.map((tool) => (
                    <span className="tool-tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-gallery-col">
              {mediaStats.images > 0 && mediaStats.videos > 0 && (
                <div className="modal-media-tabs" role="group" aria-label="فیلتر نوع فایل‌ها">
                  <button
                    type="button"
                    className={mediaFilter === 'all' ? 'active' : ''}
                    onClick={() => setMediaFilter('all')}
                  >
                    همه ({toPersianNumber(project.media.length)})
                  </button>
                  <button
                    type="button"
                    className={mediaFilter === 'video' ? 'active' : ''}
                    onClick={() => setMediaFilter('video')}
                  >
                    <Film size={14} /> ویدیوها ({toPersianNumber(mediaStats.videos)})
                  </button>
                  <button
                    type="button"
                    className={mediaFilter === 'image' ? 'active' : ''}
                    onClick={() => setMediaFilter('image')}
                  >
                    <Images size={14} /> تصاویر ({toPersianNumber(mediaStats.images)})
                  </button>
                </div>
              )}

              <div className={`modal-gallery ${project.shape}`}>
                {visibleMedia.map((item, i) => {
                  const isZoomed = zoomedSrc === item.src
                  return (
                    <figure
                      key={`${item.src}-${i}`}
                      className={`${isZoomed ? 'is-zoomed' : ''} ${item.type === 'video' ? 'is-video' : ''}`}
                    >
                      {item.type === 'image' ? (
                        <button
                          type="button"
                          className="gallery-zoom-btn"
                          onClick={() => setZoomedSrc(isZoomed ? null : item.src)}
                          aria-label={isZoomed ? 'کوچک‌نمایی تصویر' : 'بزرگ‌نمایی تصویر'}
                        >
                          <img src={item.src} alt={item.alt} loading={i > 3 ? 'lazy' : 'eager'} />
                          <span className="zoom-hint" aria-hidden="true">
                            <Maximize2 size={14} />
                          </span>
                        </button>
                      ) : (
                        <div className="video-wrap">
                          <video
                            src={item.src}
                            poster={item.poster}
                            width={item.width ?? 1080}
                            height={item.height ?? 1920}
                            controls
                            playsInline
                            preload={i === 0 ? 'metadata' : 'none'}
                            aria-label={item.alt}
                            {...(i > 1 ? ({ loading: 'lazy' } as Record<string, string>) : {})}
                          />
                          <span>
                            <Play size={13} fill="currentColor" />
                            {item.duration ? `ویدیو · ${item.duration}` : 'ویدیو'}
                          </span>
                        </div>
                      )}
                      <figcaption>{item.alt}</figcaption>
                    </figure>
                  )
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}

export default function App() {
  const [filter, setFilter] = useState<ProjectCategoryKey>('all')
  const [selected, setSelected] = useState<{ project: Project; list: Project[] } | null>(null)

  const navigateModal = (direction: -1 | 1) => {
    if (!selected) return
    const list = selected.list.length > 0 ? selected.list : projects
    const currentIndex = list.findIndex((p) => p.id === selected.project.id)
    const nextIndex = (currentIndex + direction + list.length) % list.length
    setSelected({ project: list[nextIndex], list })
  }

  return (
    <>
      <Progress />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Capabilities onFilterWork={(cat) => setFilter(cat)} />
        <Projects
          filter={filter}
          onFilterChange={setFilter}
          onOpen={(project, list) => setSelected({ project, list })}
        />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <ProjectModal
        project={selected?.project ?? null}
        onClose={() => setSelected(null)}
        onNavigate={navigateModal}
      />
    </>
  )
}
