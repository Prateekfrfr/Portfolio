"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { portfolioEase } from "./motion-ease";

gsap.registerPlugin(SplitText);

export function HeadlineMotion() {
  useGSAP(() => {
    const heading = document.querySelector<HTMLElement>("#hero-title");
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      onSplit: (instance) => gsap.from(instance.lines, {
        yPercent: 105,
        autoAlpha: 0,
        duration: 0.62,
        stagger: 0.075,
        ease: portfolioEase,
      }),
    });

    return () => split?.revert();
  });

  return null;
}
