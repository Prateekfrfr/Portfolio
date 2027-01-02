import Link from "next/link";
import { DemoVideo } from "./demo-video";
import { projects } from "./projects";

export function SelectedWork() {
  return (
    <section id="project-list" className="work-index content-section" data-stage="base" aria-labelledby="work-title">
      <div className="work-index-heading">
        <div>
          <p className="section-kicker">Selected projects</p>
          <h2 id="work-title">A few things I&apos;ve built.</h2>
        </div>
        <Link className="work-index-link" href="/work">Explore all work <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="work-index-list">
        {projects.map((project) => (
          <article className="work-index-item" id={`project-${project.slug}`} key={project.slug}>
            <span className="work-index-number">{project.number}</span>
            <div className="work-index-copy">
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <span className="work-index-stack">{project.stack.join(" · ")}</span>
            </div>
            <div className="work-index-actions">
              <Link href={`/work/${project.slug}`}>Case study <span aria-hidden="true">↗</span></Link>
              <DemoVideo project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
