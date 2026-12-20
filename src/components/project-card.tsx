import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project, locale = "id", index }: { project: Project; locale?: "id" | "en"; index: number }) {
  const english = locale === "en";
  const copy = english ? project.en : project;
  const href = (english ? "/en" : "") + "/work/" + project.slug;

  return (
    <article className="project-card" data-project-card>
      <div className="project-card-top">
        <span className="project-index">0{index + 1}</span>
        <span className="project-status"><i aria-hidden="true" />{copy.status}</span>
      </div>
      <div>
        <p className="project-eyebrow">{copy.eyebrow}</p>
        <h3>{project.name}</h3>
        <p className="project-summary">{copy.summary}</p>
      </div>
      <dl className="project-facts">
        {copy.facts.slice(0, 2).map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
      </dl>
      <Link className="project-open" href={href}>
        {english ? "Open project" : "Lihat project"} <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
