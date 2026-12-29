import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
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
  Phone,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { AiToolIcon } from './AiIcons'
import {
  aiToolStack,
  certificates,
  designSoftware,
  education,
  experience,
  highlightPillars,
  projectCategories,
  projects,
  resumeProducts,
  workflowSteps,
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
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.48, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 32 })
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const links = [
    ['نمونه‌کارها', '#work'],
    ['فرایند کار', '#workflow'],
    ['رزومه', '#resume'],
    ['درباره من', '#about'],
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
        <Download size={15} /> رزومهٔ چاپی / PDF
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
        <div className="mobile-footer-contacts">
          <a href="mailto:amiralihassani69@gmail.com">amiralihassani69@gmail.com</a>
          <a href="tel:+989397971164" dir="ltr">
            +98 939 797 1164
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -44])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <Header />

      <div className="hero-grid wrap">
        <motion.div
          className="hero-copy"
          style={reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <Reveal>
            <p className="eyebrow">
              <span className="live-dot" /> کارگردانی هنری · سیستم‌های بصری · طراحی محصول دیجیتال
            </p>
          </Reveal>
          <Reveal delay={0.04}>
            <h1>
              سلام،
              <br />
              <span>امیرعلی‌ام.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="hero-description">
              طراحم و کارم تبدیل ایده‌ها به تصویرهایی‌ه که سریع دیده بشن و پیامشون رو درست برسونن. از هویت بصری و
              کمپین تا طراحی رابط محصول، کنار تیم‌های استارتاپی کار می‌کنم.
            </p>
          </Reveal>
          <Reveal className="hero-actions" delay={0.12}>
            <a className="primary-button" href="#work">
              دیدن نمونه‌کارها <ArrowDownLeft size={17} />
            </a>
            <a className="outline-button" href="/resume-print.html" target="_blank" rel="noreferrer">
              مشاهده و ذخیرهٔ PDF رزومه <Download size={16} />
            </a>
          </Reveal>
        </motion.div>

        <div className="hero-visual">
          <div className="portrait-glow" />
          <motion.div
            className="portrait-parallax"
            style={reducedMotion ? undefined : { y: portraitY, scale: portraitScale }}
          >
            <div className="portrait-float">
              <motion.img
                src="/amirali-portrait-cutout.webp"
                alt="پرترهٔ امیرعلی حسنی"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pillars-bar">
        <div className="wrap pillars-grid">
          {highlightPillars.map((pillar) => (
            <div className="pillar-item" key={pillar.label}>
              <strong>{pillar.label}</strong>
              <span>{pillar.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ScrollRibbon() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const x = useTransform(smoothProgress, [0, 1], ['0%', '22%'])

  const words = [
    'کارگردانی هنری',
    'کمپین و لندینگ تعاملی',
    'هویت بصری و لوگو',
    'ویدیو و موشن‌گرافیک',
    'طراحی رابط RTL',
    'تسلط بر مدل‌های هوش مصنوعی',
  ]

  return (
    <div className="scroll-ribbon" aria-hidden="true">
      <motion.div className="scroll-ribbon-track" style={reduced ? undefined : { x }}>
        {[...words, ...words, ...words].map((w, i) => (
          <span key={`${w}-${i}`}>
            <i />
            {w}
          </span>
        ))}
      </motion.div>
    </div>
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
  const cardRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })

  const evenY = useTransform(scrollYProgress, [0, 1], [-10, 10])
  const oddY = useTransform(scrollYProgress, [0, 1], [10, -10])
  const cardScale = useTransform(scrollYProgress, [0, 0.25, 0.8, 1], [0.97, 1, 1, 0.985])

  const videoCount = project.media.filter((item) => item.type === 'video').length
  const frames = project.previewFrames.slice(0, project.featured ? 4 : 3)
  const isSingle = frames.length === 1

  return (
    <motion.article
      ref={cardRef}
      style={{
        ...(reduced ? {} : { scale: cardScale }),
        '--project-accent': project.accent,
      } as CSSProperties}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`gallery-card ${project.featured ? 'is-featured' : ''}`}
    >
      <button type="button" className="gallery-stage-btn" onClick={onOpen} aria-label={`باز کردن ${project.title}`}>
        <div className={`gallery-stage ${isSingle ? 'single-frame' : `multi-${frames.length}`} ${project.shape}`}>
          {frames.map((src, i) => (
            <motion.div
              className="stage-frame"
              key={`${project.id}-frame-${i}`}
              style={
                reduced || isSingle
                  ? undefined
                  : { y: i % 2 === 0 ? evenY : oddY }
              }
            >
              <img
                src={src}
                alt={i === 0 ? project.coverAlt : `${project.title} — پیش‌نمایش ${toPersianNumber(i + 1)}`}
                loading={index < 3 && i === 0 ? 'eager' : 'lazy'}
              />
            </motion.div>
          ))}
        </div>

        {videoCount > 0 && (
          <span className="stage-video-pill">
            <Play size={12} fill="currentColor" /> {toPersianNumber(videoCount)} ویدیو قابل پخش
          </span>
        )}
      </button>

      <div className="gallery-meta">
        <div className="gallery-topline">
          <div className="gallery-kicker">
            <span className="gallery-index">{toPersianNumber(index + 1, true)}</span>
            <span>{project.category}</span>
            <span>· {project.period}</span>
          </div>
          {project.status && <span className="gallery-status">{project.status}</span>}
        </div>

        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        {project.featured && project.metrics && (
          <div className="featured-metrics">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="gallery-footer">
          <div className="gallery-tags">
            <span>{getMediaSummary(project)}</span>
            {project.externalLabel && <span dir="ltr">{project.externalLabel}</span>}
          </div>
          <button type="button" className="gallery-open-btn" onClick={onOpen}>
            {videoCount > 0 ? 'مشاهده و پخش ویدیوها' : 'باز کردن پروژه'} <ArrowUpLeft size={16} />
          </button>
        </div>
      </div>
    </motion.article>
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
  const [stripMode, setStripMode] = useState(false)

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  )

  return (
    <section className="section-block" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="section-kicker">۰۱ / آثار منتخب</span>
            <h2>پورتفولیوی طراحی و محصول</h2>
          </div>
          <p className="section-lead">
            نمایش مستقیم کارها با حرکت هماهنگ با اسکرول؛ روی هر پروژه بزن تا تمام اسلایدها، توضیحات و ویدیوهای قابل
            پخش رو ببینی.
          </p>
        </div>

        <div className="work-toolbar">
          <div className="filter-row" role="group" aria-label="فیلتر دسته‌بندی نمونه‌کارها">
            {projectCategories.map((cat) => {
              const key = cat.key
              const count =
                key === 'all' ? projects.length : projects.filter((p) => p.categories.includes(key)).length
              return (
                <button
                  key={key}
                  type="button"
                  className={`filter-chip ${filter === key ? 'active' : ''}`}
                  aria-pressed={filter === key}
                  onClick={() => onFilterChange(key)}
                >
                  {cat.label}
                  <small>{toPersianNumber(count, true)}</small>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            className="view-toggle"
            onClick={() => setStripMode(!stripMode)}
            aria-expanded={!stripMode}
          >
            <LayoutGrid size={15} />
            {stripMode ? 'نمای گالری' : 'نمای اسلایدی'}
          </button>
        </div>

        <div className={`gallery-grid ${stripMode ? 'strip-mode' : ''}`}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={() => onOpen(project, filtered)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Workflow() {
  const workflowRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: workflowRef,
    offset: ['start 0.65', 'end 0.75'],
  })
  const trackProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(workflowSteps.length - 1, Math.max(0, Math.floor(latest * workflowSteps.length)))
    setActiveStep(idx)
  })

  return (
    <section className="section-block section-surface scroll-workflow-section" id="workflow" ref={workflowRef}>
      <div className="wrap scroll-workflow-grid">
        <div className="workflow-sticky-col">
          <div className="workflow-sticky-inner">
            <span className="section-kicker">۰۲ / رویکرد اسکرولی از بریف تا تحویل</span>
            <h2>
              چهار گام از تحلیل
              <br />
              تا خروجی نهایی.
            </h2>
            <p className="section-lead">
              همگام با اسکرول صفحه، مراحل جریان کار رو می‌بینی؛ ترکیب ایده‌پردازی سریع با مدل‌های AI و کارگردانی
              هنری و تایپوگرافی دقیق در خروجی نهایی.
            </p>

            <div className="workflow-meter">
              <div className="workflow-meter-head">
                <span>مرحلهٔ فعال</span>
                <strong>{workflowSteps[activeStep]?.n} / ۰۴</strong>
              </div>
              <div className="workflow-meter-track" aria-hidden="true">
                <motion.span style={reduced ? { scaleX: (activeStep + 1) / 4 } : { scaleX: trackProgress }} />
              </div>
              <div className="workflow-step-pills">
                {workflowSteps.map((s, i) => (
                  <button
                    key={s.n}
                    type="button"
                    className={activeStep === i ? 'is-active' : ''}
                    onClick={() => {
                      setActiveStep(i)
                      document.getElementById(`workflow-step-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }}
                  >
                    {s.n} · {s.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="workflow-cards-col">
          {workflowSteps.map((step, i) => (
            <div
              id={`workflow-step-${i}`}
              key={step.n}
              className={`workflow-stage-card ${activeStep === i ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveStep(i)}
            >
              <div className="workflow-top">
                <span>{step.n}</span>
                <small>{step.output}</small>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Resume({ onOpenProjectById }: { onOpenProjectById: (id: string) => void }) {
  const [tab, setTab] = useState<'timeline' | 'products' | 'skills'>('timeline')

  const tabs: { id: 'timeline' | 'products' | 'skills'; label: string }[] = [
    { id: 'timeline', label: 'سوابق کاری و تحصیلات' },
    { id: 'products', label: 'محصولات و پروژه‌های کلیدی' },
    { id: 'skills', label: 'شایستگی‌ها، نرم‌افزارها و مدل‌های AI' },
  ]

  const projectLinkMap: Record<string, string> = {
    'افسانهٔ گنج یلدا — کرفس ۱۴۰۵': 'karafs-yalda',
    'ریتم (Rhythm) — اپلیکیشن اندرویدی': 'rhythm-banners',
    'جاگیر (Jagir) — تقویم و رزرو جلسه': 'jagir',
  }

  return (
    <section className="section-block" id="resume">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="section-kicker">۰۳ / رزومه و مسیر حرفه‌ای</span>
            <h2>تجربه، محصولات و تسلط بر ابزارهای AI</h2>
          </div>
          <a className="primary-button" href="/resume-print.html" target="_blank" rel="noreferrer">
            مشاهده و دانلود PDF رزومه <Download size={16} />
          </a>
        </div>

        {/* Always-visible AI Stack Highlight Strip with Icons */}
        <div className="ai-spotlight-strip" aria-label="تسلط بر مدل‌ها و ابزارهای هوش مصنوعی">
          <div className="ai-spotlight-head">
            <span className="ai-spotlight-title">
              <Sparkles size={15} /> تسلط عملی بر مدل‌ها و ابزارهای AI در فرایند طراحی و اجرا
            </span>
            <small>ایده‌پردازی · تصویرسازی · ویدیو و موشن · نمونه‌سازی تعاملی</small>
          </div>
          <div className="ai-icon-grid" dir="ltr">
            {aiToolStack.map((tool) => (
              <div className="ai-icon-card" key={tool.id} title={tool.roleFa}>
                <span className="ai-icon-mark">
                  <AiToolIcon id={tool.id} size={17} />
                </span>
                <div>
                  <strong>{tool.name}</strong>
                  <small>{tool.modelNote}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="resume-tablist" role="tablist" aria-label="بخش‌های رزومه">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={tab === item.id}
              className="resume-tab"
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-labelledby="tab-timeline" hidden={tab !== 'timeline'}>
          <div className="resume-columns">
            <section className="resume-col" aria-labelledby="exp-heading">
              <div className="resume-col-head">
                <h3 id="exp-heading">تجربهٔ کاری</h3>
                <span>۱۳۹۷ تا اکنون</span>
              </div>
              <div className="timeline-list">
                {experience.map((item) => (
                  <article className="timeline-card" key={`${item.place}-${item.period}`}>
                    <div className="timeline-header">
                      <div>
                        <h4>{item.role}</h4>
                        <strong>{item.place}</strong>
                      </div>
                      <time>{item.period}</time>
                    </div>
                    <ul>
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="resume-col" aria-labelledby="edu-heading">
              <div className="resume-col-head">
                <h3 id="edu-heading">تحصیلات، دوره‌ها و زبان</h3>
                <span>دانشگاهی و تخصصی</span>
              </div>

              <div className="edu-stack">
                {education.map((item) => (
                  <article className="edu-card" key={item.title}>
                    <time>{item.period}</time>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.place}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="cert-box">
                <h4>دوره‌ها و گواهی‌ها</h4>
                <div className="cert-list">
                  {certificates.map((c) => (
                    <div className="cert-item" key={c.title}>
                      <div>
                        <strong>{c.title}</strong>
                        <span>{c.place}</span>
                      </div>
                      <time>{c.year}</time>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lang-box">
                <span>زبان‌ها</span>
                <strong>فارسی (زبان مادری) · انگلیسی (سطح B1)</strong>
              </div>
            </section>
          </div>
        </div>

        <div role="tabpanel" aria-labelledby="tab-products" hidden={tab !== 'products'}>
          <div className="products-resume-grid">
            {resumeProducts.map((prod) => {
              const targetId = projectLinkMap[prod.title]
              return (
                <article className="product-resume-card" key={prod.title}>
                  <div className="product-resume-top">
                    <span className="gallery-status">{prod.status}</span>
                    {prod.linkLabel && (
                      <span className="product-domain" dir="ltr">
                        {prod.linkLabel}
                      </span>
                    )}
                  </div>
                  <h3>{prod.title}</h3>
                  <p>{prod.text}</p>
                  {targetId && (
                    <button type="button" className="gallery-open-btn" onClick={() => onOpenProjectById(targetId)}>
                      دیدن نمونه‌کار در پورتفولیو <ArrowUpLeft size={15} />
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        </div>

        <div role="tabpanel" aria-labelledby="tab-skills" hidden={tab !== 'skills'}>
          <div className="skills-resume-grid">
            <article className="skill-cluster">
              <h3>کارگردانی هنری و طراحی گرافیک</h3>
              <p>
                توسعهٔ هویت بصری و برندینگ · Key Visual و سیستم‌های کمپین چندفرمتی · تبلیغات دیجیتال (Google Ads) ·
                تایپوگرافی و سیستم گرید · طراحی چاپی، تحریریه و کنترل کیفیت چاپ (Prepress QC) · موشن کوتاه و تدوین
              </p>
            </article>

            <article className="skill-cluster">
              <h3>طراحی محصول دیجیتال و وب</h3>
              <p>
                رابط‌های تعاملی فارسی و جریان‌های RTL · نمونه‌سازی سریع به کمک هوش مصنوعی (AI-assisted Prototyping) ·
                طراحی و پیاده‌سازی وب‌سایت با وردپرس
              </p>
              <span className="skill-boundary">
                مرز تخصصی: تمرکز فنی روی طراحی بصری، نمونه‌سازی محصول و وردپرس است، نه مهندسی نرم‌افزار رسمی.
              </span>
            </article>

            <article className="skill-cluster">
              <h3>نرم‌افزارهای تخصصی</h3>
              <div className="pill-cloud" dir="ltr">
                {designSoftware.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>

            <article className="skill-cluster">
              <h3>نقش مدل‌های هوش مصنوعی در پروژه‌ها</h3>
              <div className="ai-detail-list">
                {aiToolStack.map((tool) => (
                  <div className="ai-detail-row" key={tool.id}>
                    <div className="ai-detail-name" dir="ltr">
                      <AiToolIcon id={tool.id} size={15} />
                      <strong>{tool.name}</strong>
                    </div>
                    <span>{tool.roleFa}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section-block section-surface" id="about">
      <div className="wrap about-split">
        <div>
          <span className="section-kicker">۰۴ / درباره من</span>
          <h2>
            تلفیق دقت بصری
            <br />
            <em>با نگاه محصول‌محور.</em>
          </h2>
        </div>

        <div className="about-text">
          <p>
            حدود هشت سال‌ه توی طراحی گرافیک، توسعهٔ هویت بصری، کارگردانی هنری کمپین‌ها، تبلیغات دیجیتال، چاپ و موشن
            کوتاه کار می‌کنم. برام مهمه چیزی که طراحی می‌شه فقط قشنگ نباشه؛ توی رسانهٔ هدف خوانا باشه و دقیق کارش رو
            انجام بده.
          </p>
          <p>
            کنار تسلط روی تایپوگرافی، گرید و استانداردهای چاپ و دیجیتال، از مدل‌ها و ابزارهای AI مثل ChatGPT،
            Claude، Gemini، Antigravity، Midjourney، Nano Banana، Seedance، Runway و Kling به‌صورت ساختاریافته
            برای ایده‌پردازی، تصویرسازی و تست ایده استفاده می‌کنم؛ ولی کنترل خروجی نهایی همیشه با نگاه انسانی خودمه.
          </p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const email = 'amiralihassani69@gmail.com'
  const phone = '+98 939 797 1164'

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2200)
    } catch {
      window.location.href = field === 'email' ? `mailto:${email}` : 'tel:+989397971164'
    }
  }

  return (
    <footer className="contact-footer" id="contact">
      <div className="wrap">
        <div className="contact-top">
          <div>
            <span className="section-kicker">۰۵ / ارتباط</span>
            <h2>
              برای پروژه یا همکاری
              <br />
              <em>در تماس باشیم.</em>
            </h2>
          </div>

          <div className="contact-actions-col">
            <p>
              اگه دنبال طراحی کمپین، هویت بصری، محتوای برند یا طراحی رابط یک محصول فارسی هستی، از هر کدوم از راه‌های
              زیر راحت‌تری پیام بده.
            </p>
            <div className="contact-btn-row">
              <a className="primary-button" href={`mailto:${email}`}>
                ارسال ایمیل <ArrowUpLeft size={16} />
              </a>
              <button type="button" className="outline-button" onClick={() => copyValue(email, 'email')}>
                {copiedField === 'email' ? (
                  <>
                    ایمیل کپی شد <Check size={15} />
                  </>
                ) : (
                  <>
                    کپی ایمیل <Copy size={15} />
                  </>
                )}
              </button>
              <button type="button" className="outline-button" onClick={() => copyValue(phone, 'phone')}>
                {copiedField === 'phone' ? (
                  <>
                    شماره کپی شد <Check size={15} />
                  </>
                ) : (
                  <>
                    کپی شماره تماس <Phone size={15} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="contact-links-bar">
          <a href={`mailto:${email}`}>
            <Mail size={16} />
            <span dir="ltr">{email}</span>
          </a>
          <a href="tel:+989397971164">
            <Phone size={16} />
            <span dir="ltr">{phone}</span>
          </a>
          <a href="https://t.me/amirali_ha79" target="_blank" rel="noopener noreferrer">
            <Send size={16} />
            تلگرام (<span dir="ltr">@amirali_ha79</span>)
          </a>
          <a href="https://www.linkedin.com/in/amirali-hassani-14981a341/" target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} />
            لینکدین
          </a>
        </div>

        <div className="footer-bottom">
          <span>© ۱۴۰۵ امیرعلی حسنی · تهران، ایران</span>
          <a href="#top">
            بازگشت به بالا <ArrowUpLeft size={15} />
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
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all')

  const pauseAllVideos = () => {
    dialogRef.current?.querySelectorAll('video').forEach((v) => v.pause())
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      setLightboxIdx(null)
      setMediaFilter('all')
      pauseAllVideos()
      if (!dialog.open) dialog.showModal()
      dialog.scrollTop = 0
    } else {
      pauseAllVideos()
      if (dialog.open) dialog.close()
    }
  }, [project])

  // Safari/older fallback for closedby="any"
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

  const imageItems = useMemo(
    () => (project ? project.media.filter((item) => item.type === 'image') : []),
    [project],
  )

  useEffect(() => {
    if (lightboxIdx === null || imageItems.length === 0) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % imageItems.length))
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + imageItems.length) % imageItems.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIdx, imageItems.length])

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
      onCancel={(e) => {
        if (lightboxIdx !== null) {
          e.preventDefault()
          setLightboxIdx(null)
        }
      }}
      onClose={() => {
        pauseAllVideos()
        setLightboxIdx(null)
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
              {project.externalLabel && (
                <span className="modal-domain" dir="ltr">
                  {project.externalLabel}
                </span>
              )}
            </div>

            <div className="modal-actions">
              <button type="button" className="modal-nav-btn" onClick={() => onNavigate(-1)} aria-label="پروژهٔ قبلی">
                <ChevronRight size={16} /> قبلی
              </button>
              <button type="button" className="modal-nav-btn" onClick={() => onNavigate(1)} aria-label="پروژهٔ بعدی">
                بعدی <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => dialogRef.current?.close()}
                aria-label="بستن جزئیات پروژه"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          <div className="modal-body">
            <div className="modal-intro">
              <h1 id="modal-project-title">{project.title}</h1>
              <p>{project.story}</p>

              {project.metrics && project.metrics.length > 0 && (
                <div className="modal-metrics" aria-label="آمار ثبت‌شدهٔ کمپین">
                  <strong>نتایج ثبت‌شده (گزارش کمپین)</strong>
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
                <strong>مسئولیت من</strong>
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
                <strong>ابزارها و حوزه‌ها</strong>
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
                  const imgIndex = item.type === 'image' ? imageItems.findIndex((im) => im.src === item.src) : -1
                  return (
                    <figure key={`${item.src}-${i}`} className={item.type === 'video' ? 'is-video' : ''}>
                      {item.type === 'image' ? (
                        <button
                          type="button"
                          className="gallery-zoom-btn"
                          onClick={() => setLightboxIdx(imgIndex >= 0 ? imgIndex : 0)}
                          aria-label={`بزرگ‌نمایی ${item.alt}`}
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
                            <Play size={12} fill="currentColor" />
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

          {lightboxIdx !== null && imageItems[lightboxIdx] && (
            <div
              className="lightbox-overlay"
              role="region"
              aria-label="نمایش تمام‌صفحهٔ تصویر"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setLightboxIdx(null)
              }}
            >
              <div className="lightbox-bar">
                <span>
                  {toPersianNumber(lightboxIdx + 1, true)} / {toPersianNumber(imageItems.length, true)} —{' '}
                  {imageItems[lightboxIdx].alt}
                </span>
                <button type="button" onClick={() => setLightboxIdx(null)} aria-label="بستن نمایش تمام‌صفحه">
                  <X size={18} />
                </button>
              </div>
              <div className="lightbox-stage">
                <button
                  type="button"
                  className="lightbox-arrow"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + imageItems.length) % imageItems.length)}
                  aria-label="تصویر قبلی"
                >
                  <ChevronRight size={22} />
                </button>
                <img src={imageItems[lightboxIdx].src} alt={imageItems[lightboxIdx].alt} />
                <button
                  type="button"
                  className="lightbox-arrow"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % imageItems.length)}
                  aria-label="تصویر بعدی"
                >
                  <ChevronLeft size={22} />
                </button>
              </div>
            </div>
          )}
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

  const openProjectById = (id: string) => {
    const found = projects.find((p) => p.id === id)
    if (found) setSelected({ project: found, list: projects })
  }

  return (
    <>
      <Progress />
      <main>
        <Hero />
        <ScrollRibbon />
        <Projects
          filter={filter}
          onFilterChange={setFilter}
          onOpen={(project, list) => setSelected({ project, list })}
        />
        <Workflow />
        <Resume onOpenProjectById={openProjectById} />
        <About />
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
