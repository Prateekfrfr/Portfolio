"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";

const themeChangeEvent = "portfolio-theme-change";

function getCurrentTheme() {
  if (typeof document === "undefined") return false;
  const selectedTheme = document.documentElement.dataset.theme;
  if (selectedTheme) return selectedTheme === "dark";
  return true;
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToTheme, getCurrentTheme, () => false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const nextIsDark = storedTheme ? storedTheme === "dark" : true;

    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  function applyTheme(nextIsDark: boolean) {
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", nextIsDark ? "dark" : "light");
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextIsDark = !isDark;
    const root = document.documentElement;
    const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!motionAllowed || !document.startViewTransition) {
      applyTheme(nextIsDark);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty("--theme-reveal-x", `${x}px`);
    root.style.setProperty("--theme-reveal-y", `${y}px`);
    root.style.setProperty("--theme-reveal-radius", `${radius}px`);
    root.dataset.themeTransition = "true";
    const transition = document.startViewTransition(() => applyTheme(nextIsDark));
    const cleanup = () => {
      delete root.dataset.themeTransition;
      root.style.removeProperty("--theme-reveal-x");
      root.style.removeProperty("--theme-reveal-y");
      root.style.removeProperty("--theme-reveal-radius");
    };
    void transition.finished.then(cleanup, cleanup);
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
