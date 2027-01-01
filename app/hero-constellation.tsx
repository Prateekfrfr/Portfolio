"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";

const points = [
  { x: 126, y: 128, label: "interfaces", className: "constellation-point point-interface" },
  { x: 326, y: 75, label: "systems", className: "constellation-point point-systems" },
  { x: 510, y: 150, label: "ideas", className: "constellation-point point-ideas" },
  { x: 245, y: 275, label: "reliability", className: "constellation-point point-reliability" },
  { x: 445, y: 320, label: "tools", className: "constellation-point point-tools" },
  { x: 600, y: 280, label: "people", className: "constellation-point point-people" },
];
const sparks = Array.from({ length: 18 }, (_, index) => ({
  x: (index * 47 + 23) % 97,
  y: (index * 31 + 13) % 91,
  size: index % 5 === 0 ? 3 : 2,
}));

export function HeroConstellation() {
  const scene = useRef<HTMLDivElement>(null);
  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.current?.style.setProperty("--pointer-x", `${x * 18}px`);
    scene.current?.style.setProperty("--pointer-y", `${y * 18}px`);
    scene.current?.style.setProperty("--pointer-rotate-x", `${-y * 3}deg`);
    scene.current?.style.setProperty("--pointer-rotate-y", `${x * 4}deg`);
    scene.current?.querySelectorAll<HTMLElement>(".constellation-spark").forEach((spark) => {
      const rect = spark.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - event.clientX;
      const dy = rect.top + rect.height / 2 - event.clientY;
      const distance = Math.max(28, Math.hypot(dx, dy));
      const strength = Math.max(0, 1 - distance / 250) * 13;
      spark.style.transform = `translate3d(${(dx / distance) * strength}px, ${(dy / distance) * strength}px, 0)`;
    });
  }
  function resetPointer() {
    scene.current?.style.setProperty("--pointer-x", "0px");
    scene.current?.style.setProperty("--pointer-y", "0px");
    scene.current?.style.setProperty("--pointer-rotate-x", "0deg");
    scene.current?.style.setProperty("--pointer-rotate-y", "0deg");
    scene.current?.querySelectorAll<HTMLElement>(".constellation-spark").forEach((spark) => { spark.style.transform = "translate3d(0, 0, 0)"; });
  }
  return (
    <figure className="hero-constellation" aria-label="An evolving map of connected ideas, tools, and systems">
      <div ref={scene} className="constellation-scene" aria-hidden="true" onPointerMove={followPointer} onPointerLeave={resetPointer}>
        {sparks.map((spark, index) => <i key={index} className="constellation-spark" style={{ left: `${spark.x}%`, top: `${spark.y}%`, width: spark.size, height: spark.size }} />)}
        <div className="constellation-orbit orbit-one" />
        <div className="constellation-orbit orbit-two" />
        <svg className="constellation-links" viewBox="0 0 720 420" preserveAspectRatio="xMidYMid meet">
          <path d="M126 128 326 75 510 150 600 280 445 320 245 275Z" />
          <path d="M126 128 245 275M326 75 445 320M510 150 445 320M245 275 600 280" />
          <path className="constellation-link-accent" d="M126 128Q220 200 245 275M326 75Q380 175 445 320" />
        </svg>
        {points.map((point, index) => (
          <span key={point.label} className={point.className} style={{ left: `${point.x / 7.2}%`, top: `${point.y / 4.2}%`, animationDelay: `${index * -0.6}s` }}>
            <i />{point.label}
          </span>
        ))}
        <span className="constellation-core"><i />PJ</span>
        <span className="constellation-coordinate coordinate-one">FIG. 01 &nbsp; / &nbsp; WORKING MODEL</span>
        <span className="constellation-coordinate coordinate-two">IDEA → SYSTEM → IMPACT</span>
      </div>
      <figcaption>Connecting the details to the whole.</figcaption>
    </figure>
  );
}
