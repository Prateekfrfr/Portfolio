"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";
import { ProjectIntro } from "./project-intro";

const ImpactGraphVisual = dynamic(
  () => import("./impactgraph-visual").then((module) => module.ImpactGraphVisual),
  {
    ssr: false,
    loading: () => <div className="impact-visual-placeholder" aria-hidden="true" />,
  },
);

const project = projects.find((item) => item.visual === "impact")!;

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
      id={project.slug}
      data-stage="impact"
      aria-labelledby="impact-stage-title"
      ref={stage}
    >
      <div className="impact-stage-inner">
        <div className="impact-stage-copy">
          <ProjectIntro project={project} titleId="impact-stage-title" />
          <div className="impact-stage-actions">
            <a className="impact-stage-button impact-stage-button-primary" href={project.href} target="_blank" rel="noopener noreferrer">GitHub repo <span aria-hidden="true">↗</span></a>
            <a className="impact-stage-button impact-stage-button-secondary" href={project.demoVideo} target="_blank" rel="noopener noreferrer">Watch demo <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="impact-stage-visual-wrap">
          {loadVisual ? <ImpactGraphVisual /> : <div className="impact-visual-placeholder" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
