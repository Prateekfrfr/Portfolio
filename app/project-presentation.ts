import type { PortfolioProject } from "./projects";

type Presentation = {
  headline: string;
  subtitle: string;
  description: string;
  metrics: [string, string][];
  tags: string[];
};

export const projectPresentation: Record<PortfolioProject["visual"], Presentation> = {
  arena: {
    headline: "Every character counts. Every millisecond matters.",
    subtitle: "Two players. One problem. A race to write the least.",
    description: "Code Golf Arena turns programming into a real-time competitive sport. Challenge another developer, watch their code evolve live, and compete to produce the shortest, fastest working solution. Every submission enters an isolated execution environment, gets judged against hidden test cases, and earns a deterministic score based on code size and execution speed.",
    metrics: [["04", "Languages"], ["2", "Players"], ["1M", "Max score"], ["1,200", "Replay frames/player"]],
    tags: ["Live Multiplayer", "Docker Sandbox", "Competitive Scoring", "Anti-Cheat", "Code Replay"],
  },
  impact: {
    headline: "Before you merge, know what you're about to break.",
    subtitle: "A diff shows what changed. ImpactGraph reveals what it could affect.",
    description: "ImpactGraph looks beyond changed lines to trace dependent modules, detect exported contract changes, surface likely tests, and uncover potential downstream consequences. Combining static code analysis, hybrid retrieval, and evidence-checked AI explanations, it gives developers a deeper picture of every pull request before it reaches production.",
    metrics: [["08", "Dependency levels"], ["04", "Retrieval signals"], ["05", "Risk factors"]],
    tags: ["AST Analysis", "Hybrid Retrieval", "Dependency Mapping", "Evidence-Grounded AI"],
  },
  pulse: {
    headline: "Your API Just Died. Did You Notice?",
    subtitle: "I did. Or rather, my code did.",
    description: "PulseCheck monitors APIs, opens and resolves incidents, and shares service health through public status pages and alerts.",
    metrics: [["19", "API route files"], ["08", "Data models"], ["05", "HTTP methods"], ["25", "Monitors per run"]],
    tags: ["Uptime Monitoring", "Incident Management", "Status Pages", "Webhooks"],
  },
  screenwave: {
    headline: "What if your screenplay could understand itself?",
    subtitle: "Your screenplay is more than words on a page. It's a universe of connected characters, events and possibilities.",
    description: "SceneWeave is an AI-powered screenwriting workspace that brings collaborative writing and story intelligence together. Writers can edit scripts in real time, interrogate their own narratives through context-aware AI, generate writing continuations, and explore structured relationships between characters, locations, objects and events.",
    metrics: [["4", "Story entities"], ["3", "RAG context chunks"], ["256", "Access token bits"], ["2", "AI pipelines"]],
    tags: ["Real-time Collaboration", "Graph Intelligence", "RAG-powered AI", "Contextual Writing"],
  },
};
