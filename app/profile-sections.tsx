import { CopyEmailButton } from "./copy-email-button";

export function ProfileSections() {
  return (
    <>
      <section id="about" className="about-section content-section" aria-labelledby="about-title">
        <div className="section-label-column">
          <p className="section-kicker"><span>02</span> / A LITTLE ABOUT ME</p>
        </div>
        <div className="about-content">
          <h2 id="about-title">Curious by default.<br /><em>Better by building.</em></h2>
          <div className="about-copy-grid">
            <p>
              I like learning how things work by making something real, then
              following the questions that show up along the way. Sometimes
              that means tracing a request through a backend; sometimes it
              means figuring out why one small interface detail feels off.
            </p>
            <p>
              Most days I&apos;m somewhere around full-stack development,
              backend engineering, real-time systems, or developer tools. I&apos;m
              also exploring cloud, DevOps, system design, and applied AI. Away
              from the editor: poems, stories, and a chessboard.
            </p>
          </div>
          <div className="interest-line" aria-label="Current areas of interest">
            <span>FULL-STACK</span><i />
            <span>BACKEND</span><i />
            <span>REAL-TIME</span><i />
            <span>DEVTOOLS</span><i />
            <span>CLOUD + AI</span>
          </div>
        </div>
      </section>

      <section id="experience" className="experience-section content-section" aria-labelledby="experience-title">
        <div className="section-label-column">
          <p className="section-kicker"><span>03</span> / THE PATH SO FAR</p>
        </div>
        <div className="experience-content">
          <h2 id="experience-title">Learning, in practice.</h2>
          <div className="timeline-entry">
            <div className="timeline-date">AUG 2026 — NOV 2026</div>
            <div className="timeline-main">
              <div className="timeline-title-row">
                <h3>Freelance Full-Stack Developer</h3>
                <a href="https://growwfy.com/" target="_blank" rel="noopener noreferrer">Growwfy.com ↗</a>
              </div>
              <p className="timeline-meta">Growwfy <span>/</span> Delhi, India</p>
              <ul>
                <li>Developed and maintained responsive client websites, delivering frontend interfaces and backend functionality to project requirements.</li>
                <li>Diagnosed and resolved frontend and backend bugs, and implemented feature enhancements to keep applications reliable.</li>
              </ul>
            </div>
          </div>
          <div className="timeline-entry education-entry" id="education">
            <div className="timeline-date">2024 — 2028 (EXPECTED)</div>
            <div className="timeline-main">
              <div className="timeline-title-row">
                <h3>B.Tech, Computer Science &amp; Engineering</h3>
                <span className="education-location">Delhi, India</span>
              </div>
              <p className="timeline-meta">Maharaja Agrasen Institute of Technology <span>/</span> MAIT</p>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section content-section" aria-labelledby="skills-title">
        <div className="section-label-column">
          <p className="section-kicker"><span>04</span> / THE TOOLKIT</p>
        </div>
        <div className="skills-content">
          <h2 id="skills-title">Tools I reach for.</h2>
          <div className="skills-grid">
            <div className="skill-group"><h3>Languages</h3><p>JavaScript, TypeScript, C++</p></div>
            <div className="skill-group"><h3>Frontend</h3><p>React, Next.js, HTML, CSS, Tailwind CSS</p></div>
            <div className="skill-group"><h3>Backend</h3><p>Node.js, Express.js, REST APIs, JWT, Socket.IO</p></div>
            <div className="skill-group"><h3>Databases</h3><p>MongoDB, PostgreSQL, MySQL</p></div>
            <div className="skill-group"><h3>Tools &amp; infrastructure</h3><p>Git, GitHub, Docker, Postman</p></div>
            <div className="skill-group skill-learning"><h3>Currently exploring</h3><p>Cloud, DevOps, Kubernetes, system design, RAG, applied AI</p></div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <p className="section-kicker"><span>05</span> / OPEN CONVERSATION</p>
        <h2 id="contact-title">Have something<br /><em>interesting in mind?</em></h2>
        <p className="contact-copy">
          I&apos;m always interested in good engineering problems, interesting
          ideas, and opportunities to learn and build with people.
        </p>
        <div className="contact-links">
          <div className="email-contact">
            <a className="email-link" href="mailto:jhaprateek2503@gmail.com">jhaprateek2503@gmail.com <span aria-hidden="true">↗</span></a>
            <CopyEmailButton email="jhaprateek2503@gmail.com" />
          </div>
          <a href="https://github.com/Prateekfrfr" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/prateek-kumar-jha-632994382/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-name" href="#home">Prateek Kumar Jha</a>
        <span>© 2026</span>
        <div className="footer-socials">
          <a href="https://github.com/Prateekfrfr" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/prateek-kumar-jha-632994382/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
    </>
  );
}
