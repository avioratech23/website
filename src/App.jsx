import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check, Code2,
  Cpu, Layers3, Menu, MoveUpRight, Play, ShieldCheck, Smartphone,
  Sparkles, X, Zap, Workflow, Globe2, Palette, TestTube2, Boxes
} from 'lucide-react'

const services = [
  { icon: Code2, number: '01', title: 'Product engineering', text: 'From first sketch to production-ready platform, we turn complex ideas into intuitive digital products.', tags: ['Web apps', 'SaaS platforms', 'API development'] },
  { icon: Smartphone, number: '02', title: 'Mobile experiences', text: 'Native-feeling iOS and Android apps designed around the people who use them every day.', tags: ['iOS', 'Android', 'Cross-platform'] },
  { icon: Workflow, number: '03', title: 'Cloud & backend', text: 'Resilient foundations, clean integrations and scalable systems that keep your business moving.', tags: ['Node.js', 'Python', 'Cloud & DevOps'] },
  { icon: TestTube2, number: '04', title: 'Quality engineering', text: 'Confidence at every release with thoughtful test strategy, automation and hands-on QA.', tags: ['Manual QA', 'Automation', 'API testing'] },
  { icon: Palette, number: '05', title: 'Product design', text: 'Clear, considered interfaces that make sophisticated workflows feel refreshingly simple.', tags: ['UX research', 'UI design', 'Prototyping'] },
  { icon: Boxes, number: '06', title: 'Team augmentation', text: 'Add experienced engineering and QA capability to your team, with a focus on delivery.', tags: ['Dedicated teams', 'Agile delivery', 'Consulting'] },
]

const capabilities = ['React & Next.js', 'Node.js & Python', 'Swift & SwiftUI', 'Kotlin & Android', 'Automation & API testing', 'AWS & cloud services', 'Figma & product design', 'PostgreSQL & MongoDB']

const process = [
  ['01', 'Understand', 'We get close to your goals, users and constraints before choosing a direction.'],
  ['02', 'Shape', 'We map the experience, architecture and delivery plan into a shared blueprint.'],
  ['03', 'Build', 'Small, focused iterations keep progress visible and feedback flowing.'],
  ['04', 'Improve', 'We test, learn and refine so the product is ready for what comes next.'],
]

function Logo({ light = false }) {
  return <a className={`logo ${light ? 'logo-light' : ''}`} href="#home" aria-label="AvioraTech home">
    <span className="logo-mark"><Asterisk size={23} strokeWidth={2.7} /></span>
    <span>aviora<span className="logo-accent">tech</span></span>
  </a>
}

function SectionEyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const closeMenu = () => setMenuOpen(false)
  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nProject details:\n${form.message}`)
    window.location.href = `mailto:hello@avioratech.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return <div className="site-shell" id="home">
    <div className="announcement"><span className="announcement-dot" /> Independent thinking. Thoughtful engineering. <a href="#contact">Let's build something meaningful <ArrowUpRight size={13} /></a></div>
    <header className="nav-wrap">
      <nav className="nav container">
        <Logo />
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="mobile-contact" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15} /></a>
        </div>
        <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>
    </header>

    <main>
      <section className="hero container">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="hero-kicker"><Sparkles size={14} /> DIGITAL PRODUCTS · SOFTWARE · QUALITY</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 }}>Build what<br />moves you <span>forward.</span></motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>We partner with ambitious teams to design, engineer and improve digital experiences that make a difference.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .42 }}>
            <a className="button button-primary" href="#contact">Tell us what you're building <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#services">Explore our capabilities <ArrowDownRight size={17} /></a>
          </motion.div>
          <div className="hero-note"><span className="note-line" /> A thoughtful technology partner from idea to impact</div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }}>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
          <div className="art-core"><div className="core-glow" /><Asterisk size={112} strokeWidth={1.2} /></div>
          <div className="floating-card card-top"><span className="mini-icon"><Zap size={15} /></span><div><b>Ideas into impact</b><small>Designed to deliver</small></div><span className="card-check"><Check size={13} /></span></div>
          <div className="floating-card card-bottom"><span className="mini-bars"><i /><i /><i /><i /></span><div><b>Built with purpose</b><small>Quality in every detail</small></div></div>
          <div className="art-caption">MAKE IT<br /><span>MATTER.</span></div>
          <div className="art-index">AV / 001</div>
        </motion.div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-track"><i /></div><span>01 — 05</span></div>
      </section>

      <section className="intro-band">
        <div className="container intro-inner">
          <p>Technology should create momentum.<br /><span>We make the hard things feel possible.</span></p>
          <div className="intro-aside">A focused team. Clear communication.<br />Craft that holds up beyond launch.</div>
        </div>
      </section>

      <section className="section services-section container" id="services">
        <div className="section-heading">
          <div><SectionEyebrow>WHAT WE DO</SectionEyebrow><h2>Good ideas deserve<br /> <span>great execution.</span></h2></div>
          <p>One connected team across strategy, design, development and quality — bringing the right skills together to solve the right problem.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return <motion.article className="service-card" key={service.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .06 }}>
              <div className="service-top"><span>{service.number} / 06</span><Icon size={22} strokeWidth={1.5} /></div>
              <h3>{service.title}</h3><p>{service.text}</p>
              <div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="service-arrow"><ArrowUpRight size={19} /></div>
            </motion.article>
          })}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="container work-inner">
          <div className="work-copy"><SectionEyebrow>PRODUCT MINDSET</SectionEyebrow><h2>We don't just<br />ship features.<br /><span>We solve for<br />the bigger picture.</span></h2><p>Every product has a reason to exist. We keep that reason in focus — balancing user needs, business outcomes and the details that make software dependable.</p><a className="button button-outline" href="#contact">Let's talk about your idea <ArrowUpRight size={16} /></a></div>
          <div className="work-visual">
            <div className="visual-grid" />
            <div className="product-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>PRODUCT / EXPERIENCE</span><span>↗</span></div>
              <div className="window-content"><div className="window-label">A BETTER WAY TO WORK</div><div className="window-title">Make room<br />for <em>better.</em></div><div className="window-line" /><div className="window-footer"><span>Thoughtful by design.</span><span className="window-circle"><ArrowUpRight size={17} /></span></div></div>
            </div>
            <div className="visual-stamp"><span>IDEA</span><Asterisk size={26} /><span>REALITY</span></div>
            <div className="visual-note"><span className="note-dot" /> FROM FIRST PRINCIPLES TO FINISHED PRODUCT</div>
          </div>
        </div>
      </section>

      <section className="section capability-section container">
        <div className="capability-head"><div><SectionEyebrow>OUR TOOLKIT</SectionEyebrow><h2>Right tools.<br /><span>Real outcomes.</span></h2></div><p>Technology choices should serve the product, not the other way around. We bring practical experience across modern platforms and proven engineering practices.</p></div>
        <div className="capability-list">{capabilities.map((item, i) => <div className="capability-item" key={item}><span>0{i + 1}</span><b>{item}</b><ArrowUpRight size={16} /></div>)}</div>
      </section>

      <section className="approach-section" id="approach">
        <div className="container">
          <div className="approach-heading"><SectionEyebrow>HOW WE WORK</SectionEyebrow><h2>Clarity at every step.<br /><span>Care in every detail.</span></h2><p>Good delivery isn't an accident. It's a habit built through collaboration, transparency and a healthy respect for the craft.</p></div>
          <div className="process-grid">{process.map(([num, title, text]) => <article className="process-card" key={num}><div className="process-number">{num}<span><ArrowUpRight size={17} /></span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-symbol"><div className="about-ring ring-a" /><div className="about-ring ring-b" /><div className="about-center"><Asterisk size={72} strokeWidth={1.3} /></div><span className="about-orbit-label">PEOPLE × PURPOSE × PROGRESS</span></div>
        <div className="about-copy"><SectionEyebrow>THE AVIORATECH WAY</SectionEyebrow><h2>Small enough<br />to <span>care deeply.</span><br />Skilled enough<br />to deliver.</h2><p>AvioraTech is a technology services and product engineering company built around a simple belief: great work happens when good people stay curious, communicate clearly and take ownership.</p><div className="about-values"><div><ShieldCheck size={18} /><span>Quality is built in</span></div><div><Globe2 size={18} /><span>Think beyond launch</span></div><div><Cpu size={18} /><span>Stay curious</span></div></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div className="contact-copy"><SectionEyebrow>HAVE A CHALLENGE?</SectionEyebrow><h2>Let's make<br />something <span>matter.</span></h2><p>Tell us where you want to go. We'll bring thoughtful questions, practical ideas and the engineering to help you get there.</p><a className="contact-email" href="mailto:hello@avioratech.com">hello@avioratech.com <ArrowUpRight size={17} /></a></div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading"><span>START A CONVERSATION</span><span>01 — 03</span></div>
            <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="How should we address you?" /></label>
            <label>Work email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
            <label>What are you looking to build?<textarea required rows="3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="A little context about your project..." /></label>
            <button className="button button-primary form-submit" type="submit">{sent ? 'Email draft opened' : 'Send project enquiry'} <ArrowUpRight size={17} /></button>
            <small className="form-note">{sent ? 'Your email app should open with the enquiry details.' : 'This opens your email app with your message ready to send.'}</small>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main"><div><Logo light /><p>Thoughtful technology.<br />Built to move you forward.</p></div><div className="footer-links"><div><span>EXPLORE</span><a href="#services">What we do</a><a href="#work">Our work</a><a href="#approach">Our approach</a></div><div><span>CONNECT</span><a href="mailto:hello@avioratech.com">Email us <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/company/aviora-tech/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="https://avioratech.com/evensteven/" target="_blank" rel="noreferrer">EvenSteven <ArrowUpRight size={13} /></a></div></div></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} AvioraTech. All rights reserved.</span><span>MADE WITH INTENTION <Asterisk size={14} /></span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  </div>
}

export default App
