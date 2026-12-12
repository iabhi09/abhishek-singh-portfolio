import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ShieldCheck, ScanSearch, BrainCircuit, Workflow, FileSearch, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .6, ease: [0.22, 1, 0.36, 1] as const } } }
const skills = [
  'Enhanced Due Diligence','Customer Due Diligence','Fraud Investigations','PEP & Sanctions Screening','Adverse Media','Transaction Monitoring','Risk Assessment','Source of Funds / Wealth','Case Narratives','Quality Control','AML Typologies','Regulatory Research','Prompt Engineering','RAG','Python','Streamlit','Policy Intelligence','Process Automation','SQL','Power BI','Data Visualization','Process Improvement',
  'Analytical Thinking','Attention to Detail','Problem Solving','Clear Communication','Peer Mentoring','Team Collaboration','Ownership & Accountability','Adaptability','Time Management','Decision Making','Learning Agility','Stakeholder Support','Critical Thinking','Prioritisation','Initiative','Resilience','Curiosity','Process Improvement','Documentation','Integrity & Discretion'
]
const pillars = [
  { n:'01', title:'AML & Financial Crime', label:'UNDERSTAND RISK', desc:'CDD, EDD, fraud investigations, PEP and sanctions screening, adverse media, transaction monitoring and risk assessment.', tags:['KYC / CDD','EDD','Fraud','Sanctions','Risk intelligence'] },
  { n:'02', title:'Data & Process Intelligence', label:'TURN DATA INTO ACTION', desc:'Use data to uncover patterns, communicate insights visually and improve how work gets done.', tags:['SQL','Python','Power BI','Data visualization','Analytics','Process improvement','Quality intelligence'] },
  { n:'03', title:'AI & Innovation', label:'BUILD USEFUL TOOLS', desc:'Explore practical AI for compliance through retrieval-augmented generation, prompt engineering and workflow automation.', tags:['GenAI','RAG','Prompt engineering','Streamlit','Automation'] },
  { n:'04', title:'Business & Product Thinking', label:'SOLVE THE RIGHT PROBLEM', desc:'Connect operational experience with customer needs, product thinking, efficiency and measurable business outcomes.', tags:['Problem framing','Product thinking','Operational efficiency','Stakeholder perspective'] },
  { n:'05', title:'The Person Behind It', label:'HOW I WORK', desc:'Curiosity, ownership and a collaborative mindset shape how I investigate, learn, support teams and turn ideas into action.', tags:['Analytical thinking','Peer mentoring','Communication','Ownership','Adaptability'] },
]
const projects = [
  { n:'01', title:'FinCrime IQ', tag:'POLICY & INVESTIGATION INTELLIGENCE', desc:'An independent, public-source AML/KYC analyst-support prototype exploring policy retrieval, explainable investigation checks and safe synthetic scenarios. Not an official bank product.', stack:['Python','Streamlit','Policy retrieval','Unit testing'], stat:'468', label:'curated passages at a project milestone', page:'/abhishek-singh-portfolio/insights/fincrime-iq/', href:'https://github.com/iabhi09/fincrime-iq-hdfc-prototype', icon:BrainCircuit },
  { n:'02', title:'AML Quality Intelligence', tag:'QUALITY ANALYTICS & AUTOMATION', desc:'A concept for turning quality reviews into actionable intelligence: recurring error themes, analyst-level insights, process trends and operational reporting.', stack:['AML Quality','Analytics','Workflow design'], stat:'01', label:'concept-stage initiative', page:'/abhishek-singh-portfolio/insights/aml-quality-intelligence/', href:'', icon:ScanSearch },
  { n:'03', title:'AML Quality Feedback Automation', tag:'GOOGLE APPS SCRIPT · WORKFLOW', desc:'A proposed Google Forms and Apps Script workflow to consolidate QA feedback by account, notify relevant stakeholders and reduce manual follow-up.', stack:['Apps Script','Google Forms','Email automation'], stat:'01', label:'consolidated notification per account', page:'/abhishek-singh-portfolio/insights/aml-quality-feedback-automation/', href:'', icon:Workflow },
  { n:'04', title:'MamaNestLe', tag:'DIGITAL PRODUCT · HEALTHCARE', desc:'A digital-first postpartum recovery initiative focused on trusted guidance, maternal wellbeing and a thoughtful service experience for new mothers.', stack:['Product thinking','Digital experience','Community'], stat:'01', label:'early-stage venture', page:'/abhishek-singh-portfolio/insights/mamanestle/', href:'https://github.com/iabhi09/MamaNestLe-Website', icon:FileSearch },
]
const roles = [
  { date:'MAR 2025 — PRESENT', role:'Associate Analyst', org:'AML RightSource', type:'FINANCIAL CRIME · EDD · FRAUD FILING', desc:'Work on a fintech-focused financial crime programme. Started in CDD/EDD, reviewing higher-risk customer profiles, business activity, ownership and risk indicators; transitioned to the Fraud Filing team in August 2026.', bullets:['Review business nature, ownership, source of funds / wealth and account purpose.','Assess adverse media, PEP, sanctions and potential fraud indicators.','Support analysts on process questions, escalations, QC expectations and SOP interpretation while managing individual targets.'] },
  { date:'JUL 2024 — OCT 2024', role:'Process Associate', org:'Genpact', type:'CDD · TRUST & SAFETY OPERATIONS', desc:'Early professional experience across customer due diligence and trust-and-safety/content moderation workflows.', bullets:['Built foundations in process execution, policy interpretation and documentation.','Worked in structured, quality-led operational environments.'] },
]
const metrics = [{v:'2+',l:'years in financial crime operations'},{v:'10+',l:'analysts supported'},{v:'2,200+',l:'high-risk profiles reviewed'}]
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{ once:true, amount:.14 }}>{children}</motion.div>
}
function Heading({ n, label, children }: { n:string; label:string; children:React.ReactNode }) {
  return <div className="section-head"><div className="section-index"><span>{n}</span><i />{label}</div><h2>{children}</h2></div>
}

