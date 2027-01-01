export type PortfolioProject = {
  slug: string;
  number: string;
  name: string;
  discipline: string;
  summary: string;
  stack: string[];
  href: string;
  demoUrl?: string;
  demoVideo?: string;
  visual: "impact" | "arena" | "pulse" | "screenwave";
  notes: string[];
};

export const projects: PortfolioProject[] = [
  {
    slug: "impactgraph",
    number: "01",
    name: "ImpactGraph",
    discipline: "Developer tooling · Code impact",
    summary:
      "A GitHub pull request analyzer that traces changed code into its consumers, exported contracts, and likely tests, so reviewers can see more of a change than the diff alone.",
    stack: ["Next.js", "TypeScript", "PostgreSQL + pgvector", "ts-morph", "Octokit", "Gemini"],
    href: "https://github.com/Prateekfrfr/impactgraph",
    demoUrl: "https://impactgraph-one.vercel.app/",
    demoVideo: "/demos/impactgraph-demo.mp4",
    visual: "impact",
    notes: [
      "The Next.js and TypeScript application coordinates GitHub pull request analysis through Octokit. PostgreSQL with pgvector stores searchable project knowledge; the exact request and persistence boundaries are defined in the repository implementation.",
      "ts-morph supplies deterministic source and import relationships. Retrieval combines lexical, vector, path, and structural evidence so related files can be surfaced even when a changed symbol is not a direct import.",
      "Optional Gemini explanations are constrained to supplied evidence and validate cited evidence IDs. This keeps generated prose attached to findings that the analyzer actually returned.",
      "The analyzer reports likely impact, not a proof of runtime behavior. Exported declaration checks are partial, test suggestions are candidates only, and the tool does not execute tests or calculate coverage.",
      "GitHub access is mediated by Octokit and the pull request context; database-backed retrieval supports repeated project analysis. Repository documentation should be consulted for the deployment-specific credential and retention configuration.",
    ],
  },
  {
    slug: "code-golf-arena",
    number: "02",
    name: "Code Golf Arena",
    discipline: "Real-time systems · Multiplayer",
    summary:
      "A live code-golf arena where players meet in private rooms, solve the same challenge, compare compact solutions, and replay a round.",
    stack: ["Next.js", "TypeScript", "Socket.IO", "Monaco", "Docker", "PostgreSQL (optional)"],
    href: "https://github.com/Prateekfrfr/code-golf-arena",
    demoUrl: "https://code-golf-arena.vercel.app/",
    demoVideo: "/demos/code-golf-arena-demo.mp4",
    visual: "arena",
    notes: [
      "The Next.js client hosts the challenge and editor experience, including Monaco, while Socket.IO carries room and round events between connected players. Shared room state is ephemeral by default, so a process restart loses those in-memory rooms.",
      "Submissions for Python, JavaScript, C++, and Java are executed in Docker containers with networking disabled and resource limits. Treating execution as an isolated job boundary limits exposure from user code; it also makes runtime and container setup part of the scoring path.",
      "Scores use versioned fixed-point rules over UTF-8 byte length and runtime, and attempts retain a score breakdown for replay. Keeping the scoring version with a result makes old rounds explainable when rules change.",
      "PostgreSQL persistence and local accounts are available, while in-memory adapters remain the default for room and replay state. This keeps local setup simple but does not provide cross-process room coordination.",
      "The client and server exchange live round updates over Socket.IO; disconnect and reconnect behavior is therefore a key edge case alongside container timeouts and invalid submissions. The source and README are the authority for deployment configuration.",
    ],
  },
  {
    slug: "pulsecheck",
    number: "03",
    name: "PulseCheck",
    discipline: "Reliability engineering · Monitoring",
    summary:
      "An uptime and API reliability platform for checking endpoints, managing incidents, and sharing service health through public status pages.",
    stack: ["Next.js", "TypeScript", "Prisma", "Neon PostgreSQL", "Auth.js", "Google OAuth"],
    href: "https://github.com/Prateekfrfr/PulseCheck",
    demoUrl: "https://pulse-check-rouge-sigma.vercel.app/",
    demoVideo: "/demos/pulsecheck-demo.mp4",
    visual: "pulse",
    notes: [
      "The Next.js application uses Prisma against Neon PostgreSQL for monitors, incidents, and status-page data. Auth.js with Google OAuth protects account-facing operations; public status pages expose only the service-health view intended for sharing.",
      "Probe results feed configurable consecutive-failure and recovery thresholds before incidents open or resolve. That state transition policy filters one-off failures while keeping the chosen threshold visible to monitor configuration.",
      "Outbound checks pre-resolve DNS, reject private addresses, pin the socket to the validated address, bound response reads, and disallow redirects. Together these checks reduce SSRF exposure from user-configured targets and avoid following a redirect to an unchecked host.",
      "Signed webhook notifications deliver incident changes to configured endpoints. Retention workers bound stored history, while authenticated CSV and JSON exports provide a separate path for retrieving account data.",
      "A monitor's check, incident transition, status-page view, and notification form a data flow across scheduled work and request handlers. Failures need to remain distinguishable from target downtime so an infrastructure error does not silently become a false incident.",
    ],
  },
  {
    slug: "sceneweave",
    number: "04",
    name: "Sceneweave",
    discipline: "Collaborative writing · Applied AI",
    summary: "A collaborative screenplay workspace that brings script editing, real-time writing, AI story analysis, and visual narrative exploration together.",
    stack: ["React", "Vite", "Node.js", "Express", "Socket.IO", "FastAPI", "MongoDB", "Neo4j", "Chroma"],
    href: "https://github.com/Prateekfrfr/ScreenWave",
    visual: "screenwave",
    notes: [
      "The React and Vite client owns the dashboard, editor, story graph, and AI chat surfaces. It communicates with the Express service over HTTP for application operations and Socket.IO for collaborative editing events.",
      "The Node.js backend manages users and scripts in MongoDB, handles application APIs, and forwards AI work to the Python FastAPI agent. Firebase Admin handles authentication and Cloudinary supports uploads; shared script links carry viewer, commenter, or editor permissions.",
      "The agent separates narrative processing from collaboration traffic. Gemini is used for graph extraction; extracted characters, events, locations, and objects are represented in Neo4j, while Chroma supports retrieval of relevant screenplay passages for contextual chat.",
      "Inline writing suggestions and script chat use screenplay text as context. Import and export cover TXT and EPUB drafts plus the supported document formats; the supplied project brief does not specify exact conversion limits or conflict-resolution policy.",
      "The architecture has three service boundaries: browser to Express, Express to FastAPI, and agent workflows to their graph and retrieval stores. The implementation README should be checked for deployment topology, authorization enforcement details, and how agent or model failures are surfaced.",
    ],
  },
];
