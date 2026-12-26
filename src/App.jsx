
import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Download, Mail,
  Github, Linkedin, Sparkles, Globe, WandSparkles, Heart,
  BookOpen, Workflow, GraduationCap
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Website & Blog Management',
    type: 'WEBSITE OPERATIONS',
    description:
      'Managed content-focused websites and blogs, handling website updates, content organization, publishing, page management and routine maintenance. I also worked on research and content presentation to keep information accessible and organized.',
    tags: ['WordPress', 'Content Management', 'Publishing', 'Website Maintenance'],
    icon: Globe,
    tone: 'atlas',
    details: [
      'Website content updates and organization',
      'Blog publishing and content formatting',
      'Website maintenance and troubleshooting',
      'Online research and information organization'
    ]
  },
  {
    number: '02',
    title: 'Novel Reading Platform',
    type: 'DIGITAL CONTENT PLATFORM',
    description:
      'Created and manage a webnovel reading platform inspired by my love of Asian fiction. I use it as a personal reading space while managing novels, chapters, website content and the overall reading experience.',
    tags: ['WordPress', 'Website Management', 'Content Organization', 'Publishing'],
    icon: BookOpen,
    tone: 'orchid',
    details: [
      'Managing novels and chapter organization',
      'Maintaining website content and structure',
      'Organizing reading content for easy navigation',
      'Managing publishing workflows and website updates'
    ]
  },
  {
    number: '03',
    title: 'AI Translation & Automation',
    type: 'PRIVATE AI PROJECT',
    description:
      'Developed an AI-assisted workflow to automate repetitive tasks involved in processing Chinese webnovel chapters, translating content, maintaining terminology consistency and organizing publishing workflows.',
    tags: ['Python', 'AI APIs', 'Workflow Automation', 'Flask', 'WordPress API'],
    icon: Workflow,
    tone: 'pipeline',
    details: [
      'Automated collection and processing of novel chapters',
      'AI-assisted translation of Chinese-language content',
      'Glossary and terminology management for consistency',
      'Translation job tracking and workflow management',
      'Automated publishing through the WordPress API',
      'Custom software to reduce repetitive manual tasks'
    ],
    
    images: [
      {
        src: `${import.meta.env.BASE_URL}images/translation-workflow-1.png`,
        loading: 'lazy',
        decoding: 'async',
        caption: 'AI translation workflow'
      },
      {
        src: `${import.meta.env.BASE_URL}images/translation-workflow-2.png`,
        loading: 'lazy',
        decoding: 'async',
        caption: 'Automation dashboard'
      }
    ]

  }
]

const skills = [
  ['WordPress', 'Website management'],
  ['Shopify', 'Store management'],
  ['ChatGPT', 'AI-assisted workflows'],
  ['Python', 'Basic scripting'],
  ['HTML & CSS', 'Web customization'],
  ['Git & GitHub', 'Version control'],
  ['Google Workspace', 'Productivity'],
  ['Notion & Trello', 'Task organization'],
  ['Microsoft Office', 'Documents & spreadsheets'],
  ['Online Research', 'Information gathering']
]

