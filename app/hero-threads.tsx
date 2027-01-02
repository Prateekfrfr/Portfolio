"use client";

import Link from "next/link";
import { useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { projects } from "./projects";

const straight = [
  "M 0 54 C 190 54 320 54 500 54 C 690 54 820 54 1000 54",
  "M 0 124 C 190 124 320 124 500 124 C 690 124 820 124 1000 124",
  "M 0 194 C 190 194 320 194 500 194 C 690 194 820 194 1000 194",
  "M 0 264 C 190 264 320 264 500 264 C 690 264 820 264 1000 264",
];

const tangled = [
  "M 0 54 C 170 310 310 14 500 224 C 680 410 800 20 1000 54",
  "M 0 124 C 190 -6 300 322 500 94 C 690 -30 800 304 1000 124",
  "M 0 194 C 160 378 320 40 500 246 C 670 388 820 46 1000 194",
  "M 0 264 C 180 22 320 300 500 116 C 680 -12 820 330 1000 264",
];

function bentPath(y: number, bend: number) {
  return `M 0 ${y} C 190 ${y} 320 ${y + bend} 500 ${y + bend} C 690 ${y + bend} 820 ${y} 1000 ${y}`;
}

export function HeroThreads() {
  const scene = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP(() => {
    const root = scene.current;
    if (!root) return;

    const paths = gsap.utils.toArray<SVGPathElement>(".thread-line", root);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paths.forEach((path, index) => gsap.set(path, { attr: { d: straight[index] } }));
      return;
    }

    const timeline = gsap.timeline({ delay: 0.18 });
    paths.forEach((path, index) => {
      gsap.set(path, { attr: { d: tangled[index] } });
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      timeline.to(path, {
        strokeDashoffset: 0,
        duration: 0.62,
        ease: "power2.out",
      }, index * 0.035);
      timeline.to(path, {
        attr: { d: straight[index] },
        duration: 0.84,
        ease: "power3.inOut",
      }, 0.42 + index * 0.035);
    });
    timeline.set(paths, { clearProps: "strokeDasharray,strokeDashoffset" }, 1.5);
    gsap.fromTo(".thread-label", { autoAlpha: 0.75 }, {
      autoAlpha: 1,
      duration: 0.24,
      stagger: 0.045,
      delay: 1.12,
    });
  }, { scope: scene });

  const followPointer = contextSafe((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = event.currentTarget;

    const bounds = root.getBoundingClientRect();
    const y = (event.clientY - bounds.top) / bounds.height;
    const paths = root.querySelectorAll<SVGPathElement>(".thread-line");
    paths.forEach((path, index) => {
      const lineY = (index + 1) / 5;
      const distance = y - lineY;
      const amount = Math.sign(distance) * Math.max(0, 1 - Math.abs(distance) / 0.42) * 32;
      gsap.to(path, {
        attr: { d: bentPath([54, 124, 194, 264][index], amount) },
        duration: 0.42,
        ease: "elastic.out(1, 0.62)",
        overwrite: true,
      });
    });
  });

  const resetPointer = contextSafe((event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = event.currentTarget;
    root.querySelectorAll<SVGPathElement>(".thread-line").forEach((path, index) => {
      gsap.to(path, {
        attr: { d: straight[index] },
        duration: 0.58,
        ease: "elastic.out(1, 0.5)",
        overwrite: true,
      });
    });
  });

  const threadProjects = projects.slice(0, 4);

  return (
    <figure className="hero-threads" aria-label="Four project threads settle out of a tangle">
      <div ref={scene} className="thread-scene" onPointerMove={followPointer} onPointerLeave={resetPointer}>
        <svg className="thread-art" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
          <path className="thread-line thread-impact" d={straight[0]} />
          <path className="thread-line thread-arena" d={straight[1]} />
          <path className="thread-line thread-pulse" d={straight[2]} />
          <path className="thread-line thread-sceneweave" d={straight[3]} />
        </svg>
        <nav className="thread-labels" aria-label="Projects">
          {threadProjects.map((project, index) => (
            <Link
              className={`thread-label thread-label-${index + 1}`}
              href={`/work/${project.slug}`}
              key={project.slug}
              style={{ "--thread-color": `var(--project-${project.visual})` } as CSSProperties}
            >
              <i aria-hidden="true" />{project.name}
            </Link>
          ))}
        </nav>
      </div>
      <figcaption>Four projects, connected by one idea.</figcaption>
    </figure>
  );
}
