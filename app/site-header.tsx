"use client";

import { CommandPalette } from "./command-palette";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ basePath = "" }: { basePath?: string }) {
  const route = (href: string) => `${basePath}${href}`;

  return (
    <header className="site-header">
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
    </header>
  );
}
