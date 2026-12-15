import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { profileStory } from "@/content/profile";

type Locale = "id" | "en";
const localized = (value: { id: string; en: string }, locale: Locale) => value[locale];

export function ProfilePage({ locale = "id" }: { locale?: Locale }) {
  const english = locale === "en";
  const t = (value: { id: string; en: string }) => localized(value, locale);
  const home = english ? "/en" : "/";
  const project = (slug: string) => (english ? "/en" : "") + "/work/" + slug;

  return (
    <>
      <SiteHeader locale={locale} />
      <main className="detail-main profile-story" id="about" lang={locale}>
        <Link className="back-link" href={home}>← {english ? "Back to home" : "Kembali ke beranda"}</Link>
        <header className="detail-hero profile-story-hero">
          <p className="detail-eyebrow">{english ? "PROFILE / THE PERSON BEHIND THE PROJECTS" : "PROFIL / ORANG DI BALIK PROYEK"}</p>
          <h1>{t(profileStory.title)}</h1>
          <p className="detail-summary">{t(profileStory.subtitle)}</p>
        </header>

        <section className="profile-tldr" aria-labelledby="profile-tldr-title">
          <div className="profile-story-section-heading">
            <span>01 / TL;DR</span>
            <h2 id="profile-tldr-title">{t(profileStory.tldr.title)}</h2>
          </div>
          <p className="profile-tldr-copy">{t(profileStory.tldr.body)}</p>
          <div className="profile-tldr-facts">
            {profileStory.tldr.facts.map((fact) => (
              <div key={fact.label.id}>
                <span>{t(fact.label)}</span>
                <strong>{typeof fact.value === "string" ? fact.value : t(fact.value)}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="profile-story-section">
          <div className="profile-story-section-heading">
            <span>02 / {english ? "BACKGROUND" : "LATAR BELAKANG"}</span>
            <h2>{t(profileStory.intro.title)}</h2>
          </div>
          <div className="profile-prose">
            {profileStory.intro.paragraphs.map((paragraph) => <p key={paragraph.id}>{t(paragraph)}</p>)}
          </div>
        </section>

        <section className="profile-story-section">
          <div className="profile-story-section-heading">
            <span>03 / {english ? "JOURNEY" : "PERJALANAN"}</span>
            <h2>{t(profileStory.journeyTitle)}</h2>
            <p>{t(profileStory.journeyIntro)}</p>
          </div>
          <ol className="profile-timeline">
            {profileStory.journey.map((item) => (
              <li className={item.current ? "is-current" : ""} key={item.year}>
                <time>{item.year}</time>
                <div className="profile-timeline-content">
                  <div className="profile-timeline-title">
                    <h3>{t(item.title)}</h3>
                    {item.current && <span className="profile-history-tag">{english ? "CURRENT FOCUS" : "FOKUS SEKARANG"}</span>}
                    {item.historical && <span className="profile-history-tag">{english ? "PAST EXPERIENCE" : "PENGALAMAN LAMA"}</span>}
                  </div>
                  <p>{t(item.body)}</p>
                  <div className="profile-tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="profile-story-section">
          <div className="profile-story-section-heading">
            <span>04 / {english ? "WHAT I BUILD" : "YANG SAYA BANGUN"}</span>
            <h2>{t(profileStory.workTitle)}</h2>
          </div>
          <div className="profile-work-grid">
            {profileStory.workAreas.map((area) => (
              <article key={area.title.id} className="profile-work-card">
                <div className="profile-work-card-top">
                  <h3>{t(area.title)}</h3>
                  <span className={area.historical ? "profile-history-tag" : "profile-current-tag"}>{t(area.status)}</span>
                </div>
                <p>{t(area.body)}</p>
                <div className="profile-tag-list">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-story-section profile-kawi-section">
          <div className="profile-story-section-heading">
            <span>05 / KAWI</span>
            <h2>{t(profileStory.kawi.title)}</h2>
          </div>
          <p className="profile-kawi-lead">{t(profileStory.kawi.lead)}</p>
          <div className="profile-analogy profile-why-kawi">
            <h3>{t(profileStory.kawi.whyTitle)}</h3>
            <p>{t(profileStory.kawi.why)}</p>
          </div>
          <div className="profile-analogy">
            <h3>{t(profileStory.kawi.analogyTitle)}</h3>
            <p>{t(profileStory.kawi.analogy)}</p>
          </div>
          <div className="profile-story-section-heading profile-subheading">
            <span>{english ? "HOW IT WORKS" : "BAGAIMANA CARANYA"}</span>
            <h3>{english ? "From text to a trained model" : "Dari teks menjadi model yang dilatih"}</h3>
          </div>
          <ol className="profile-kawi-steps">
            {profileStory.kawi.steps.map((step) => (
              <li key={step.title.id}>
                <h4>{t(step.title)}</h4>
                <p>{t(step.body)}</p>
              </li>
            ))}
          </ol>
          <div className="profile-kawi-facts">
            {profileStory.kawi.facts.map((fact) => (
              <div key={fact.label.id}>
                <span>{t(fact.label)}</span>
                <strong>{typeof fact.value === "string" ? fact.value : t(fact.value)}</strong>
              </div>
            ))}
          </div>
          <div className="profile-corpus-note">
            <span>{english ? "THE DATASET BEHIND KAWI" : "DATASET DI BALIK KAWI"}</span>
            <p>{t(profileStory.kawi.corpus)}</p>
            <Link href={project("kawi-corpus")}>{english ? "Read the dataset case study" : "Baca studi dataset"} ↗</Link>
          </div>
        </section>

        <section className="profile-story-section">
          <div className="profile-story-section-heading">
            <span>06 / {english ? "PROGRESS" : "PROGRES"}</span>
            <h2>{t(profileStory.kawi.progressTitle)}</h2>
            <p>{t(profileStory.kawi.progressDate)}</p>
          </div>
          <div className="profile-progress-panel">
            <div className="profile-progress-main">
              <strong>{profileStory.kawi.progressPercent}</strong>
              <span>{profileStory.kawi.progressSteps} {english ? "training steps" : "langkah training"}</span>
            </div>
            <div className="profile-progress-track" role="progressbar" aria-label={english ? "Dated Kawi training progress" : "Progres training Kawi bertanggal"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={84.06}>
              <i />
            </div>
            <div className="profile-progress-metrics">
              <div><span>{english ? "Tokens processed" : "Token diproses"}</span><strong>{profileStory.kawi.progressTokens}</strong></div>
              <div><span>Validation loss</span><strong>{profileStory.kawi.progressLoss}</strong></div>
            </div>
            <p>{t(profileStory.kawi.sessionNote)}</p>
            <p>{t(profileStory.kawi.progressExplanation)}</p>
          </div>
        </section>

        <section className="profile-story-section">
          <div className="profile-story-section-heading">
            <span>07 / {english ? "LIMITS & NEXT STEPS" : "BATASAN & LANGKAH BERIKUTNYA"}</span>
            <h2>{t(profileStory.kawi.limitationsTitle)}</h2>
          </div>
          <ul className="profile-limits-list">{profileStory.kawi.limitations.map((item) => <li key={item.id}>{t(item)}</li>)}</ul>
          <div className="profile-next-steps">
            <h3>{t(profileStory.kawi.nextTitle)}</h3>
            <ol>{profileStory.kawi.next.map((item) => <li key={item.id}>{t(item)}</li>)}</ol>
          </div>
          <div className="profile-kawi-cta">
            <div><span>{english ? "GO DEEPER" : "PELAJARI LEBIH JAUH"}</span><h3>{english ? "Explore the Kawi project" : "Lihat detail proyek Kawi"}</h3></div>
            <Link href={project("kawi")}>{english ? "Kawi project details" : "Detail proyek Kawi"} ↗</Link>
          </div>
        </section>

        <section className="profile-story-section profile-sources-section">
          <div className="profile-story-section-heading">
            <span>08 / SOURCES</span>
            <h2>{t(profileStory.sourcesTitle)}</h2>
          </div>
          <div className="profile-source-list">
            {profileStory.sources.map((source) => (
              <a href={source.href} target="_blank" rel="noreferrer" key={source.href}>
                <span><strong>{t(source.label)}</strong><small>{t(source.description)}</small></span><i>↗</i>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer page-width profile-story-footer">
        <span>© 2026 ARYA SEPTIAN ANGGARA</span>
        <Link href={home}>{english ? "Back to home" : "Kembali ke beranda"} ↑</Link>
      </footer>
    </>
  );
}
