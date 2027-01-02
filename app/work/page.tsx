import Link from "next/link";
import { SiteHeader } from "../site-header";
import { ArenaPreview, PulsePreview, ScreenwavePreview } from "../project-previews";
import { HeroGraph } from "../hero-graph";
import { DemoVideo } from "../demo-video";
import { projects } from "../projects";

function ProjectNotes({ notes }: { notes: string[] }) {
  return (
    <details className="project-details">
      <summary>Engineering notes <span aria-hidden="true">↗</span></summary>
      <ul>{notes.map((note) => <li key={note}>{note}</li>)}</ul>
    </details>
  );
}

function ProjectVisual({ visual }: { visual: (typeof projects)[number]["visual"] }) {
  if (visual === "impact") return <HeroGraph />;
  if (visual === "arena") return <ArenaPreview />;
  if (visual === "pulse") return <PulsePreview />;
  return <ScreenwavePreview />;
}

export default function WorkPage() {
  return (
    <main id="home" className="page-shell work-page-shell">
      <SiteHeader basePath="/" />
      <header className="work-page-intro">
        <p className="section-kicker">Selected work / 2024—2026</p>
        <h1>Software built to make complex things easier to work with.</h1>
        <p>Tools for code review, multiplayer play, service reliability, and collaborative storytelling.</p>
      </header>
      <div className="work-showcase-list">
        {projects.map((project) => (
          <article className="work-showcase" key={project.slug}>
            <div className="work-showcase-copy">
              <p className="work-showcase-kicker"><span>{project.number}</span>{project.discipline}</p>
              <h2>{project.name}</h2>
              <p className="project-summary">{project.summary}</p>
              <p className="project-stack">{project.stack.join(" · ")}</p>
              <div className="project-meta-links">
                <ProjectNotes notes={project.notes} />
                <div className="project-actions">
                  <a href={project.href} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>
                  <DemoVideo project={project} />
                  <Link href={`/work/${project.slug}`}>Case study <span aria-hidden="true">↗</span></Link>
                </div>
              </div>
            </div>
            <div className={`work-showcase-visual work-showcase-${project.visual}`}>
              <ProjectVisual visual={project.visual} />
            </div>
          </article>
        ))}
      </div>
      <footer className="site-footer">
        <Link className="footer-name" href="/#home">Prateek Kumar Jha</Link>
        <Link href="/#contact">Get in touch ↗</Link>
      </footer>
    </main>
  );
}
