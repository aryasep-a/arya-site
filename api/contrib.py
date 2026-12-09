"""GitHub contribution calendar for the portfolio heatmap.

GET /api/contrib -> { total, days: [{date, count, level}] }
Data source: GitHub GraphQL contributionsCollection (token from env GH_TOKEN),
edge-cached 1h so the token budget stays tiny and page loads stay fast.
Levels 0-4 are derived from daily counts with GitHub-like thresholds.
"""
from __future__ import annotations

import json
import os
import urllib.request

QUERY = """
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}
"""


def _level(count: int) -> int:
    if count <= 0:
        return 0
    if count <= 3:
        return 1
    if count <= 6:
        return 2
    if count <= 12:
        return 3
    return 4


def handler(request):
    token = os.environ.get("GH_TOKEN")
    if not token:
        return _resp(500, {"error": "GH_TOKEN not configured"})
    body = json.dumps({"query": QUERY, "variables": {"login": "aryasep-a"}}).encode()
    req = urllib.request.Request(
        "https://api.github.com/graphql",
        data=body,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "User-Agent": "arya-site",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.loads(r.read())
    except Exception:
        return _resp(502, {"error": "github unavailable"})
    try:
        cal = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    except (KeyError, TypeError):
        return _resp(502, {"error": "unexpected github response"})
    days = []
    for week in cal["weeks"]:
        for d in week["contributionDays"]:
            days.append({"date": d["date"], "count": d["contributionCount"], "level": _level(d["contributionCount"])})
    return _resp(200, {"total": cal["totalContributions"], "days": days})


def _resp(code, obj):
    payload = json.dumps(obj).encode()
    headers = {
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "https://aryaseptian.my.id",
    }
    return (code, headers, payload)
