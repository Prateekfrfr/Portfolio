import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";
import { SiteHeader } from "../../site-header";
import { projects } from "../../projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

function CaseStudyFallback() {
  return (
    <main id="home" className="page-shell case-study-shell">
      <SiteHeader basePath="/" />
      <div className="case-study" aria-busy="true">
        <p className="case-study-kicker">Project notes</p>
      </div>
    </main>
  );
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main id="home" className="page-shell case-study-shell">
      <SiteHeader basePath="/" />
      <article className="case-study" aria-labelledby="case-study-title">
        <p className="case-study-back"><Link href="/#work">← Back to selected work</Link><span>{project.discipline}</span></p>
        <ViewTransition name={`project-preview-${project.slug}`} share="morph" default="none">
          <div className="case-study-heading">
            <p className="case-study-kicker">Project notes</p>
            <h1 id="case-study-title">{project.name}</h1>
          </div>
        </ViewTransition>
        <p className="case-study-summary">{project.summary}</p>
        <div className="case-study-content">
          <section aria-labelledby="case-study-stack">
            <h2 id="case-study-stack">Built with</h2>
            <p className="case-study-stack">{project.stack.join(" · ")}</p>
          </section>
          <section aria-labelledby="case-study-notes">
            <h2 id="case-study-notes">Engineering notes</h2>
            <ul>{project.notes.map((note) => <li key={note}>{note}</li>)}</ul>
          </section>
        </div>
        <div className="case-study-actions">
          {project.demoUrl && <a className="button button-secondary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
          <a className="button button-primary" href={project.href} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">↗</span></a>
          <Link className="button button-secondary" href="/#work">All projects</Link>
        </div>
      </article>
      <footer className="site-footer">
        <Link className="footer-name" href="/#home">Prateek Kumar Jha</Link>
        <span>2026</span>
      </footer>
    </main>
  );
}
