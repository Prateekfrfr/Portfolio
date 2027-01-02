import { existsSync } from "node:fs";
import path from "node:path";
import type { PortfolioProject } from "./projects";

export function DemoVideo({ project }: { project: PortfolioProject }) {
  if (!project.demoVideo) return null;
  const filePath = path.join(process.cwd(), "public", project.demoVideo.replace(/^\/+/, ""));
  if (!existsSync(filePath)) return null;

  return (
    <a href={project.demoVideo} target="_blank" rel="noopener noreferrer" aria-label={`Watch the ${project.name} demo video`}>
      Watch demo <span aria-hidden="true">↗</span>
    </a>
  );
}
