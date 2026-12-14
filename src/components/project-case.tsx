import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/content/projects";

export function ProjectCase({ project, variant = "standard" }: { project: Project; variant?: "feature" | "standard" | "reverse" | "compact" | "warm" }) {
  return (
    <Reveal>
      <article className={`case case--${variant}`} id={project.id}>
        <div className="case-top">
          <span>{project.index} / {project.category}</span>
          <span className={`case-status case-status--${project.statusTone}`}><i />{project.status}</span>
        </div>
        <div className="case-grid">
          <div className="case-copy">
            <p className="mono case-path">{project.path}</p>
            <h3>{project.name}</h3>
            <p className="case-summary">{project.summary}</p>
            <dl className="case-details">
              <div><dt>PERAN</dt><dd>{project.role}</dd></div>
              <div><dt>MASALAH</dt><dd>{project.problem}</dd></div>
              <div><dt>KEPUTUSAN TEKNIS</dt><dd>{project.decision}</dd></div>
            </dl>
            <div className="stack-tags" aria-label="Teknologi yang digunakan">
              {project.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
            {project.link ? <a className="case-link" href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label} <span aria-hidden="true">↗</span></a> : <span className="case-no-link">SOURCE LINK / BELUM TERSEDIA</span>}{project.extraLinks?.map((item) => <a className="case-link" href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}>{item.label} <span aria-hidden="true">↗</span></a>)}
            {project.evidenceNote ? <p className="evidence-note">{project.evidenceNote}</p> : null}
          </div>
          <ArchitectureDiagram kind={project.diagram} label={project.name} />
        </div>
      </article>
    </Reveal>
  );
}
