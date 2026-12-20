import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { HeroOrbit } from "@/components/hero-orbit";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/content/projects";
import { site, socialLinks } from "@/content/site";

export const portfolioMetadata: Metadata = {
  title: "Arya Septian Anggara — Independent Developer",
  description: "Independent developer from Tangerang, Indonesia. Building Kawi and software for the web.",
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
        <section className="hero-wrap page-width">
          <div className="hero-window">
            <div className="window-bar">
              <div className="window-dots" aria-hidden="true"><i/><i/><i/></div>
              <span>ARYA / PORTFOLIO</span>
              <span className="window-location">TANGERANG, ID</span>
            </div>
            <div className="hero-content">
              <div className="hero-copy">
                <p className="eyebrow"><span className="eyebrow-dot"/> INDEPENDENT DEVELOPER</p>
                <h1>Arya Septian<br/><span>Anggara.</span></h1>
                <p className="hero-description">{english ? "Building Kawi and software for the web." : "Membangun Kawi dan software untuk web."}</p>
                <div className="hero-actions">
                  <a className="primary-link" href="#work">{english ? "Explore work" : "Lihat karya"} <span>↘</span></a>
                  <a className="secondary-link" href={site.telegram} target="_blank" rel="noreferrer">{english ? "Get in touch" : "Hubungi"} ↗</a>
                </div>
                <div className="hero-meta"><span>WEB ENGINEERING</span><span>LLM / DATA</span><span>OPEN TO WORK</span></div>
              </div>
              <HeroOrbit />
            </div>
          </div>
          <div className="snapshot-row" data-testid="kawi-snapshot">
            <div className="snapshot-title"><span className="snapshot-indicator"/> {english ? "KAWI / INSTRUCT RELEASE" : "KAWI / RILIS INSTRUCT"} <small>20 DEC 2026</small></div>
            <strong className="snapshot-value">v1.0.0</strong>
            <div className="snapshot-detail"><span>{english ? "Base v0.5.0 · SFT 28.598 pairs" : "Base v0.5.0 · SFT 28.598 pasangan"}</span><span>bpb 0.8909 → 0.8564</span></div>
            <div className="snapshot-track"><i/></div>
            <p>{english ? "Instruct v1.0.0 experimental · honest limits on the model card · huggingface.co/KawiLM/kawi-100m-instruct" : "Instruct v1.0.0 eksperimental · batasan jujur di model card · huggingface.co/KawiLM/kawi-100m-instruct"}</p>
          </div>
        </section>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div><p className="section-kicker">01 / SELECTED WORK</p><h2>{english ? "Built & building." : "Karya pilihan."}</h2></div>
            <span>{english ? "THREE ACTIVE PROJECTS" : "TIGA PROJECT AKTIF"}</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} locale={locale} index={index}/>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="capabilities-section page-width" id="about">
          <div className="section-heading">
            <div><p className="section-kicker">02 / CAPABILITIES</p><h2>{english ? "Tools I work with." : "Bidang yang dikerjakan."}</h2></div>
            <span>{english ? "EVIDENCE-BASED" : "SESUAI PROJECT"}</span>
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
              <p className="section-kicker">03 / CONTACT</p>
              <h2>{english ? "Have a project?" : "Ada project?"}</h2>
              <p>{english ? "Open to selected website work and technical collaboration." : "Terbuka untuk project website dan kolaborasi teknis."}</p>
            </div>
            <div className="contact-actions">
              <a className="contact-primary" href={site.telegram} target="_blank" rel="noreferrer">Telegram <span>↗</span></a>
              <CopyEmail />
            </div>
          </div>
          <div className="social-row">
            {socialLinks.map((item) => <a href={item.href} target="_blank" rel="noreferrer" key={item.name}><span>{item.name}</span><strong>{item.handle}</strong><i>↗</i></a>)}
          </div>
        </section>
      </main>
      <footer className="site-footer page-width"><span>© {new Date().getFullYear()} ARYA SEPTIAN ANGGARA</span><span>BUILT IN TANGERANG, INDONESIA</span><a href="https://github.com/aryasep-a/arya-site">SOURCE ↗</a></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
