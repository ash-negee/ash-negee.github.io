const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Bootstrap',
  'React.js',
  'TypeScript',
  'Sass / SCSS',
];

const certificates = [
  {
    name: 'Getting Started with Working Remotely',
    issuer: 'Infosys Springboard',
    date: 'Aug 2023',
    url: 'https://drive.google.com/file/d/1T8Gz-EfFRAbxe0V0lIDBGRxxICSw_Jh7/view',
  },
  {
    name: 'Learn Flowcharting. Be a Professional Programmer!',
    issuer: 'Udemy',
    date: 'Oct 2022',
    url: 'https://www.udemy.com/certificate/UC-099aeaa1-6b48-40f8-9540-eebf10634547/',
  },
  {
    name: 'SEO',
    issuer: 'Udemy',
    date: 'Jan 2021',
    url: 'https://www.udemy.com/certificate/UC-8bf6b94d-7ff3-46aa-b5ec-0b57d19ee962/',
  },
  {
    name: 'Master HTML5: From Very Beginner to Pro',
    issuer: 'Udemy',
    date: 'Jan 2021',
    url: 'https://www.udemy.com/certificate/UC-beda6c07-6df3-4875-9f17-26ce448c4eb5/',
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ashu, home">
          <span className="wordmark-name">Ashu</span>
          <span className="wordmark-role">Frontend developer</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="mailto:ashunegincr@gmail.com">
          Let&apos;s talk
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Frontend developer · 2+ years in production</p>
          <h1>
            Interfaces that hold up
            <span>at every width.</span>
          </h1>
          <p className="hero-intro">
            I&apos;m Ashu. I build responsive React interfaces that stay clear,
            useful, and dependable from the first mockup to the final browser.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View selected work
              <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-secondary" href="/Ashu_Resume.pdf" download>
              Download resume
            </a>
          </div>
          <p className="availability">
            <span aria-hidden="true" />
            Open to freelance projects and remote opportunities
          </p>
        </div>

        <div className="portrait-stage">
          <div className="breakpoint-label label-mobile">
            <span>mobile</span>
            390
          </div>
          <div className="breakpoint-label label-tablet">
            <span>tablet</span>
            768
          </div>
          <div className="breakpoint-label label-desktop">
            <span>desktop</span>
            1440
          </div>
          <div className="portrait-frame">
            <img src="/ashu-profile.jpeg" alt="Ashu" />
          </div>
          <div className="portrait-note" aria-hidden="true">
            <span>viewport</span>
            responsive by default
          </div>
        </div>
      </section>

      <div className="skill-rail" aria-label="Core technologies">
        <span>React.js</span>
        <span>TypeScript</span>
        <span>SCSS</span>
        <span>JavaScript</span>
      </div>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <p className="kicker">Selected work</p>
          <h2>Two useful tools, built end to end.</h2>
          <p>
            Independent projects shaped around everyday friction—not portfolio
            filler.
          </p>
        </div>

        <article className="project project-penpace">
          <div className="project-copy">
            <div className="project-meta">
              <span>Aug 2026 — Present</span>
              <span>Browser-only</span>
            </div>
            <h3>PenPace</h3>
            <p>
              A paced dictation tool that reads text aloud in short chunks, so
              you can transcribe, take notes, or write by hand without
              repeatedly looking at the screen.
            </p>
            <ul className="tag-list" aria-label="PenPace technologies">
              <li>React.js</li>
              <li>TypeScript</li>
              <li>SCSS</li>
            </ul>
            <p className="build-note">Independent build · AI-assisted workflow</p>
            <a
              className="project-link"
              href="https://penpace.work/"
              target="_blank"
              rel="noreferrer"
            >
              Open PenPace <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="project-visual penpace-visual" aria-hidden="true">
            <div className="dictation-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <b>PenPace</b>
              </div>
              <div className="dictation-body">
                <span className="text-line line-short" />
                <span className="text-line" />
                <span className="spoken-line">write at your own pace</span>
                <span className="text-line line-mid" />
                <span className="text-line line-short" />
              </div>
              <div className="dictation-controls">
                <span className="control-dot">▶</span>
                <span className="progress"><i /></span>
                <span className="speed">0.8×</span>
              </div>
            </div>
            <span className="visual-caption">No server · your text stays local</span>
          </div>
        </article>

        <article className="project project-bezels">
          <div className="project-copy">
            <div className="project-meta">
              <span>Jun 2026</span>
              <span>Open source</span>
            </div>
            <h3>Device Bezels</h3>
            <p>
              A lightweight React library and live demo for presenting apps,
              screenshots, and videos inside pure-CSS phone and tablet frames—no
              image assets required.
            </p>
            <ul className="tag-list" aria-label="Device Bezels technologies">
              <li>React.js</li>
              <li>TypeScript</li>
              <li>SCSS</li>
            </ul>
            <p className="build-note">Independent build · AI-assisted workflow</p>
            <div className="project-links">
              <a
                className="project-link"
                href="https://ash-negee.github.io/device-frames/"
                target="_blank"
                rel="noreferrer"
              >
                Live demo <span aria-hidden="true">↗</span>
              </a>
              <a
                className="text-link"
                href="https://github.com/ash-negee/device-frames"
                target="_blank"
                rel="noreferrer"
              >
                Source code <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="project-visual bezels-visual" aria-hidden="true">
            <div className="device device-tablet">
              <span className="device-camera" />
              <div className="device-screen">
                <span className="screen-word">UI</span>
              </div>
            </div>
            <div className="device device-phone">
              <span className="device-notch" />
              <div className="device-screen phone-screen">
                <span className="mini-card" />
                <span className="mini-line" />
                <span className="mini-line short" />
              </div>
            </div>
            <span className="bezel-option">portrait / landscape / fold</span>
          </div>
        </article>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading compact-heading">
          <p className="kicker">Production experience</p>
          <h2>Built inside a real product team.</h2>
        </div>

        <div className="timeline">
          <article className="timeline-entry current-role">
            <div className="timeline-date">Nov 2024 — Present</div>
            <div className="timeline-content">
              <p className="company">The IRON Network, LLC</p>
              <h3>Associate Software Engineer</h3>
              <ul>
                <li>
                  Build responsive React and TypeScript components for booking
                  and payment experiences across major browsers.
                </li>
                <li>
                  Translate UI/UX specifications into pixel-accurate,
                  accessible interfaces with design and product teams.
                </li>
                <li>
                  Create reusable compound components and custom hooks that
                  reduce duplicated markup and styling.
                </li>
                <li>
                  Review code and diagnose layout behavior across mobile,
                  tablet, and desktop breakpoints.
                </li>
              </ul>
            </div>
          </article>

          <article className="timeline-entry">
            <div className="timeline-date">Jan 2024 — Oct 2024</div>
            <div className="timeline-content">
              <p className="company">The IRON Network, LLC</p>
              <h3>Associate Software Engineer Intern</h3>
              <ul>
                <li>
                  Built responsive HTML, CSS, and React components under
                  senior-engineer guidance.
                </li>
                <li>
                  Fixed UI issues across booking and payment interfaces while
                  learning production architecture and review practices.
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-copy">
          <p className="kicker">About</p>
          <h2>Frontend work is detail work.</h2>
          <p>
            I&apos;m a frontend developer with more than two years of
            professional experience building responsive, cross-browser web
            interfaces. I turn design specifications into accessible,
            maintainable UI and care about how the last 10% behaves in a real
            browser.
          </p>
          <a className="text-link" href="mailto:ashunegincr@gmail.com">
            ashunegincr@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="skills-panel">
          <p className="panel-label">Core skills</p>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section credentials-section">
        <div className="education-column">
          <p className="kicker">Education</p>
          <article>
            <span>Completed Jul 2024</span>
            <h3>Master of Computer Applications</h3>
            <p>Himachal Pradesh University, Shimla</p>
          </article>
          <article>
            <span>Completed Jan 2022</span>
            <h3>Bachelor of Physical Science</h3>
            <p>
              G.P. Pant Memorial Government College · Physics major,
              Mathematics, and Computer Applications
            </p>
          </article>
          <div className="language-row">
            <span>Hindi · Native</span>
            <span>English · Working proficiency</span>
          </div>
        </div>

        <div className="certificate-column">
          <p className="kicker">Certifications</p>
          <div className="certificate-list">
            {certificates.map((certificate) => (
              <a
                key={certificate.name}
                href={certificate.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="certificate-date">{certificate.date}</span>
                <span>
                  <strong>{certificate.name}</strong>
                  <small>{certificate.issuer}</small>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="kicker">Available for the right work</p>
        <h2>Need an interface that survives the real browser?</h2>
        <a className="contact-email" href="mailto:ashunegincr@gmail.com">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer>
        <div className="footer-name">
          <strong>Ashu</strong>
          <span>Frontend Developer</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/ash-negee" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/ashunegi/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href="/Ashu_Resume.pdf" download>
            Resume ↓
          </a>
        </div>
        <a className="back-to-top" href="#top">
          Back to top ↑
        </a>
      </footer>
    </main>
  );
}
