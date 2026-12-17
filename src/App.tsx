import { profile, projects, skills, education, certifications, experience, achievements } from "./data";

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t))}
    </>
  );
}

const icons: Record<string, JSX.Element> = {
  code: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />
    </svg>
  ),
  shield: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  ai: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  ),
  terminal: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 17 6-6-6-6M12 19h8" />
    </svg>
  ),
  database: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  ),
  layout: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </svg>
  ),
  tools: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" />
    </svg>
  ),
};

export default function App() {
  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav aria-label="Primary">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-text">
            <h1>
              Hi, I’m <span className="grad">{profile.name}</span>
            </h1>
            <p className="intro">
              <Rich text={profile.intro} />
            </p>
            <ul className="stats">
              {profile.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
            <div className="actions">
              <a className="btn primary" href="#projects">
                View my work
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn solid" href={profile.resume} download>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
                </svg>
                Download resume
              </a>
              <a className="btn" href="#contact">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Contact me
              </a>
            </div>
          </div>
          <img
            className="photo"
            src={`${import.meta.env.BASE_URL}photo.jpg`}
            alt="Gargee Thakur"
          />
        </section>

        <section id="about" className="wrap section">
          <p className="eyebrow">About me</p>
          <h2>{profile.aboutTitle}</h2>
          <p className="about-lead">{profile.aboutLead}</p>
          <ul className="cards">
            {profile.aboutCards.map((c) => (
              <li key={c.title} className="card">
                <span className="card-icon">{icons[c.icon]}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <div className="summary">
            <div>
              <h3>Professional Summary</h3>
              <p>{profile.summary}</p>
            </div>
            <a className="btn primary" href="#contact">
              Connect with {profile.name.split(" ")[0]}
            </a>
          </div>
        </section>

        <section id="education" className="wrap section">
          <h2>Education</h2>
          <ul className="projects">
            {education.map((e) => (
              <li key={e.school} className="project">
                <div className="project-meta">
                  <p>{e.period}</p>
                </div>
                <div className="project-body">
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                  {e.note && <p className="stack">{e.note}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="certifications" className="wrap section">
          <h2>Certifications</h2>
          <ul className="projects">
            {certifications.map((c) => (
              <li key={c.name} className="project">
                <div className="project-meta">
                  <p>{c.year}</p>
                </div>
                <div className="project-body">
                  <h3>{c.name}</h3>
                  <p>{c.issuer}</p>
                  {c.href && (
                    <p className="links">
                      <a href={c.href} target="_blank" rel="noreferrer">
                        View certificate
                      </a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="wrap section">
          <h2>Projects</h2>
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.title} className="project">
                <div className="project-meta">
                  <p>{p.context}</p>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <p className="stack">{p.stack.join(", ")}</p>
                  <p className="links">
                    {p.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap section">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>
                  <span className="skill-icon">{icons[s.icon]}</span>
                  {s.group}
                </dt>
                <dd>
                  <ul className="badges">
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" className="wrap section">
          <h2>Work Experience</h2>
          <ul className="projects">
            {experience.map((x) => (
              <li key={x.role + x.company} className="project">
                <div className="project-meta">
                  <p>{x.period}</p>
                </div>
                <div className="project-body">
                  <h3>{x.role}</h3>
                  <p>{x.company}</p>
                  <p>{x.summary}</p>
                  <p className="stack">{x.stack.join(", ")}</p>
                  {x.certificate && (
                    <p className="links">
                      <a href={x.certificate} target="_blank" rel="noreferrer">
                        View internship certificate
                      </a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="achievements" className="wrap section">
          <h2>Publications and Participation</h2>
          <ul className="projects">
            {achievements.map((a) => (
              <li key={a.title} className="project">
                <div className="project-meta">
                  <p>{a.year}</p>
                </div>
                <div className="project-body">
                  <h3>{a.title}</h3>
                  <p className="stack">{a.label}</p>
                  <p>{a.summary}</p>
                  {a.href && (
                    <p className="links">
                      <a href={a.href} target="_blank" rel="noreferrer">
                        View
                      </a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="wrap section contact">
          <h2>Contact</h2>
          <p className="prose">Open to internship and entry-level opportunities in Software Development, Cybersecurity, and AI & ML.</p>
          <p className="big">
            <a href={`mailto:${profile.email}`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {profile.email}
            </a>
          </p>
          <p className="links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="wrap foot">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </>
  );
}