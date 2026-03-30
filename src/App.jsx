import { projectPayloads } from './data/projects.js';

const capabilityGroups = [
  {
    title: 'AI Systems',
    description:
      'Conversational design, workflow automation, retrieval patterns, and analytics loops that improve the product after launch.',
  },
  {
    title: 'Cloud Delivery',
    description:
      'Google Cloud, API integrations, event-driven tooling, and operational pipelines that stay maintainable under real usage.',
  },
  {
    title: 'Interface Design',
    description:
      'Responsive React interfaces with clear hierarchy, fast interaction paths, and visuals that feel modern without getting in the way.',
  },
];

const experienceItems = [
  {
    role: 'Software Engineer',
    company: 'Revature',
    period: 'March 2024 - Present',
    summary:
      'Contracted to Brightspeed to support conversational AI and customer support tooling.',
    points: [
      'Built and tuned Dialogflow CX workflows for support journeys.',
      'Analyzed chat and voice interactions to uncover friction and refine flows.',
      'Translated operational findings into clear product and support recommendations.',
    ],
  },
  {
    role: 'Front-End Developer',
    company: 'Generation 28 LLC',
    period: 'August 2020 - Present',
    summary:
      'Designed and shipped responsive web experiences focused on usability and maintainability.',
    points: [
      'Created reusable interface patterns for faster delivery across projects.',
      'Improved visual consistency and front-end performance on production sites.',
      'Balanced brand presentation with straightforward user journeys.',
    ],
  },
];

const metrics = [
  { value: '2+', label: 'AI deployments supported' },
  { value: '50K+', label: 'customer interactions analyzed' },
  { value: '24/7', label: 'assistant availability mindset' },
  { value: '3x', label: 'core strengths across AI, cloud, and front-end' },
];

const quickLinks = [
  { label: 'Email', href: 'mailto:elliott@example.com' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="shell">
      <div className="background-grid" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">EA</span>
          <span className="brand-copy">
            <strong>Elliott Aiken</strong>
            <span>Software Engineer</span>
          </span>
        </a>

        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="page" id="home">
        <section className="hero panel">
          <div className="hero-copy">
            <p className="kicker">Future-ready portfolio</p>
            <h1>
              Building AI products and polished interfaces that feel advanced, clear,
              and production-minded.
            </h1>
            <p className="hero-text">
              I design digital experiences that blend conversational AI, cloud tooling,
              and front-end execution into products people can actually use without
              friction.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore Work
              </a>
              <a className="button secondary" href="#contact">
                Start a Conversation
              </a>
            </div>

            <div className="signal-row">
              <span>Conversational AI</span>
              <span>Google Cloud</span>
              <span>React Interfaces</span>
              <span>Analytics Workflows</span>
            </div>
          </div>

          <div className="hero-panel">
            <div className="hero-orb" aria-hidden="true" />

            <div className="hero-card status-card">
              <p className="card-label">Current Focus</p>
              <h3>AI systems that reduce effort</h3>
              <p>
                Designing support flows, insight loops, and front-end touchpoints that
                feel modern without becoming hard to navigate.
              </p>
            </div>

            <div className="hero-card mini-stats">
              <p className="card-label">Operating Modes</p>
              <ul>
                <li>Designing user journeys</li>
                <li>Shipping cloud-backed features</li>
                <li>Turning support data into product action</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="metrics">
          {metrics.map((item) => (
            <article className="metric-card panel" key={item.label}>
              <p>{item.value}</p>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="about-layout" id="about">
          <div className="panel intro-panel">
            <SectionHeading
              eyebrow="Profile"
              title="Professional, futuristic, and straightforward by design."
              description="This portfolio is structured to be easy to scan: strong first impression, clear proof of work, and direct paths to contact."
            />
            <p className="body-copy">
              My background spans conversational AI, cloud delivery, and front-end
              engineering. I focus on shipping systems that look sharp, stay usable,
              and support real operational goals rather than demo-only ideas.
            </p>
          </div>

          <div className="capability-grid">
            {capabilityGroups.map((group) => (
              <article className="panel capability-card" key={group.title}>
                <p className="card-label">Capability</p>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel" id="projects">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects shaped around measurable outcomes."
            description="The structure below makes room for real portfolio pieces while still presenting the type of work you do today."
          />

          <div className="project-grid">
            {projectPayloads.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-header">
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-summary">{project.problem}</p>
                <p className="project-approach">{project.approach}</p>

                <div className="tech-row">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <p className="project-impact">{project.impact}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-layout" id="experience">
          <div className="panel">
            <SectionHeading
              eyebrow="Experience"
              title="Work rooted in product clarity and implementation discipline."
              description="A mix of AI workflow design and front-end execution gives the portfolio both technical depth and visual polish."
            />
          </div>

          <div className="timeline">
            {experienceItems.map((item) => (
              <article className="panel timeline-card" key={`${item.company}-${item.role}`}>
                <div className="timeline-top">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-layout panel" id="contact">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Make the next step obvious."
              description="The portfolio ends with direct actions instead of a dead-end form. Swap these links with your real contact details when ready."
            />
          </div>

          <div className="contact-card">
            <p className="card-label">Direct Paths</p>
            <div className="contact-links">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  <span>{link.label}</span>
                  <strong>{link.href.replace('mailto:', '')}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
