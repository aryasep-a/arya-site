// GitHub contribution calendar for the portfolio heatmap.
// GET /api/contrib -> { total, last: {...}|null, days: [{date, count, level}] }
// Data source: GitHub GraphQL contributionsCollection (token from env GH_TOKEN).
// Node-style handler (res.json) — a Web-style `return new Response(...)` never
// ends the Node runtime response and hangs until the platform timeout (504).
// Success is cached 1h at the edge; errors are never cached.

const QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

function level(count) {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 12) return 3;
  return 4;
}

function json(res, code, obj, cache) {
  res.setHeader("content-type", "application/json");
  res.setHeader("cache-control", cache || "no-store");
  res.setHeader("access-control-allow-origin", "https://aryaseptian.my.id");
  res.status(code).json(obj);
}

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "method not allowed" });
  const token = process.env.GH_TOKEN;
  if (!token) return json(res, 500, { error: "contrib endpoint misconfigured" });

  let data;
  try {
    const r = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
        "user-agent": "arya-site",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: "aryasep-a" } }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return json(res, 502, { error: "github unavailable" });
    data = await r.json();
  } catch {
    return json(res, 502, { error: "github unavailable" });
  }

  const cal = data?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal || data.errors) return json(res, 502, { error: "unexpected github response" });

  const days = [];
  for (const week of cal.weeks) {
    for (const d of week.contributionDays) {
      days.push({ date: d.date, count: d.contributionCount, level: level(d.contributionCount) });
    }
  }
  const last = [...days].reverse().find((d) => d.count > 0) || null;
  json(res, 200, { total: cal.totalContributions, last, days }, "public, s-maxage=3600, stale-while-revalidate=86400");
}
