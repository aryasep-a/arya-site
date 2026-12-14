import type { Metadata } from "next";
import { ProjectCase } from "@/components/project-case";
import { CommandPaletteLoader } from "@/components/command-palette-loader";
import { StatusPanel } from "@/components/status-panel";
import { TerminalPanel } from "@/components/terminal-panel";
import { ThemeToggle } from "@/components/theme-toggle";
import { labEntries, projects } from "@/content/projects";
import { navigation, servicePackages, serviceProcess, site, skills, socialLinks } from "@/content/site";

export const metadata: Metadata = {
  title: "Developer & Builder",
  description: "Arya Septian Anggara membangun aplikasi AI, bot, backend, dan website untuk bisnis kecil dari Tangerang, Indonesia.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arya Septian Anggara",
  url: site.domain,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Tangerang", addressCountry: "ID" },
  jobTitle: "Independent Developer",
  sameAs: [site.github, site.telegram, site.instagram, site.discord],
};

export default function HomePage() {
  return (
    <>
      <input id="boot-skip" type="checkbox" className="sr-only boot-skip-toggle" aria-label="Lewati animasi pembuka" />
      <div className="boot-screen" aria-hidden="true">
        <div className="boot-inner">
          <span>ARYA / SYSTEM INIT</span>
          <p>Loading workspace<span className="cursor" /></p>
          <div className="boot-track"><i /></div>
          <small>READY WHEN READY. <label className="boot-skip-label" htmlFor="boot-skip">SKIP</label></small>
        </div>
      </div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Arya, ke beranda">ARYA<span>.</span></a>
        <nav aria-label="Navigasi utama" className="main-nav">
          {navigation.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
        </nav>
        <div className="header-tools"><ThemeToggle /><CommandPaletteLoader /></div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-meta"><span>INDEPENDENT BUILDER</span><span>PORTFOLIO / 2026</span></div>
          <div className="hero-layout">
            <div className="hero-title-wrap">
              <p className="eyebrow"><i /> SYSTEMS / AI / WEB</p>
              <h1>ARYA<br />SEPTIAN<br /><em>ANGGARA</em></h1>
              <p className="hero-lead">Saya membangun aplikasi AI, bot, backend, dan website bisnis kecil. Dari rancangan sampai sistemnya berjalan di server.</p>
              <a className="text-link" href="#work">JELAJAHI KARYA <span>↓</span></a>
            </div>
            <div className="hero-side">
              <TerminalPanel />
              <StatusPanel />
            </div>
          </div>
          <div className="hero-baseline"><span>BUILD / DEPLOY / MAINTAIN</span><span>TANGERANG, INDONESIA</span><span>SCROLL TO INSPECT ↓</span></div>
        </section>

        <section className="section-wrap work-section" id="work">
          <div className="section-heading">
            <p className="section-index">01 / SELECTED WORK</p>
            <div><h2>Yang saya <em>bangun.</em></h2><p className="section-intro">Catatan proyek dan eksperimen yang memang pernah saya kerjakan: model bahasa, dataset, bot Telegram, tools Roblox, dan website.</p></div>
          </div>
          <div className="case-list">
            {projects.map((project, index) => {
              const variants = ["feature", "standard", "reverse", "compact", "warm"] as const;
              return <ProjectCase project={project} variant={variants[index % variants.length]} key={project.id} />;
            })}
          </div>

          <div className="lab-log">
            <div className="lab-heading"><span className="mono">06 / LAB LOG</span><h3>Eksperimen kecil.</h3></div>
            <div className="lab-entries">
              {labEntries.map((entry, index) => <div className="lab-entry" key={entry.name}><span className="mono">{String(index + 1).padStart(2, "0")}</span><strong>{entry.name}</strong><p>{entry.detail}</p><small>{entry.status}</small></div>)}
            </div>
          </div>
        </section>

        <section className="section-wrap stack-section" id="stack">
          <div className="section-heading">
            <p className="section-index">02 / TOOLCHAIN</p>
            <div><h2>Perangkat <em>kerja.</em></h2><p className="section-intro">Bukan daftar semua teknologi yang pernah saya dengar. Ini alat yang saya gunakan dalam proyek-proyek di atas.</p></div>
          </div>
          <div className="stack-terminal">
            <div className="stack-terminal-head"><span>~/operator/stack.config</span><span>READ ONLY</span></div>
            {skills.map((group) => <div className="stack-row" key={group.group}><span className="mono">{group.group}</span><div>{group.items.map((item) => <code key={item}>{item}</code>)}</div></div>)}
          </div>
          <div className="method-note"><span className="mono">METHOD / 01</span><p>Saya mulai dari masalah dan batasan sistem. Setelah itu pilih stack secukupnya, bangun alur yang bisa diuji, deploy, lalu rawat sendiri. AI code agent membantu mempercepat implementasi, tetapi keputusan arsitektur dan hasil akhirnya tetap saya periksa.</p></div>
        </section>

        <section className="section-wrap services-section" id="services">
          <div className="section-heading">
            <p className="section-index">03 / SERVICES</p>
            <div><h2>Website yang <em>berguna.</em></h2><p className="section-intro">Untuk UMKM dan bisnis kecil yang butuh rumah online yang jelas, cepat, dan mudah dipakai.</p></div>
          </div>
          <div className="service-intro">
            <div><span className="mono">SERVICE / WEB BUILD</span><h3>Mulai dari kebutuhan bisnis, bukan dari efek visual.</h3></div>
            <div><p>Ruang lingkup dan harga disepakati setelah kebutuhan jelas. Paket berikut adalah titik awal, bukan harga final.</p></div>
          </div>
          <div className="service-packages">
            {servicePackages.map((item) => <article key={item.no}><span className="mono">PACKAGE / {item.no}</span><h4>{item.name}</h4><p>{item.detail}</p><strong>HARGA: TODO</strong></article>)}
          </div>
          <div className="process-list">
            {serviceProcess.map((step) => <div className="process-step" key={step.no}><span className="mono">{step.no}</span><h4>{step.title}</h4><p>{step.detail}</p></div>)}
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-heading">
            <p className="section-index">04 / OPERATOR</p>
            <div><h2>Orang di balik <em>terminal.</em></h2></div>
          </div>
          <div className="about-grid">
            <p className="about-lead">Saya Arya, builder independen dari Tangerang. Saya belajar dengan cara membangun: menulis kode, menghubungkan layanan, menjalankan aplikasi di server, lalu memperbaiki bagian yang belum beres.</p>
            <div className="about-copy"><p>Saya tertarik pada sistem yang benar-benar dipakai: aplikasi AI, bot Telegram, backend, dan website untuk bisnis kecil. Saya juga merancang prompt dan mengarahkan AI code agent untuk membantu membangun software, bukan sekadar meminta AI menghasilkan potongan kode lalu berharap semuanya ajaib.</p><p>Fokus saya adalah memahami alur dari ujung ke ujung: apa masalahnya, bagaimana data bergerak, di mana sistem dijalankan, dan bagaimana orang menggunakannya.</p><a href={site.github} target="_blank" rel="noopener noreferrer" className="text-link">GITHUB / ARYASEP-A ↗</a></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div><p className="section-index">05 / CONTACT</p><h2>Ada yang perlu <em>dibangun?</em></h2><p>Sampaikan kebutuhan dan konteksnya. Kita mulai dari obrolan singkat, lalu tentukan apakah proyeknya cocok.</p></div>
            <div className="contact-links">
              <a href={site.telegram} target="_blank" rel="noopener noreferrer"><span className="mono">TELEGRAM</span><strong>@aryaseptian</strong><b>↗</b></a>
              <a href={`mailto:${site.email}`}><span className="mono">EMAIL</span><strong>{site.email}</strong><b>↗</b></a>
              {socialLinks.filter((item) => item.name !== "Telegram").map((item) => <a href={item.href} target="_blank" rel="noopener noreferrer" key={item.name}><span className="mono">{item.name.toUpperCase()}</span><strong>{item.handle}</strong><b>↗</b></a>)}
              <div className="contact-todo"><span className="mono">X / TWITTER</span><strong>TODO / HANDLE PERLU DIKONFIRMASI</strong></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><span>© {new Date().getFullYear()} ARYA SEPTIAN ANGGARA</span><span>BUILT & OPERATED IN TANGERANG</span><a href="https://github.com/aryasep-a/arya-site" target="_blank" rel="noopener noreferrer">SOURCE ↗</a></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
