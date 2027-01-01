"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioEase } from "./motion-ease";

gsap.registerPlugin(ScrollTrigger);

const stages = ["Diff", "Consumers", "Contracts", "Tests"] as const;
type Stage = (typeof stages)[number];

const diffLines = [
  { text: "export async function getSession(req: Request) {", kind: "" },
  { text: "  const token = readCookie(req, 'sid')", kind: "" },
  { text: "  - if (!token) return null", kind: "diff-removed" },
  { text: "  - return verify(token)", kind: "diff-removed" },
  { text: "  + if (!token) return { user: null }", kind: "diff-added" },
  { text: "  + return { user: await verify(token) }", kind: "diff-added" },
  { text: "}", kind: "" },
];

function StageContent({ stage }: { stage: Stage }) {
  if (stage === "Diff") {
    return (
      <div className="diff-pane">
        <p className="preview-path">lib/auth/session.ts</p>
        <pre aria-label="Sample session change"><code>{diffLines.map((line) => (
          <span className={line.kind} key={line.text}>{line.text}{"\n"}</span>
        ))}</code></pre>
      </div>
    );
  }

  if (stage === "Consumers") {
    return (
      <div className="impact-stage-grid">
        <div className="diff-pane stage-diff-context">
          <p className="preview-path">lib/auth/session.ts</p>
          <pre><code>{"export async function getSession(req: Request) {\n  const token = readCookie(req, 'sid')\n  + return { user: await verify(token) }\n}"}</code></pre>
        </div>
        <div className="consumer-pane">
          <p className="pane-heading">Consumers of <code>getSession</code></p>
          {["middleware.ts", "api/me/route.ts", "dashboard/page.tsx"].map((file) => (
            <div className="consumer-row" key={file}><code>{file}</code><span>imports getSession</span></div>
          ))}
        </div>
      </div>
    );
  }

  if (stage === "Contracts") {
    return (
      <div className="consumer-pane contract-pane">
        <p className="pane-heading">Sample exported contract</p>
        <div className="contract-signature"><code>getSession</code><span>(req: Request)</span><b>→</b><code>SessionResult</code></div>
        <p className="contract-result">The example changes the return shape from a nullable session to an object containing a nullable user.</p>
        <div className="contract-shape"><code>{"{ user: User | null }"}</code></div>
        <p className="preview-footnote">Illustrative contract from the sample pull request</p>
      </div>
    );
  }

  return (
    <div className="consumer-pane">
      <p className="pane-heading">Likely tests</p>
      {["middleware.test.ts", "me.test.ts"].map((file) => (
        <div className="consumer-row test-row" key={file}><code>{file}</code><span>candidate to review</span></div>
      ))}
      <p className="preview-footnote">Suggestions are not a test coverage score.</p>
    </div>
  );
}

export function ImpactPreview() {
  const [stage, setStage] = useState<Stage>("Consumers");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const preview = useRef<HTMLDivElement>(null);
  const selectedIndex = stages.indexOf(stage);

  useEffect(() => {
    const element = preview.current;
    if (!element) return;
    const desktopMotion = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let trigger: ScrollTrigger | undefined;
    const setup = () => {
      trigger?.kill();
      trigger = undefined;
      if (!desktopMotion.matches) return;
      trigger = ScrollTrigger.create({
        trigger: element,
        pin: element,
        start: "top 108px",
        end: () => `+=${Math.max(window.innerHeight * 1.45, 1200)}`,
        scrub: 0.25,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: ({ progress }) => {
          const next = stages[Math.min(stages.length - 1, Math.floor(progress * stages.length))];
          setStage((current) => current === next ? current : next);
        },
      });
      ScrollTrigger.refresh();
    };
    setup();
    desktopMotion.addEventListener("change", setup);
    return () => {
      desktopMotion.removeEventListener("change", setup);
      trigger?.kill();
    };
  }, []);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    let nextIndex = selectedIndex;
    if (event.key === "ArrowRight") nextIndex = (selectedIndex + 1) % stages.length;
    else if (event.key === "ArrowLeft") nextIndex = (selectedIndex - 1 + stages.length) % stages.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = stages.length - 1;
    else return;
    event.preventDefault();
    setStage(stages[nextIndex]);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div ref={preview} className="window impact-window" aria-label="ImpactGraph sample pull request preview">
      <div className="window-topbar">
        <div className="preview-tabs" role="tablist" aria-label="ImpactGraph preview stages">
          {stages.map((name, index) => (
            <button
              type="button"
              role="tab"
              id={`impact-tab-${name.toLowerCase()}`}
              aria-selected={stage === name}
              aria-controls="impact-stage-panel"
              tabIndex={stage === name ? 0 : -1}
              className={stage === name ? "selected" : ""}
              key={name}
              ref={(element) => { tabs.current[index] = element; }}
              onClick={() => setStage(name)}
              onKeyDown={handleTabKey}
            >{index + 1} {name}</button>
          ))}
        </div>
        <span className="sample-label">Sample pull request</span>
      </div>
      <div className="impact-preview-body" role="tabpanel" id="impact-stage-panel" aria-labelledby={`impact-tab-${stage.toLowerCase()}`}>
        <StageContent stage={stage} />
      </div>
    </div>
  );
}

