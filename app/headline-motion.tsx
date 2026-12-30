"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { portfolioEase } from "./motion-ease";

gsap.registerPlugin(SplitText);

export function HeadlineMotion() {
  useEffect(() => {
    const heading = document.querySelector<HTMLElement>("#hero-title");
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let split: SplitText | undefined;
    const context = gsap.context(() => {
      split = SplitText.create(heading, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (instance) => gsap.from(instance.lines, {
          y: 8,
          autoAlpha: 0,
          duration: 0.68,
          stagger: 0.05,
          ease: portfolioEase,
        }),
      });
    }, heading);

    return () => {
      split?.revert();
      context.revert();
    };
  }, []);

  return null;
}
