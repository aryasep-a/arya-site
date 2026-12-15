import { ArchitectureDiagram } from "@/components/architecture-diagram";
import type { Project } from "@/content/projects";

export function ProjectCase({ project, variant = "standard" }: { project: Project; variant?: "feature" | "standard" }) {
  const isKawi = project.id === "kawi";
  return (
    <article className={"case case--" + variant} id={project.id}>
      <div className="case-heading">
        <span>{project.index} / {project.category}</span>
        <span className={"case-status case-status--" + project.statusTone}><i/>{project.status}</span>
      </div>
      <div className="case-main">
        <div>
          <p className="case-path">{project.path}</p>
          <h3>{project.name}</h3>
          <p className="case-summary">{project.summary}</p>
          {isKawi ? (
            <div className="kawi-progress">
              <div><span>TRAINING SNAPSHOT · 14 DEC 2026</span><strong>84.06%</strong></div>
              <div className="progress-track"><i/></div>
              <p>8,406 / 10,000 steps · ±4.41B / 5.24B tokens · validation loss 2.3231</p>
              <small>Snapshot laporan sesi terakhir, bukan telemetry live. Training berhenti normal setelah batas waktu dan kuota GPU mingguan habis.</small>
            </div>
          ) : null}
          <div className="case-links">
            <a href={project.link.href} target="_blank" rel="noreferrer">{project.link.label} ↗</a>
            {project.extraLinks?.map((item) => <a href={item.href} target="_blank" rel="noreferrer" key={item.href}>{item.label} ↗</a>)}
          </div>
          <details className="more-details case-more">
            <summary>DETAIL TEKNIS, PERAN, DAN PROSES</summary>
            <dl>
              <div><dt>PERAN</dt><dd>{project.role}</dd></div>
              <div><dt>MASALAH</dt><dd>{project.problem}</dd></div>
              <div><dt>KEPUTUSAN TEKNIS</dt><dd>{project.decision}</dd></div>
              <div><dt>STACK</dt><dd>{project.stack.join(" · ")}</dd></div>
            </dl>
            <ArchitectureDiagram kind={project.diagram} label={project.name}/>
            <p className="evidence-note">{project.evidenceNote}</p>
          </details>
        </div>
      </div>
    </article>
  );
}
