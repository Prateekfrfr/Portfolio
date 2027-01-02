"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ basePath = "" }: { basePath?: string }) {
  const header = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const reducedMotion = useReducedMotion();
  const route = (href: string) => `${basePath}${href}`;

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (document.documentElement.dataset.heroPinned === "true") {
        setHidden(false);
        previousY = currentY;
        return;
      }
      if (currentY < 40 || currentY < previousY - 4) setHidden(false);
      else if (currentY > previousY + 4) setHidden(true);
      previousY = currentY;
    };

    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      const stage = active?.target.getAttribute("data-stage");
      if (stage) element.dataset.stage = stage;
    }, { rootMargin: "-46% 0px -46% 0px", threshold: 0 });

    document.querySelectorAll<HTMLElement>("[data-stage]:not(.impact-stage)").forEach((stage) => observer.observe(stage));
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      ref={header}
      className="site-header"
      data-stage="home"
      data-hidden={hidden ? "true" : "false"}
      initial={false}
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="wordmark" href={route("#home")}>Prateek Jha</a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => <a key={item.label} href={route(item.href)}>{item.label}</a>)}
      </nav>
      <div className="header-tools">
        <CommandPalette />
        <ThemeToggle />
        <a className="resume-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</a>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => <a key={item.label} href={route(item.href)}>{item.label}</a>)}
          </nav>
        </details>
      </div>
    </motion.header>
  );
}
