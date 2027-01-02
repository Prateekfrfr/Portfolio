"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";

const ArenaVisual = dynamic(
  () => import("./arena-visual").then((module) => module.ArenaVisual),
  { ssr: false, loading: () => <div className="project-demo-placeholder" aria-hidden="true" /> },
);

const project = projects.find((item) => item.visual === "arena") ?? projects[1];

export function ArenaStage() {
  const stage = useRef<HTMLElement>(null);
  const demo = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);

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
    <section ref={stage} id={project.slug} className="project-stage project-stage-arena" data-stage="arena" aria-labelledby="arena-stage-title">
      <div className="project-stage-inner">
        <div className="project-stage-copy">
          <p className="project-stage-kicker">Project {project.number} / {project.discipline}</p>
          <h2 id="arena-stage-title">Fewest bytes wins.</h2>
          <p className="project-stage-summary">Private rooms to solve the same challenge, compare compact solutions and replay a round.</p>
          <ul className="project-stage-stack" aria-label="Technology stack">
            {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-stage-actions">
            <Link className="project-stage-button project-stage-button-primary" href={`/work/${project.slug}`}>Case study <span aria-hidden="true">↗</span></Link>
            {project.demoVideo ? <a className="project-stage-button project-stage-button-secondary" href={project.demoVideo} target="_blank" rel="noopener noreferrer">Watch demo <span aria-hidden="true">↗</span></a> : null}
          </div>
        </div>
        <div className="project-stage-demo-wrap" ref={demo}>
          {loaded ? <ArenaVisual active={active} /> : <div className="project-demo-placeholder" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
