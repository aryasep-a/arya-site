import { readFileSync } from "node:fs";

const path = process.argv[2] ?? "/tmp/lighthouse-report.json";
const report = JSON.parse(readFileSync(path, "utf8"));
const categoryNames = ["performance", "accessibility", "best-practices", "seo"];
const scores = Object.fromEntries(
  categoryNames.map((name) => [name, Math.round((report.categories?.[name]?.score ?? 0) * 100)]),
);
const lcpMs = report.audits?.["largest-contentful-paint"]?.numericValue ?? Number.POSITIVE_INFINITY;
const auditSummary = (id) => {
  const audit = report.audits?.[id];
  if (!audit) return undefined;
  return {
    score: audit.score,
    displayValue: audit.displayValue,
    numericValue: audit.numericValue,
    items: audit.details?.items?.slice(0, 8).map((item) => ({
      url: item.url,
      name: item.name,
      duration: item.duration,
      startTime: item.startTime,
      transferSize: item.transferSize,
      resourceType: item.resourceType,
      groupLabel: item.groupLabel,
      totalBytes: item.totalBytes,
      wastedBytes: item.wastedBytes,
      wastedMs: item.wastedMs,
      selector: item.node?.selector,
      snippet: item.node?.snippet,
      summary: item.summary,
    })),
  };
};
const diagnostics = Object.fromEntries([
  "largest-contentful-paint-element",
  "lcp-breakdown-insight",
  "lcp-discovery-insight",
  "render-blocking-resources",
  "font-display",
  "unused-javascript",
  "mainthread-work-breakdown",
  "bootup-time",
  "long-tasks",
  "total-blocking-time",
  "first-contentful-paint",
  "speed-index",
  "server-response-time",
  "dom-size",
  "network-requests",
].map((id) => [id, auditSummary(id)]).filter(([, value]) => value !== undefined));
const accessibilityIssues = (report.categories?.accessibility?.auditRefs ?? [])
  .filter(({ id, weight }) => weight > 0 && report.audits?.[id]?.score !== 1 && report.audits?.[id]?.score !== null)
  .map(({ id }) => ({
    id,
    title: report.audits?.[id]?.title,
    score: report.audits?.[id]?.score,
    displayValue: report.audits?.[id]?.displayValue,
    items: report.audits?.[id]?.details?.items?.slice(0, 5).map((item) => ({
      selector: item.node?.selector,
      snippet: item.node?.snippet,
      summary: item.summary,
    })),
  }));
const summary = {
  scores,
  accessibilityIssues,
  lcpMs: Math.round(lcpMs),
  lcpSeconds: Number((lcpMs / 1000).toFixed(2)),
  diagnostics,
  lcpElementRaw: report.audits?.["largest-contentful-paint-element"]?.details?.items?.slice(0, 3),
  lcpBreakdownRaw: report.audits?.["lcp-breakdown-insight"]?.details?.items?.slice(0, 3),
};
console.log("LIGHTHOUSE_RESULT " + JSON.stringify(summary));

const failed = categoryNames.filter((name) => scores[name] < 95);
// Use the Core Web Vitals "good" LCP boundary (2.5s); CI runs can vary by a few hundred milliseconds.
if (failed.length || lcpMs >= 2500) {
  if (failed.length) console.error("Lighthouse categories below 95: " + failed.join(", "));
  if (lcpMs >= 2500) console.error("LCP exceeds the 2,500 ms good threshold.");
  process.exitCode = 1;
}
