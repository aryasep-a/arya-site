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
  const idHref = alternatePath(currentPath, "id") + "?lang=id";
  const enHref = alternatePath(currentPath, "en") + "?lang=en";

  return (
    <nav className="language-toggle" aria-label="Language">
      <a href={idHref} aria-current={locale === "id" ? "true" : undefined}>ID</a>
      <span aria-hidden="true">/</span>
      <a href={enHref} aria-current={locale === "en" ? "true" : undefined}>EN</a>
    </nav>
  );
}
