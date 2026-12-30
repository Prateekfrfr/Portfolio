import { existsSync } from "node:fs";
import path from "node:path";
import { projects } from "./projects";

function EngineeringNotes({ project }: { project: (typeof projects)[number] }) {
  return (
    <details className="project-details">
      <summary>Engineering notes <span aria-hidden="true">↗</span></summary>
      <ul>{project.notes.map((note) => <li key={note}>{note}</li>)}</ul>
    </details>
  );
}

function ProjectLinks({ project }: { project: (typeof projects)[number] }) {
  const hasDemo = project.demoVideo && existsSync(path.join(process.cwd(), "public", project.demoVideo.replace(/^\/+/, "")));
  return (
    <div className="project-actions">
      <a href={project.href} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>
      {hasDemo && <a href={project.demoVideo} target="_blank" rel="noopener noreferrer">Demo <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

function ProjectCopy({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="project-copy">
      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-stack">{project.stack.join(" · ")}</p>
      <div className="project-meta-links">
        <EngineeringNotes project={project} />
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

const diffLines = [
  { text: "export async function getSession(req: Request) {", kind: "" },
  { text: "  const token = readCookie(req, 'sid')", kind: "" },
  { text: "  - if (!token) return null", kind: "diff-removed" },
  { text: "  - return verify(token)", kind: "diff-removed" },
  { text: "  + if (!token) return { user: null }", kind: "diff-added" },
  { text: "  + return { user: await verify(token) }", kind: "diff-added" },
  { text: "}", kind: "" },
];

function ImpactPreview() {
  return (
    <div className="window impact-window">
      <div className="window-topbar">
        <div className="preview-tabs" aria-label="ImpactGraph preview stages">
          <span>1 Diff</span><span className="selected">2 Consumers</span><span>3 Contracts</span><span>4 Tests</span>
        </div>
        <span className="sample-label">Sample pull request</span>
      </div>
      <div className="impact-preview-body">
        <div className="diff-pane">
          <p className="preview-path">lib/auth/session.ts</p>
          <pre aria-label="Example session change"><code>{diffLines.map((line) => (
            <span className={line.kind} key={line.text}>{line.text}{"\n"}</span>
          ))}</code></pre>
        </div>
        <div className="consumer-pane">
          <p className="pane-heading">Consumers of <code>getSession</code></p>
          {["middleware.ts", "api/me/route.ts", "dashboard/page.tsx"].map((file) => (
            <div className="consumer-row" key={file}><code>{file}</code><span>imports getSession</span></div>
          ))}
          <p className="pane-heading likely-heading">Likely tests</p>
          <div className="consumer-row"><code>middleware.test.ts</code></div>
          <div className="consumer-row"><code>me.test.ts</code></div>
        </div>
      </div>
    </div>
  );
}

function ArenaPreview() {
  return (
    <div className="window arena-window" aria-label="Code Golf Arena sample round, comparing Python byte counts">
      <div className="window-topbar"><span className="preview-pill">Reverse a string</span><span className="sample-label">Sample round</span></div>
      <div className="arena-players">
        <div className="arena-player">
          <div className="player-head"><span>Player A</span><span>Python</span></div>
          <code>print(input()[::-1])</code>
          <p className="byte-count"><strong>20</strong> bytes</p>
        </div>
        <div className="arena-player">
          <div className="player-head"><span>Player B</span><span>Python</span></div>
          <code>s=input();print(s[::-1])</code>
          <p className="byte-count"><strong>24</strong> bytes</p>
        </div>
      </div>
      <div className="score-bars">
        <div><span>Player A</span><i><b style={{ width: "83.33%" }} /></i><code>20</code></div>
        <div><span>Player B</span><i><b style={{ width: "100%" }} /></i><code>24</code></div>
      </div>
      <p className="preview-footnote">UTF-8 byte length · same input and output</p>
    </div>
  );
}

const statusTicks = Array.from({ length: 42 }, (_, index) => index);

function PulsePreview() {
  return (
    <div className="window pulse-window" aria-label="PulseCheck sample status page">
      <div className="window-topbar"><span className="preview-pill">Status page</span><span className="sample-label">Sample data</span></div>
      <div className="status-service">
        <div className="status-heading"><span><i className="status-dot healthy" />Public API</span><code>Healthy</code></div>
        <div className="uptime-ticks" aria-label="Sample uptime history">{statusTicks.map((tick) => <i key={tick} />)}</div>
      </div>
      <div className="status-service">
        <div className="status-heading"><span><i className="status-dot warning" />Webhooks</span><code>Degraded</code></div>
        <div className="uptime-ticks webhook-ticks" aria-label="Sample uptime history with a recent incident">{statusTicks.map((tick) => <i key={tick} />)}</div>
      </div>
      <div className="response-chart">
        <div><span>Response time, last hour</span><code>webhooks</code></div>
        <svg viewBox="0 0 460 120" preserveAspectRatio="none" role="img" aria-label="Sample webhook response-time line with a late rise">
          <path className="chart-grid" d="M0 28H460M0 65H460M0 102H460" />
          <path className="chart-line" d="M0 88L28 86L54 91L82 85L110 88L138 83L166 89L194 86L222 80L250 84L278 74L306 77L334 69L362 51L390 27L418 33L460 21" />
        </svg>
      </div>
      <p className="incident-note"><i className="status-dot warning" />Sample incident: webhook delivery is delayed</p>
    </div>
  );
}

export function SelectedWork() {
  const [impact, arena, pulse] = projects;
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        <p>Tools and systems built to make code review, realtime play, and service health easier to understand.</p>
      </div>
      <article className="impact-project">
        <div className="impact-project-heading"><ProjectCopy project={impact} /></div>
        <ImpactPreview />
      </article>
      <article className="project-row project-arena">
        <ArenaPreview />
        <ProjectCopy project={arena} />
      </article>
      <article className="project-row project-pulse">
        <ProjectCopy project={pulse} />
        <PulsePreview />
      </article>
    </section>
  );
}