function PillarsSlider() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (paused || hovered || prefersReducedMotion) return
    const timer = window.setInterval(() => setActive(current => (current + 1) % pillars.length), 7800)
    return () => window.clearInterval(timer)
  }, [paused, hovered, prefersReducedMotion])

  const previous = () => setActive(current => (current - 1 + pillars.length) % pillars.length)
  const next = () => setActive(current => (current + 1) % pillars.length)
  const slide = pillars[active]

  return <div className="pillars-slider" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setHovered(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHovered(false) }} aria-roledescription="carousel" aria-label="Five dimensions of my professional perspective">
    <div className="pillars-slider-stage">
      <AnimatePresence mode="wait" initial={false}>
        <motion.article key={slide.n} className="pillar-slide"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: prefersReducedMotion ? .18 : .8, ease: [0.22, 1, 0.36, 1] }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.12}
          onDragEnd={(_, info) => { if (info.offset.x < -65) next(); else if (info.offset.x > 65) previous() }}
          role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${pillars.length}: ${slide.title}`}>
          <div className="pillar-top"><span>{slide.n}</span><span>{slide.label}</span></div>
          <h3>{slide.title}</h3>
          <p>{slide.desc}</p>
          <div className="pillar-tags">{slide.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </motion.article>
      </AnimatePresence>
    </div>
    <div className="pillars-slider-controls">
      <div className="pillars-slider-count"><span>{String(active + 1).padStart(2, '0')}</span><i /><span>{String(pillars.length).padStart(2, '0')}</span></div>
      <div className="pillars-slider-dots" role="group" aria-label="Choose a slide">{pillars.map((item, index) => <button key={item.n} type="button" className={index === active ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show slide ${index + 1}: ${item.title}`} aria-current={index === active ? 'true' : undefined} />)}</div>
      <div className="pillars-slider-actions">
        <button type="button" onClick={previous} aria-label="Previous slide"><ChevronLeft size={17}/></button>
        <button type="button" onClick={next} aria-label="Next slide"><ChevronRight size={17}/></button>
        <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume automatic slides' : 'Pause automatic slides'} title={paused ? 'Play' : 'Pause'}>{paused ? <Play size={14}/> : <Pause size={14}/>}</button>
      </div>
    </div>
    <p className="pillars-slider-hint">AUTO-ROTATES SLOWLY · SWIPE OR USE THE ARROWS</p>
  </div>
}

