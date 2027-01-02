import { HeroThreads } from "./hero-threads";
import { ImpactGraphStage } from "./impactgraph-stage";
import { ArenaStage } from "./project-stage";
import { ProfileSections } from "./profile-sections";
import { SiteHeader } from "./site-header";
import { SelectedWork } from "./selected-work";

export default function Home() {
  return (
    <main id="home" className="page-shell">
      <SiteHeader />

      <HeroThreads />
      <ImpactGraphStage />
      <ArenaStage />
      <SelectedWork />
      <ProfileSections />
    </main>
  );
}
