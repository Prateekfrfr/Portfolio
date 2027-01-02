"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const analysis = [
  { tension: 0, scenes: 0, characters: 0 },
  { tension: 8, scenes: 1, characters: 0 },
  { tension: 21, scenes: 1, characters: 0 },
  { tension: 38, scenes: 1, characters: 1 },
  { tension: 48, scenes: 1, characters: 2 },
  { tension: 64, scenes: 1, characters: 2 },
  { tension: 82, scenes: 1, characters: 2 },
];

function typed(text: string, prefix: string) {
  return Array.from(text, (character, index) => (
    <span className="sceneweave-char" key={`${prefix}-${index}`}>{character === " " ? "\u00a0" : character}</span>
  ));
}

export function SceneweaveVisual({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [revised, setRevised] = useState(false);
  const [replayToken, setReplayToken] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) {
        setAnalysisStep(6);
        setRevised(true);
        const phrase = root.current?.querySelector<HTMLElement>("[data-replace-word]");
        if (phrase) phrase.textContent = "an hour ago.";
      }
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const surface = root.current;
    if (!surface || reducedMotion) return;
    const cursors = Array.from(surface.querySelectorAll<HTMLElement>("[data-writer-cursor]"));
    const characters = Array.from(surface.querySelectorAll<HTMLElement>(".sceneweave-char"));
    const phrase = surface.querySelector<HTMLElement>("[data-replace-word]");
    const loopHold = { value: 0 };
    const reset = () => {
      setAnalysisStep(0);
      setRevised(false);
      if (phrase) {
        phrase.textContent = "yesterday.";
        gsap.set(phrase, { backgroundColor: "transparent", color: "inherit" });
      }
      gsap.set(characters, { autoAlpha: 0, y: 3 });
      gsap.set(cursors, { autoAlpha: 0, y: 2 });
    };
    reset();

    const sequence = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.15 });
    const typeLine = (selector: string, start: number, duration: number, step: number) => {
      const line = surface.querySelector<HTMLElement>(selector);
      const letters = Array.from(line?.querySelectorAll<HTMLElement>(".sceneweave-char") ?? []);
      const cursor = line?.querySelector<HTMLElement>("[data-writer-cursor]");
      if (cursor) {
        sequence.to(cursor, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power1.out" }, start);
        sequence.to(cursor, { autoAlpha: 0, duration: 0.12, ease: "power1.in" }, start + duration + 0.03);
      }
      sequence.to(letters, {
        autoAlpha: 1,
        y: 0,
        duration: 0.014,
        ease: "none",
        stagger: (index) => index * duration / Math.max(letters.length, 1) + ((index * 17) % 7) * 0.003,
      }, start);
      sequence.call(() => setAnalysisStep(step), undefined, start + duration + 0.04);
    };

    typeLine("[data-line='heading']", 0.15, 1.05, 1);
    typeLine("[data-line='action-one']", 0.78, 1.28, 2);
    typeLine("[data-line='asha-first']", 2.22, 1.14, 3);
    typeLine("[data-line='kabir']", 3.02, 1.02, 4);
    typeLine("[data-line='action-two']", 5.12, 0.88, 5);
    typeLine("[data-line='asha-last']", 7.02, 0.76, 6);
    sequence.call(() => setRevised(true), undefined, 9.34);
    sequence.call(() => {
      if (!phrase) return;
      gsap.to(phrase, { backgroundColor: "#ffe89a", color: "#1f251e", duration: 0.2, ease: "power1.out" });
    }, undefined, 9.35);
    sequence.call(() => {
      if (!phrase) return;
      phrase.textContent = "an hour ago.";
      gsap.to(phrase, { backgroundColor: "transparent", color: "inherit", duration: 0.42, ease: "power1.out" });
    }, undefined, 10.13);
    sequence.to(loopHold, { value: 1, duration: 1.45, ease: "none" }, 10.55);
    sequence.eventCallback("onRepeat", reset);
    timeline.current = sequence;
    return () => {
      sequence.kill();
      timeline.current = null;
    };
  }, [reducedMotion, replayToken]);

  useEffect(() => {
    if (!timeline.current) return;
    if (active) timeline.current.play();
    else timeline.current.pause();
  }, [active, replayToken, reducedMotion]);

  const replay = () => {
    if (reducedMotion) return;
    setReplayToken((value) => value + 1);
  };
  const currentAnalysis = analysis[analysisStep];
  const tensionPoints = [
    [0, 40], [22, 34], [43, 38], [64, 26], [85, 32], [108, 15], [132, 27], [154, 8], [180, 16],
  ].slice(0, Math.max(2, Math.ceil(currentAnalysis.tension / 12) + 2)).map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <div className="sceneweave-demo project-demo" ref={root} data-revised={revised ? "true" : "false"} aria-label="Sceneweave collaborative screenplay editor demo">
      <div className="sceneweave-toolbar">
        <div className="sceneweave-brand"><span className="sceneweave-brand-mark" aria-hidden="true">S</span><strong>Sceneweave</strong><span className="sceneweave-demo-label">DEMO</span></div>
        <div className="sceneweave-toolbar-actions"><span>Saved just now</span><span className="sceneweave-avatar">PJ</span><span className="sceneweave-avatar co">K</span></div>
      </div>
      <div className="sceneweave-docbar"><div><span>Screenplays</span><b>/</b><strong>Untitled screenplay</strong></div><span className="sceneweave-doc-state"><i />Live collaboration</span></div>
      <div className="sceneweave-workspace">
        <div className="sceneweave-paper">
          <div className="sceneweave-page-heading"><span>SCENE 01</span><span>PAGE 01 / 12</span></div>
          <div className="sceneweave-script">
            <div className="sceneweave-script-line sceneweave-script-heading" data-line="heading">
              <span className="sceneweave-char">I</span>{typed("NT. HOSTEL ROOM - NIGHT", "heading")}
              <span className="sceneweave-writer-cursor you" data-writer-cursor><i />You</span>
            </div>
            <div className="sceneweave-script-line sceneweave-action" data-line="action-one">
              {typed("A laptop glows. Rain on the window.", "action-one")}
              <span className="sceneweave-writer-cursor co" data-writer-cursor><i />Co-writer</span>
            </div>
            <div className="sceneweave-script-line sceneweave-dialogue" data-line="asha-first">
              <strong>{typed("ASHA", "asha-name")}</strong>
              <span>{typed("It worked ", "asha-first-prefix")}<span className="sceneweave-char" data-replace-word>yesterday.</span></span>
              <span className="sceneweave-writer-cursor you" data-writer-cursor><i />You</span>
            </div>
            <div className="sceneweave-script-line sceneweave-dialogue" data-line="kabir">
              <strong>{typed("KABIR", "kabir-name")}</strong>
              <span>{typed("What changed?", "kabir")}</span>
              <span className="sceneweave-writer-cursor co" data-writer-cursor><i />Co-writer</span>
            </div>
            <div className="sceneweave-script-line sceneweave-action sceneweave-action-short" data-line="action-two">
              {typed("She scrolls. Stops.", "action-two")}
              <span className="sceneweave-writer-cursor co" data-writer-cursor><i />Co-writer</span>
            </div>
            <div className="sceneweave-script-line sceneweave-dialogue sceneweave-dialogue-last" data-line="asha-last">
              <strong>{typed("ASHA", "asha-last-name")}</strong>
              <span>{typed("Everything.", "asha-last")}</span>
              <span className="sceneweave-writer-cursor you" data-writer-cursor><i />You</span>
            </div>
          </div>
          <div className="sceneweave-paper-footer"><span>⌘ + enter</span><span>continue scene</span><span>72% zoom</span></div>
        </div>
        <aside className="sceneweave-analysis">
          <div className="sceneweave-analysis-heading"><div><span>AI STORY ANALYSIS</span><strong>Scene pulse</strong></div><span className="sceneweave-analysis-spark">✦</span></div>
          <div className="sceneweave-tension"><div><span>Tension</span><strong>{currentAnalysis.tension}<small>/ 100</small></strong></div>
            <svg viewBox="0 0 180 48" preserveAspectRatio="none" aria-label={`Tension rising to ${currentAnalysis.tension} out of 100`}><path className="sceneweave-tension-base" d="M0 42H180" /><polyline points={tensionPoints} /></svg>
          </div>
          <div className="sceneweave-analysis-stats"><div><span>Scenes</span><strong>{currentAnalysis.scenes}<small> in draft</small></strong></div><div><span>Characters</span><strong>{currentAnalysis.characters}<small> introduced</small></strong></div></div>
          <div className="sceneweave-analysis-note"><span className="sceneweave-note-icon">✦</span><p>{analysisStep >= 6 ? "A new detail sharpens the scene's urgency." : analysisStep >= 4 ? "The exchange deepens the central tension." : "Story signals update as the scene takes shape."}</p></div>
          <div className="sceneweave-analysis-foot"><span>Analysis updates with the draft</span><span>DEMO</span></div>
        </aside>
      </div>
      <div className="project-demo-footer"><span>Simulated co-writing session · story analysis</span><button type="button" className="project-demo-replay" onClick={replay}>Replay scene <span aria-hidden="true">↻</span></button></div>
    </div>
  );
}