function SkillGlobe() {
  const nodes = skills.map((skill, i) => {
    const phi = Math.acos(1 - 2 * (i + 0.5) / skills.length)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    const x = Math.cos(theta) * Math.sin(phi)
    const y = Math.sin(theta) * Math.sin(phi)
    const z = Math.cos(phi)
    const depth = (z + 1) / 2
    // Turn each label outward from the sphere so its reverse face disappears behind the globe.
    const faceY = Math.atan2(x, z) * 180 / Math.PI
    const faceX = -Math.asin(Math.max(-1, Math.min(1, y))) * 180 / Math.PI
    return { skill, x, y, z, faceX, faceY, opacity: .72 + depth * .28, scale: .72 + depth * .22 }
  })
  return <div className="globe-wrap" aria-label="Rotating 360-degree globe displaying Abhishek's technical, financial crime and behavioural skills">
    <div className="globe-halo" />
    <div className="globe-orbit orbit-a" /><div className="globe-orbit orbit-b" />
    <div className="globe-rotator">
      <div className="globe-sphere">
        <span className="globe-equator" /><span className="globe-longitude longitude-a" /><span className="globe-longitude longitude-b" />
        <span className="globe-latitude latitude-a" /><span className="globe-latitude latitude-b" />
        <span className="globe-core" />
      </div>
      {nodes.map((node, i) => <span key={node.skill} className={`globe-skill ${i % 4 === 0 ? 'globe-skill-bright' : ''}`} style={{
        transform: `translate3d(${node.x * 190}px, ${node.y * 190}px, ${node.z * 190}px) rotateY(${node.faceY}deg) rotateX(${node.faceX}deg) translate(-50%, -50%) scale(${node.scale})`,
        opacity: node.opacity
      }}>{node.skill}</span>)}
    </div>
    <div className="globe-caption"><span className="globe-caption-dot" /> AML <i /> RISK <i /> TECHNOLOGY</div>
    <div className="globe-float float-one">INVESTIGATIONS</div><div className="globe-float float-two">POLICY INTELLIGENCE</div>
  </div>
}


function WelcomeIntro() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    try {
      if (sessionStorage.getItem('as-welcome-seen') === '1') {
        setVisible(false)
        return
      }
      sessionStorage.setItem('as-welcome-seen', '1')
    } catch {
      // Keep the intro functional when session storage is unavailable.
    }
    const timer = window.setTimeout(() => setVisible(false), 6350)
    return () => window.clearTimeout(timer)
  }, [])
  if (!visible) return null
  return <div className="welcome-screen" role="status" aria-label="Welcome">
    <div className="welcome-content">
      <div className="welcome-greetings" aria-hidden="true">
        <span className="welcome-word word-one">Hello</span>
        <span className="welcome-word word-two">नमस्ते</span>
        <span className="welcome-word word-three">নমস্কার</span>
        <span className="welcome-word word-four">प्रणाम</span>
      </div>
      <p className="welcome-line">Welcome to my <span className="welcome-accent">professional</span> world.</p>
    </div>
  </div>
}


