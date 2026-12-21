export function formatMetric(value: number, suffix: string, decimals = 0): string {
  const formatted = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return formatted + suffix;
}
