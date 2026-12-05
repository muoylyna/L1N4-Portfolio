import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Download,
  Github,
  Globe2,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  Monitor,
  Send,
  Sparkles,
  Target,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Language = 'en' | 'km';

type Project = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  variant: 'dashboard' | 'download' | 'payment' | 'bot';
};

type JourneyItem = {
  year: string;
  type: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const projects: Project[] = [
  {
    number: '01',
    title: 'L1N4 Personal Portfolio',
    description: 'A focused digital home for thoughtful work, experiments, and the ideas behind them.',
    tags: ['React', 'TypeScript', 'CSS'],
    variant: 'dashboard',
  },
  {
    number: '02',
    title: 'FB Video Downloader',
    description: 'A utility concept exploring clear flows, quick feedback, and a distraction-free interface.',
    tags: ['JavaScript', 'REST API', 'Node.js'],
    variant: 'download',
  },
  {
    number: '03',
    title: 'Payment Management System',
    description: 'A structured management interface concept designed around clarity and everyday operations.',
    tags: ['React', 'SQL', 'Express.js'],
    variant: 'payment',
  },
  {
    number: '04',
    title: 'Tool Bot',
    description: 'An automation-focused idea for making useful tools easier to discover and use.',
    tags: ['Node.js', 'APIs', 'Automation'],
    variant: 'bot',
  },
];

const skills: { category: string; icon: LucideIcon; items: string[] }[] = [
  { category: 'Frontend', icon: Monitor, items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React'] },
  { category: 'Backend', icon: Terminal, items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Database', icon: Database, items: ['MySQL', 'MongoDB', 'SQL'] },
  { category: 'Tools', icon: Layers3, items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
];

const journey: JourneyItem[] = [
  {
    year: 'NOW',
    type: 'Personal development',
    title: 'Learning by building',
    description: 'Growing through practical projects, focused study, and a habit of turning questions into working prototypes.',
    icon: Sparkles,
  },
  {
    year: '02',
    type: 'Academic projects',
    title: 'From ideas to interfaces',
    description: 'Exploring how thoughtful structure, useful interactions, and visual craft can make software feel intuitive.',
    icon: Code2,
  },
  {
    year: '03',
    type: 'Practical experience',
    title: 'Building a strong foundation',
    description: 'Developing confidence across the stack while staying curious, honest about the learning curve, and open to feedback.',
    icon: BriefcaseBusiness,
  },
];

const copy = {
  en: {
    nav: navLinks.map((link) => link.label),
    eyebrow: 'Independent developer / 2026',
    headline: 'Engineering digital experiences for the modern world.',
    intro: "I'm L1N4, a Full Stack Developer passionate about building modern web applications, solving problems, and creating meaningful digital experiences.",
    talk: "Let's talk",
    resume: 'Download resume',
    scroll: 'Scroll to explore',
    selected: 'Selected work',
    selectedTitle: 'A small archive of things I am building.',
    selectedBody: 'Every project is a chance to make something clearer, faster, and more human.',
    aboutLabel: '01 / The person behind the screen',
    aboutTitle: 'Curious by nature. Intentional by craft.',
    aboutBody: "I'm L1N4, an aspiring Full Stack Developer interested in building modern digital experiences. I enjoy learning new technologies, developing web applications, and improving my programming skills through practical projects.",
    aboutBodyTwo: 'I believe in continuous learning, clean code, creative problem-solving, and building technology that provides real value.',
    profile: 'Personal profile',
    profileText: 'A curious builder with a growing full stack toolkit and a sharp eye for detail.',
    philosophy: 'Development philosophy',
    philosophyText: 'Make the complex feel simple. Keep learning. Ship with care.',
    interests: 'Technical interests',
    interestsText: 'Interfaces, APIs, databases, automation, and the space between design and engineering.',
    education: 'Education',
    educationText: 'Currently focused on practical learning through projects and continuous study.',
    skillsLabel: '02 / Working toolkit',
    skillsTitle: 'Tools for turning ideas into useful things.',
    skillsBody: 'A growing, editable toolkit across the interface, server, data, and design layers.',
    solutionsLabel: '03 / Why partner with me',
    solutionsTitle: 'The way I like to work.',
    journeyLabel: '04 / Professional journey & growth',
    journeyTitle: 'Progress over posturing.',
    journeyBody: 'This is an honest snapshot of a developer in motion — learning, making, and getting better one useful release at a time.',
    contactLabel: '05 / Start a conversation',
    contactTitle: 'Have a good problem?',
    contactBody: 'I am open to thoughtful collaborations, practical challenges, and conversations about building for the web.',
    sendEmail: 'Send email',
    github: 'Visit GitHub',
    telegram: 'Contact on Telegram',
    footer: 'Building digital experiences.',
    availability: 'Open to meaningful conversations',
  },
  km: {
    nav: ['គម្រោង', 'ដំណោះស្រាយ', 'អំពីខ្ញុំ', 'បទពិសោធន៍', 'ទំនាក់ទំនង'],
    eyebrow: 'អ្នកអភិវឌ្ឍន៍ឯករាជ្យ / ២០២៦',
    headline: 'បង្កើតបទពិសោធន៍ឌីជីថលសម្រាប់ពិភពទំនើប។',
    intro: 'ខ្ញុំជា L1N4 អ្នកអភិវឌ្ឍន៍ Full Stack ដែលស្រឡាញ់ការបង្កើតកម្មវិធីទំនើប ដោះស្រាយបញ្ហា និងបង្កើតបទពិសោធន៍ឌីជីថលដែលមានអត្ថន័យ។',
    talk: 'មកនិយាយគ្នា',
    resume: 'ទាញយកប្រវត្តិរូប',
    scroll: 'រុករកបន្ថែម',
    selected: 'ស្នាដៃដែលបានជ្រើសរើស',
    selectedTitle: 'បណ្ណសារតូចមួយនៃអ្វីដែលខ្ញុំកំពុងបង្កើត។',
    selectedBody: 'គម្រោងនីមួយៗគឺជាឱកាសធ្វើឱ្យអ្វីមួយច្បាស់លាស់ លឿន និងមានភាពជាមនុស្សជាងមុន។',
    aboutLabel: '០១ / មនុស្សនៅពីក្រោយអេក្រង់',
    aboutTitle: 'ចង់ដឹងតាមធម្មជាតិ។ មានចេតនាក្នុងស្នាដៃ។',
    aboutBody: 'ខ្ញុំជា L1N4 អ្នកអភិវឌ្ឍន៍ Full Stack ដែលកំពុងរៀន និងចាប់អារម្មណ៍លើការបង្កើតបទពិសោធន៍ឌីជីថលទំនើប។ ខ្ញុំចូលចិត្តរៀនបច្ចេកវិទ្យាថ្មី បង្កើតកម្មវិធី និងអភិវឌ្ឍជំនាញតាមរយៈគម្រោងជាក់ស្តែង។',
    aboutBodyTwo: 'ខ្ញុំជឿលើការរៀនជាបន្តបន្ទាប់ កូដស្អាត ការដោះស្រាយបញ្ហាបែបច្នៃប្រឌិត និងបច្ចេកវិទ្យាដែលផ្តល់តម្លៃពិតប្រាកដ។',
    profile: 'ប្រវត្តិផ្ទាល់ខ្លួន',
    profileText: 'អ្នកបង្កើតដែលចង់ដឹង និងកំពុងពង្រីកជំនាញ Full Stack ដោយយកចិត្តទុកដាក់លើព័ត៌មានលម្អិត។',
    philosophy: 'ទស្សនវិជ្ជាអភិវឌ្ឍន៍',
    philosophyText: 'ធ្វើឱ្យអ្វីដែលស្មុគស្មាញមានភាពងាយស្រួល។ បន្តរៀន។ បង្កើតដោយយកចិត្តទុកដាក់។',
    interests: 'ចំណាប់អារម្មណ៍បច្ចេកទេស',
    interestsText: 'ចំណុចប្រទាក់ APIs មូលដ្ឋានទិន្នន័យ ស្វ័យប្រវត្តិកម្ម និងចន្លោះរវាងការរចនា និងវិស្វកម្ម។',
    education: 'ការអប់រំ',
    educationText: 'ផ្តោតលើការរៀនជាក់ស្តែងតាមរយៈគម្រោង និងការសិក្សាជាបន្តបន្ទាប់។',
    skillsLabel: '០២ / ឧបករណ៍ការងារ',
    skillsTitle: 'ឧបករណ៍សម្រាប់បម្លែងគំនិតទៅជារបស់មានប្រយោជន៍។',
    skillsBody: 'បណ្តុំជំនាញដែលកំពុងរីកចម្រើននៅក្នុងផ្នែកចំណុចប្រទាក់ ម៉ាស៊ីនមេ ទិន្នន័យ និងការរចនា។',
    solutionsLabel: '០៣ / ហេតុផលសម្រាប់ធ្វើការជាមួយខ្ញុំ',
    solutionsTitle: 'របៀបដែលខ្ញុំចូលចិត្តធ្វើការ។',
    journeyLabel: '០៤ / ដំណើរអាជីព និងការរីកចម្រើន',
    journeyTitle: 'ការរីកចម្រើនសំខាន់ជាងការបង្ហាញ។',
    journeyBody: 'នេះជារូបភាពដ៏ស្មោះត្រង់របស់អ្នកអភិវឌ្ឍន៍ម្នាក់ដែលកំពុងដំណើរ — រៀន បង្កើត និងកែលម្អម្តងមួយការចេញផ្សាយ។',
    contactLabel: '០៥ / ចាប់ផ្តើមការសន្ទនា',
    contactTitle: 'មានបញ្ហាល្អមួយទេ?',
    contactBody: 'ខ្ញុំបើកចំហសម្រាប់ការសហការដែលមានគំនិត បញ្ហាជាក់ស្តែង និងការសន្ទនាអំពីការបង្កើតសម្រាប់វេប។',
    sendEmail: 'ផ្ញើអ៊ីមែល',
    github: 'ចូលមើល GitHub',
    telegram: 'ទាក់ទងតាម Telegram',
    footer: 'បង្កើតបទពិសោធន៍ឌីជីថល។',
    availability: 'បើកចំហសម្រាប់ការសន្ទនាដែលមានអត្ថន័យ',
  },
} as const;

const partnerCards = [
  { title: 'Performance first mindset', text: 'Fast, focused experiences that respect people’s time.', icon: Zap },
  { title: 'Continuous learning', text: 'Curiosity is part of the process, not a line on a résumé.', icon: BookOpen },
  { title: 'Problem-solving approach', text: 'Break the fog into smaller questions, then make progress visible.', icon: Target },
  { title: 'Clean code philosophy', text: 'Clarity, structure, and names that help the next person.', icon: Code2 },
  { title: 'User-centered development', text: 'Useful software starts with noticing what people actually need.', icon: Globe2 },
  { title: 'Business-driven thinking', text: 'Technology should move an idea, workflow, or outcome forward.', icon: BriefcaseBusiness },
];

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, href: string, closeMenu?: () => void) {
  event.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  closeMenu?.();
}

function ProjectArt({ variant }: { variant: Project['variant'] }) {
  if (variant === 'dashboard') {
    return (
      <div className="project-art dashboard-art" aria-label="Dashboard project preview">
        <div className="art-window-bar"><span /><span /><span /><b>l1n4 / systems</b></div>
        <div className="dashboard-grid">
          <div className="dash-sidebar"><strong>l1n4.</strong><i /><i /><i /><i /></div>
          <div className="dash-content"><div className="dash-title">Welcome back, L1N4 <small>Overview / 2026</small></div><div className="dash-stats"><b>24<small>active flows</small></b><b>1,429<small>executions</small></b><b>98.6%<small>success rate</small></b></div><div className="dash-chart"><span /><span /><span /><span /><span /><span /><span /></div></div>
        </div>
      </div>
    );
  }

  if (variant === 'download') {
    return (
      <div className="project-art download-art" aria-label="Downloader project preview">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="download-core"><ArrowDownRight size={28} /><span>Paste link<br /><b>Download with clarity.</b></span></div><div className="art-label">UTILITY / 02</div>
      </div>
    );
  }

  if (variant === 'payment') {
    return (
      <div className="project-art payment-art" aria-label="Payment management project preview">
        <div className="payment-head"><span>PAYMENT / OVERVIEW</span><b>APRIL 2026</b></div><div className="payment-total">$48,290<small>total processed <em>+18.4%</em></small></div><div className="payment-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="payment-foot"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div>
      </div>
    );
  }

  return (
    <div className="project-art bot-art" aria-label="Automation bot project preview">
      <div className="bot-lines"><i /><i /><i /><i /></div><div className="bot-face"><span /><span /><b>+</b></div><div className="bot-caption">TOOL BOT <small>make useful things easier</small></div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'km';
    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [language]);

  return (
    <div className={`site-shell ${language === 'km' ? 'khmer-mode' : ''}`}>
      <div className="grain" aria-hidden="true" />
      <div className="ambient-light ambient-light-one" aria-hidden="true" />
      <div className="ambient-light ambient-light-two" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => scrollToSection(event, '#top')} aria-label="L1N4 home">L1N4<span>.</span></a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link, index) => (
            <a key={link.href} href={link.href} onClick={(event) => scrollToSection(event, link.href, () => setMenuOpen(false))}>
              <span>0{index + 1}</span>{t.nav[index]}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="language-switch" type="button" onClick={() => setLanguage(language === 'en' ? 'km' : 'en')} aria-label={`Switch to ${language === 'en' ? 'Khmer' : 'English'}`}>
            <span className={language === 'en' ? 'active' : ''}>EN</span><i /> <span className={language === 'km' ? 'active' : ''}>ខ្មែរ</span>
          </button>
          <a className="header-contact" href="mailto:muoylyna58@gmail.com"><Mail size={15} /> <span>Get in touch</span></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
            <h1>{t.headline}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:muoylyna58@gmail.com"><span>{t.talk}</span><ArrowUpRight size={18} /></a>
              <a className="button button-ghost" href="/L1N4-Resume.txt" download><Download size={17} /><span>{t.resume}</span></a>
            </div>
            <a className="scroll-cue" href="#projects" onClick={(event) => scrollToSection(event, '#projects')}><span className="scroll-line" />{t.scroll}<ArrowDownRight size={15} /></a>
          </div>
          <div className="hero-visual reveal reveal-delay" aria-label="Portrait of L1N4">
            <div className="portrait-frame"><img src="/image copy.png" alt="Portrait of L1N4 in a black turtleneck with red lighting" /><div className="portrait-wash" /><span className="portrait-label">L1N4 / 01</span></div>
            <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
            <div className="hero-note"><span>Available<br />for good work</span><ArrowUpRight size={18} /></div>
          </div>
          <div className="hero-index">01<span>/</span>05</div>
        </section>

        <section id="projects" className="projects section-pad section-dark">
          <div className="section-heading reveal"><div><p className="section-kicker">{t.selected}</p><h2>{t.selectedTitle}</h2></div><p>{t.selectedBody}</p></div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-${project.variant} reveal ${index % 2 === 1 ? 'reveal-delay' : ''}`} key={project.number}>
                <ProjectArt variant={project.variant} />
                <div className="project-meta"><span className="project-number">{project.number}</span><div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-links"><a className="round-arrow" href="https://github.com/muoylyna" target="_blank" rel="noreferrer" aria-label={`Open GitHub profile for ${project.title}`}><Github size={16} /></a><a className="round-arrow" href="#contact" onClick={(event) => scrollToSection(event, '#contact')} aria-label={`Request a demo of ${project.title}`}><ArrowUpRight size={17} /></a></div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="section-marker reveal"><span>{t.aboutLabel}</span><div /></div>
          <div className="about-layout"><div className="about-title reveal"><h2>{t.aboutTitle}</h2><div className="red-stroke" /></div><div className="about-copy reveal reveal-delay"><p>{t.aboutBody}</p><p>{t.aboutBodyTwo}</p><a className="text-link" href="mailto:muoylyna58@gmail.com">Start a conversation <ArrowUpRight size={16} /></a></div></div>
          <div className="profile-grid">
            {[[t.profile, t.profileText, '01'], [t.philosophy, t.philosophyText, '02'], [t.interests, t.interestsText, '03'], [t.education, t.educationText, '04']].map(([title, text, number]) => <div className="profile-item reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
          </div>
        </section>

        <section id="solutions" className="skills section-pad section-dark">
          <div className="section-marker reveal"><span>{t.skillsLabel}</span><div /></div>
          <div className="section-heading section-heading-stacked reveal"><h2>{t.skillsTitle}</h2><p>{t.skillsBody}</p></div>
          <div className="skills-grid">{skills.map((skill) => { const Icon = skill.icon; return <div className="skill-card reveal" key={skill.category}><div className="skill-card-top"><Icon size={21} /><span>0{skills.indexOf(skill) + 1}</span></div><h3>{skill.category}</h3><ul>{skill.items.map((item) => <li key={item}><Check size={13} />{item}</li>)}</ul></div>; })}</div>
        </section>

        <section className="principles section-pad">
          <div className="section-marker reveal"><span>{t.solutionsLabel}</span><div /></div>
          <div className="principles-layout"><h2 className="reveal">{t.solutionsTitle}</h2><div className="principles-grid">{partnerCards.map((card) => { const Icon = card.icon; return <article className="principle-card reveal" key={card.title}><Icon size={20} /><h3>{card.title}</h3><p>{card.text}</p><span className="principle-arrow"><ArrowUpRight size={16} /></span></article>; })}</div></div>
        </section>

        <section id="experience" className="journey section-pad section-dark">
          <div className="section-marker reveal"><span>{t.journeyLabel}</span><div /></div>
          <div className="journey-layout"><div className="journey-intro reveal"><h2>{t.journeyTitle}</h2><p>{t.journeyBody}</p><div className="journey-stamp"><span>KM</span><small>EN / KH<br />L1N4</small></div></div><div className="timeline">{journey.map((item, index) => { const Icon = item.icon; return <article className="timeline-item reveal" key={item.year}><div className="timeline-index"><span>{item.year}</span><i /></div><div className="timeline-content"><div className="timeline-type"><Icon size={15} />{item.type}</div><h3>{item.title}</h3><p>{item.description}</p></div><span className="timeline-count">0{index + 1}</span></article>; })}</div></div>
        </section>

        <section id="contact" className="contact section-pad">
          <div className="contact-card reveal"><div className="contact-glow" /><div className="contact-content"><p className="section-kicker">{t.contactLabel}</p><h2>{t.contactTitle}</h2><p>{t.contactBody}</p><div className="contact-actions"><a className="button button-primary" href="mailto:muoylyna58@gmail.com"><Send size={16} /><span>{t.sendEmail}</span></a><a className="button button-ghost" href="https://github.com/muoylyna" target="_blank" rel="noreferrer"><Github size={17} /><span>{t.github}</span></a><a className="button button-ghost" href="https://t.me/muoylina111" target="_blank" rel="noreferrer"><MessageCircle size={17} /><span>{t.telegram}</span></a></div></div><div className="contact-side"><span>LET'S<br />MAKE<br /><b>IT REAL.</b></span><ArrowUpRight size={26} /></div></div>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#top" onClick={(event) => scrollToSection(event, '#top')}>L1N4<span>.</span></a><p>{t.footer}</p><div className="footer-right"><span className="availability"><i />{t.availability}</span><span>© 2026 L1N4</span></div></footer>
    </div>
  );
}

export default App;
