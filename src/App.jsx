import { useMemo, useState } from 'react';
import {
  blogPosts,
  experience,
  highlights,
  profile,
  projects,
  skillGroups,
} from './data.js';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

function App() {
  const [activePostSlug, setActivePostSlug] = useState(blogPosts[0].slug);

  const activePost = useMemo(
    () => blogPosts.find((post) => post.slug === activePostSlug) ?? blogPosts[0],
    [activePostSlug],
  );

  return (
    <>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Adam Wall home">
          AW
        </a>
        <nav className="nav-links">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">{profile.location}</p>
            <h1 id="hero-title">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-copy">{profile.summary}</p>
            <div className="hero-actions" aria-label="Primary actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Contact
              </a>
              <a className="button button-secondary" href="#blog">
                Read Notes
              </a>
            </div>
          </div>
          <dl className="hero-stats" aria-label="Career highlights">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section intro-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2 id="about-title">Manufacturing software with production-floor patience.</h2>
          </div>
          <div className="intro-grid">
            <p>
              I work at the point where business systems, databases, devices, and people all have
              to agree. My background in mechanical engineering helps me keep software decisions
              grounded in the real process they support.
            </p>
            <p>
              The work I enjoy most is turning messy operational needs into dependable tools:
              clean APIs, reliable data flows, readable interfaces, and supportable systems that
              stay calm when production gets busy.
            </p>
          </div>
        </section>

        <section className="section skills-section" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">Skills</p>
            <h2 id="skills-title">The stack I reach for most often.</h2>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section timeline-section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">Recent roles and impact.</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article className="timeline-item" key={`${job.company}-${job.role}`}>
                <div className="timeline-meta">
                  <p>{job.period}</p>
                  <span>{job.company}</span>
                </div>
                <div className="timeline-body">
                  <h3>{job.role}</h3>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Work</p>
            <h2 id="work-title">Selected project themes.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p>{project.meta}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section blog-section" id="blog" aria-labelledby="blog-title">
          <div className="section-heading">
            <p className="eyebrow">Blog</p>
            <h2 id="blog-title">Notes on software that has to work in the real world.</h2>
          </div>
          <div className="blog-layout">
            <div className="post-list" aria-label="Blog posts">
              {blogPosts.map((post) => (
                <button
                  className={`post-button ${post.slug === activePost.slug ? 'is-active' : ''}`}
                  type="button"
                  onClick={() => setActivePostSlug(post.slug)}
                  key={post.slug}
                >
                  <span>{post.category}</span>
                  <strong>{post.title}</strong>
                  <small>
                    {post.date} / {post.readTime}
                  </small>
                </button>
              ))}
            </div>
            <article className="post-preview" aria-live="polite">
              <p className="eyebrow">{activePost.category}</p>
              <h3>{activePost.title}</h3>
              <p>{activePost.excerpt}</p>
              <p>{activePost.body}</p>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Open to useful conversations.</h2>
            <p>
              Reach out for manufacturing software, MES architecture, React/Django work, or the
              kind of integration problem that needs a careful second set of eyes.
            </p>
          </div>
          <div className="contact-links" aria-label="Contact links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Copyright {new Date().getFullYear()} {profile.name}</span>
        <a href={profile.website}>adamwall.dev</a>
      </footer>
    </>
  );
}

export default App;
