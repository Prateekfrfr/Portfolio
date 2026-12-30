import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "./projects";

function ProjectVisual({ kind }: { kind: (typeof projects)[number]["visual"] }) {
  if (kind === "impact") {
    return (
      <div className="project-visual impact-visual" aria-hidden="true">
        <div className="impact-orbit orbit-one" />
        <div className="impact-orbit orbit-two" />
        <span className="graph-node node-change">diff</span>
        <span className="graph-node node-consumer">imports</span>
        <span className="graph-node node-tests">tests</span>
        <span className="graph-node node-contract">exports</span>
        <span className="graph-cross">×</span>
      </div>
    );
  }

  if (kind === "arena") {
    return (
      <div className="project-visual arena-visual" aria-hidden="true">
        <span className="arena-kicker">SAME PROBLEM / DIFFERENT APPROACH</span>
        <div className="arena-versus">
          <div className="arena-player">
            <span>PLAYER A</span>
            <code>len(s)</code>
          </div>
          <span className="versus-mark">vs</span>
          <div className="arena-player player-b">
            <span>PLAYER B</span>
            <code>s.count()</code>
          </div>
        </div>
        <div className="arena-baseline"><i /><i /><i /><i /><i /></div>
      </div>
    );
  }

  return (
    <div className="project-visual pulse-visual" aria-hidden="true">
      <span className="pulse-label">PROBE → SIGNAL → RESPONSE</span>
      <svg viewBox="0 0 460 150" role="presentation" focusable="false">
        <path className="pulse-guide" d="M0 76H460" />
        <path className="pulse-wave" d="M0 76h84l20-1 15-25 15 52 19-75 20 94 19-45h51l17-1 13-20 15 39 17-18h155" />
        <circle cx="123" cy="50" r="3" />
        <circle cx="211" cy="121" r="3" />
        <circle cx="298" cy="56" r="3" />
      </svg>
      <div className="pulse-steps"><span>monitor</span><span>incident</span><span>resolved</span></div>
    </div>
  );
}

function demoFileExists(videoPath: string) {
  return existsSync(path.join(process.cwd(), "public", videoPath.replace(/^\/+/, "")));
}

export function SelectedWork() {
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <p className="section-kicker"><span>01</span> / SELECTED WORK</p>
        <h2 id="work-title">Things I&apos;ve built to understand more.</h2>
        <p className="section-intro">
          A few questions I followed far enough to turn into software.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => {
          const hasDemo = project.demoVideo && demoFileExists(project.demoVideo);

          return (
            <article className={`project-row project-${project.visual}`} key={project.name}>
              <div className="project-preview">
                <ProjectVisual kind={project.visual} />
                <span className="preview-index">PROJECT / {project.number}</span>
              </div>

              <div className="project-copy">
                <div className="project-overline">
                  <span>{project.number}</span>
                  <span>{project.discipline}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-stack" aria-label={`${project.name} technology stack`}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <details className="project-details">
                  <summary>Engineering notes <span aria-hidden="true">↗</span></summary>
                  <ul>
                    {project.notes.map((note) => <li key={note}>{note}</li>)}
                  </ul>
                </details>

                <div className="project-actions">
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    View repository <span aria-hidden="true">↗</span>
                  </a>
                  {hasDemo && (
                    <details className="demo-details">
                      <summary>Watch demo <span aria-hidden="true">↗</span></summary>
                      <video controls playsInline preload="metadata">
                        <source src={project.demoVideo} type="video/mp4" />
                        Your browser does not support the video element.
                      </video>
                    </details>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
