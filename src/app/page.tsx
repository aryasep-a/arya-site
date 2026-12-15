import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCase } from "@/components/project-case";
import { projects } from "@/content/projects";
import { navigation, site, socialLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Arya Septian Anggara — Independent Developer",
  description: "Independent developer dari Tangerang. Fokus membangun Kawi, dataset training-nya, dan software yang bisa diperiksa prosesnya.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.domain,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Kota Tangerang", addressRegion: "Banten", addressCountry: "ID" },
  jobTitle: "Independent Developer",
  sameAs: [site.github, site.telegram, site.instagram, site.twitter],
};

export default function HomePage() {
  return (
    <>
      <header className="site-header section-wrap">
        <a className="wordmark" href="#top">ARYA<span>.</span></a>
        <nav aria-label="Navigasi utama">
          {navigation.map((item) => <a href={"#" + item.id} key={item.id}>{item.label}</a>)}
        </nav>
        <div className="language-switch" aria-label="Bahasa"><Link className="active" href="/">ID</Link><a href="/en">EN</a></div>
      </header>
      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-kicker"><span>INDEPENDENT DEVELOPER</span><span>TANGERANG, ID</span></div>
          <div className="hero-grid">
            <div><h1>ARYA<br/>SEPTIAN<br/><span>ANGGARA</span></h1></div>
            <div className="hero-copy">
              <p className="availability"><i/> OPEN FOR SELECTED PROJECTS</p>
              <p>Saya membangun software dari sisi sistem sampai implementasi. Sekarang fokus utama saya adalah Kawi, eksperimen model bahasa bilingual yang saya bangun dari nol.</p>
              <div className="hero-links"><a href="#work">LIHAT KARYA ↓</a><a href={site.telegram} target="_blank" rel="noreferrer">HUBUNGI SAYA ↗</a></div>
            </div>
          </div>
          <div className="hero-foot"><span>WEB / DATA / LANGUAGE MODELS</span><span>BUILDING IN PUBLIC, ONE ITERATION AT A TIME.</span></div>
        </section>
        <section className="section-wrap work-section" id="work">
          <div className="section-label"><span>01 / SELECTED WORK</span><h2>Yang sedang saya <b>bangun.</b></h2><p>Tiga pekerjaan aktif. Fokus utama ada di Kawi, termasuk eksperimen training dan progres yang bisa ditelusuri.</p></div>
          <div className="case-list">
            {projects.map((project, index) => <ProjectCase project={project} variant={index === 0 ? "feature" : "standard"} locale="id" key={project.id} />)}
          </div>
        </section>
        <section className="section-wrap about-section" id="about">
          <div className="section-label"><span>02 / ABOUT & SKILLS</span><h2>Belajar dengan <b>membangun.</b></h2></div>
          <div className="about-intro">
            <p className="about-lead">Saya developer otodidak yang lebih suka menunjukkan pekerjaan nyata daripada menumpuk daftar teknologi.</p>
            <p>Sebelumnya saya bereksperimen dengan bot, backend, scripting, dan game tooling. Sekarang energi utama saya diarahkan ke Kawi dan pengembangan web. Pengalaman lama tetap membentuk cara saya memahami sistem, tetapi bukan project yang masih saya operasikan.</p>
          </div>
          <details className="more-details">
            <summary>LIHAT SKILL DAN TOOLCHAIN</summary>
            <div className="skill-list">
              <div className="skill-row"><strong>WEB ENGINEERING</strong><p>Responsive interface development · Component-based frontend · Semantic HTML · Accessibility · SEO · Browser testing</p></div>
              <div className="skill-row"><strong>BACKEND & AUTOMATION</strong><p>Python and Go scripting · API integration · Telegram bot automation (past work) · PostgreSQL and MongoDB (past work) · Linux and VPS operations (past work)</p></div>
              <div className="skill-row"><strong>LLM ENGINEERING</strong><p>Decoder-only Transformer implementation · BPE tokenizer design · Pretraining pipeline · Dataset curation and deduplication · Model evaluation · ONNX export</p></div>
              <div className="skill-row"><strong>ENGINEERING PRACTICE</strong><p>System decomposition · Prompt design · AI coding-agent orchestration · Git · GitHub Actions · Automated testing · Technical documentation</p></div>
            </div>
            <p className="toolchain-line"><b>TOOLS:</b> Next.js · React · TypeScript · Tailwind · Python · PyTorch · Hugging Face · ONNX · Playwright · Git · Vercel</p>
          </details>
        </section>
        <section className="availability-section" id="services">
          <div className="section-wrap availability-inner">
            <div><span>03 / WORK TOGETHER</span><h2>Open untuk <b>project website.</b></h2></div>
            <div><p>Saya menerima pembuatan website untuk UMKM, bisnis kecil, dan kebutuhan landing page. Ruang lingkup dibicarakan berdasarkan kebutuhan, bukan paket atau harga tetap.</p><a href={site.telegram}>CERITAKAN KEBUTUHAN PROJECT ↗</a></div>
          </div>
        </section>
        <section className="section-wrap contact-section" id="contact">
          <div className="section-label"><span>04 / CONTACT</span><h2>Let’s build something <b>useful.</b></h2><p>Untuk pertanyaan project, kolaborasi, atau diskusi teknis.</p></div>
          <div className="contact-list">
            {socialLinks.map((item) => <a href={item.href} target="_blank" rel="noreferrer" key={item.name}><span>{item.name}</span><strong>{item.handle}</strong><b>↗</b></a>)}
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} ARYA SEPTIAN ANGGARA</span><span>BUILT IN TANGERANG, INDONESIA</span><a href="https://github.com/aryasep-a/arya-site">SOURCE ↗</a></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
