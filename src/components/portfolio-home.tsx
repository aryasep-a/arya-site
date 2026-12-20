import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { HeroOrbit } from "@/components/hero-orbit";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/content/projects";
import { site, socialLinks } from "@/content/site";

export const portfolioMetadata: Metadata = {
  title: "Arya Septian Anggara — Developer Independen",
  description: "Developer independen dari Tangerang, Indonesia. Membangun Kawi (LLM bilingual dari nol) dan software untuk web.",
};

export function PortfolioHome({ locale = "id" }: { locale?: "id" | "en" }) {
  const english = locale === "en";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.domain,
    address: { "@type": "PostalAddress", addressLocality: "Kota Tangerang", addressRegion: "Banten", addressCountry: "ID" },
    jobTitle: "Independent Developer",
    sameAs: [site.github, site.telegram, site.instagram, site.twitter],
  };

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="top" lang={english ? "en" : "id"}>
        <section className="hero-wrap page-width hero" id="hero">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              {english ? "INDEPENDENT DEVELOPER — TANGERANG, ID" : "PENGEMBANG INDEPENDEN — TANGERANG, ID"}
            </p>
            <h1>{english ? "Arya Septian Anggara — building from scratch, showing the work." : "Arya Septian Anggara — membangun dari nol, menunjukkan prosesnya."}</h1>
            <p className="hero-sub">
              {english
                ? "I'm Arya. I train a small language model called Kawi, publish the dataset behind it, and build software for the web."
                : "Saya Arya. Saya melatih model bahasa kecil bernama Kawi, mempublikasikan dataset di baliknya, dan membangun perangkat lunak untuk web."}
            </p>
            <p className="hero-note">
              {english
                ? "Everything below is verifiable: public repos, public weights, published metrics — including the limitations."
                : "Semua yang ada di bawah bisa diverifikasi: repo publik, bobot publik, metrik terpublikasi — termasuk keterbatasannya."}
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">{english ? "See the work" : "Lihat karya"}</a>
              <a className="btn btn-ghost" href={site.telegram} target="_blank" rel="noreferrer">{english ? "Get in touch" : "Hubungi"} ↗</a>
            </div>
            <div className="hero-meta">
              <span>{english ? "WEB ENGINEERING" : "REKAYASA WEB"}</span>
              <span>LLM / DATA</span>
              <span>{english ? "OPEN TO WORK" : "TERBUKA UNTUK KERJA"}</span>
            </div>
          </div>
          <HeroOrbit locale={locale} />
          <div className="snapshot" data-testid="kawi-snapshot">
            <div className="snapshot-title">
              <span className="pulse-dot" aria-hidden="true" />
              {english ? "KAWI / INSTRUCT RELEASE" : "KAWI / RILIS INSTRUCT"}
              <small>20 DES 2026</small>
            </div>
            <strong className="snapshot-value">v1.0.0</strong>
            <div className="snapshot-detail">
              <span>{english ? "Base v0.5.0 · 5.24B tokens" : "Base v0.5.0 · 5,24B token"}</span>
              <span>bpb 0.8909 → 0.8564</span>
            </div>
            <div className="snapshot-track" aria-hidden="true"><i /></div>
            <p>
              {english
                ? "Instruct v1.0.0 is experimental: instruction-following is still weak and the 100M capacity limit is documented openly on the model card."
                : "Instruct v1.0.0 bersifat eksperimental: instruction-following masih lemah dan batas kapasitas 100M didokumentasikan terbuka di model card."}
            </p>
          </div>
        </section>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 / {english ? "SELECTED WORK" : "KARYA PILIHAN"}</p>
              <h2>{english ? "Built & building." : "Sedang dan sudah dibangun."}</h2>
            </div>
            <span>{english ? "3 PROJECTS" : "3 PROYEK"}</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} locale={locale} index={index} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="capabilities-section page-width" id="about">
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / {english ? "ABOUT" : "TENTANG"}</p>
              <h2>{english ? "Who I am." : "Tentang saya."}</h2>
            </div>
            <span>{english ? "EVIDENCE-BASED" : "SESUAI PROYEK"}</span>
          </div>
          <div className="about-bio">
            <p>
              {english
                ? "I'm Arya Septian Anggara, an independent developer from Tangerang, Indonesia. I build language models from scratch — training, data pipeline, evaluation, deployment — and I build software for the web. What drives me is the same in both: making things that can be checked, not just claimed."
                : "Saya Arya Septian Anggara, developer independen dari Tangerang, Indonesia. Saya membangun model bahasa dari nol — training, pipeline data, evaluasi, sampai deployment — dan juga membangun software untuk web. Yang menggerakkan saya di keduanya sama: membuat sesuatu yang bisa diperiksa, bukan sekadar diklaim."}
            </p>
            <p>
              {english
                ? "Right now that means Kawi: a 100M bilingual Indonesian–English LLM whose weights, dataset, and metrics are all public. Before and alongside it, I've shipped websites and tooling with Next.js, React, and TypeScript. I'm open to work — website projects, ML engineering, or data work where reproducibility matters."
                : "Saat ini itu berarti Kawi: LLM 100M bilingual Indonesia–Inggris yang bobot, dataset, dan metriknya semuanya publik. Sebelum dan bersamaan dengan itu, saya merilis website dan tooling dengan Next.js, React, dan TypeScript. Saya terbuka untuk kerja — proyek website, engineering ML, atau pekerjaan data yang menuntut reproduktibilitas."}
            </p>
          </div>
          <div className="capability-groups">
            <div><span>WEB</span><p>Next.js · React · TypeScript · CSS · SEO · Playwright</p></div>
            <div><span>ML / LLM</span><p>Python · PyTorch · Transformer · BPE · ONNX</p></div>
            <div><span>DATA</span><p>Data curation · Deduplication · Decontamination · Tokenization</p></div>
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <div className="contact-panel">
            <div>
              <p className="section-kicker">03 / {english ? "CONTACT" : "KONTAK"}</p>
              <h2>{english ? "Have a project in mind?" : "Punya ide proyek?"}</h2>
              <p>
                {english
                  ? "Open to selected website work and technical collaboration — the fastest way to reach me is Telegram."
                  : "Terbuka untuk proyek website dan kolaborasi teknis — cara tercepat menghubungi saya lewat Telegram."}
              </p>
            </div>
            <div className="contact-actions">
              <a className="btn btn-accent" href={site.telegram} target="_blank" rel="noreferrer">Telegram ↗</a>
              <CopyEmail locale={locale} />
            </div>
          </div>
          <div className="social-row">
            {socialLinks.map((item) => (
              <a href={item.href} target="_blank" rel="noreferrer" key={item.name}>
                <span>{item.name}</span>
                <strong>{item.handle}</strong>
                <i aria-hidden="true">↗</i>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <span>© {new Date().getFullYear()} ARYA SEPTIAN ANGGARA</span>
        <span>{english ? "BUILT IN TANGERANG, INDONESIA" : "DIBANGUN DI TANGERANG, INDONESIA"}</span>
        <a href="https://github.com/aryasep-a/arya-site" target="_blank" rel="noreferrer">{english ? "SOURCE ↗" : "SUMBER ↗"}</a>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
