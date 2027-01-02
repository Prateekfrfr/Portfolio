import { CopyEmailButton } from "./copy-email-button";

export function ProfileSections() {
  return (
    <>
      <section
        id="experience"
        className="experience-section content-section profile-scroll-section"
        data-stage="base"
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">Experience</h2>
        <div className="experience-content">
          <span className="profile-timeline-track" aria-hidden="true"><span /></span>
          <article className="timeline-entry">
            <p className="timeline-date">Aug 2026 to Nov 2026</p>
            <div className="timeline-main">
              <h3>Freelance full-stack developer</h3>
              <p>
                Developed and maintained responsive client websites, covering
                frontend interfaces and backend functionality. Fixed bugs on
                both sides and shipped feature improvements.
              </p>
            </div>
          </article>
          <article className="timeline-entry education-entry" id="education">
            <p className="timeline-date">2024 to 2028 (expected)</p>
            <div className="timeline-main">
              <h3>B.Tech, computer science and engineering</h3>
              <p>Maharaja Agrasen Institute of Technology, Delhi</p>
            </div>
          </article>
        </div>
      </section>

      <section
        id="about"
        className="about-section content-section profile-scroll-section"
        data-stage="base"
        aria-labelledby="about-title"
      >
        <h2 id="about-title">About</h2>
        <div className="about-content">
          <p>
            Third-year Computer Science student at Maharaja Agrasen Institute of
            Technology, with an 8.7 CGPA and an interest in building thoughtful
            things. From full-stack applications to GraphRAG systems, I work
            across the layers of technology, turning tangled logic into tangible
            ideas.
          </p>
          <p>
            Beyond bits and binaries, I enjoy writing, reading, and playing
            chess.
          </p>
        </div>
      </section>

      <section
        className="skills-section content-section profile-scroll-section"
        data-stage="base"
        aria-labelledby="skills-title"
      >
        <h2 id="skills-title">Toolkit</h2>
        <dl className="skills-list">
          <div>
            <dt>Languages</dt>
            <dd>JavaScript, TypeScript, Python</dd>
          </div>
          <div>
            <dt>Frontend</dt>
            <dd>React, Next.js, HTML, CSS, Tailwind CSS</dd>
          </div>
          <div>
            <dt>Backend</dt>
            <dd>Node.js, Express.js, REST APIs, JWT, Socket.IO</dd>
          </div>
          <div>
            <dt>Databases</dt>
            <dd>MongoDB, PostgreSQL, MySQL</dd>
          </div>
          <div>
            <dt>Infrastructure</dt>
            <dd>Git, GitHub, Docker, Postman</dd>
          </div>
          <div>
            <dt>Exploring</dt>
            <dd>Cloud, DevOps, Kubernetes, system design, RAG, applied AI</dd>
          </div>
        </dl>
      </section>

      <section
        id="contact"
        className="contact-section"
        data-stage="base"
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">
          Have an engineering
          <br className="contact-break" /> problem in mind?
        </h2>
        <p className="contact-copy">
          I&apos;m open to software engineering internships and to building with
          people.
        </p>
        <div className="contact-links">
          <a className="email-link" href="mailto:jhaprateek2503@gmail.com">
            jhaprateek2503@gmail.com
          </a>
          <CopyEmailButton email="jhaprateek2503@gmail.com" />
          <a
            href="https://github.com/Prateekfrfr"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/prateek-kumar-jha-632994382/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-name" href="#home">
          Prateek Kumar Jha
        </a>
        <span>2026</span>
      </footer>
    </>
  );
}
