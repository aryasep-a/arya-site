import { ArchitectureDiagram } from "@/components/architecture-diagram";
import type { Project } from "@/content/projects";

const englishCopy: Record<string, { category: string; status: string; summary: string; role: string; problem: string; decision: string; stack: string; details: string; links: string }> = {
  kawi: {
    category: "BILINGUAL LANGUAGE MODEL / BUILT FROM SCRATCH",
    status: "PRETRAINING / LAST REPORT 14 DEC 2026",
    summary: "A bilingual Indonesian–English language model built from scratch. The Kawi-100M experiment is still in pretraining; public artifacts currently include the Kawi-20M baseline and a pipeline-validation checkpoint called kawi-tiny.",
    role: "Building the model and training pipeline: architecture, tokenizer, data processing, training loop, evaluation, and export.",
    problem: "Developing a language model without pretrained weights or distillation, while working within limited compute resources.",
    decision: "Keeping model code, corpus, and public artifacts separate. Kawi-20M is a public baseline, not an Instruct model. kawi-tiny is a 2.15M-parameter pipeline validation checkpoint, not a usable 100M model.",
    stack: "Python · PyTorch · Decoder-only Transformer · RMSNorm · RoPE · SwiGLU · GQA · BPE · Pretraining · Evaluation · ONNX · Hugging Face",
    details: "TECHNICAL DETAILS, ROLE AND PROCESS",
    links: "PROJECT LINKS"
  },
  "kawi-corpus": {
    category: "PRETRAINING DATASET / PUBLIC HUGGING FACE",
    status: "PUBLIC DATASET",
    summary: "A bilingual pretraining corpus for Kawi. The dataset card reports 11.73B train and validation tokens across 12 primary parts, 12.09M documents, and 44.45 GB of raw text.",
    role: "Building the data pipeline from upstream sources into tokenized shards ready for pretraining experiments.",
    problem: "Combining text, code, and technical discussions from different formats while maintaining data quality, train/validation separation, and source attribution.",
    decision: "Publishing the corpus separately on Hugging Face. The pipeline covers filtering, cleaning, deduplication, decontamination, FIM for code, tokenization, and sharding.",
    stack: "Python · Data processing · Dataset curation · Deduplication · Decontamination · BPE tokenization · Hugging Face Datasets · uint16 shards",
    details: "DATA PIPELINE, ROLE AND TECHNICAL DETAILS",
    links: "DATASET LINKS"
  },
  portfolio: {
    category: "PERSONAL WEBSITE / NEXT.JS",
    status: "REBUILD IN PROGRESS",
    summary: "A personal portfolio to present three active projects, explain the work behind them, and provide a direct contact path for clients, developers, and recruiters.",
    role: "Product direction, UI design, frontend engineering, content architecture, SEO, accessibility, testing, and deployment.",
    problem: "Presenting different technical projects in one clear, lightweight website without unsupported claims or invented metrics.",
    decision: "Rebuilding as a static-first portfolio with Next.js App Router, TypeScript, and Tailwind CSS. Content is separated from components, and technical details are revealed only when needed.",
    stack: "Next.js App Router · React · TypeScript · Tailwind CSS · Playwright · SEO · Vercel",
    details: "TECHNICAL DETAILS, ROLE AND PROCESS",
    links: "PROJECT LINKS"
  }
};

export function ProjectCase({ project, variant = "standard", locale = "id" }: { project: Project; variant?: "feature" | "standard"; locale?: "id" | "en" }) {
  const isKawi = project.id === "kawi";
  const copy = locale === "en" ? englishCopy[project.id] : null;
  return (
    <article className={"case case--" + variant} id={project.id}>
      <div className="case-heading">
        <span>{project.index} / {copy?.category ?? project.category}</span>
        <span className={"case-status case-status--" + project.statusTone}><i/>{copy?.status ?? project.status}</span>
      </div>
      <div className="case-main">
        <div>
          <p className="case-path">{project.path}</p>
          <h3>{project.name}</h3>
          <p className="case-summary">{copy?.summary ?? project.summary}</p>
          {isKawi ? <div className="kawi-progress">
            <div><span>{locale === "en" ? "TRAINING SNAPSHOT · 14 DEC 2026" : "SNAPSHOT TRAINING · 14 DES 2026"}</span><strong>84.06%</strong></div>
            <div className="progress-track"><i/></div>
            <p>8,406 / 10,000 steps · ~4.41B / 5.24B tokens · validation loss 2.3231</p>
            <small>{locale === "en" ? "Dated report, not live telemetry. The session ended normally after its time limit and weekly GPU quota were reached." : "Snapshot laporan, bukan data live. Sesi berakhir normal setelah batas waktu dan kuota GPU mingguan tercapai."}</small>
          </div> : null}
          <div className="case-links">
            <a href={project.link.href} target="_blank" rel="noreferrer">{project.link.label} ↗</a>
            {project.extraLinks?.map((item) => <a href={item.href} target="_blank" rel="noreferrer" key={item.href}>{item.label} ↗</a>)}
          </div>
          <details className="more-details case-more">
            <summary>{copy?.details ?? "DETAIL TEKNIS, PERAN, DAN PROSES"}</summary>
            <dl>
              <div><dt>{locale === "en" ? "ROLE" : "PERAN"}</dt><dd>{copy?.role ?? project.role}</dd></div>
              <div><dt>{locale === "en" ? "PROBLEM" : "MASALAH"}</dt><dd>{copy?.problem ?? project.problem}</dd></div>
              <div><dt>{locale === "en" ? "TECHNICAL DECISIONS" : "KEPUTUSAN TEKNIS"}</dt><dd>{copy?.decision ?? project.decision}</dd></div>
              <div><dt>STACK</dt><dd>{copy?.stack ?? project.stack.join(" · ")}</dd></div>
            </dl>
            <ArchitectureDiagram kind={project.diagram} label={project.name}/>
            <p className="evidence-note">{locale === "en" ? "Evidence and progress details are based on the linked source repository and published artifacts. The training figures above are a dated snapshot, not live telemetry." : project.evidenceNote}</p>
          </details>
        </div>
      </div>
    </article>
  );
}
