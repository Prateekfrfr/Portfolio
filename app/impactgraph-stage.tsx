"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";

const ImpactGraphVisual = dynamic(
  () => import("./impactgraph-visual").then((module) => module.ImpactGraphVisual),
  {
    ssr: false,
    loading: () => <div className="impact-visual-placeholder" aria-hidden="true" />,
  },
);

const project = projects[0];
const stageStack = project.stack.slice(0, 4);

export function ImpactGraphStage() {
  const stage = useRef<HTMLElement>(null);
  const [loadVisual, setLoadVisual] = useState(false);

  useEffect(() => {
    const target = stage.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadVisual(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="impact-stage"
      id="work"
      data-stage="impact"
      aria-labelledby="impact-stage-title"
      ref={stage}
    >
      <div className="impact-stage-inner">
        <div className="impact-stage-copy">
          <p className="impact-stage-kicker">Project 01 / Developer tooling</p>
          <h2 id="impact-stage-title">See what a pull request touches.</h2>
          <p className="impact-stage-summary">{project.summary}</p>
          <ul className="impact-stage-stack" aria-label="Technology stack">
            {stageStack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="impact-stage-actions">
            <Link className="impact-stage-button impact-stage-button-primary" href={`/work/${project.slug}`}>Case study <span aria-hidden="true">↗</span></Link>
            <a className="impact-stage-button impact-stage-button-secondary" href={project.demoVideo} target="_blank" rel="noopener noreferrer">Watch demo <span aria-hidden="true">↗</span></a>
          </div>
          <a className="impact-repository-link" href={project.href} target="_blank" rel="noopener noreferrer">Project repository ↗</a>
        </div>
        <div className="impact-stage-visual-wrap">
          {loadVisual ? <ImpactGraphVisual /> : <div className="impact-visual-placeholder" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