function InnovationLab() {
  const [activeSignal, setActiveSignal] = useState(0)
  const signals = [
    { label:'Activity shift', cue:'A business account that usually shows steady, predictable activity begins showing a sharp and sustained change.', why:'A change in activity can be meaningful when it is inconsistent with the customer’s known business profile. A change alone is not proof of wrongdoing.', checks:['Compare the pattern with the account’s historical activity.','Revisit the stated business model and expected account use.','Look for a plausible, documented explanation before drawing conclusions.'] },
    { label:'New counterparties', cue:'The account begins interacting with several counterparties that were not part of its earlier pattern.', why:'New relationships may change the risk context. The important question is whether the counterparties and payment purpose make sense for the stated business.', checks:['Understand the purpose and commercial context of the relationships.','Review available counterparty and transaction information.','Record what is known, what is missing and what needs clarification.'] },
    { label:'Profile mismatch', cue:'The observed activity appears difficult to reconcile with the business description or expected account purpose.', why:'A mismatch is a prompt to verify context, not a conclusion. Reliable analysis separates verified facts from assumptions and unresolved questions.', checks:['Re-check the customer profile and supporting information.','Identify the specific facts that do not align.','Escalate or seek clarification only through the appropriate review process.'] }
  ]
  const selected = signals[activeSignal]
  return <div className="lab-layout">
    <div className="lab-case">
      <div className="lab-case-meta"><span>SIMULATION 001</span><span>FICTIONAL TRAINING SCENARIO</span></div>
      <h3>When the activity no longer matches the story.</h3>
      <p className="lab-case-intro">Imagine reviewing a fictional business account. Something has changed. Explore each signal to see how an investigator can move from an observation to a structured next check.</p>
      <div className="lab-signal-tabs" role="group" aria-label="Choose a fictional risk signal">
        {signals.map((signal,index)=><button key={signal.label} type="button" className={activeSignal===index?'active':''} onClick={()=>setActiveSignal(index)} aria-pressed={activeSignal===index}>{String(index+1).padStart(2,'0')} <span>{signal.label}</span></button>)}
      </div>
      <div className="lab-signal-detail" aria-live="polite">
        <span className="lab-detail-label">OBSERVATION</span><p className="lab-cue">{selected.cue}</p>
        <span className="lab-detail-label">WHY IT MATTERS</span><p>{selected.why}</p>
        <span className="lab-detail-label">PRACTICAL NEXT CHECKS</span><ul>{selected.checks.map(check=><li key={check}>{check}</li>)}</ul>
      </div>
    </div>
    <aside className="lab-automation">
      <span className="lab-detail-label">THE INNOVATION QUESTION</span>
      <h3>Where can AI help — and where must people stay in control?</h3>
      <div className="lab-flow">
        <div><span>01</span><p><strong>Organise</strong><small>Bring relevant information into one review view.</small></p></div>
        <div><span>02</span><p><strong>Surface</strong><small>Highlight changes, missing context and useful sources.</small></p></div>
        <div><span>03</span><p><strong>Verify</strong><small>Keep evidence and source context visible to the analyst.</small></p></div>
        <div><span>04</span><p><strong>Decide</strong><small>Leave judgement, conclusions and escalation with the human reviewer.</small></p></div>
      </div>
      <p className="lab-automation-note">Automation can support attention and consistency. It should not invent evidence or make unsupported compliance decisions.</p>
    </aside>
  </div>
}

