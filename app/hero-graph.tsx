"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

const ImpactScene = dynamic(() => import("./hero-scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: () => null,
});

const repositoryTiles = Array.from({ length: 54 }, (_, index) => index);

const files = [
  { id: "changed", label: "lib/auth/session.ts", detail: "Changed in the example pull request." },
  { id: "middleware", label: "middleware.ts", detail: "A consumer of getSession." },
  { id: "api", label: "api/me/route.ts", detail: "A consumer of getSession." },
  { id: "dashboard", label: "dashboard/page.tsx", detail: "A consumer of getSession." },
  { id: "middleware-test", label: "middleware.test.ts", detail: "A likely test for the changed behavior." },
  { id: "me-test", label: "me.test.ts", detail: "A likely test for the changed behavior." },
] as const;

type FileId = (typeof files)[number]["id"];
type TiltTarget = { x: number; y: number };

export function HeroGraph() {
  const tiltTarget = useRef<TiltTarget>({ x: 0, y: 0 });
  const invalidateRef = useRef<(() => void) | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [replay, setReplay] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeFile, setActiveFile] = useState<FileId | null>(null);
  const [showPaths, setShowPaths] = useState(false);
  const registerInvalidate = useCallback((invalidate: (() => void) | null) => {
    invalidateRef.current = invalidate;
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    invalidateRef.current?.();
  }, [activeFile]);

  function tiltScene(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const limit = Math.PI / 30;
    tiltTarget.current = {
      x: Math.max(-limit, Math.min(limit, y * 2 * limit)),
      y: Math.max(-limit, Math.min(limit, x * 2 * limit)),
    };
    invalidateRef.current?.();
  }

  function resetTilt() {
    tiltTarget.current = { x: 0, y: 0 };
    invalidateRef.current?.();
  }

  const selected = files.find((file) => file.id === activeFile);

  return (
    <figure className="hero-graph">
      <div
        id="hero-graph-stage"
        className="graph-stage"
        data-scene-ready={sceneReady ? "true" : undefined}
        data-show-paths={showPaths ? "true" : undefined}
        onPointerMove={tiltScene}
        onPointerLeave={resetTilt}
      >
        <div className="repo-floor" aria-hidden="true">
          {repositoryTiles.map((tile) => <span className="repo-tile" key={tile} />)}
        </div>
        <svg className="trace-lines" viewBox="0 0 720 390" aria-hidden="true">
          <path className="trace trace-changed" d="M181 199 C248 151 287 116 358 113" />
          <path className="trace trace-changed" d="M181 199 C275 174 322 180 375 203" />
          <path className="trace trace-changed" d="M181 199 C267 234 311 263 385 286" />
          <path className="trace trace-tests" d="M375 203 C451 164 497 133 559 130" />
          <path className="trace trace-tests" d="M385 286 C464 250 507 215 570 211" />
          <circle className="trace-dot dot-changed" cx="181" cy="199" r="6" />
          <circle className="trace-dot dot-affected" cx="358" cy="113" r="5" />
          <circle className="trace-dot dot-affected" cx="375" cy="203" r="5" />
          <circle className="trace-dot dot-affected" cx="385" cy="286" r="5" />
          <circle className="trace-dot dot-tests" cx="559" cy="130" r="5" />
          <circle className="trace-dot dot-tests" cx="570" cy="211" r="5" />
        </svg>
        <div className="file-card file-changed"><span className="file-lines" /><span className="file-tag">lib/auth/session.ts</span></div>
        <div className="file-card file-consumer consumer-one"><span className="file-lines" /><span className="file-tag">middleware.ts</span></div>
        <div className="file-card file-consumer consumer-two"><span className="file-lines" /><span className="file-tag">api/me/route.ts</span></div>
        <div className="file-card file-consumer consumer-three"><span className="file-lines" /><span className="file-tag">dashboard/page.tsx</span></div>
        <div className="file-card file-test test-one"><span className="file-lines" /><span className="file-tag">middleware.test.ts</span></div>
        <div className="file-card file-test test-two"><span className="file-lines" /><span className="file-tag">me.test.ts</span></div>
        <ImpactScene
          activeFile={activeFile}
          replay={replay}
          reducedMotion={reducedMotion}
          tiltTarget={tiltTarget}
          registerInvalidate={registerInvalidate}
          onFirstFrame={() => setSceneReady(true)}
        />
        <div className="file-controls" aria-label="Files in the example pull request">
          {files.map((file) => (
            <button
              className={"file-control file-control-" + file.id + (activeFile === file.id ? " is-active" : "")}
              type="button"
              key={file.id}
              aria-label={file.label + ". " + file.detail}
              aria-describedby="graph-file-explanation"
              onPointerEnter={() => setActiveFile(file.id)}
              onPointerLeave={() => setActiveFile(null)}
              onFocus={() => setActiveFile(file.id)}
              onBlur={() => setActiveFile(null)}
            >
              {file.label}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="graph-caption">
        <span>ImpactGraph tracing an example pull request</span>
        <span id="graph-file-explanation" className="graph-file-explanation" aria-live="polite">
          {selected?.detail ?? "Hover or focus a file to see its role."}
        </span>
        <button className="replay-button" type="button" onClick={() => { setSceneReady(false); setReplay((value) => value + 1); }}>
          Replay
        </button>
        <button className="mobile-file-toggle" type="button" aria-expanded={showPaths} onClick={() => setShowPaths((value) => !value)}>
          {showPaths ? "Hide file paths" : "Show file paths"}
        </button>
        <ul className="graph-legend" aria-label="Graph legend">
          <li><i className="legend-dot changed" />Changed</li>
          <li><i className="legend-dot affected" />Affected</li>
          <li><i className="legend-dot tests" />Likely tests</li>
        </ul>
      </figcaption>
    </figure>
  );
}
