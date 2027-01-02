"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Flip } from "gsap/Flip";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(Flip, ScrollTrigger);

const versions = [
  {
    bytes: 135,
    code: `for (let i = 1; i <= 100; i++) {\n  let s = "";\n  if (i % 3 === 0) s += "Fizz";\n  if (i % 5 === 0) s += "Buzz";\n  console.log(s || i);\n}`,
  },
  {
    bytes: 83,
    code: 'for(i=1;i<=100;i++){s="";if(i%3==0)s+="Fizz";if(i%5==0)s+="Buzz";console.log(s||i)}',
  },
  {
    bytes: 66,
    code: `for(i=0;i<100;)s=++i%3?"":"Fizz",console.log(s+(i%5?"":"Buzz")||i)`,
  },
  {
    bytes: 64,
    code: `for(i=0;i<100;)console.log((++i%3?'':'Fizz')+(i%5?'':'Buzz')||i)`,
  },
];

type Character = { id: number; value: string };
type CharacterState = { chars: Character[]; nextId: number };
type Props = { active: boolean };

function commonCharacters(before: string, after: string): Array<[number, number]> {
  const rows = Array.from({ length: before.length + 1 }, () => new Uint16Array(after.length + 1));
  for (let left = before.length - 1; left >= 0; left -= 1) {
    for (let right = after.length - 1; right >= 0; right -= 1) {
      rows[left][right] = before[left] === after[right]
        ? rows[left + 1][right + 1] + 1
        : Math.max(rows[left + 1][right], rows[left][right + 1]);
    }
  }
  const matches: Array<[number, number]> = [];
  let left = 0;
  let right = 0;
  while (left < before.length && right < after.length) {
    if (before[left] === after[right]) {
      matches.push([left, right]);
      left += 1;
      right += 1;
    } else if (rows[left + 1][right] >= rows[left][right + 1]) left += 1;
    else right += 1;
  }
  return matches;
}

function charactersFor(next: string, current: CharacterState, previous: string): CharacterState {
  const chars: Character[] = Array.from(next, (value) => ({ id: -1, value }));
  commonCharacters(previous, next).forEach(([oldIndex, newIndex]) => {
    chars[newIndex] = { id: current.chars[oldIndex].id, value: next[newIndex] };
  });
  let nextId = current.nextId;
  return {
    chars: chars.map((item) => item.id < 0 ? { ...item, id: nextId++ } : item),
    nextId,
  };
}

function initialCharacters(text: string): CharacterState {
  return { chars: Array.from(text, (value, id) => ({ id, value })), nextId: text.length };
}

