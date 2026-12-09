// GitHub contribution calendar for the portfolio heatmap.
// GET /api/contrib -> { total, days: [{date, count, level}] }
// Data source: GitHub GraphQL contributionsCollection (token from env GH_TOKEN),
// edge-cached 1h so the token budget stays tiny and page loads stay fast.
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

function resp(code, obj) {
  return new Response(JSON.stringify(obj), {
    status: code,
    headers: {
      "content-type": "application/json",
      "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "access-control-allow-origin": "https://aryaseptian.my.id",
    },
  });
}

export default async function handler() {
  const token = process.env.GH_TOKEN;
  if (!token) return resp(500, { error: "GH_TOKEN not configured" });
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
    });
    data = await r.json();
  } catch {
    return resp(502, { error: "github unavailable" });
  }
  let cal;
  try {
    cal = data.data.user.contributionsCollection.contributionCalendar;
  } catch {
    return resp(502, { error: "unexpected github response" });
  }
  const days = [];
  for (const week of cal.weeks) {
    for (const d of week.contributionDays) {
      days.push({ date: d.date, count: d.contributionCount, level: level(d.contributionCount) });
    }
  }
  return resp(200, { total: cal.totalContributions, days });
}