function SectionTitle({ eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <Sparkles size={14} /> {eyebrow}
      </span>
      <h2>{title} <span>{accent}</span></h2>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [lightboxImage, setLightboxImage] = useState(null)

  const nav = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Contact', '#contact']
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-flower">✿</span> Chinenye Precious
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <span className="eyebrow">
              <Sparkles size={14} /> HELLO, I'M PRECIOUS
            </span>

            <h1>
              Ideas, tools &<br />
              <span>possibilities.</span>
            </h1>

            <h3>
              Tech-savvy Virtual Assistant <i>&</i> Digital Creator
            </h3>

            <p>
              I support digital work, manage websites and explore ways
              to use technology to make everyday tasks simpler. I enjoy
              turning curious ideas into useful projects.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
               href={`${import.meta.env.BASE_URL}Chinenye-Precious-CV.pdf`}
                download
              >
                <Download size={16} /> Download CV
              </a>

              <a className="button button-outline" href="#projects">
                Explore my projects <ArrowRight size={16} />
              </a>
            </div>

            <div className="social-links">
              <a href="https://linkedin.com/in/chinenye-precious-okoli-7a97613a5" aria-label="LinkedIn">
                <Linkedin />
              </a>
              <a href="https://github.com/Chivivian" aria-label="GitHub">
                <Github />
              </a>
              <a href="mailto:okolichinenyeprecious@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-orbit" />
            <img
              src={`${import.meta.env.BASE_URL}images/cherry-blossom-hero.png`}
              fetchPriority='high'
              decoding='async'
              alt="Cherry blossom inspired anime illustration"
            />
            <div className="art-caption">
              <span>✿</span> DREAM · BUILD · INNOVATE
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="about section-wrap" id="about">
          <div className="about-art">
            <div className="about-art-ring">
              <span>✿</span>
              <span>✧</span>
              <span>❀</span>
            </div>
            <div className="about-note">
              <Heart size={15} /> Curious by nature. Always learning.
            </div>
          </div>

          <div className="about-copy">
            <SectionTitle
              eyebrow="A LITTLE ABOUT ME"
              title="Curiosity meets"
              accent="creativity."
            />

            <p>
              I'm a Computer Science graduate and a virtual assistant
              with experience supporting remote work and online projects.
              I enjoy the intersection of technology, creativity and
              practical problem-solving.
            </p>

            <p>
              From maintaining WordPress websites to experimenting
              with AI-assisted workflows, I like finding thoughtful
              ways to make digital work more organized and efficient.
            </p>

            <div className="about-points">
              <span><i>✦</i> Remote-work minded</span>
              <span><i>✦</i> Curious about AI & automation</span>
              <span><i>✦</i> Detail-oriented problem solver</span>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section-wrap" id="projects">
          <SectionTitle
            eyebrow="SELECTED WORK & PROJECTS"
            title="Things I've"
            accent="managed & built."
          />

          <p className="section-intro">
            A selection of digital projects involving website management,
            content operations and AI-powered automation. Some project
            details are intentionally kept private.
          </p>

          <div className="project-grid">
            {projects.map((project) => {
              const Icon = project.icon

              return (
                <article
                  className={`project-card ${project.tone}`}
                  key={project.title}
                >
                  <div className="project-top">
                    <span className="project-number">
                      {project.number}
                    </span>
                    <span className="project-type">
                      {project.type}
                    </span>
                  </div>

                  <div className="project-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <button
                    className="project-link"
                    onClick={() => setSelectedProject(project)}
                  >
                    Project overview <ArrowUpRight size={16} />
                  </button>
                </article>
              )
            })}
          </div>

          <p className="confidentiality-note">
            Selected project links, internal systems and operational
            details are withheld to protect private project environments.
          </p>
        </section>

        {/* SKILLS */}
        <section className="skills section-wrap" id="skills">
          <SectionTitle
            eyebrow="MY DIGITAL TOOLKIT"
            title="Skills &"
            accent="tools."
          />

          <p className="section-intro">
            A mix of administrative, creative and technical skills
            I use to get things done.
          </p>

          <div className="skills-grid">
            {skills.map(([name, detail], i) => (
              <div className="skill-card" key={name}>
                <span className="skill-index">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <strong>{name}</strong>
                  <small>{detail}</small>
                </div>
                <span className="skill-spark">✧</span>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="journey section-wrap" id="experience">
          <div className="journey-column">
            <SectionTitle
              eyebrow="MY EXPERIENCE"
              title="Where I've"
              accent="contributed."
            />

            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-dot" />
                <small>REMOTE · NOV 2022 – DEC 2025</small>
                <h3>Virtual Assistant</h3>
                <p>
                  Supported daily inbox management, scheduling, online
                  research, customer communication, website updates
                  and task tracking.
                </p>
                <div className="tag-list">
                  <span>Admin Support</span>
                  <span>Research</span>
                  <span>Website Updates</span>
                </div>
              </div>

              <div className="timeline-item">
                <span className="timeline-dot" />
                <small>PERSONAL & INDEPENDENT PROJECTS</small>
                <h3>Digital Projects</h3>
                <p>
                  Built and maintained personal web projects, explored
                  AI-assisted processes and developed practical
                  digital workflows.
                </p>
                <div className="tag-list">
                  <span>WordPress</span>
                  <span>AI Tools</span>
                  <span>Automation</span>
                </div>
              </div>
            </div>
          </div>

          <div className="journey-column education-column">
            <SectionTitle
              eyebrow="MY EDUCATION"
              title="Learning is"
              accent="ongoing."
            />

            <div className="education-card">
              <div className="education-icon">
                <GraduationCap />
              </div>
              <small>COMPUTER SCIENCE</small>
              <h3>B.Sc. in Computer Science</h3>
              <p>National Open University of Nigeria</p>
              <span>Academic background</span>
            </div>

            <div className="education-note">
              <WandSparkles size={17} />
              Currently learning Mandarin and continuously exploring
              new technology.
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-wrap" id="contact">
          <div className="contact-panel">
            <span className="eyebrow">
              <Sparkles size={14} /> HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's make something<br />
              <span>meaningful together.</span>
            </h2>

            <p>
              I'm open to remote opportunities, interesting collaborations
              and projects where I can learn, contribute and grow.
            </p>

            <a
              className="button button-primary"
              href="mailto:okolichinenyeprecious@gmail.com"
            >
              <Mail size={16} /> Say hello
            </a>

            <div className="contact-email">
              okolichinenyeprecious@gmail.com
            </div>
          </div>
        </section>

        {/* PROJECT DETAILS POPUP */}
        {selectedProject && (
          <div
            className="project-modal"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal-content"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={25} />
              </button>

              <span className="eyebrow">
                {selectedProject.type}
              </span>

              <h2>{selectedProject.title}</h2>

              <p className="modal-description">
                {selectedProject.description}
              </p>

              <h3 className="modal-subheading">
                What I worked on
              </h3>

              <ul className="project-detail-list">
                {selectedProject.details.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 className="modal-subheading">
                Tools & technologies
              </h3>

              <div className="tag-list">
                {selectedProject.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {selectedProject.images && (
                <div className="modal-gallery">
                  <h3 className="modal-subheading">
                    Project screenshots
                  </h3>

                  <p>
                    A visual preview of the AI-assisted translation
                    and automation system.
                  </p>

                  <div className="modal-gallery-grid">
                    {selectedProject.images.map(image => (
                      <div className="modal-gallery-item" key={image.src}>
                        <button
                          className="gallery-image-button"
                          onClick={() => setLightboxImage(image)}
                        >
                          <img
                            src={image.src}
                            alt={image.caption}
                          />
                          <span>Click to view full screen</span>
                        </button>

                        <small>{image.caption}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <p className="confidentiality-note">
                Private project. Public links and sensitive operational
                information are intentionally not displayed.
              </p>
            </div>
          </div>
        )}

        {/* FULL-SCREEN IMAGE VIEWER */}
        {lightboxImage && (
          <div
            className="image-lightbox"
            onClick={() => setLightboxImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image viewer"
            >
              <X size={30} />
            </button>

            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              onClick={e => e.stopPropagation()}
            />

            <span className="lightbox-caption">
              {lightboxImage.caption}
            </span>
          </div>
        )}
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-flower">✿</span> Chinenye Precious
        </a>

        <span>Dream <i>•</i> Build <i>•</i> Innovate</span>

        <small>
          © {new Date().getFullYear()} Chinenye Precious.
          Made with curiosity and a little pink magic.
        </small>
      </footer>
    </div>
  )
}

export default App
