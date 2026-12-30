"use client";

import { useEffect, useSyncExternalStore } from "react";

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

  function toggleTheme() {
    const nextIsDark = !isDark;
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", nextIsDark ? "dark" : "light");
    window.dispatchEvent(new Event(themeChangeEvent));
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
