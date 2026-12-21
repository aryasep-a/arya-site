export type Locale = "id" | "en";

const locales: Record<Locale, string> = {
  id: "id-ID",
  en: "en-US",
};

export function formatMetric(
  value: number,
  suffix: string,
  locale: Locale = "id",
  decimals = 0,
): string {
  const formatted = new Intl.NumberFormat(locales[locale], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return formatted + suffix;
}
