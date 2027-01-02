"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, FocusEvent, PointerEvent } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "./projects";

gsap.registerPlugin(ScrollTrigger);

const sampleCount = 120;
const lanes = [0.18, 0.39, 0.61, 0.82];
const names = projects.map((project) => project.visual);

type DrawValue = { value: number };
type ThreadLine = {
  kind: "guide" | "thread";
  index: number;
  lane: number;
  f1: number;
  f2: number;
  p1: number;
  p2: number;
  direction: -1 | 1;
  offsets: Float32Array;
  draw: DrawValue;
  endX: number;
  emphasis: number;
};

type RenderState = { a: number; b: number; guideOpacity: number };

function randomFrom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function parameters(seed: number) {
  const random = randomFrom(seed);
  return {
    f1: 0.8 + random(),
    f2: 2 + random() * 1.5,
    p1: random() * Math.PI * 2,
    p2: random() * Math.PI * 2,
    direction: random() < 0.5 ? -1 as const : 1 as const,
  };
}

function createLines(): ThreadLine[] {
  const guides = Array.from({ length: 18 }, (_, index) => ({
    ...parameters(0x5eed + index * 0x9e37),
    kind: "guide" as const,
    index,
    lane: 0.06 + (index / 17) * 0.88,
    offsets: new Float32Array(sampleCount),
    draw: { value: 0 },
    endX: 0,
    emphasis: 0,
  }));

  const threads = lanes.map((lane, index) => ({
    ...parameters(0xc0b017 + index * 0x7123),
    kind: "thread" as const,
    index,
    lane,
    offsets: new Float32Array(sampleCount),
    draw: { value: 0 },
    endX: 0,
    emphasis: 0,
  }));

  return [...guides, ...threads];
}

function smoothstep(start: number, end: number, value: number) {
  if (end <= start) return value >= start ? 1 : 0;
  const amount = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return amount * amount * (3 - 2 * amount);
}

function expoInverse(value: number) {
  const progress = Math.max(0, Math.min(0.999, value));
  return -Math.log2(1 - progress) / 10;
}

