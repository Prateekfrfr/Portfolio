import type { PortfolioProject } from "./projects";
import { projectPresentation } from "./project-presentation";

export function ProjectIntro({ project, titleId }: { project: PortfolioProject; titleId: string }) {
  const content = projectPresentation[project.visual];

  return (
    <div className="project-intro">
      <p className="project-intro-name">{project.name}</p>
      <h2 id={titleId}>{content.headline}</h2>
      <p className="project-intro-subtitle">{project.visual === "pulse" ? <strong>{content.subtitle}</strong> : content.subtitle}</p>
      <p className="project-intro-description">{content.description}</p>
      <dl className="project-intro-metrics">
        {content.metrics.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <ul className="project-intro-tags" aria-label="Project features">
        {content.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </div>
  );
}

