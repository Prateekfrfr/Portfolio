const repositoryTiles = Array.from({ length: 54 }, (_, index) => index);

export function HeroGraph() {
  return (
    <figure className="hero-graph">
      <div className="graph-stage" role="img" aria-label="An example code change traced to affected files and likely tests">
        <div className="repo-floor" aria-hidden="true">
          {repositoryTiles.map((tile) => <span className="repo-tile" key={tile} />)}
        </div>
        <svg className="trace-lines" viewBox="0 0 720 390" aria-hidden="true">
          <path className="trace trace-affected" d="M181 199 C248 151 287 116 358 113" />
          <path className="trace trace-affected" d="M181 199 C275 174 322 180 375 203" />
          <path className="trace trace-affected" d="M181 199 C267 234 311 263 385 286" />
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
      </div>
      <figcaption className="graph-caption">
        <span>ImpactGraph tracing an example pull request</span>
        <ul className="graph-legend" aria-label="Graph legend">
          <li><i className="legend-dot changed" />Changed</li>
          <li><i className="legend-dot affected" />Affected</li>
          <li><i className="legend-dot tests" />Likely tests</li>
        </ul>
      </figcaption>
    </figure>
  );
}
