import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Command,
  Database,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  MousePointer2,
  Network,
  Send,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import { projects, type PortfolioProject } from './projects'

type Language = 'en' | 'km'

const translations = {
  en: {
    nav: ['About', 'Skills', 'Projects', 'Certifications', 'Contact'],
    badge: 'PERSONAL PORTFOLIO · 2026',
    hello: "Hello, I'm",
    title: 'Full Stack Developer',
    intro:
      'I turn thoughtful ideas into clear, useful digital experiences — built with care from the first line of code to the final detail.',
    workTogether: "Let's work together",
    viewWork: 'View my work',
    scroll: 'SCROLL TO EXPLORE',
    skills: 'Skills & toolkit',
    skillsDesc: 'A considered collection of tools and technologies.',
    projects: 'Selected work',
    projectsDesc: 'A place for thoughtful work, experiments, and ideas.',
    about: 'The person behind the pixels',
    education: 'Education',
    educationValue: 'Add your school or program',
    focus: 'Career direction',
    focusValue: 'Add your professional goals',
    interests: 'Technical interests',
    interestsValue: 'Add interests you want to share',
    strengths: 'Strengths',
    strengthsValue: 'Add strengths you can stand behind',
    certs: 'Certificates',
    certsDesc: 'Verified credentials can be added here.',
    connect: "Let's connect",
    connectDesc: 'Have an idea in mind? Let’s start a conversation.',
    name: 'Your name',
    email: 'Email address',
    message: 'A little about your project',
    send: 'Send a message',
    footer: 'Building Digital Experiences.',
    placeholder: 'Add verified skills',
    placeholderCertificate: 'Certificate title to be added',
    addCertificateImage: 'Add certificate image',
    certificateIssuer: 'ISSUER TO ADD',
    certificateDate: 'DATE TO ADD',
    sidebarDescription: 'Building Digital Experiences.',
    skillCategories: ['Frontend', 'Backend', 'Database', 'Programming', 'Development tools', 'IT & networking'],
    sidebarFeatures: ['Thoughtful by design', 'Built with care', 'Curiosity-led', 'Always learning'],
    messagePlaceholder: 'Tell me what you are thinking…',
    emailPlaceholder: 'you@example.com',
    availableStatus: 'BUILDING DIGITAL EXPERIENCES',
    brandLabel: 'INDEPENDENT DEVELOPER',
    portfolioLabel: 'L1N4 / PORTFOLIO',
    madeWithIntention: 'MADE WITH INTENTION',
    backToTop: 'BACK TO TOP',
    emailLabel: 'EMAIL',
    heroTagsLabel: 'Portfolio qualities',
    profilePhotoAlt: 'Portrait of L1N4',
    projectLabel: 'Project',
    projectDetailsSoon: 'Project details will be added soon.',
    viewProject: 'View Project',
    github: 'GitHub',
    liveDemo: 'Live Demo',
    builtWith: 'Built with',
    projectDetailsLabel: 'PROJECT DETAILS',
  },
  km: {
    nav: ['អំពីខ្ញុំ', 'ជំនាញ', 'គម្រោង', 'វិញ្ញាបនបត្រ', 'ទំនាក់ទំនង'],
    badge: 'ស្នាដៃផ្ទាល់ខ្លួន · ២០២៦',
    hello: 'សួស្តី ខ្ញុំគឺ',
    title: 'អ្នកអភិវឌ្ឍន៍ពេញលេញ',
    intro:
      'ខ្ញុំបង្កើតគំនិតប្រកបដោយភាពច្នៃប្រឌិត ទៅជាបទពិសោធន៍ឌីជីថលដែលមានប្រយោជន៍ និងយកចិត្តទុកដាក់លើគ្រប់លម្អិត។',
    workTogether: 'មកធ្វើការជាមួយគ្នា',
    viewWork: 'មើលស្នាដៃ',
    scroll: 'រំកិលចុះដើម្បីស្វែងយល់',
    skills: 'ជំនាញ និងឧបករណ៍',
    skillsDesc: 'បច្ចេកវិទ្យា និងឧបករណ៍ដែលបានជ្រើសរើសដោយយកចិត្តទុកដាក់។',
    projects: 'ស្នាដៃដែលបានជ្រើសរើស',
    projectsDesc: 'កន្លែងសម្រាប់ស្នាដៃ ការសាកល្បង និងគំនិតប្រកបដោយការច្នៃប្រឌិត។',
    about: 'អ្នកបង្កើតនៅពីក្រោយស្នាដៃ',
    education: 'ការសិក្សា',
    educationValue: 'បន្ថែមសាលា ឬកម្មវិធីសិក្សារបស់អ្នក',
    focus: 'គោលដៅអាជីព',
    focusValue: 'បន្ថែមគោលដៅការងាររបស់អ្នក',
    interests: 'ចំណាប់អារម្មណ៍បច្ចេកវិទ្យា',
    interestsValue: 'បន្ថែមចំណាប់អារម្មណ៍ដែលអ្នកចង់ចែករំលែក',
    strengths: 'ចំណុចខ្លាំង',
    strengthsValue: 'បន្ថែមចំណុចខ្លាំងដែលអ្នកអាចបញ្ជាក់បាន',
    certs: 'វិញ្ញាបនបត្រ',
    certsDesc: 'អាចបន្ថែមវិញ្ញាបនបត្រដែលបានផ្ទៀងផ្ទាត់នៅទីនេះ។',
    connect: 'ទាក់ទងមកខ្ញុំ',
    connectDesc: 'មានគំនិតក្នុងចិត្តមែនទេ? ចាប់ផ្តើមសន្ទនាជាមួយគ្នា។',
    name: 'ឈ្មោះរបស់អ្នក',
    email: 'អាសយដ្ឋានអ៊ីមែល',
    message: 'ប្រាប់ខ្ញុំអំពីគម្រោងរបស់អ្នក',
    send: 'ផ្ញើសារ',
    footer: 'បង្កើតបទពិសោធន៍ឌីជីថល។',
    placeholder: 'បន្ថែមជំនាញដែលបានផ្ទៀងផ្ទាត់',
    placeholderCertificate: 'បន្ថែមចំណងជើងវិញ្ញាបនបត្រ',
    addCertificateImage: 'បន្ថែមរូបភាពវិញ្ញាបនបត្រ',
    certificateIssuer: 'បន្ថែមស្ថាប័នចេញ',
    certificateDate: 'បន្ថែមកាលបរិច្ឆេទ',
    sidebarDescription: 'បង្កើតបទពិសោធន៍ឌីជីថល។',
    skillCategories: ['ផ្នែកខាងមុខ', 'ផ្នែកខាងក្រោយ', 'មូលដ្ឋានទិន្នន័យ', 'ការសរសេរកម្មវិធី', 'ឧបករណ៍អភិវឌ្ឍន៍', 'ព័ត៌មានវិទ្យា និងបណ្តាញ'],
    sidebarFeatures: ['រចនាដោយគិតគូរ', 'បង្កើតដោយយកចិត្តទុកដាក់', 'រៀនដោយចង់ដឹង', 'បន្តការសិក្សា'],
    messagePlaceholder: 'ប្រាប់ខ្ញុំអំពីគំនិតរបស់អ្នក…',
    emailPlaceholder: 'you@example.com',
    availableStatus: 'បង្កើតបទពិសោធន៍ឌីជីថល',
    brandLabel: 'អ្នកអភិវឌ្ឍន៍ឯករាជ្យ',
    portfolioLabel: 'L1N4 / ស្នាដៃ',
    madeWithIntention: 'បង្កើតដោយយកចិត្តទុកដាក់',
    backToTop: 'ត្រឡប់ទៅខាងលើ',
    emailLabel: 'អ៊ីមែល',
    heroTagsLabel: 'គុណតម្លៃនៃស្នាដៃ',
    profilePhotoAlt: 'រូបថតរបស់ L1N4',
    projectLabel: 'គម្រោង',
    projectDetailsSoon: 'ព័ត៌មានគម្រោងនឹងបន្ថែមនៅពេលក្រោយ។',
    viewProject: 'មើលគម្រោង',
    github: 'GitHub',
    liveDemo: 'មើលគេហទំព័រ',
    builtWith: 'បង្កើតដោយ',
    projectDetailsLabel: 'ព័ត៌មានគម្រោង',
  },
}

