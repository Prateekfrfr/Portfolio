import { Fragment } from "react";
import { projects } from "./projects";
import { projectPresentation } from "./project-presentation";

function EmphasizedPoint({ text }: { text: string }) {
  return text.split("**").map((part, index) => index % 2
    ? <strong key={index}>{part}</strong>
    : <Fragment key={index}>{part}</Fragment>);
}

export function ProjectResume() {
  return (
    <section className="project-resume" id="project-resume" data-stage="base" aria-labelledby="project-resume-title">
      <div className="project-resume-heading">
        <p className="section-kicker">Project experience</p>
        <h2 id="project-resume-title">Résumé highlights.</h2>
        <p>Implementation details and results, organized by project.</p>
      </div>
      <div className="project-resume-list">
        {projects.map((project) => {
          const content = projectPresentation[project.visual];
          return (
            <details className="project-resume-item" key={project.slug}>
              <summary>
                <span className="project-resume-number">{project.number}</span>
                <span className="project-resume-label">
                  <strong>{project.name}</strong>
                  <span>{content.stack}</span>
                </span>
                <span className="project-resume-indicator" aria-hidden="true" />
              </summary>
              <ul>
                {content.points.map((point) => <li key={point}><EmphasizedPoint text={point} /></li>)}
              </ul>
            </details>
          );
        })}
      </div>
    </section>
  );
}