export default function App() {
  const [open,setOpen] = useState(false)
  const {scrollYProgress} = useScroll()
  const scaleX = useSpring(scrollYProgress,{stiffness:100,damping:30,restDelta:.001})
  const nav = [['Perspective','#pillars'],['Why me','#why'],['Work','#work'],['Innovation Lab','#lab'],['Experience','#experience'],['About','#about'],['Contact','#contact']]
  return <>
    <WelcomeIntro />
    <motion.div className="scroll-progress" style={{scaleX}} />
    <header className="topbar">
      <a className="brand" href="#top" onClick={()=>setOpen(false)}><span className="brand-mark">AS</span><span>Abhishek Singh<small>AML · DATA · AI · BUSINESS</small></span></a>
      <nav aria-label="Main navigation" className={open?'nav nav-open':'nav'}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
      <div className="header-actions"><a className="resume-link" href="#contact">Let’s connect <ArrowUpRight size={14}/></a></div>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </header>
    <main id="top">
      <section className="hero page-wrap">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={{hidden:{},show:{transition:{staggerChildren:.1}}}}>
            <motion.div variants={fade} className="availability"><span className="pulse"/> OPEN TO AML · DATA · AI · BUSINESS OPPORTUNITIES</motion.div>
            <motion.p variants={fade} className="hero-kicker">AML · DATA · AI · BUSINESS</motion.p>
            <motion.h1 variants={fade}>Abhishek Singh<span className="hero-period">.</span></motion.h1>
            <motion.p variants={fade} className="hero-role">Financial Crime Professional <span>·</span> Data & AI Explorer <span>·</span> Business-minded Builder</motion.p>
            <motion.p variants={fade} className="hero-desc hero-desc-large">I connect <em>AML expertise, data analysis, AI and business thinking</em> to understand risk, turn information into insight, improve processes and build practical solutions. And I bring curiosity, ownership and a people-first mindset to everything I do.</motion.p>
            <motion.div variants={fade} className="hero-actions"><a className="button button-light" href="#work">Explore my work <ArrowDownRight size={16}/></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15}/></a></motion.div>
          </motion.div>
          <div className="hero-meta"><span>BASED IN INDIA</span><span>01 / 05</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.2}}>
          <SkillGlobe />
        </motion.div>
      </section>
      <section id="pillars" className="section pillars-section page-wrap">
        <Heading n="01" label="THE WAY I THINK & WORK">Five dimensions.<br/><span className="muted">One connected perspective.</span></Heading>
        <p className="pillars-intro">I don't see AML, data, AI and business as separate lanes. The value is in connecting them — with the right mindset behind the work.</p>
        <PillarsSlider />
      </section>
      <section id="why" className="section page-wrap">
        <Heading n="02" label="WHY WORK WITH ME">Curiosity meets<br/><span className="muted">operational discipline.</span></Heading>
        <div className="why-grid">
          <Reveal className="why-card"><div className="card-top"><span>01</span><ShieldCheck/></div><h3>Financial crime fundamentals</h3><p>Hands-on exposure to Risk Assessment, Enhanced Due Diligence (EDD), Customer Due Diligence (CDD), Fraud Investigations & Filing, Sanctions Screening, PEP Screening, Adverse Media Reviews, and Terms of Service (ToS) investigations.</p><div className="card-metric"><strong>EDD / CDD</strong><span>CORE EXPERIENCE</span></div></Reveal>
          <Reveal className="why-card"><div className="card-top"><span>02</span><ScanSearch/></div><h3>Evidence-led investigations</h3><p>Structured case analysis that separates known facts, risk indicators, alternative explanations, missing information and next checks.</p><div className="card-metric"><strong>2,200+</strong><span>HIGH-RISK PROFILES REVIEWED</span></div></Reveal>
          <Reveal className="why-card"><div className="card-top"><span>03</span><BrainCircuit/></div><h3>Applied AI for compliance</h3><p>Building independent prototypes that make policy information easier to explore, explain and validate — with clear limitations and human oversight.</p><div className="card-metric"><strong>468</strong><span>PROJECT PASSAGES AT MILESTONE</span></div></Reveal>
        </div>
        <div className="metric-strip">{metrics.map(m=><div className="metric" key={m.l}><strong>{m.v}</strong><span>{m.l}</span></div>)}</div>
        <p className="fine-print">Figures reflect personal experience or stated project milestones, not independently audited business outcomes.</p>
      </section>
      <section id="work" className="section work-section"><div className="page-wrap">
        <Heading n="03" label="SELECTED WORK">Ideas made<br/><span className="muted">practical.</span></Heading>
        <div className="work-intro"><p>Projects at the intersection of financial crime, workflow design and responsible AI. Built to explore real operational problems — not just to fill a portfolio.</p><a className="text-link" href="https://github.com/iabhi09" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15}/></a></div>
        <div className="project-list">{projects.map(p=><Reveal key={p.n} className="project-row"><div className="project-number">{p.n}</div><div className="project-main"><span className="project-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div>{p.page && <a className="project-link" href={p.page}>Read project note <ArrowUpRight size={14}/></a>}{p.href && <a className="project-link" href={p.href} target="_blank" rel="noreferrer">Explore project repository <ArrowUpRight size={14}/></a>}</div><div className="project-aside"><p.icon size={27}/><strong>{p.stat}</strong><span>{p.label}</span></div><ArrowUpRight className="project-arrow" size={20}/></Reveal>)}</div>
      </div></section>
      <section id="experience" className="section page-wrap">
        <Heading n="04" label="CAREER">Grounded in operations.<br/><span className="muted">Growing through building.</span></Heading>
        <div className="career-layout"><div className="career-summary"><span className="eyebrow">THE JOURNEY SO FAR</span><p>My work has moved from structured operations into higher-risk financial crime reviews, fraud-focused work and peer support — alongside a growing interest in building useful compliance technology.</p><div className="career-note"><span className="note-dot"/> CURRENTLY WORKING IN FINANCIAL CRIME OPERATIONS</div></div><div className="timeline">{roles.map((r,i)=><Reveal key={r.org} className="timeline-item"><div className="timeline-marker"><span>{i+1}</span></div><div className="timeline-content"><span className="timeline-date">{r.date}</span><h3>{r.role}</h3><h4>{r.org}</h4><span className="timeline-type">{r.type}</span><p>{r.desc}</p><ul>{r.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></Reveal>)}</div></div>
      </section>
      <section id="about" className="section about-section"><div className="page-wrap">
        <Heading n="05" label="KNOW ABOUT ME">A risk mindset.<br/><span className="muted">A builder's curiosity.</span></Heading>
        <div className="about-grid"><div className="about-copy"><p className="about-lead">I’m a financial crime professional with a technologist’s curiosity and a business-oriented approach to solving problems.</p><p>My day-to-day experience has taught me how important context, evidence, clear documentation and consistent decision-making are in risk operations. Alongside investigations, I use data analysis and visualisation to make patterns easier to understand, explore how AI and retrieval systems can make compliance work more explainable, and look for process improvements that create practical value.</p><p>I hold a B.Tech in Computer Science and bring that technical foundation into the way I approach investigations, process improvement and product ideas.</p><a className="text-link" href="https://github.com/iabhi09" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={15}/></a></div>
          <div className="education about-education"><span>EDUCATION</span><strong>B.Tech — Computer Science</strong><small>2024 · CGPA 8.35 / 10</small></div></div>
        <div className="skills-marquee" aria-label="Capabilities and toolkit: continuously scrolling skills">
          <div className="skills-marquee-heading"><span>CAPABILITIES & TOOLKIT</span><span>40+ SKILLS</span></div>
          <div className="skills-marquee-window">
            <div className="skills-marquee-track">
              {[...skills.filter((_,i)=>i%2===0),...skills.filter((_,i)=>i%2===0)].map((s,i)=><span className={i%(Math.ceil(skills.length/2))<6?'marquee-skill marquee-skill-primary':i%(Math.ceil(skills.length/2))>=10?'marquee-skill marquee-skill-behavioural':'marquee-skill'} key={i}>{s}</span>)}
            </div>
            <div className="skills-marquee-track skills-marquee-track-reverse">
              {[...skills.filter((_,i)=>i%2===1),...skills.filter((_,i)=>i%2===1)].map((s,i)=><span className={i%(Math.floor(skills.length/2))<5?'marquee-skill marquee-skill-primary':i%(Math.floor(skills.length/2))>=10?'marquee-skill marquee-skill-behavioural':'marquee-skill'} key={i}>{s}</span>)}
            </div>
          </div>
          <p className="skills-marquee-note">A continuous snapshot of the capabilities I bring to investigations, analysis, innovation and collaboration.</p>
        </div>
      </div></section>
      <section id="lab" className="section lab-section page-wrap">
        <Heading n="06" label="INTERACTIVE THINKING">A case to explore.<br/><span className="muted">A process to rethink.</span></Heading>
        <p className="lab-intro">A small, fictional financial crime scenario showing how I approach observations, evidence, investigation checks and responsible automation. Explore the signals and see how the thinking changes.</p>
        <InnovationLab />
        <p className="lab-disclaimer">Educational demonstration only. All details are fictional and synthetic; this is not a real case, a compliance decision or a substitute for an organisation’s policies and procedures.</p>
      </section>
      <section id="contact" className="section contact-section page-wrap">
        <Heading n="07" label="GET IN TOUCH">Let's make risk<br/><span className="muted">work smarter.</span></Heading>
        <div className="contact-grid"><div><p className="contact-copy">Open to conversations across AML / KYC, financial crime, data analytics and visualisation, process improvement, applied AI and business-focused problem solving.</p><a className="contact-email" href="mailto:s.abhishek0901@gmail.com">s.abhishek0901@gmail.com <ArrowUpRight size={19}/></a><span className="email-note">For professional conversations, collaborations and opportunities.</span></div><div className="contact-links"><a href="https://www.linkedin.com/in/abhishek-singh-50366b258/" target="_blank" rel="noreferrer"><span><Linkedin size={17}/> LinkedIn</span><ArrowUpRight size={16}/></a><a href="https://github.com/iabhi09" target="_blank" rel="noreferrer"><span><Github size={17}/> GitHub</span><ArrowUpRight size={16}/></a><a href="mailto:s.abhishek0901@gmail.com"><span><Mail size={17}/> Email</span><ArrowUpRight size={16}/></a></div></div>
        <div className="footer"><a className="brand" href="#top"><span className="brand-mark">AS</span><span>ABHISHEK SINGH<small>AML · DATA · AI · BUSINESS</small></span></a><span>© 2026 · REACT · TYPESCRIPT · FRAMER MOTION</span><a href="#top">BACK TO TOP ↑</a></div>
      </section>
    </main>
  </>
}
