import Link from "next/link";
import type { Project } from "@/content/projects";
import { SiteHeader } from "@/components/site-header";

export function ProjectDetail({ project, locale = "id" }: { project: Project; locale?: "id" | "en" }) {
  const english = locale === "en";
  const copy = english ? project.en : project;
  const counterpart = (english ? "" : "/en") + "/work/" + project.slug;
  return (
    <>
      <SiteHeader locale={locale} switchHref={counterpart} />
      <main className="detail-main page-width" lang={english ? "en" : "id"}>
        <Link className="back-link" href={english ? "/en#work" : "/#work"}>← {english ? "All projects" : "Semua karya"}</Link>
        <header className="detail-hero">
          <p className="detail-eyebrow">{copy.eyebrow} · {copy.status}</p>
          <h1>{project.name}</h1>
          <p className="detail-summary">{copy.summary}</p>
        </header>
        <section className="detail-facts" aria-label={english ? "Project facts" : "Data project"}>
          {copy.facts.map((fact) => <div className="detail-fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}
        </section>
        {project.slug === "kawi" && (
          <>
            <section className="detail-progress" aria-label={english ? "Training progress" : "Progres training"}>
              <div><span>{english ? "PRETRAINING" : "PRETRAINING"}</span><strong>100%</strong></div>
              <div className="detail-progress-track" aria-hidden="true"><i /></div>
              <small>
                {english
                  ? "10,000 / 10,000 steps · 5.24B tokens · val 2.3052 · released 19 Dec 2026 as v0.5.0-Base"
                  : "10.000 / 10.000 langkah · 5,24B token · val 2.3052 · dirilis 19 Dec 2026 sebagai v0.5.0-Base"}
              </small>
            </section>
            <section className="detail-section">
              <h2>{english ? "Training pipeline" : "Alur training"}</h2>
              <ol className="process-track">
                {(english
                  ? ["Corpus", "BPE tokenizer", "Transformer", "Pretraining", "Evaluation / ONNX"]
                  : ["Corpus", "Tokenizer BPE", "Transformer", "Pretraining", "Evaluasi / ONNX"]
                ).map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>)}
              </ol>
            </section>
          </>
        )}
        <section className="detail-section">
          <h2>{english ? "Overview" : "Ringkasan"}</h2>
          <p>{copy.overview}</p>
          <ul>{copy.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </section>
        <section className="detail-section">
          <h2>{english ? "Stack" : "Teknologi"}</h2>
          <div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </section>
        <section className="detail-section">
          <h2>{english ? "Sources" : "Sumber"}</h2>
          <div className="source-list">
            {project.links.map((link) => (
              <a href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}<span aria-hidden="true">↗</span></a>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <span>© {new Date().getFullYear()} ARYA SEPTIAN ANGGARA</span>
        <Link href={english ? "/en" : "/"}>{english ? "Home" : "Beranda"} ↑</Link>
      </footer>
    </>
  );
}
