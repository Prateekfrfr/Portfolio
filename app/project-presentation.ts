import type { PortfolioProject } from "./projects";

type Presentation = {
  headline: string;
  subtitle: string;
  description: string;
  metrics: [string, string][];
  tags: string[];
  stack: string;
  points: string[];
};

export const projectPresentation: Record<PortfolioProject["visual"], Presentation> = {
  arena: {
    headline: "Every character counts. Every millisecond matters.",
    subtitle: "Two players. One problem. A race to write the least.",
    description: "Code Golf Arena turns programming into a real-time competitive sport. Challenge another developer, watch their code evolve live, and compete to produce the shortest, fastest working solution. Every submission enters an isolated execution environment, gets judged against hidden test cases, and earns a deterministic score based on code size and execution speed.",
    metrics: [["04", "Languages"], ["2", "Players"], ["1M", "Max score"], ["1,200", "Replay frames/player"]],
    tags: ["Live Multiplayer", "Docker Sandbox", "Competitive Scoring", "Anti-Cheat", "Code Replay"],
    stack: "Next.js, TypeScript, Socket.IO, Monaco Editor, Node.js, Express, Docker, PostgreSQL, Redis",
    points: [
      'Developed a real-time **2-player coding arena** with Socket.IO, featuring **8-character invite codes**, live code synchronization, reconnect-safe player identities, and replay capture supporting up to **1,200 frames per player**.',
      'Engineered an isolated multi-language code judge supporting **Python, JavaScript, C++ and Java**, using Docker containers with disabled networking, non-root execution, read-only filesystems, dropped Linux capabilities, **0.5 CPU cores** and **64-process limits**.',
      'Designed a deterministic **1,000,000-point scoring engine** using fixed-point BigInt arithmetic, weighting **UTF-8 code size (80%)** and cumulative execution time (20%), with versioned score breakdowns and submission analytics.',
      'Implemented an extensible anti-cheat rule engine detecting focus loss, paste/drop attempts and submission spamming, alongside **PostgreSQL-backed submission persistence**, performance analytics and optional Redis-backed multiplayer state.',
    ],
  },
  impact: {
    headline: "Before you merge, know what you're about to break.",
    subtitle: "A diff shows what changed. ImpactGraph reveals what it could affect.",
    description: "ImpactGraph looks beyond changed lines to trace dependent modules, detect exported contract changes, surface likely tests, and uncover potential downstream consequences. Combining static code analysis, hybrid retrieval, and evidence-checked AI explanations, it gives developers a deeper picture of every pull request before it reaches production.",
    metrics: [["08", "Dependency levels"], ["04", "Retrieval signals"], ["05", "Risk factors"]],
    tags: ["AST Analysis", "Hybrid Retrieval", "Dependency Mapping", "Evidence-Grounded AI"],
    stack: "Next.js, TypeScript, PostgreSQL, pgvector, ts-morph, Octokit, Gemini",
    points: [
      'Built a GitHub PR impact analyzer using **Octokit and ts-morph** to compare base/head revisions, detect exported-contract changes, trace direct and indirect consumers through **8-level reverse dependency traversal**, and surface likely tests.',
      'Engineered **4-signal hybrid retrieval** using PostgreSQL/pgvector and **1,536-dimensional embeddings**, combining semantic, lexical, structural and recency signals (**45/30/15/10**) to rank repository evidence for AI-assisted analysis.',
      'Implemented an explainable **0–100 deterministic risk score** across **5 factors**, validated Gemini-generated evidence IDs against retrieved code chunks, and built historical-PR retrieval evaluation using **Recall@5, Recall@10 and MRR**.',
    ],
  },
  pulse: {
    headline: "Your API Just Died. Did You Notice?",
    subtitle: "I did. Or rather, my code did.",
    description: "PulseCheck monitors APIs, opens and resolves incidents, and shares service health through public status pages and alerts.",
    metrics: [["19", "API route files"], ["08", "Data models"], ["05", "HTTP methods"], ["25", "Monitors per run"]],
    tags: ["Uptime Monitoring", "Incident Management", "Status Pages", "Webhooks"],
    stack: "Next.js 16, React 19, TypeScript, PostgreSQL (Neon), Prisma 8, Auth.js, Tailwind CSS",
    points: [
      'Built a full-stack uptime monitoring platform with **19 API route files** and **8 data models**, covering monitors, incidents, alerts, public status pages and data export.',
      'Engineered a scheduled check engine supporting **5 HTTP methods** and intervals from **30 seconds to 24 hours**, processing **25 due monitors per run** with **5 concurrent workers**.',
      'Reduced false alarms by design with **configurable failure thresholds (1–10)** and automatic incident opening and resolution inside database transactions.',
      'Hardened outbound requests with **DNS pinning**, private-network blocking, redirect refusal and a **1 MiB response cap** (SSRF protection).',
      'Delivered **HMAC-SHA256 signed webhooks** with **5-second timeouts** and **1 automatic retry**, plus CSV/JSON exports protected against spreadsheet formula injection.',
    ],
  },
  screenwave: {
    headline: "What if your screenplay could understand itself?",
    subtitle: "Your screenplay is more than words on a page. It's a universe of connected characters, events and possibilities.",
    description: "SceneWeave is an AI-powered screenwriting workspace that brings collaborative writing and story intelligence together. Writers can edit scripts in real time, interrogate their own narratives through context-aware AI, generate writing continuations, and explore structured relationships between characters, locations, objects and events.",
    metrics: [["4", "Story entities"], ["3", "RAG context chunks"], ["256", "Access token bits"], ["2", "AI pipelines"]],
    tags: ["Real-time Collaboration", "Graph Intelligence", "RAG-powered AI", "Contextual Writing"],
    stack: "React, Vite, Node.js, Express, Socket.IO, MongoDB, Python, FastAPI, LangChain, ChromaDB, Neo4j, Gemini, Hugging Face",
    points: [
      'Built a real-time collaborative screenplay editor using **Socket.IO**, MongoDB and Firebase authentication, implementing **800ms debounced autosave**, live document synchronization, reconnect state recovery and role-based sharing through cryptographically random **256-bit access tokens**.',
      'Engineered a script-specific **RAG pipeline** using LangChain, ChromaDB and Hugging Face embeddings, chunking screenplay content into **1,000-character segments with 200-character overlap** and retrieving the top **3 relevant chunks** for context-grounded story Q&A and AI writing continuations.',
      'Developed a Python FastAPI story-graph extraction service using **Gemini 2.5 Flash**, extracting **4 narrative entity types** (characters, events, locations and objects) with typed relationships and persisting graph structures in **Neo4j** for interactive visualization through React Flow.',
      'Implemented **role-based collaboration** with owner, editor, commenter and viewer permissions, shareable script access, AI-assisted writing workflows, and document export supporting PDF, DOCX and TXT formats.',
    ],
  },
};