const playerASolution = "print(input()[::-1])";
const playerBSample = "s=input();print(s[::-1])";
const encoder = new TextEncoder();

function byteLength(value: string) {
  return encoder.encode(value).length;
}

export function ArenaPreview() {
  const [playerA, setPlayerA] = useState("");
  const [playerB, setPlayerB] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const showFinal = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) {
        setPlayerA(playerASolution);
        setPlayerB(playerBSample);
        setTypingComplete(true);
      }
    };
    showFinal();
    preference.addEventListener("change", showFinal);
    return () => preference.removeEventListener("change", showFinal);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timers: number[] = [];
    const typeOnce = (value: string, setter: (next: string) => void, offset: number) => {
      for (let index = 0; index <= value.length; index += 1) {
        timers.push(window.setTimeout(() => {
          setter(value.slice(0, index));
          if (index === value.length && offset > 0) setTypingComplete(true);
        }, 28 * index + offset));
      }
    };
    typeOnce(playerASolution, setPlayerA, 0);
    typeOnce(playerBSample, setPlayerB, 110);
    return () => timers.forEach(window.clearTimeout);
  }, [reducedMotion]);

  const countA = byteLength(playerA);
  const countB = byteLength(playerB);
  const largest = Math.max(countA, countB, 1);

  return (
    <div className="window arena-window" role="group" aria-label="Code Golf Arena sample round, comparing Python byte counts">
      <div className="window-topbar"><span className="preview-pill">Reverse a string</span><span className="sample-label">Sample round</span></div>
      <div className="arena-players">
        <div className="arena-player">
          <div className="player-head"><span>Player A</span><span>Python</span></div>
          <code className="arena-code" aria-label="Player A sample solution">{playerA}{!typingComplete && playerA.length < playerASolution.length ? <i aria-hidden="true" /> : null}</code>
          <p className="byte-count"><strong>{countA}</strong> bytes</p>
        </div>
        <div className="arena-player">
          <div className="player-head"><label htmlFor="player-b-code">Player B</label><span>Python · editable</span></div>
          <textarea
            id="player-b-code"
            aria-label="Edit Player B Python solution. Only UTF-8 byte length is counted; code is not executed."
            disabled={!typingComplete}
            spellCheck={false}
            rows={2}
            value={playerB}
            onChange={(event) => { setTypingComplete(true); setPlayerB(event.target.value); }}
          />
          <p className="byte-count"><strong aria-live="polite">{countB}</strong> bytes</p>
        </div>
      </div>
      <div className="score-bars" aria-label="Solution byte count comparison">
        <div><span>Player A</span><i><b style={{ width: `${countA / largest * 100}%` }} /></i><code>{countA}</code></div>
        <div><span>Player B</span><i><b style={{ width: `${countB / largest * 100}%` }} /></i><code>{countB}</code></div>
      </div>
      <p className="preview-footnote">UTF-8 byte length · code is not executed</p>
    </div>
  );
}

const statusTicks = Array.from({ length: 42 }, (_, index) => index);

