"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Command } from "cmdk";

const email = "jhaprateek2503@gmail.com";
const github = "https://github.com/Prateekfrfr";
const resume = "/resume.pdf";

function subscribeToPlatform() {
  return () => undefined;
}

function getPlatformShortcut() {
  return /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘ K" : "Ctrl K";
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const shortcut = useSyncExternalStore(subscribeToPlatform, getPlatformShortcut, () => "Ctrl K");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const openFromMobile = () => setOpen(true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio-open-commands", openFromMobile);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio-open-commands", openFromMobile);
    };
  }, []);

  function jumpTo(id: string) {
    setOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio-command-scroll", { detail: { id } }));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      const link = document.createElement("a");
      link.href = `mailto:${email}`;
      link.click();
    }
    setOpen(false);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function replayHero() {
    setOpen(false);
    document.querySelector<HTMLButtonElement>(".replay-button")?.click();
  }

  function openExternal(url: string) {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function openPalette() {
    window.dispatchEvent(new Event("portfolio-open-commands"));
  }

  return (
    <>
      <button className="command-trigger" type="button" aria-haspopup="dialog" onClick={openPalette}>
        <kbd>{shortcut}</kbd>
      </button>
      <button className="command-trigger-mobile" type="button" aria-label="Open command palette" aria-haspopup="dialog" onClick={openPalette}>
        <kbd>{shortcut === "⌘ K" ? "⌘K" : "Ctrl K"}</kbd>
      </button>
      <Command.Dialog open={open} onOpenChange={setOpen} label="Portfolio commands">
        <div className="command-panel">
          <Command.Input placeholder="Search sections and actions…" aria-label="Search portfolio commands" />
          <Command.List>
            <Command.Empty>No matching command.</Command.Empty>
            <Command.Group heading="Navigate">
              <Command.Item onSelect={() => jumpTo("work")}>Selected work</Command.Item>
              <Command.Item onSelect={() => jumpTo("experience")}>Experience</Command.Item>
              <Command.Item onSelect={() => jumpTo("about")}>About</Command.Item>
              <Command.Item onSelect={() => jumpTo("contact")}>Contact</Command.Item>
            </Command.Group>
            <Command.Separator />
            <Command.Group heading="Actions">
              <Command.Item onSelect={copyEmail}>{copied ? "Email copied" : "Copy email"}</Command.Item>
              <Command.Item onSelect={() => openExternal(github)}>Open GitHub</Command.Item>
              <Command.Item onSelect={() => openExternal(resume)}>Open résumé</Command.Item>
              <Command.Item onSelect={replayHero}>Replay hero graph</Command.Item>
            </Command.Group>
          </Command.List>
          <p className="command-hint"><kbd>↑</kbd><kbd>↓</kbd> to navigate <kbd>↵</kbd> to select <kbd>Esc</kbd> to close</p>
        </div>
      </Command.Dialog>
      <span className="command-status" aria-live="polite">{copied ? "Email copied" : ""}</span>
    </>
  );
}