export function HeroThreads() {
  const hero = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<Array<HTMLAnchorElement | null>>([]);
  const lines = useRef<ThreadLine[]>(createLines());
  const renderState = useRef<RenderState>({ a: 0.3, b: 0.68, guideOpacity: 1 });
  const cursor = useRef<{ x: number; y: number } | null>(null);
  const activeThread = useRef<number | null>(null);
  const reduced = useRef(false);
  const drawNow = useRef<(() => void) | null>(null);
  const timing = useRef({ startedAt: 0, lastFrame: 0 });

  useEffect(() => {
    const root = scene.current;
    const element = canvas.current;
    const context = element?.getContext("2d", { alpha: true });
    if (!root || !element || !context) return;

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let visible = true;
    let destroyed = false;
    let frameId = 0;
    let palette = { guide: "#3a4466", threads: ["#7c93ff", "#3fcb8c", "#ff7a5c", "#c08bea"] };
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = motionPreference.matches;

    const readPalette = () => {
      const style = getComputedStyle(document.documentElement);
      palette = {
        guide: style.getPropertyValue("--hero-thread-grey").trim() || palette.guide,
        threads: names.map((name, index) => style.getPropertyValue(`--hero-thread-${name}`).trim() || palette.threads[index]),
      };
    };

    const resize = () => {
      const bounds = root.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.max(1, Math.round(width * pixelRatio));
      element.height = Math.max(1, Math.round(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      for (const line of lines.current) {
        if (line.kind === "guide") {
          line.endX = width;
        } else {
          const label = labels.current[line.index];
          const labelBounds = label?.getBoundingClientRect();
          line.endX = labelBounds ? Math.max(0, labelBounds.left - bounds.left - 16) : width * 0.78;
        }
      }
      drawNow.current?.();
    };

    const paint = (timestamp: number) => {
      if (destroyed || !width || !height) return;
      if (!timing.current.startedAt) timing.current.startedAt = timestamp;
      const mobile = width < 768;
      const seconds = reduced.current || mobile ? 0 : (timestamp - timing.current.startedAt) / 1000;
      const step = timing.current.lastFrame ? Math.min(50, Math.max(0, timestamp - timing.current.lastFrame)) : 16;
      timing.current.lastFrame = timestamp;
      const pointer = width >= 768 && !reduced.current ? cursor.current : null;
      const state = renderState.current;
      const active = activeThread.current;
      const guideCount = mobile ? 0 : 18;
      context.clearRect(0, 0, width, height);

      for (const line of lines.current) {
        if (line.kind === "guide" && line.index >= guideCount) continue;
        const selected = line.kind === "thread" && line.index === active;
        const targetEmphasis = active === null ? 0 : 1;
        line.emphasis += (targetEmphasis - line.emphasis) * Math.min(1, step / 200);
        const progress = Math.max(0, Math.min(1, line.draw.value));
        const drawable = progress * (sampleCount - 1);
        if (drawable <= 0.05) continue;
        const endSample = Math.min(sampleCount - 1, Math.ceil(drawable));
        const lineWidth = line.kind === "thread" ? 3.5 + (selected ? line.emphasis * 2.5 : 0) : 1;
        const alpha = selected ? 1 : (line.kind === "guide" ? state.guideOpacity : 1) * (1 - line.emphasis * 0.75);
        context.globalAlpha = alpha;
        context.strokeStyle = line.kind === "guide" ? palette.guide : palette.threads[line.index];
        context.lineWidth = lineWidth;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.beginPath();

        for (let point = 0; point <= endSample; point += 1) {
          const x = (point / (sampleCount - 1)) * line.endX;
          const u = x / Math.max(1, width);
          const tangleY = height * (
            0.5
            + 0.28 * Math.sin(Math.PI * 2 * line.f1 * u + line.p1 + 0.25 * line.direction * seconds)
            + 0.16 * Math.sin(Math.PI * 2 * line.f2 * u + line.p2 - 0.18 * line.direction * seconds)
          );
          const straightY = line.lane * height;
          const order = mobile && reduced.current ? 1 : smoothstep(state.a, state.b, u);
          const curveY = mobile
            ? straightY + height * 0.10 * Math.sin(Math.PI * 2 * 0.8 * u + 0.5)
            : tangleY;
          let y = curveY + (straightY - curveY) * order;
          let offset = 0;
          if (pointer) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 140) {
              const away = Math.sign(dy) || (dx < 0 ? -1 : 1);
              const force = (1 - distance / 140) ** 2 * 28 * (1 - 0.6 * order) * away;
              offset = force;
            }
          }
          line.offsets[point] += (offset - line.offsets[point]) * 0.12;
          y += line.offsets[point];

          if (point === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
      context.globalAlpha = 1;
    };

    const requestFrame = () => {
      if (frameId || destroyed || !visible || document.hidden || reduced.current) return;
      frameId = window.requestAnimationFrame((timestamp) => {
        frameId = 0;
        paint(timestamp);
        requestFrame();
      });
    };

    const updateMotion = () => {
      reduced.current = motionPreference.matches;
      if (reduced.current) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        timing.current = { startedAt: 0, lastFrame: 0 };
        renderState.current = { a: 0.3, b: 0.68, guideOpacity: 1 };
        lines.current.forEach((line) => { line.draw.value = 1; });
        paint(performance.now());
      } else {
        timing.current = { startedAt: 0, lastFrame: 0 };
        requestFrame();
      }
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) requestFrame();
      else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { threshold: 0.01 });
    intersection.observe(root);

    const observer = new ResizeObserver(resize);
    observer.observe(root);
    const themeObserver = new MutationObserver(() => {
      readPalette();
      paint(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onVisibility = () => {
      if (document.hidden) {
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else requestFrame();
    };
    document.addEventListener("visibilitychange", onVisibility);
    motionPreference.addEventListener("change", updateMotion);
    readPalette();
    drawNow.current = () => paint(performance.now());
    resize();
    if (reduced.current) paint(performance.now());
    else requestFrame();
    void document.fonts.ready.then(() => {
      if (!destroyed) resize();
    });

    return () => {
      destroyed = true;
      if (frameId) window.cancelAnimationFrame(frameId);
      intersection.disconnect();
      observer.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionPreference.removeEventListener("change", updateMotion);
      drawNow.current = null;
    };
  }, []);

  useGSAP(() => {
    const root = hero.current;
    const sceneRoot = scene.current;
    if (!root || !sceneRoot) return;

    const titleLines = gsap.utils.toArray<HTMLElement>(".hero-title-line", root);
    const copy = root.querySelector<HTMLElement>(".hero-copy");
    const reveal = root.querySelector<HTMLElement>(".hero-project-reveal");
    const labelNodes = labels.current.filter((label): label is HTMLAnchorElement => Boolean(label));
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: reduce)", () => {
      lines.current.forEach((line) => { line.draw.value = 1; });
      renderState.current = { a: 0.3, b: 0.68, guideOpacity: 1 };
      gsap.set(titleLines, { clearProps: "all" });
      gsap.set(root.querySelectorAll(".hero-intro, .hero-actions"), { clearProps: "all" });
      gsap.set(labelNodes, { autoAlpha: 1 });
      if (reveal) gsap.set(reveal, { autoAlpha: 0 });
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!copy || !reveal) return;
      lines.current.forEach((line) => { line.draw.value = 0; });
      renderState.current = { a: 0.3, b: 0.68, guideOpacity: 1 };
      gsap.set(root.querySelectorAll(".hero-intro, .hero-actions"), { y: 12, autoAlpha: 0 });
      gsap.set(labelNodes, { autoAlpha: 0 });
      gsap.set(reveal, { autoAlpha: 0, clipPath: "circle(4px at 80% 68%)" });

      const load = gsap.timeline();
      load.fromTo(titleLines,
        { yPercent: 110, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: "expo.out",
          clearProps: "transform,opacity,visibility",
        },
        0,
      );
      load.to(root.querySelectorAll(".hero-intro, .hero-actions"), {
        y: 0,
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: "expo.out",
      }, 0.45);

      const sceneBounds = sceneRoot.getBoundingClientRect();
      const threads = lines.current.filter((line) => line.kind === "thread");
      lines.current.filter((line) => line.kind === "guide").forEach((line) => {
        load.to(line.draw, { value: 1, duration: 1.2, ease: "expo.out" }, 0.3 + line.index * 0.012);
      });
      threads.forEach((line) => {
        const start = 0.3 + line.index * 0.08;
        const label = labelNodes[line.index];
        const labelBounds = label?.getBoundingClientRect();
        const labelPosition = labelBounds ? (labelBounds.left - sceneBounds.left) / Math.max(1, sceneBounds.width) : 0.78;
        load.to(line.draw, { value: 1, duration: 1.2, ease: "expo.out" }, start);
        if (label) {
          const arrival = start + Math.max(0, expoInverse(labelPosition) * 1.2 - 0.25);
          load.fromTo(label, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "power1.out" }, arrival);
        }
      });

      const responsive = gsap.matchMedia();
      responsive.add("(max-width: 767px)", () => {
        Object.assign(renderState.current, { a: 0.1, b: 0.5, guideOpacity: 1 });
        const straighten = gsap.to(renderState.current, {
          a: -0.4,
          b: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top+=74px",
            end: "bottom 55%",
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          straighten.scrollTrigger?.kill();
          straighten.kill();
          Object.assign(renderState.current, { a: 0.3, b: 0.68, guideOpacity: 1 });
        };
      });
      responsive.add("(min-width: 768px)", () => {
        const scroll = gsap.timeline({ defaults: { ease: "none" } });
        scroll.to(renderState.current, { a: -0.4, b: 0, duration: 0.6 }, 0);
        scroll.to(renderState.current, { guideOpacity: 0, duration: 0.2 }, 0.6);
        scroll.to(copy, { autoAlpha: 0, duration: 0.2 }, 0.6);
        scroll.fromTo(reveal,
          { autoAlpha: 0, clipPath: "circle(4px at 80% 68%)" },
          { autoAlpha: 1, clipPath: "circle(150vmax at 80% 68%)", duration: 0.2 },
          0.8,
        );

        const pin = ScrollTrigger.create({
          trigger: root,
          start: "top top+=74px",
          end: "+=90%",
          pin: root,
          pinSpacing: "margin",
          scrub: 0.6,
          animation: scroll,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        });

        return () => {
          pin.kill();
        };
      });

      return () => responsive.revert();
    });

    return () => media.revert();
  }, { scope: hero });

  const setActive = (index: number | null) => {
    activeThread.current = index;
  };

  const updateCursor = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    cursor.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  const leaveLabel = (event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
  };

  return (
    <section className="hero" data-stage="home" aria-labelledby="hero-title" ref={hero}>
      <div className="hero-copy">
        <h1 id="hero-title">
          <span className="hero-title-mask"><span className="hero-title-line">I make complex systems</span></span>
          <span className="hero-title-mask"><span className="hero-title-line">easier to work with.</span></span>
        </h1>
        <div className="hero-bottomline">
          <p className="hero-intro">
            Full-stack developer and computer science student in Delhi. Open to software engineering internships.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See the work</a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>
        </div>
      </div>

      <div className="hero-threads" aria-label="Projects">
        <div className="thread-scene" ref={scene} onPointerMove={updateCursor} onPointerLeave={() => { cursor.current = null; }}>
          <canvas className="thread-canvas" ref={canvas} aria-hidden="true" />
          <nav className="thread-labels" aria-label="Projects">
            {projects.slice(0, 4).map((project, index) => (
              <a
                className={`thread-label thread-label-${index + 1}`}
                href={`#${project.slug}`}
                key={project.slug}
                ref={(element) => { labels.current[index] = element; }}
                style={{ "--thread-color": `var(--hero-thread-${names[index]})`, "--thread-lane": `${lanes[index] * 100}%` } as CSSProperties}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={leaveLabel}
              >
                {project.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="hero-project-reveal" aria-hidden="true" />
    </section>
  );
}
