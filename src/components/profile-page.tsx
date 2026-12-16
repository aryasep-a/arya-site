import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { profileStory } from "@/content/profile";

type Locale = "id" | "en";
const localized = (value: { id: string; en: string }, locale: Locale) => value[locale];

export function ProfilePage({ locale = "id" }: { locale?: Locale }) {
  const english = locale === "en";
  const t = (value: { id: string; en: string }) => localized(value, locale);
  const home = english ? "/en" : "/";

  return (
    <>
      <SiteHeader locale={locale} />
      <main className="detail-main profile-story" id="profil" lang={locale}>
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
                    {item.current && <span className="profile-current-tag">{english ? "CURRENT FOCUS" : "FOKUS SEKARANG"}</span>}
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

        <section className="profile-story-section profile-current-focus" aria-labelledby="profile-current-focus-title">
          <div className="profile-story-section-heading">
            <span>05 / {english ? "CURRENT FOCUS" : "FOKUS SAAT INI"}</span>
            <h2 id="profile-current-focus-title">{t(profileStory.currentFocus.title)}</h2>
          </div>
          <p>{t(profileStory.currentFocus.body)}</p>
          <Link className="profile-more-link" href={english ? "/en/work/kawi" : "/work/kawi"}>
            {t(profileStory.currentFocus.link)} <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </main>
      <footer className="site-footer page-width profile-story-footer">
        <span>© 2026 ARYA SEPTIAN ANGGARA</span>
        <Link href={home}>{english ? "Back to home" : "Kembali ke beranda"} ↑</Link>
      </footer>
    </>
  );
}
