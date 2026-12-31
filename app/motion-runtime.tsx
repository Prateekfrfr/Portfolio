"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function MotionRuntime() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    const handleCommandScroll = (event: Event) => {
      const { id } = (event as CustomEvent<{ id: string }>).detail;
      const target = document.getElementById(id);
      if (!target) return;
      window.history.replaceState(null, "", `#${id}`);
      if (lenisRef.current && !preference.matches) lenisRef.current.scrollTo(target, { offset: -88 });
      else target.scrollIntoView({ behavior: "auto", block: "start" });
    };
    window.addEventListener("portfolio-command-scroll", handleCommandScroll);
    return () => {
      preference.removeEventListener("change", update);
      window.removeEventListener("portfolio-command-scroll", handleCommandScroll);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    const advanceScroll = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(advanceScroll);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(advanceScroll);
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
    };
  }, [reducedMotion]);

  return null;
}
