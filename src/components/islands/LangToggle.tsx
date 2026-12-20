import type { Locale } from "../../lib/format";

interface Props {
  locale: Locale;
  currentPath: string;
}

function alternatePath(path: string, targetLocale: Locale): string {
  if (targetLocale === "en") return "/en" + (path === "/" ? "" : path);
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}

export default function LangToggle({ locale, currentPath }: Props) {
  function chooseLanguage(targetLocale: Locale) {
    document.cookie =
      "site_locale=" + targetLocale + "; path=/; max-age=31536000; SameSite=Lax";
  }

  return (
    <nav className="language-toggle" aria-label="Language">
      <a
        href={alternatePath(currentPath, "id")}
        aria-current={locale === "id" ? "true" : undefined}
        onClick={() => chooseLanguage("id")}
      >
        ID
      </a>
      <span aria-hidden="true">/</span>
      <a
        href={alternatePath(currentPath, "en")}
        aria-current={locale === "en" ? "true" : undefined}
        onClick={() => chooseLanguage("en")}
      >
        EN
      </a>
    </nav>
  );
}