import { HeroThreads } from "./hero-threads";
import { HeadlineMotion } from "./headline-motion";
import { ImpactGraphStage } from "./impactgraph-stage";
import { ProfileSections } from "./profile-sections";
import { SiteHeader } from "./site-header";
import { SelectedWork } from "./selected-work";

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <SiteHeader />

      <section className="hero" data-stage="home" aria-labelledby="hero-title">
        <HeadlineMotion />
        <div className="hero-copy">
          <p className="hero-eyebrow">Prateek Jha / Software engineer</p>
          <h1 id="hero-title">I make complex systems easier to work with.</h1>
          <p className="hero-intro">
            Full-stack developer and computer science student at MAIT, Delhi. Open to software engineering internships.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See the work</a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>
        </div>
        <HeroThreads />
      </section>

      <ImpactGraphStage />
      <SelectedWork />
      <ProfileSections />
    </main>
  );
}
