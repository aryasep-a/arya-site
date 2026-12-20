import Link from "next/link";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";

export function ProjectDetail({ project, locale = "id" }: { project: Project; locale?: "id" | "en" }) {
  const english = locale === "en";
  const copy = english ? project.en : project;
  const caseStudy = english ? project.caseStudyEn : project.caseStudy;
  const projectUrl = site.domain + (english ? "/en/work/" : "/work/") + project.slug;

  const jsonLd = (() => {
    const author = { "@type": "Person", name: site.name, url: site.domain };
    if (project.slug === "kawi") {
      return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Kawi-100M",
        applicationCategory: "MachineLearningModel",
        operatingSystem: "PyTorch / ONNX",
        url: projectUrl,
        description: copy.summary,
        author,
        codeRepository: "https://github.com/aryasep-a/Kawi",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        additionalProperty: caseStudy.results.map((result) => ({ "@type": "PropertyValue", name: result.label, value: result.value }))
      };
    }
    if (project.slug === "kawi-corpus") {
      return {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: "kawi-corpus",
        url: projectUrl,
        description: copy.summary,
        creator: author,
        license: "https://opendefinition.org/licenses/odc-by/",
        distribution: { "@type": "DataDownload", encodingFormat: "uint16 token shards", contentUrl: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
        additionalProperty: caseStudy.results.map((result) => ({ "@type": "PropertyValue", name: result.label, value: result.value }))
      };
    }
    return {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      url: projectUrl,
      description: copy.summary,
      author,
      codeRepository: "https://github.com/aryasep-a/arya-site"
    };
  })();

  return (
    <>
      <SiteHeader locale={locale} idHref={"/work/" + project.slug} enHref={"/en/work/" + project.slug} />
      <main className="detail-main page-width" lang={english ? "en" : "id"}>
        <Link className="back-link" href={english ? "/en#work" : "/#work"}>← {english ? "All projects" : "Semua karya"}</Link>
        <header className="detail-hero">
          <p className="detail-eyebrow">{copy.eyebrow} · {copy.status}</p>
          <h1>{project.name}</h1>
          <p className="detail-summary">{copy.summary}</p>
        </header>
        <section className="detail-facts" aria-label={english ? "Project facts" : "Data proyek"}>
          {copy.facts.map((fact) => <div className="detail-fact" key={fact.label}><span>{fact.label}</span><strong>{fact.value}</strong></div>)}
        </section>
        <section className="detail-section" aria-label={english ? "Case study" : "Studi kasus"}>
          <h2>{english ? "The problem" : "Masalah"}</h2>
          <p>{caseStudy.problem}</p>
          <h2>{english ? "Approach" : "Pendekatan"}</h2>
          <ul>{caseStudy.approach.map((step) => <li key={step}>{step}</li>)}</ul>
          <h2>{english ? "Results" : "Hasil"}</h2>
          <div className="detail-facts detail-facts-results">
            {caseStudy.results.map((result) => <div className="detail-fact" key={result.label}><span>{result.label}</span><strong>{result.value}</strong></div>)}
          </div>
          <h2>{english ? "Lessons" : "Pelajaran"}</h2>
          <ul>{caseStudy.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul>
        </section>
        {project.slug === "kawi" && (
          <>
            <section className="detail-progress" aria-label={english ? "Training progress" : "Progres training"}>
              <div><span>{english ? "PRETRAINING" : "PRETRAINING"}</span><strong>100%</strong></div>
              <div className="detail-progress-track" aria-hidden="true"><i /></div>
              <small>
                {english
                  ? "10,000 / 10,000 steps · 5.24B tokens · val 2.3052 · released 19 Dec 2026 as v0.5.0-Base"
                  : "10.000 / 10.000 langkah · 5,24B token · val 2.3052 · dirilis 19 Des 2026 sebagai v0.5.0-Base"}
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
            <section className="detail-section detail-demo-cta">
              <h2>{english ? "Try it yourself" : "Coba sendiri"}</h2>
              <p>
                {english
                  ? "The Instruct v1.0.0 demo runs via the server demo (with a browser fallback) — no downloads, no setup. Bilingual Indonesian/English chat, straight from the model trained above."
                  : "Demo Instruct v1.0.0 berjalan via server demo (dengan fallback di browser) — tanpa unduhan, tanpa setup. Chat bilingual Indonesia/Inggris, langsung dari model yang dilatih di atas."}
              </p>
              <a className="btn btn-accent" href="/kawi-demo" target="_blank" rel="noreferrer">{english ? "Open live demo — via server API" : "Buka demo live — via server API"} ↗</a>
            </section>
          </>
        )}
        {project.slug === "portfolio" && (
          <section className="detail-section">
            <h2>{english ? "Visual" : "Visual"}</h2>
            <img
              src="/images/arya-companion.gif"
              alt={english ? "Animated capture of the portfolio companion interface" : "Rekaman animasi antarmuka companion portfolio"}
              loading="lazy"
              className="detail-visual"
            />
          </section>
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
