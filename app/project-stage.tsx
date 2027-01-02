"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";

const ArenaVisual = dynamic(
  () => import("./arena-visual").then((module) => module.ArenaVisual),
  { ssr: false, loading: () => <div className="project-demo-placeholder" aria-hidden="true" /> },
);
const PulseVisual = dynamic(
  () => import("./pulse-visual").then((module) => module.PulseVisual),
  { ssr: false, loading: () => <div className="project-demo-placeholder" aria-hidden="true" /> },
);
const SceneweaveVisual = dynamic(
  () => import("./sceneweave-visual").then((module) => module.SceneweaveVisual),
  { ssr: false, loading: () => <div className="project-demo-placeholder" aria-hidden="true" /> },
);

const stageContent = {
  arena: {
    title: "Fewest bytes wins.",
    summary: "Private rooms to solve the same challenge, compare compact solutions and replay a round.",
  },
  pulse: {
    title: "Know when an API goes down.",
    summary: "Checks endpoints, manages incidents and publishes status pages.",
  },
  screenwave: {
    title: "Write a screenplay together.",
    summary: "Script editing, real-time writing and AI story analysis.",
  },
} as const;

export function ArenaStage() {
  return <ProjectStage kind="arena" />;
}

export function PulseStage() {
  return <ProjectStage kind="pulse" />;
}
export function SceneweaveStage() {
  return <ProjectStage kind="screenwave" />;
}

function ProjectStage({ kind }: { kind: keyof typeof stageContent }) {
  const project = projects.find((item) => item.visual === kind) ?? projects[1];
  const stage = useRef<HTMLElement>(null);
  const demo = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);
  const content = stageContent[kind];

  useEffect(() => {
    const target = demo.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
      setActive(visible);
      if (visible) setLoaded(true);
    }, { threshold: [0, 0.5, 1] });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={stage}
      id={project.slug}
      className={`project-stage project-stage-${kind}`}
      data-stage={kind}
      aria-labelledby={`${kind}-stage-title`}
    >
      <div className="project-stage-inner">
        <div className="project-stage-copy">
          <p className="project-stage-kicker">Project {project.number} / {project.discipline}</p>
          <h2 id={`${kind}-stage-title`}>{content.title}</h2>
          <p className="project-stage-summary">{content.summary}</p>
          <ul className="project-stage-stack" aria-label="Technology stack">
            {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-stage-actions">
            <a className="project-stage-button project-stage-button-primary" href={project.href} target="_blank" rel="noopener noreferrer">GitHub repo <span aria-hidden="true">↗</span></a>
            <a
              className="project-stage-button project-stage-button-secondary"
              href={project.demoVideo ?? `#${project.slug}-demo`}
              target={project.demoVideo ? "_blank" : undefined}
              rel={project.demoVideo ? "noopener noreferrer" : undefined}
            >Watch demo <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="project-stage-demo-wrap" id={`${project.slug}-demo`} ref={demo}>
          {loaded ? (
            kind === "arena" ? <ArenaVisual active={active} />
              : kind === "pulse" ? <PulseVisual active={active} />
                : <SceneweaveVisual active={active} />
          ) : <div className="project-demo-placeholder" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
