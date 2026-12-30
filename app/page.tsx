import { SelectedWork } from "./selected-work";
import { ProfileSections } from "./profile-sections";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Prateek Jha, home">
          <span className="wordmark-mark" aria-hidden="true">P.</span>
          <span>Prateek Jha</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-tools">
          <ThemeToggle />
          <a className="header-note" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            B.Tech CSE @ MAIT <span className="eyebrow-separator">/</span> Class of 2028
          </p>

          <h1 id="hero-title">
            I build to
            <br />
            <span className="name-emphasis">understand.</span>
          </h1>

          <p className="hero-intro">
            Hello, I&apos;m Prateek — a full-stack developer who turns questions
            into working software, and working software into better questions.
          </p>
          <p className="hero-body">
            Most of what I know started with trying, breaking, and staying
            curious enough to fix it. The code is the craft; figuring out why it
            works is the fun.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="What I enjoy about software">
          <div className="architecture-scene" aria-hidden="true">
            <div className="architecture-stack">
              <div className="architecture-layer layer-interface">
                <span className="layer-label">01 <i>/</i> INTERFACE</span>
                <span className="layer-detail interface-detail"><i /><i /><i /></span>
              </div>
              <div className="architecture-layer layer-logic">
                <span className="layer-label">02 <i>/</i> LOGIC</span>
                <span className="layer-detail logic-detail"><i /><i /><i /></span>
              </div>
              <div className="architecture-layer layer-data">
                <span className="layer-label">03 <i>/</i> DATA</span>
                <span className="layer-detail data-detail"><i /><i /><i /></span>
              </div>
            </div>
            <span className="scene-footnote">curiosity, made tangible</span>
          </div>
          <p className="mono-label">THE PART I KEEP COMING BACK TO</p>
          <h2 className="aside-heading">
            What&apos;s happening <em>under the surface.</em>
          </h2>
          <p className="aside-caption">
            The small decisions that make a system feel considered, reliable,
            and good to use.
          </p>
          <div className="aside-rule" />
          <p className="availability">
            <span className="availability-dot" aria-hidden="true" />
            Open to software engineering internships
          </p>
        </aside>
      </section>

      <SelectedWork />
      <ProfileSections />
    </main>
  );
}
