import { existsSync } from "node:fs";
import path from "node:path";
import { ArenaPreview, ImpactPreview, PulsePreview } from "./project-previews";
import { projects } from "./projects";

function EngineeringNotes({ project }: { project: (typeof projects)[number] }) {
  return (
    <details className="project-details">
      <summary>Engineering notes <span aria-hidden="true">↗</span></summary>
      <ul>{project.notes.map((note) => <li key={note}>{note}</li>)}</ul>
    </details>
  );
}

function ProjectLinks({ project }: { project: (typeof projects)[number] }) {
  const hasDemo = project.demoVideo && existsSync(path.join(process.cwd(), "public", project.demoVideo.replace(/^\/+/, "")));
  return (
    <div className="project-actions">
      <a href={project.href} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>
      {hasDemo && <a href={project.demoVideo} target="_blank" rel="noopener noreferrer">Demo <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

function ProjectCopy({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="project-copy">
      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-stack">{project.stack.join(" · ")}</p>
      <div className="project-meta-links">
        <EngineeringNotes project={project} />
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

export function SelectedWork() {
  const [impact, arena, pulse] = projects;
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        <p>Tools and systems built to make code review, realtime play, and service health easier to understand.</p>
      </div>
      <article className="impact-project">
        <div className="impact-project-heading"><ProjectCopy project={impact} /></div>
        <ImpactPreview />
      </article>
      <article className="project-row project-arena">
        <ArenaPreview />
        <ProjectCopy project={arena} />
      </article>
      <article className="project-row project-pulse">
        <ProjectCopy project={pulse} />
        <PulsePreview />
      </article>
    </section>
  );
}
