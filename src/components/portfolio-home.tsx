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

const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Python",
  "Lua", "PyTorch", "Transformers", "BPE Tokenizer", "ONNX", "Data Curation",
  "Tokenization", "MongoDB", "PostgreSQL", "VPS", "Playwright", "SEO",
];

function SkillsMarquee({ english }: { english: boolean }) {
  const renderSkills = (copy: string, decorative = false) => (
    <div className="skills-marquee-group" aria-hidden={decorative || undefined}>
      {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}<i /></span>)}
      <span className="skills-group-label">{copy}</span>
    </div>
  );

  return (
    <div className="skills-marquee" role="region" aria-label={english ? "Technologies and skills" : "Teknologi dan skill"}>
      <div className="skills-marquee-track">
        {renderSkills(english ? "TOOLS & TECHNOLOGIES" : "TOOLS & TEKNOLOGI")}
        {renderSkills(english ? "TOOLS & TECHNOLOGIES" : "TOOLS & TEKNOLOGI", true)}
      </div>
    </div>
  );
}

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
      <main lang={english ? "en" : "id"}>
        <section className="hero-wrap page-width" id="top">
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
            <div className="snapshot-title"><span className="snapshot-indicator"/> {english ? "KAWI / LAST TRAINING REPORT" : "KAWI / LAPORAN TRAINING TERAKHIR"} <small>14 DEC 2026</small></div>
            <strong className="snapshot-value">84.06<span>%</span></strong>
            <div className="snapshot-detail"><span>8,406 / 10,000 {english ? "steps" : "langkah"}</span><span>~4.41B / 5.24B tokens</span></div>
            <div className="snapshot-track"><i/></div>
            <p>{english ? "Dated snapshot · not live telemetry" : "Snapshot bertanggal · bukan data live"}</p>
          </div>
        </section>

        <section className="profile-section page-width" id="profil">
          <div className="profile-copy">
            <div className="profile-heading">
              <p className="section-kicker">01 / PROFILE</p>
              <h2>{english ? "A little about me." : "Sedikit tentang saya."}</h2>
            </div>
            <div className="profile-body">
              <p className="profile-lead">{english
                ? "I’m Arya, an independent developer from Tangerang, Indonesia. I started learning to code in 2020 and build through real projects, from websites and Python bots to Lua game tools and experiments with language models."
                : "Saya Arya, independent developer dari Tangerang, Indonesia. Saya mulai belajar coding sejak 2020 dan membangun berbagai hal lewat proyek nyata, dari website dan bot Python sampai tools game berbasis Lua serta eksperimen model bahasa."}</p>
              <p className="profile-note">{english
                ? "I learn by making things work. I enjoy taking an idea from the first line of code to something people can actually use."
                : "Saya belajar dengan cara membangun sesuatu sampai bisa digunakan. Saya suka mengerjakan ide dari baris kode pertama sampai menjadi sesuatu yang benar-benar bisa dipakai."}</p>
              <a className="profile-more-link" href={english ? "/en/profile" : "/profile"}>{english ? "Read my full story" : "Kenali saya lebih jauh"} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="profile-facts" aria-label={english ? "Profile facts" : "Fakta profil"}>
            <div><span>{english ? "FOCUS" : "FOKUS"}</span><strong>{english ? "Independent Developer" : "Developer Independen"}</strong></div>
            <div><span>{english ? "CODING SINCE" : "MULAI CODING"}</span><strong>2020</strong></div>
            <div><span>{english ? "BASED IN" : "DOMISILI"}</span><strong>{english ? "Tangerang, Indonesia" : "Tangerang, Indonesia"}</strong></div>
            <div><span>{english ? "AVAILABILITY" : "STATUS"}</span><strong><i className="profile-status-dot" /> {english ? "Open to work" : "Terbuka untuk project"}</strong></div>
          </div>
          <SkillsMarquee english={english} />
        </section>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div><p className="section-kicker">02 / SELECTED WORK</p><h2>{english ? "Built & building." : "Karya pilihan."}</h2></div>
            <span>{english ? "THREE SELECTED PROJECTS" : "TIGA KARYA PILIHAN"}</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} locale={locale} index={index}/>
              </Reveal>
            ))}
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
