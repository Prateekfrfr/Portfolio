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
  visual: "impact" | "arena" | "pulse";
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
      "Combines deterministic AST and dependency analysis with lexical, vector, path, and structural retrieval.",
      "Keeps findings evidence-grounded; optional Gemini explanations validate cited evidence IDs.",
      "Analysis is deliberately bounded: exported declaration checks are partial and test suggestions do not measure coverage or run tests.",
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
      "Runs Python, JavaScript, C++, and Java submissions in restricted Docker environments with networking disabled and resource limits.",
      "Uses versioned fixed-point scoring based on UTF-8 byte length and runtime, with stored score breakdowns and replayable attempts.",
      "PostgreSQL persistence and local accounts are supported; ephemeral room and replay state use in-memory adapters by default.",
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
      "Opens and resolves incidents from configurable consecutive failure and recovery thresholds to avoid reacting to a single transient result.",
      "Protects outbound probes with DNS pre-resolution, private-address checks, socket pinning, bounded responses, and a no-redirect policy.",
      "Includes signed webhook notifications, public status pages, retention workers, and authenticated CSV/JSON exports.",
    ],
  },
];
