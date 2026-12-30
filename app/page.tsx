import { HeroGraph } from "./hero-graph";
import { ProfileSections } from "./profile-sections";
import { SelectedWork } from "./selected-work";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#home">Prateek Jha</a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-tools">
          <ThemeToggle />
          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
            </nav>
          </details>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">I build tools that show what a code change touches</h1>
          <p className="hero-intro">
            I&apos;m Prateek Jha, a full-stack developer and computer science student at MAIT, class of 2028. Open to software engineering internships.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See the work</a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>
        </div>
        <HeroGraph />
      </section>

      <SelectedWork />
      <ProfileSections />
    </main>
  );
}