export function PulsePreview() {
  const [outage, setOutage] = useState(false);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = preview.current;
    if (!root) return;
    const line = root.querySelector<SVGPathElement>(".chart-line");
    const ticks = root.querySelectorAll<HTMLElement>(".uptime-ticks i");
    if (!line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(ticks, { scaleY: 1, transformOrigin: "center bottom" });
      gsap.set(line, { strokeDashoffset: 0 });
      return;
    }
    gsap.set(ticks, { scaleY: 0.4, transformOrigin: "center bottom" });
    gsap.set(line, { strokeDasharray: 1, strokeDashoffset: 1 });
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        paused: true,
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
      });
      timeline
        .to(ticks, { scaleY: 1, duration: 0.34, stagger: 0.007, ease: portfolioEase })
        .to(line, { strokeDashoffset: 0, duration: 0.9, ease: portfolioEase }, "-=0.12");
    }, root);
    return () => context.revert();
  }, []);

  return (
    <div ref={preview} className="window pulse-window" role="group" aria-label="PulseCheck sample status page">
      <div className="window-topbar">
        <span className="preview-pill">Status page</span><span className="sample-label">Sample data</span>
      </div>
      <div className="status-service">
        <div className="status-heading"><span><i className={`status-dot ${outage ? "warning" : "healthy"}`} />Public API</span><code>{outage ? "Outage" : "Healthy"}</code></div>
        <div className={`uptime-ticks ${outage ? "api-outage-ticks" : ""}`} aria-label="Sample uptime history">{statusTicks.map((tick) => <i key={tick} />)}</div>
      </div>
      <div className="status-service">
        <div className="status-heading"><span><i className="status-dot warning" />Webhooks</span><code>Degraded</code></div>
        <div className="uptime-ticks webhook-ticks" aria-label="Sample uptime history with a recent incident">{statusTicks.map((tick) => <i key={tick} />)}</div>
      </div>
      <div className={`response-chart ${outage ? "is-outage" : ""}`}>
        <div><span>Response time, last hour</span><code>{outage ? "public API" : "webhooks"}</code></div>
        <svg viewBox="0 0 460 120" preserveAspectRatio="none" role="img" aria-label={outage ? "Sample response-time line rising during a simulated public API outage" : "Sample webhook response-time line with a late rise"}>
          <path className="chart-grid" d="M0 28H460M0 65H460M0 102H460" />
          <path className="chart-line" pathLength="1" d={outage ? "M0 92L30 90L60 91L90 87L120 88L150 85L180 89L210 83L240 80L270 72L300 60L330 56L360 32L390 14L420 19L460 10" : "M0 88L28 86L54 91L82 85L110 88L138 83L166 89L194 86L222 80L250 84L278 74L306 77L334 69L362 51L390 27L418 33L460 21"} />
        </svg>
      </div>
      <p className="incident-note" aria-live="polite"><i className="status-dot warning" />{outage ? "Sample incident: simulated public API outage" : "Sample incident: webhook delivery is delayed"}</p>
      <div className="pulse-controls">
        <button className="outage-button" type="button" aria-pressed={outage} onClick={() => setOutage((value) => !value)}>{outage ? "Restore service" : "Simulate an outage"}</button>
      </div>
    </div>
  );
}

const storyNodes = [
  { id: "character-a", name: "CHARACTER", type: "character", x: 78, y: 76 },
  { id: "location", name: "LOCATION", type: "scene", x: 236, y: 54 },
  { id: "object", name: "OBJECT", type: "object", x: 390, y: 78 },
  { id: "event", name: "STORY BEAT", type: "event", x: 165, y: 176 },
  { id: "character-b", name: "CHARACTER", type: "character", x: 340, y: 186 },
];

export function ScreenwavePreview() {
  return (
    <div className="window screenwave-window" role="img" aria-label="Illustration of screenplay passages becoming a connected story graph">
      <div className="window-topbar"><span className="preview-pill">Sceneweave · Story workspace</span><span className="sample-label">SCRIPT / GRAPH</span></div>
      <div className="screenwave-workspace">
        <div className="screenplay-page">
          <div className="screenplay-page-head"><span>SCREENPLAY</span><i>•••</i></div>
          <p className="slugline">SCENE HEADING</p>
          <p className="script-direction">Action and dialogue remain in the shared script while story elements are identified.</p>
          <p className="character-cue">CHARACTER</p>
          <p className="dialogue-line">Dialogue passage selected for story analysis.</p>
          <p className="character-cue">CHARACTER</p>
          <p className="dialogue-line">Related passage in the screenplay.</p>
          <div className="script-highlight">A relevant passage is linked to extracted story entities.</div>
        </div>
        <div className="story-graph" aria-hidden="true">
          <svg viewBox="0 0 460 250" preserveAspectRatio="none">
            <path d="M78 76Q165 35 236 54T390 78M78 76Q98 138 165 176T340 186M236 54Q245 124 340 186M390 78Q358 136 340 186M236 54Q186 110 165 176" />
            <path className="story-graph-flow" d="M78 76Q165 35 236 54T390 78" />
          </svg>
          {storyNodes.map((node, index) => <span key={node.id} className={`story-node story-node-${node.type}`} style={{ left: `${node.x / 4.6}%`, top: `${node.y / 2.5}%`, animationDelay: `${index * 120}ms` }}><i />{node.name}</span>)}
          <span className="story-graph-label">NARRATIVE MAP <b>05 NODES</b></span>
        </div>
      </div>
      <div className="screenwave-footer"><span><i />Collaborative screenplay</span><span>Passage → entity → relationship</span></div>
    </div>
  );
}
