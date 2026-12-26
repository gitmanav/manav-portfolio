import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin,
  Menu, X, Code2, BrainCircuit, Database, GraduationCap, BriefcaseBusiness,
  Award, ExternalLink, Terminal, Cpu, ChevronRight
} from 'lucide-react';
import './style.css';

const skills = [
  { title: 'Programming', icon: Code2, items: ['C', 'C++', 'Python', 'JavaScript (ES6+)', 'SQL', 'HTML5', 'CSS3'] },
  { title: 'Frameworks & Libraries', icon: BrainCircuit, items: ['React.js', 'Node.js', 'Flask', 'TensorFlow', 'Keras', 'Scikit-Learn', 'Pandas', 'NumPy'] },
  { title: 'Databases & Cloud', icon: Database, items: ['SQL', 'MongoDB', 'Firebase', 'Oracle Cloud Infrastructure', 'Generative AI'] },
  { title: 'Core Computer Science', icon: Terminal, items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks', 'Linux (Ubuntu)', 'Windows'] },
  { title: 'Software Engineering & ML', icon: Cpu, items: ['REST API Design', 'Debugging', 'Git & GitHub', 'Route Optimization', 'CNN', 'Logistic Regression', 'Decision Trees'] }
];

const projects = [
  {
    number: '01', name: 'Plant Disease Classification', type: 'MACHINE LEARNING',
    description: 'A computer vision solution for automated plant disease detection, combining a CNN-based model with traditional machine learning approaches.',
    impact: '95.2%', impactLabel: 'model accuracy',
    stack: ['Python', 'CNN', 'Logistic Regression', 'Decision Trees'],
    icon: '🌱'
  },
  {
    number: '02', name: 'AI-based Food Waste Prediction & Redistribution System', type: 'FULL-STACK · MACHINE LEARNING',
    description: 'A predictive framework that forecasts surplus food, then helps connect donors with nearby shelters through route optimization and a live dashboard.',
    impact: '35%', impactLabel: 'potential food waste reduction',
    stack: ['Python', 'Scikit-Learn', 'Flask', 'React.js', 'Route Optimization'],
    icon: '♻️'
  }
];

const achievements = [
  ['95th percentile', 'GATE 2026 · Computer Science and Information Technology'],
  ['OCI Certified', 'Oracle Certified Generative AI Professional · Sep 2025'],
  ['2nd Runner-Up', 'National Level Lakshagriha Hackathon 2.0'],
  ['Global Rank 3574', 'TCS CodeVita Season 11'],
  ['NPTEL', 'Database Management Systems · Sep 2024']
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']];
  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M</span><span>MANAV<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="mailto:manavaggarwal800@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"></span> OPEN TO OPPORTUNITIES <span className="eyebrow-line"></span> DEHRADUN, INDIA</div>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>Manav<br/><span>Aggarwal<span className="accent">.</span></span></h1>
          <h2>Computer Science Engineer <span className="muted">&</span><br className="desktop-break"/> Software Developer</h2>
          <p className="hero-intro">I build practical software experiences at the intersection of full-stack development, machine learning, and problem solving.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16}/></a>
            <a className="button button-quiet" href="mailto:manavaggarwal800@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
          </div>
          <div className="social-row">
            <a href="https://github.com/gitmanav" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={12}/></a>
            <a href="https://linkedin.com/in/manav-aggarwal" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={12}/></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="hero-card">
            <div className="card-top"><span>PROFILE / 001</span><span className="card-live">● AVAILABLE</span></div>
            <div className="monogram">M<span>.</span>A</div>
            <div className="card-rule"></div>
            <div className="card-meta"><span>FOCUS</span><strong>Software · AI · ML</strong></div>
            <div className="card-meta"><span>EDUCATION</span><strong>M.E. Computer Science</strong></div>
            <div className="card-meta"><span>BASE</span><strong>Dehradun, Uttarakhand</strong></div>
            <div className="card-bottom"><span>BUILDING WITH PURPOSE</span><Code2 size={19}/></div>
          </div>
          <div className="float-tag tag-top"><span className="tag-icon"><BrainCircuit size={16}/></span> Machine Learning</div>
          <div className="float-tag tag-bottom"><span className="tag-icon"><Code2 size={16}/></span> Full-stack Development</div>
          <span className="visual-index">01 / 05</span>
        </div>
        <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section" id="about">
        <div className="section-label"><span>01</span> ABOUT ME</div>
        <div className="about-grid">
          <h2 className="section-heading">Curious by nature.<br/><span className="gradient-text">Engineer by choice.</span></h2>
          <div className="about-copy">
            <p className="lead">I'm a Computer Science postgraduate student at Thapar Institute of Engineering & Technology, with a foundation in software development and applied machine learning.</p>
            <p>From building full-stack application workflows to developing predictive models, I enjoy turning complex problems into useful, well-structured solutions. I value clean implementation, continuous learning, and technology that creates measurable impact.</p>
            <div className="education-list">
              <div className="education-item"><div className="edu-icon"><GraduationCap size={19}/></div><div><strong>M.E. · Computer Science & Engineering</strong><span>Thapar Institute of Engineering & Technology · Patiala</span><small>Aug 2026 — Present</small></div></div>
              <div className="education-item"><div className="edu-icon"><GraduationCap size={19}/></div><div><strong>B.Tech · Computer Science & Engineering</strong><span>Dev Bhoomi Uttarakhand University · Dehradun</span><small>CGPA 8.86 / 10 · Aug 2022 — Jun 2026</small></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="experience section-wrap section" id="experience">
        <div className="section-label"><span>02</span> EXPERIENCE</div>
        <div className="experience-card">
          <div className="experience-head">
            <div><div className="role-type"><BriefcaseBusiness size={14}/> PROFESSIONAL EXPERIENCE</div><h2>Software Engineer Intern</h2><h3>Shnoor International LLC <span>· Remote</span></h3></div>
            <div className="date-pill">JAN 2026 — MAR 2026</div>
          </div>
          <p className="experience-summary">Contributed to a full-stack Learning Management System, building scalable workflows and real-time features for students and administrators.</p>
          <div className="work-points">
            <div><span>01</span><p>Developed and tested a full-stack LMS using <b>React.js, Node.js, and Firebase</b>.</p></div>
            <div><span>02</span><p>Built RESTful backend APIs to support core platform operations and dynamic data handling.</p></div>
            <div><span>03</span><p>Integrated Firebase for database management and real-time data synchronization across modules.</p></div>
            <div><span>04</span><p>Built a real-time student–admin chat module and an admin-controlled group management system to organize students by college, domain, and custom parameters.</p></div>
          </div>
          <div className="stack-line"><span>TECHNOLOGIES</span>{['React.js','Node.js','Firebase','REST APIs'].map(x=><em key={x}>{x}</em>)}</div>
        </div>
      </section>

      <section className="projects section-wrap section" id="projects">
        <div className="section-label"><span>03</span> SELECTED WORK</div>
        <div className="section-title-row"><h2 className="section-heading">Projects that solve<br/><span className="gradient-text">real problems.</span></h2><p>A selection of applied development and machine learning work.</p></div>
        <div className="project-grid">{projects.map(p=><article className="project-card" key={p.number}>
          <div className="project-top"><span>PROJECT / {p.number}</span><span className="project-emoji">{p.icon}</span></div>
          <div className="project-type">{p.type}</div><h3>{p.name}</h3><p className="project-description">{p.description}</p>
          <div className="impact"><strong>{p.impact}</strong><span>{p.impactLabel}</span></div>
          <div className="project-stack">{p.stack.map(s=><em key={s}>{s}</em>)}</div>
        </article>)}</div>
      </section>

      <section className="skills section-wrap section" id="skills">
        <div className="section-label"><span>04</span> TOOLKIT</div>
        <div className="section-title-row"><h2 className="section-heading">Tools of the<br/><span className="gradient-text">trade.</span></h2><p>A growing toolkit across software engineering, computer science, and machine learning.</p></div>
        <div className="skills-grid">{skills.map((s,i)=>{const Icon=s.icon;return <div className="skill-card" key={s.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-number">0{i+1}</span></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(x=><span key={x}>{x}</span>)}</div></div>})}</div>
      </section>

      <section className="recognition section-wrap section">
        <div className="section-label"><span>05</span> RECOGNITION</div>
        <div className="recognition-grid"><h2 className="section-heading">Milestones &<br/><span className="gradient-text">certifications.</span></h2>
          <div className="achievement-list">{achievements.map(([a,b],i)=><div className="achievement" key={a}><div className="award-icon"><Award size={18}/></div><div><strong>{a}</strong><span>{b}</span></div><ChevronRight size={16} className="award-arrow"/></div>)}</div>
        </div>
      </section>

      <section className="contact section-wrap section" id="contact">
        <div className="contact-panel">
          <div className="section-label"><span>06</span> WHAT'S NEXT?</div>
          <h2>Have a problem<br/>worth <span className="gradient-text">solving?</span></h2>
          <p>I'm always interested in meaningful projects, collaborations, and opportunities to learn and build.</p>
          <a className="button button-primary" href="mailto:manavaggarwal800@gmail.com">Start a conversation <ArrowUpRight size={17}/></a>
          <div className="contact-details">
            <a href="mailto:manavaggarwal800@gmail.com"><Mail size={16}/> manavaggarwal800@gmail.com</a>
            <a href="tel:+918171649138"><Phone size={16}/> +91 81716 49138</a>
            <span><MapPin size={16}/> Dehradun, Uttarakhand, India</span>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">M</span><span>MANAV<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Manav Aggarwal</span><div><a href="https://github.com/gitmanav" target="_blank" rel="noreferrer"><Github size={17}/></a><a href="https://linkedin.com/in/manav-aggarwal" target="_blank" rel="noreferrer"><Linkedin size={17}/></a></div></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
