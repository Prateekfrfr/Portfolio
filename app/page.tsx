import { HeroGraph } from "./hero-graph";
import { HeadlineMotion } from "./headline-motion";
import { ProfileSections } from "./profile-sections";
import { SiteHeader } from "./site-header";
import { SelectedWork } from "./selected-work";

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <SiteHeader />

      <section className="hero" aria-labelledby="hero-title">
        <HeadlineMotion />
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
