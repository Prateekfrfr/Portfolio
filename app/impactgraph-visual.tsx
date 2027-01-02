"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  { id: "changed", title: "Changed code", detail: "source change", className: "impact-node-source" },
  { id: "contract", title: "Exported contract", detail: "public surface", className: "impact-node-contract" },
  { id: "consumers", title: "Consumers", detail: "related modules", className: "impact-node-consumers" },
  { id: "tests", title: "Likely tests", detail: "review candidates", className: "impact-node-tests" },
];

export function ImpactGraphVisual() {
  const root = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [replay, setReplay] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const target = root.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, { threshold: 0.22 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useGSAP(() => {
    const target = root.current;
    if (!target || !inView || reducedMotion) return;

    const timeline = gsap.timeline({ paused: true });
    timeline.fromTo(".impact-edge", { strokeDashoffset: 1 }, {
      strokeDashoffset: 0,
      duration: 0.58,
      stagger: 0.16,
      ease: "power2.inOut",
    });
    timeline.fromTo(".impact-node", {
      scale: 0.94,
      transformOrigin: "50% 50%",
    }, {
      scale: 1,
      duration: 0.28,
      stagger: 0.1,
      ease: "back.out(1.5)",
    }, "-=0.26");

    const trigger = ScrollTrigger.create({
      trigger: target,
      start: "top 82%",
      once: true,
      onEnter: () => timeline.play(),
    });
    return () => {
      trigger.kill();
      timeline.kill();
    };
  }, { scope: root, dependencies: [inView, replay, reducedMotion], revertOnUpdate: true });

  return (
    <div className="impact-visual" ref={root}>
      <div className="impact-visual-heading">
        <span>ImpactGraph</span>
        <span>Code impact map</span>
      </div>
      <div className="impact-map" data-active={active ?? undefined}>
        <svg className="impact-map-lines" viewBox="0 0 760 440" preserveAspectRatio="none" aria-hidden="true">
          <path className="impact-edge" data-edge="contract" pathLength="1" d="M 155 220 C 250 220 265 220 364 220" />
          <path className="impact-edge" data-edge="consumers" pathLength="1" d="M 364 220 C 455 220 470 112 594 112" />
          <path className="impact-edge" data-edge="tests" pathLength="1" d="M 364 220 C 455 220 470 328 594 328" />
          <path className="impact-edge impact-edge-mobile" data-edge="contract" pathLength="1" d="M 380 57 C 380 105 380 130 380 188" />
          <path className="impact-edge impact-edge-mobile" data-edge="consumers" pathLength="1" d="M 380 188 C 320 250 270 300 205 352" />
          <path className="impact-edge impact-edge-mobile" data-edge="tests" pathLength="1" d="M 380 188 C 440 250 490 300 555 352" />
          <circle className="impact-map-hub" cx="364" cy="220" r="8" />
        </svg>
        {nodes.map((node) => (
          <button
            className={`impact-node ${node.className}`}
            type="button"
            key={node.id}
            aria-label={`Trace ${node.title} in the change map`}
            onPointerEnter={() => setActive(node.id)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(node.id)}
            onBlur={() => setActive(null)}
          >
            <strong>{node.title}</strong>
            <span>{node.detail}</span>
          </button>
        ))}
      </div>
      <div className="impact-visual-footer">
        <p aria-live="polite">{active ? `${nodes.find((node) => node.id === active)?.title} in the change path` : "Changed code → contract → consumers and likely tests"}</p>
        <button type="button" className="impact-replay" onClick={() => setReplay((value) => value + 1)}>Replay map</button>
      </div>
    </div>
  );
}
