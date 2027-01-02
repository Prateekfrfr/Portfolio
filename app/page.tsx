import { HeroThreads } from "./hero-threads";
import { ImpactGraphStage } from "./impactgraph-stage";
import { ArenaStage, PulseStage, SceneweaveStage } from "./project-stage";
import { ProfileSections } from "./profile-sections";
import { ProjectResume } from "./project-resume";
import { SiteHeader } from "./site-header";

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <SiteHeader />

      <HeroThreads />
      <section id="work" className="project-reel-heading" data-stage="impact" aria-labelledby="project-reel-title">
        <p className="section-kicker">Selected projects</p>
        <h2 id="project-reel-title">Projects in motion.</h2>
      </section>
      <ImpactGraphStage />
      <ArenaStage />
      <PulseStage />
      <SceneweaveStage />
      <ProjectResume />
      <ProfileSections />
    </main>
  );
}