const navIds = ['about', 'skills', 'projects', 'certifications', 'contact']

const groups = [
  { icon: Code2 },
  { icon: Braces },
  { icon: Database },
  { icon: Command },
  { icon: Layers3 },
  { icon: Network },
]

function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const points: { x: number; y: number; radius: number; alpha: number; speed: number }[] = []
    let frame = 0
    let width = 0
    let height = 0
    let animationFrame = 0

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = bounds.width
      height = bounds.height
      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      points.length = 0
      const count = Math.min(80, Math.floor((width * height) / 5600))
      for (let index = 0; index < count; index += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.2 + 0.3,
          alpha: Math.random() * 0.48 + 0.12,
          speed: Math.random() * 0.12 + 0.025,
        })
      }
      draw()
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      points.forEach((point, index) => {
        if (!reduceMotion) point.y += point.speed
        if (point.y > height + 2) point.y = -2
        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(218, 223, 255, ${point.alpha})`
        context.fill()

        for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
          const other = points[otherIndex]
          const dx = point.x - other.x
          const dy = point.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 84) {
            context.beginPath()
            context.moveTo(point.x, point.y)
            context.lineTo(other.x, other.y)
            context.strokeStyle = `rgba(139, 92, 246, ${(1 - distance / 84) * 0.09})`
            context.lineWidth = 0.55
            context.stroke()
          }
        }
      })
      frame += 1
      if (!reduceMotion && frame % 2 === 0) animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return <canvas aria-hidden="true" className="starfield" ref={canvasRef} />
}

function Terminal({ language }: { language: Language }) {
  const [line, setLine] = useState(0)
  const lines = [
    <><span className="terminal-prompt">$</span> whoami</>,
    <><span className="terminal-prompt">$</span> <span className="terminal-purple">cat</span> developer.json</>,
    <><span className="terminal-muted">{'{'}</span></>,
    <><span className="terminal-key">  "name"</span>: <span className="terminal-green">"L1N4"</span>,</>,
    <><span className="terminal-key">  "role"</span>: <span className="terminal-green">"Full Stack Developer"</span>,</>,
    <><span className="terminal-key">  "focus"</span>: <span className="terminal-green">"thoughtful digital experiences"</span>,</>,
    <><span className="terminal-key">  "status"</span>: <span className="terminal-green">"open_to_collaborate"</span></>,
    <><span className="terminal-muted">{'}'}</span></>,
    <><span className="terminal-prompt">$</span> <span className="terminal-blue">echo</span> "let's build something meaningful"</>,
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLine(lines.length)
      return
    }
    const timer = window.setInterval(() => {
      setLine((current) => (current >= lines.length ? 0 : current + 1))
    }, line === 0 ? 250 : 680)
    return () => window.clearInterval(timer)
  }, [line, lines.length])

  return (
    <div className="terminal-card" aria-label="Animated developer terminal">
      <div className="terminal-topbar">
        <div className="terminal-lights" aria-hidden="true"><i /><i /><i /></div>
        <span><span className="terminal-folder">~/</span> l1n4 — {language === 'en' ? 'profile' : 'ប្រវត្តិរូប'}</span>
        <MoreDots />
      </div>
      <div className="terminal-body" aria-live="polite">
        {lines.slice(0, line).map((content, index) => <div className="terminal-line" key={index}>{content}</div>)}
        <div className="terminal-line terminal-current"><span className="terminal-prompt">$</span><span className="cursor" /></div>
      </div>
      <div className="terminal-status"><span className="status-dot" /> SYSTEM READY <span>UTF-8</span></div>
    </div>
  )
}

function MoreDots() {
  return <div className="more-dots" aria-hidden="true"><i /><i /><i /></div>
}

function ProjectVisual({ project, language }: { project: PortfolioProject; language: Language }) {
  const [imageUnavailable, setImageUnavailable] = useState(false)
  const image = project.image?.trim()
  const title = project.title?.[language]?.trim() || `${translations[language].projectLabel} ${project.id}`

  return (
    <div className={`project-visual project-accent-${project.accent}`}>
      {image && !imageUnavailable ? (
        <img
          src={image}
          alt={`${title} ${language === 'en' ? 'preview' : 'ជាមុន'}`}
          loading="lazy"
          decoding="async"
          onError={() => setImageUnavailable(true)}
        />
      ) : (
        <div className="project-art-placeholder" aria-hidden="true">
          <span className="project-art-orbit" />
        </div>
      )}
    </div>
  )
}

function PhonePreview({ language }: { language: Language }) {
  const t = translations[language]
  return (
    <div className="phone-shell" aria-label="Mobile portfolio preview">
      <div className="phone-status"><span>9:41</span><span>●●● ▰</span></div>
      <div className="phone-brand"><span className="brand-code">&lt;/&gt;</span><Menu size={14} /></div>
      <span className="phone-badge"><span /> {t.title}</span>
      <h3>{t.hello}<br /><strong>L1N4</strong></h3>
      <p>{t.intro}</p>
      <div className="phone-tags"><span>Craft</span><span>Code</span><span>+</span></div>
      <div className="phone-button">{t.workTogether}<ArrowRight size={11} /></div>
      <div className="phone-orbit" aria-hidden="true"><span /><i /></div>
      <div className="phone-bottom">SCROLL TO EXPLORE <ArrowDownRight size={10} /></div>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [activeNav, setActiveNav] = useState('about')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const t = translations[language]
  const activeProject = projects.find((project) => project.id === selectedProject)
  const activeProjectTitle = activeProject
    ? activeProject.title?.[language]?.trim() || `${t.projectLabel} ${activeProject.id}`
    : ''
  const activeProjectDescription = activeProject?.description?.[language]?.trim() || t.projectDetailsSoon
  const activeProjectCategory = activeProject?.category?.[language]?.trim()
  const activeProjectTechnologies = activeProject?.technologies?.map((technology) => technology.trim()).filter(Boolean) ?? []
  const activeProjectRepository = activeProject?.repositoryUrl?.trim()
  const activeProjectDemo = activeProject?.demoUrl?.trim()

  useEffect(() => {
    document.documentElement.lang = language === 'km' ? 'km' : 'en'
    document.title = language === 'en' ? 'L1N4 — Full Stack Developer' : 'L1N4 — អ្នកអភិវឌ្ឍន៍ពេញលេញ'
  }, [language])

  useEffect(() => {
    const sections = navIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveNav(visible.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedProject])

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.get('name')}`)
    const body = encodeURIComponent(`${formData.get('message')}\n\nReply to: ${formData.get('email')}`)
    window.location.href = `mailto:muoylyna58@gmail.com?subject=${subject}&body=${body}`
    setFormMessage(language === 'en' ? 'Your email app is opening with your message.' : 'កម្មវិធីអ៊ីមែលកំពុងបើកជាមួយសាររបស់អ្នក។')
    event.currentTarget.reset()
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand-mark" href="#top" aria-label="L1N4 home" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <span className="brand-glyph"><span className="brand-l">L</span><span className="brand-one">1</span><span className="brand-n">N</span><span className="brand-four">4</span><i /></span>
          <span className="brand-word">{t.brandLabel}</span>
        </a>
        <div className="sidebar-intro">
          <span className="eyebrow"><span className="eyebrow-line" /> {t.title.toUpperCase()}</span>
          <h2>L1N4<span className="purple-dot">.</span></h2>
          <p>{t.sidebarDescription}</p>
        </div>
        <nav className="sidebar-nav" aria-label="Portfolio sections">
          <span className="sidebar-label">{language === 'en' ? 'EXPLORE' : 'ស្វែងយល់'}</span>
          {t.nav.map((label, index) => (
            <button key={navIds[index]} className={activeNav === navIds[index] ? 'sidebar-nav-link active' : 'sidebar-nav-link'} onClick={() => jumpTo(navIds[index])}>
              <span className="sidebar-nav-index">0{index + 1}</span><span>{label}</span><ArrowUpRight size={13} />
            </button>
          ))}
        </nav>
        <div className="sidebar-features">
          {[
            [Sparkles, t.sidebarFeatures[0]],
            [Globe2, t.sidebarFeatures[1]],
            [MousePointer2, t.sidebarFeatures[2]],
            [ArrowDownToLine, t.sidebarFeatures[3]],
          ].map(([Icon, label]) => {
            const FeatureIcon = Icon as typeof Sparkles
            return <div className="feature-row" key={label as string}><FeatureIcon size={15} /><span>{label as string}</span><Check size={12} className="feature-check" /></div>
          })}
        </div>
        <div className="sidebar-socials">
          <span className="sidebar-label">{language === 'en' ? 'FIND ME ELSEWHERE' : 'តាមដានខ្ញុំ'}</span>
          <a href="https://github.com/muoylyna" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a>
          <a href="mailto:muoylyna58@gmail.com"><Mail size={15} /> {language === 'en' ? 'Email' : 'អ៊ីមែល'} <ArrowUpRight size={12} /></a>
          <a href="https://t.me/muoylina111" target="_blank" rel="noreferrer"><Send size={15} /> Telegram <ArrowUpRight size={12} /></a>
        </div>
        <div className="sidebar-preview"><PhonePreview language={language} /></div>
        <div className="sidebar-foot"><span className="status-dot" /> {t.availableStatus} <span>© {new Date().getFullYear()}</span></div>
      </aside>

      <main className="main-content" id="top">
        <Starfield />
        <header className="topbar">
          <a className="mobile-wordmark" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>L1N4<span>.</span></a>
          <div className="topbar-context"><span>{language === 'en' ? 'PERSONAL PORTFOLIO' : 'ស្នាដៃផ្ទាល់ខ្លួន'}</span><strong>{language === 'en' ? 'Digital craft / 2026' : 'ការបង្កើតឌីជីថល / ២០២៦'}</strong></div>
          <button className="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={menuOpen ? 'topnav is-open' : 'topnav'} aria-label="Main navigation">
            {t.nav.map((label, index) => (
              <button key={navIds[index]} className={activeNav === navIds[index] ? 'nav-link active' : 'nav-link'} onClick={() => jumpTo(navIds[index])}>
                {label}
              </button>
            ))}
            <div className="language-toggle" aria-label="Select language">
              <Globe2 size={13} />
              <button className={language === 'en' ? 'language-active' : ''} onClick={() => setLanguage('en')}>EN</button>
              <span>/</span>
              <button className={language === 'km' ? 'language-active' : ''} onClick={() => setLanguage('km')}>ខ្មែរ</button>
              <ChevronDown size={11} className="language-chevron" />
            </div>
          </nav>
          <div className="header-socials">
            <a href="https://github.com/muoylyna" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href="mailto:muoylyna58@gmail.com" aria-label={t.emailLabel}><Mail size={17} /></a>
            <a href="https://t.me/muoylina111" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={17} /></a>
          </div>
          <div className="topbar-index"><span>{t.portfolioLabel}</span><span>01 — 05</span></div>
        </header>

        <section className="hero-panel" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability-pill"><span className="status-dot" /> {t.badge}</div>
            <div className="hero-kicker">{language === 'en' ? 'HELLO, I’M' : 'សួស្តី ខ្ញុំគឺ'} <span>L1N4</span></div>
            <h1 id="hero-title" className="hero-heading">
              {language === 'en' ? <>FULL STACK<br /><span>DEVELOPER</span></> : t.title}
            </h1>
            <h2 className="hero-name">
              <img className="hero-profile-photo" src="/profile-photo-transparent.png" alt="" />
              <span className="hero-name-wordmark">L1N4<span className="hero-name-dot">.</span></span>
            </h2>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-tags" aria-label={t.heroTagsLabel}>
              <span><i className="tag-dot purple" /> {language === 'en' ? 'Thoughtful' : 'ប្រកបដោយគំនិត'}</span>
              <span><i className="tag-dot blue" /> {language === 'en' ? 'Modern' : 'ទំនើប'}</span>
              <span><i className="tag-dot cyan" /> {language === 'en' ? 'Human-first' : 'ផ្តោតលើមនុស្ស'}</span>
            </div>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => jumpTo('contact')}>{t.workTogether}<ArrowRight size={14} /></button>
              <button className="button button-quiet" onClick={() => jumpTo('projects')}>{t.viewWork}<ArrowUpRight size={14} /></button>
            </div>
            <div className="hero-coordinate"><span>L1N4</span><i /><span>{t.sidebarDescription}</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-tech-orbit" aria-hidden="true">
              <span className="tech-orbit-ring tech-orbit-ring-one" />
              <span className="tech-orbit-ring tech-orbit-ring-two" />
              <span className="tech-orbit-ring tech-orbit-ring-three" />
              <span className="tech-orbit-node tech-node-react">React</span>
              <span className="tech-orbit-node tech-node-js">JS</span>
              <span className="tech-orbit-node tech-node-php">PHP</span>
              <span className="tech-orbit-node tech-node-sql">SQL</span>
              <span className="tech-orbit-node tech-node-ts">TS</span>
              <span className="tech-orbit-node tech-node-css">CSS</span>
            </div>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="floating-cube cube-one"><span /><span /><span /></div>
            <div className="floating-cube cube-two"><span /><span /><span /></div>
            <div className="floating-ring"><i /></div>
            <div className="hero-index">FIG. 01<br /><span>{language === 'en' ? 'DEVELOPER PROFILE' : 'ប្រវត្តិរូបអ្នកអភិវឌ្ឍន៍'}</span></div>
            <Terminal language={language} />
            <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          </div>
          <button className="hero-scroll" onClick={() => jumpTo('skills')}><span>{t.scroll}</span><ArrowDownToLine size={13} /></button>
        </section>

        <div className="dashboard-grid">
          <section className="dashboard-card skills-card" id="skills">
            <CardHeading number="01" title={t.skills} subtitle={t.skillsDesc} />
            <div className="skills-categories">
              {groups.map(({ icon: Icon }, index) => (
                <div className="skill-category" key={t.skillCategories[index]}>
                  <div className={`skill-icon skill-icon-${index}`}><Icon size={17} strokeWidth={1.6} /></div>
                  <span className="skill-category-title">{t.skillCategories[index]}</span>
                  <span className="skill-placeholder">{t.placeholder}</span>
                </div>
              ))}
            </div>
            <div className="card-bottom-note"><span className="tiny-spark">✳</span> {language === 'en' ? 'Only verified skills will appear here.' : 'បង្ហាញតែជំនាញដែលបានផ្ទៀងផ្ទាត់ប៉ុណ្ណោះ។'} <ArrowUpRight size={12} /></div>
          </section>

          <section className="dashboard-card projects-card" id="projects">
            <CardHeading number="02" title={t.projects} subtitle={t.projectsDesc} />
            <div className="project-grid">
              {projects.map((project) => {
                const title = project.title?.[language]?.trim() || `${t.projectLabel} ${project.id}`
                const description = project.description?.[language]?.trim() || t.projectDetailsSoon
                const category = project.category?.[language]?.trim()
                const technologies = project.technologies?.map((technology) => technology.trim()).filter(Boolean) ?? []
                const repository = project.repositoryUrl?.trim()
                const demo = project.demoUrl?.trim()

                return (
                  <article className="project-tile" key={project.id} aria-labelledby={`project-title-${project.id}`}>
                    <ProjectVisual project={project} language={language} />
                    <div className="project-content">
                      {category && <span className="project-category">{category}</span>}
                      <h3 className="project-title" id={`project-title-${project.id}`}>{title}</h3>
                      <p className="project-description">{description}</p>
                      {technologies.length > 0 && (
                        <ul className="project-technologies" aria-label={t.builtWith}>
                          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                        </ul>
                      )}
                      <div className="project-footer">
                        <div className="project-links">
                          {repository && (
                            <a href={repository} target="_blank" rel="noopener noreferrer">
                              <Github size={14} /> {t.github}<ArrowUpRight size={12} />
                            </a>
                          )}
                          {demo && (
                            <a href={demo} target="_blank" rel="noopener noreferrer">
                              {t.liveDemo}<ArrowUpRight size={12} />
                            </a>
                          )}
                        </div>
                        <button
                          className="project-view-button"
                          type="button"
                          aria-haspopup="dialog"
                          aria-label={`${t.viewProject}: ${title}`}
                          onClick={() => setSelectedProject(project.id)}
                        >
                          {t.viewProject}<ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="dashboard-card about-card" id="about">
            <CardHeading number="03" title={t.about} />
            <div className="about-layout">
              <div className="about-story">
                <span className="about-index">L1N4 / 01</span>
                <img className="about-profile-photo" src="/profile-photo-transparent.png" alt={t.profilePhotoAlt} />
                <p className="about-copy">{t.intro}</p>
                <div className="about-strength"><Sparkles size={16} /><span>{t.strengthsValue}</span></div>
              </div>
              <div className="about-details">
                <div><span className="detail-label"><GraduationCap size={14} />{t.education}</span><span>{t.educationValue}</span></div>
                <div><span className="detail-label"><Target size={14} />{t.focus}</span><span>{t.focusValue}</span></div>
                <div><span className="detail-label"><Code2 size={14} />{t.interests}</span><span>{t.interestsValue}</span></div>
                <div><span className="detail-label"><Sparkles size={14} />{t.strengths}</span><span>{t.strengthsValue}</span></div>
              </div>
            </div>
          </section>

          <section className="dashboard-card certifications-card" id="certifications">
            <CardHeading number="04" title={t.certs} subtitle={t.certsDesc} />
            <div className="certificate-list">
              {[1, 2, 3].map((item) => (
                <div className="certificate-item" key={item}>
                  <div className="certificate-preview">
                    <div className="certificate-mark"><Sparkles size={24} /><span>0{item}</span></div>
                    <span>{t.addCertificateImage}</span>
                  </div>
                  <div className="certificate-info"><strong>{t.placeholderCertificate}</strong><span>{t.certificateIssuer} · {t.certificateDate}</span></div>
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-card contact-card" id="contact">
            <CardHeading number="05" title={t.connect} subtitle={t.connectDesc} />
            <div className="contact-content">
              <div className="contact-methods">
                <a className="contact-method" href="mailto:muoylyna58@gmail.com"><span className="contact-icon"><Mail size={14} /></span><span><small>{t.emailLabel}</small><strong>muoylyna58@gmail.com</strong></span><ArrowUpRight size={12} /></a>
                <a className="contact-method" href="https://github.com/muoylyna" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={14} /></span><span><small>GITHUB</small><strong>github.com/muoylyna</strong></span><ArrowUpRight size={12} /></a>
                <a className="contact-method" href="https://t.me/muoylina111" target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={14} /></span><span><small>TELEGRAM</small><strong>@muoylina111</strong></span><ArrowUpRight size={12} /></a>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <label><span>{t.name}</span><input name="name" required placeholder="L1N4" autoComplete="name" /></label>
                <label><span>{t.email}</span><input name="email" type="email" required placeholder={t.emailPlaceholder} autoComplete="email" /></label>
                <label><span>{t.message}</span><textarea name="message" rows={2} required placeholder={t.messagePlaceholder} /></label>
                <button className="send-button" type="submit">{t.send}<Send size={12} /></button>
                {formMessage && <p className="form-message" role="status">{formMessage}</p>}
              </form>
            </div>
          </section>
        </div>

        <footer className="page-footer"><span>© {new Date().getFullYear()} L1N4 — {t.footer}</span><span>{t.madeWithIntention} <span className="footer-heart">✳</span></span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>{t.backToTop} ↑</a></footer>
      </main>

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={17} /></button>
            <span className="modal-kicker">{t.projectDetailsLabel} / {activeProject.id}</span>
            <ProjectVisual project={activeProject} language={language} />
            {activeProjectCategory && <span className="project-category">{activeProjectCategory}</span>}
            <h2 id="modal-title">{activeProjectTitle}</h2>
            <p>{activeProjectDescription}</p>
            {activeProjectTechnologies.length > 0 && (
              <div className="project-modal-stack">
                <span>{t.builtWith}</span>
                <ul className="project-technologies">
                  {activeProjectTechnologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            )}
            {(activeProjectRepository || activeProjectDemo) && (
              <div className="project-modal-actions">
                {activeProjectRepository && (
                  <a href={activeProjectRepository} target="_blank" rel="noopener noreferrer"><Github size={15} />{t.github}<ArrowUpRight size={13} /></a>
                )}
                {activeProjectDemo && (
                  <a href={activeProjectDemo} target="_blank" rel="noopener noreferrer">{t.liveDemo}<ArrowUpRight size={13} /></a>
                )}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

function CardHeading({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="card-heading">
      <div className="card-title-wrap"><span className="card-number">{number}</span><h2>{title}</h2></div>
      {subtitle && <p>{subtitle}</p>}
      <span className="card-heading-mark"><i /><i /><i /></span>
    </div>
  )
}

export default App
