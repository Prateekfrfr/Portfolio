import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArenaPreview, ImpactPreview, PulsePreview, ScreenwavePreview } from "./project-previews";
import { HeroGraph } from "./hero-graph";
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
      {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
      {hasDemo && <a href={project.demoVideo} target="_blank" rel="noopener noreferrer">Demo <span aria-hidden="true">↗</span></a>}
      <Link href={`/work/${project.slug}`} prefetch>{"Case study"}<span aria-hidden="true"> ↗</span></Link>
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
  const [impact, arena, pulse, screenwave] = projects;
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        <p>Tools and systems built to make code review, realtime play, and service health easier to understand.</p>
      </div>
      <article className="impact-project">
        <div className="impact-project-heading"><ProjectCopy project={impact} /></div>
        <div className="impact-project-visuals">
          <ViewTransition name={`project-preview-${impact.slug}`} share="morph" default="none"><ImpactPreview /></ViewTransition>
          <HeroGraph />
        </div>
      </article>
      <article className="project-row project-arena">
        <ViewTransition name={`project-preview-${arena.slug}`} share="morph" default="none">
          <ArenaPreview />
        </ViewTransition>
        <ProjectCopy project={arena} />
      </article>
      <article className="project-row project-pulse">
        <ProjectCopy project={pulse} />
        <ViewTransition name={`project-preview-${pulse.slug}`} share="morph" default="none">
          <PulsePreview />
        </ViewTransition>
      </article>
      <article className="project-row project-screenwave">
        <ViewTransition name={`project-preview-${screenwave.slug}`} share="morph" default="none"><ScreenwavePreview /></ViewTransition>
        <ProjectCopy project={screenwave} />
      </article>
    </section>
  );
}
