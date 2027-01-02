"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const latencySets = [
  [112, 148, 86],
  [119, 137, 92],
  [126, 171, 89],
  [126, 128, 89],
];

export function PulseVisual({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const normalTrace = useRef<SVGPathElement>(null);
  const flatTrace = useRef<SVGPathElement>(null);
  const spikeTrace = useRef<SVGPathElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const heartbeat = useRef<gsap.core.Tween | null>(null);
  const [latencyIndex, setLatencyIndex] = useState(0);
  const [checkoutDown, setCheckoutDown] = useState(false);
  const [incidentOpen, setIncidentOpen] = useState(false);
  const [incidentResolved, setIncidentResolved] = useState(false);
  const [failedBar, setFailedBar] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) {
        setLatencyIndex(3);
        setCheckoutDown(false);
        setIncidentOpen(false);
        setIncidentResolved(true);
        setFailedBar(true);
      }
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion || !root.current) return;
    const clearVisual = () => {
      setLatencyIndex(0);
      setCheckoutDown(false);
      setIncidentOpen(false);
      setIncidentResolved(false);
      setFailedBar(false);
      gsap.set([normalTrace.current, flatTrace.current, spikeTrace.current], { opacity: 0 });
      gsap.set(normalTrace.current, { opacity: 1, strokeDashoffset: 0 });
    };
    clearVisual();
    const line = normalTrace.current;
    const downLine = flatTrace.current;
    const spike = spikeTrace.current;
    const pulse = line ? gsap.to(line, { strokeDashoffset: -760, duration: 3.2, ease: "none", repeat: -1, paused: true }) : null;
    heartbeat.current = pulse;

    const sequence = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0 });
    sequence.call(() => setLatencyIndex(1), undefined, 1.1);
    sequence.call(() => setLatencyIndex(2), undefined, 2.1);
    sequence.call(() => {
      setCheckoutDown(true);
      setLatencyIndex(2);
      pulse?.pause();
      gsap.to(line, { opacity: 0.12, duration: 0.18, overwrite: true });
      gsap.to([downLine, spike], { opacity: 1, duration: 0.24, overwrite: true });
    }, undefined, 3);
    sequence.call(() => setIncidentOpen(true), undefined, 3.6);
    sequence.call(() => setFailedBar(true), undefined, 5);
    sequence.call(() => {
      setCheckoutDown(false);
      setIncidentResolved(true);
      gsap.to(line, { opacity: 1, duration: 0.32, overwrite: true });
      gsap.to([downLine, spike], { opacity: 0, duration: 0.24, overwrite: true });
      pulse?.play();
    }, undefined, 6.5);
    sequence.call(() => setIncidentOpen(false), undefined, 7.05);
    sequence.call(() => setLatencyIndex(3), undefined, 7.2);
    const loopHold = { value: 0 };
    sequence.to(loopHold, { value: 1, duration: 1.8, ease: "none" }, 7.2);
    sequence.eventCallback("onRepeat", clearVisual);
    timeline.current = sequence;
    return () => {
      sequence.kill();
      pulse?.kill();
      timeline.current = null;
      heartbeat.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!timeline.current) return;
    if (active) {
      timeline.current.play();
      if (!checkoutDown && latencyIndex < 3) heartbeat.current?.play();
    } else {
      timeline.current.pause();
      heartbeat.current?.pause();
    }
  }, [active, checkoutDown, latencyIndex, reducedMotion]);

  useLayoutEffect(() => {
    const panel = root.current?.querySelector<HTMLElement>(".pulse-incident");
    if (!panel) return;
    if (incidentOpen) {
      gsap.to(panel, { height: "auto", opacity: 1, duration: incidentResolved ? 0.22 : 0.45, ease: "power2.out", overwrite: true });
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut", overwrite: true });
    }
  }, [incidentOpen, incidentResolved]);

  const replay = () => {
    if (reducedMotion) return;
    setLatencyIndex(0);
    setCheckoutDown(false);
    setIncidentResolved(false);
    setIncidentOpen(false);
    setFailedBar(false);
    gsap.set([normalTrace.current, flatTrace.current, spikeTrace.current], { opacity: 0 });
    gsap.set(normalTrace.current, { opacity: 1, strokeDashoffset: 0 });
    if (active) {
      heartbeat.current?.restart();
      timeline.current?.restart();
    } else {
      heartbeat.current?.pause(0);
      timeline.current?.progress(0).pause();
    }
  };
  const latencies = latencySets[latencyIndex];

  return (
    <div className="pulse-demo project-demo" ref={root} aria-label="PulseCheck uptime dashboard demo">
      <div className="pulse-topbar">
        <div className="pulse-brand"><span className="pulse-brand-mark" aria-hidden="true">⌁</span><strong>PulseCheck</strong><span>workspace</span></div>
        <div className="pulse-top-right"><span className="pulse-demo-tag">DEMO</span><span className={`pulse-overall${checkoutDown ? " is-degraded" : ""}`}><i />{checkoutDown ? "Degraded" : "All systems operational"}</span></div>
      </div>
      <div className="pulse-dashboard-head"><div><p>STATUS / API</p><h3>Acme API</h3></div><div className="pulse-period"><span>Last 24 hours</span><b>⌄</b></div></div>
      <div className={`pulse-heartbeat${checkoutDown ? " is-down" : ""}`}>
        <div className="pulse-heartbeat-label"><span>LIVE RESPONSE</span><b>{checkoutDown ? "TIMEOUT" : `${latencies[1]} ms`}</b></div>
        <svg viewBox="0 0 760 116" preserveAspectRatio="none" aria-hidden="true">
          <path className="pulse-grid-line" d="M0 29H760M0 58H760M0 87H760" />
          <path ref={normalTrace} className="pulse-trace pulse-trace-normal" pathLength="760" d="M0 58 H48 L61 58 L77 53 L90 18 L105 100 L121 58 H197 L210 58 L226 51 L239 26 L253 91 L267 58 H347 L360 58 L376 53 L389 15 L405 101 L421 58 H501 L514 58 L530 52 L544 24 L558 93 L573 58 H648 L661 58 L677 52 L692 19 L707 98 L721 58 H760" />
          <path ref={spikeTrace} className="pulse-trace pulse-trace-spike" d="M0 58 H294 L311 58 L328 11 L345 105 L362 58 H760" />
          <path ref={flatTrace} className="pulse-trace pulse-trace-flat" d="M0 58 H760" />
        </svg>
        <div className="pulse-heartbeat-scale"><span>09:00</span><span>12:00</span><span>15:00</span><span>NOW</span></div>
      </div>
      <div className="pulse-uptime-head"><span>30 DAY UPTIME</span><span>{failedBar ? "99.97%" : "100%"} <i>{failedBar ? "· 1 incident" : "· operational"}</i></span></div>
      <div className="pulse-uptime-strip" aria-label="30 day uptime, demo data">
        {Array.from({ length: 30 }, (_, index) => <i className={failedBar && index === 18 ? "is-failed" : ""} key={index} />)}
      </div>
      <div className="pulse-endpoints-head"><span>MONITORS</span><span>LAST CHECK</span></div>
      <div className="pulse-endpoints" aria-live="polite">
        {[
          { method: "GET", endpoint: "/api/users", latency: latencies[0], key: "users" },
          { method: "POST", endpoint: "/api/checkout", latency: latencies[1], key: "checkout" },
          { method: "GET", endpoint: "/status", latency: latencies[2], key: "status" },
        ].map((row) => {
          const down = row.key === "checkout" && checkoutDown;
          return <div className={`pulse-endpoint${down ? " is-down" : ""}`} key={row.key}>
            <span className="pulse-endpoint-method">{row.method}</span><code>{row.endpoint}</code>
            <span className="pulse-check-status"><i />{down ? "Down · timeout" : `Up · ${row.latency} ms`}</span>
          </div>;
        })}
      </div>
      <div className={`pulse-incident${incidentOpen ? " is-open" : ""}`} aria-hidden={!incidentOpen}>
        <div className="pulse-incident-icon" aria-hidden="true">!</div>
        <div className="pulse-incident-copy"><strong>{incidentResolved ? "Checkout recovered" : "Checkout endpoint is down"}</strong><span>POST /api/checkout · {incidentResolved ? "resolved after 3m 28s" : "failure threshold reached"}</span></div>
        <span className={`pulse-incident-status${incidentResolved ? " is-resolved" : ""}`}>{incidentResolved ? "Resolved" : "Investigating"}</span>
      </div>
      <div className="project-demo-footer"><span>Simulated monitor checks · status page preview</span><button type="button" className="project-demo-replay" onClick={replay}>Replay incident <span aria-hidden="true">↻</span></button></div>
    </div>
  );
}
