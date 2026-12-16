import Link from "next/link";
import type { Project } from "@/content/projects";
import { SiteHeader } from "@/components/site-header";

export function ProjectDetail({ project, locale = "id" }: { project: Project; locale?: "id" | "en" }) {
  const english = locale === "en";
  const copy = english ? project.en : project;
  return (
    <>
      <SiteHeader locale={locale} />
      <main className="detail-main project-case-study" lang={english ? "en" : "id"}>
        <Link className="back-link" href={english ? "/en#work" : "/#work"}>← {english ? "All projects" : "Semua karya"}</Link>
        <header className="detail-hero">
          <p className="detail-eyebrow">{copy.eyebrow} <span>·</span> {copy.status}</p>
          <h1>{project.name}</h1>
          <p className="detail-summary">{copy.summary}</p>
        </header>
        <section className="detail-facts" aria-label={english ? "Project facts" : "Data project"}>
          {copy.facts.map((fact) => <div className="detail-fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}
        </section>
        {project.slug === "kawi" && (
          <section className="detail-progress" aria-label={english ? "Dated training progress snapshot" : "Snapshot progres training bertanggal"}>
            <div><span>{english ? "TRAINING SNAPSHOT · 14 DEC 2026" : "SNAPSHOT TRAINING · 14 DES 2026"}</span><strong>84.06%</strong></div>
            <div className="detail-progress-track"><i /></div>
            <small>{english ? "8,406 / 10,000 steps · ~4.41B / 5.24B tokens · not live telemetry" : "8.406 / 10.000 langkah · ±4,41B / 5,24B token · bukan data live"}</small>
          </section>
        )}
        <section className="detail-section project-overview">
          <h2>{english ? "Overview" : "Ringkasan"}</h2>
          <p>{copy.overview}</p>
        </section>
        {copy.sections.map((section, index) => (
          <section className="detail-section project-case-section" data-case-section key={section.title}>
            <p className="case-section-index">{String(index + 1).padStart(2, "0")} / {english ? "CASE NOTES" : "CATATAN PROYEK"}</p>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
            {section.details && (
              <ul>{section.details.map((item) => <li key={item}>{item}</li>)}</ul>
            )}
          </section>
        ))}
        <section className="detail-section">
          <h2>{english ? "Stack" : "Teknologi"}</h2>
          <div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </section>
        <section className="detail-section">
          <h2>{english ? "Sources" : "Sumber"}</h2>
          <div className="source-list">{project.links.map((link) => <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true">↗</span></a>)}</div>
        </section>
      </main>
      <footer className="site-footer page-width"><span>© 2026 ARYA SEPTIAN ANGGARA</span><Link href={english ? "/en" : "/"}>{english ? "Home" : "Beranda"} ↑</Link></footer>
    </>
  );
}