export function ArenaVisual({ active }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLPreElement>(null);
  const pendingFlip = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const autoTimeline = useRef<gsap.core.Timeline | null>(null);
  const versionIndexRef = useRef(0);
  const byteCounter = useRef<HTMLSpanElement>(null);
  const [versionIndex, setVersionIndex] = useState(0);
  const [characters, setCharacters] = useState<CharacterState>(() => initialCharacters(versions[0].code));
  const [reducedMotion, setReducedMotion] = useState(false);

  useLayoutEffect(() => {
    if (versionIndex === 0 && !pendingFlip.current) return;
    const snapshot = pendingFlip.current;
    pendingFlip.current = null;
    if (!snapshot || !code.current || reducedMotion) return;
    const tween = Flip.from(snapshot, {
      duration: 0.55,
      ease: "power2.inOut",
      absolute: true,
      stagger: 0.004,
      onEnter: (elements) => gsap.fromTo(elements, { opacity: 0, y: -5 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.002 }),
      onLeave: (elements) => gsap.to(elements, { opacity: 0, y: 12, duration: 0.24, stagger: 0.002 }),
    });
    return () => { tween.kill(); };
  }, [versionIndex, reducedMotion]);

  useLayoutEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) {
        setVersionIndex(3);
        setCharacters(initialCharacters(versions[3].code));
        versionIndexRef.current = 3;
      }
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const changeVersion = useCallback((next: number) => {
    const bounded = Math.max(0, Math.min(3, next));
    const currentIndex = versionIndexRef.current;
    if (bounded === currentIndex) return;
    const oldCode = versions[currentIndex].code;
    const nextCode = versions[bounded].code;
    if (root.current && !reducedMotion) pendingFlip.current = Flip.getState(root.current.querySelectorAll(".arena-code-char, .arena-player"));
    else pendingFlip.current = null;
    setCharacters((current) => charactersFor(nextCode, current, oldCode));
    versionIndexRef.current = bounded;
    setVersionIndex(bounded);
  }, [reducedMotion]);

  useLayoutEffect(() => {
    versionIndexRef.current = versionIndex;
    if (!byteCounter.current || reducedMotion) return;
    gsap.fromTo(byteCounter.current, { yPercent: -48, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.32, ease: "power2.out", overwrite: true });
  }, [versionIndex, reducedMotion]);

  useLayoutEffect(() => {
    const target = root.current;
    if (!target || reducedMotion) return;
    const stageElement = target.closest<HTMLElement>(".project-stage");
    const desktop = window.matchMedia("(min-width: 900px)");
    const createTimeline = () => {
      autoTimeline.current?.kill();
      autoTimeline.current = null;
      if (desktop.matches) {
        const trigger = ScrollTrigger.create({
          id: "arena-round-scroll",
          trigger: stageElement ?? target,
          start: "top top",
          end: "+=120%",
          pin: stageElement ?? target,
          scrub: 0.4,
          onUpdate: (self) => changeVersion(Math.min(3, Math.floor(self.progress * 3.999))),
        });
        return () => { trigger.kill(); };
      }
      const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.8 });
      [1, 2, 3, 0].forEach((version) => timeline.call(() => changeVersion(version), undefined, `+=1.65`));
      autoTimeline.current = timeline;
      return () => {
        timeline.kill();
        if (autoTimeline.current === timeline) autoTimeline.current = null;
      };
    };
    let currentCleanup = createTimeline();
    const handleBreakpoint = () => {
      currentCleanup?.();
      ScrollTrigger.getById("arena-round-scroll")?.kill();
      currentCleanup = createTimeline();
    };
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      desktop.removeEventListener("change", handleBreakpoint);
      currentCleanup?.();
      ScrollTrigger.getById("arena-round-scroll")?.kill();
      autoTimeline.current?.kill();
    };
  }, [changeVersion, reducedMotion]);

  useLayoutEffect(() => {
    if (!autoTimeline.current) return;
    if (active) autoTimeline.current.play();
    else autoTimeline.current.pause();
  }, [active]);

  const replay = () => {
    const stageElement = root.current?.closest<HTMLElement>(".project-stage");
    if (window.matchMedia("(min-width: 900px)").matches && stageElement) {
      window.scrollTo({ top: stageElement.getBoundingClientRect().top + window.scrollY - 1, behavior: "smooth" });
      return;
    }
    changeVersion(0);
    autoTimeline.current?.restart();
  };
  const current = versions[versionIndex];
  const leaderboard = [
    { name: "you", bytes: current.bytes, mine: true },
    { name: "player_2", bytes: 71, mine: false },
    { name: "player_3", bytes: 78, mine: false },
  ].sort((a, b) => a.bytes - b.bytes);

  return (
    <div className="arena-demo project-demo" ref={root}>
      <div className="arena-demo-topbar"><div><span className="demo-live-dot" />ROUND 04 <span className="arena-room">ROOM / DEMO</span></div><span>FIZZBUZZ · JAVASCRIPT</span></div>
      <div className="arena-challenge"><span>CHALLENGE 01</span><strong>FizzBuzz</strong><span>Print values from 1 to 100.</span></div>
      <div className="arena-editor">
        <div className="arena-editor-bar"><span>solution.js</span><span>JavaScript <i aria-hidden="true">⌄</i></span></div>
        <pre ref={code} aria-label={`FizzBuzz solution, ${current.bytes} bytes`}><code>{characters.chars.map((character) => (
          <span className="arena-code-char" key={character.id} data-flip-id={`arena-char-${character.id}`}>{character.value === " " ? "\u00a0" : character.value === "\n" ? "\n" : character.value}</span>
        ))}</code></pre>
        <div className="arena-editor-status"><span>UTF-8 byte length</span><span className="arena-byte-counter"><span ref={byteCounter}>{current.bytes}</span><small> bytes</small></span></div>
      </div>
      <div className="arena-demo-bottom">
        <div className="arena-round-note"><span className="arena-round-number">ROUND SCORE</span><strong>{versionIndex === 3 ? "−71" : versionIndex === 2 ? "−69" : versionIndex === 1 ? "−52" : "0"}<small> bytes from first version</small></strong><p>Shorter solutions move up the room leaderboard.</p></div>
        <div className="arena-leaderboard" aria-label="Demo leaderboard">
          <div className="arena-leaderboard-title"><span>ROOM LEADERBOARD</span><span>BYTES ↓</span></div>
          {leaderboard.map((player, rank) => (
            <div className={`arena-player${player.mine ? " is-you" : ""}`} key={player.name}>
              <span className="arena-player-rank">0{rank + 1}</span><span className="arena-player-name">{player.name}{player.mine ? <i>you</i> : null}</span><strong>{player.bytes}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="project-demo-footer"><span>Simulated room · scoring by source bytes</span><button type="button" className="project-demo-replay" onClick={replay}>Replay round <span aria-hidden="true">↻</span></button></div>
    </div>
  );
}
