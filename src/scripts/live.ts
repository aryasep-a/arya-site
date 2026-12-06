// Live status: measured snapshot is server-rendered; GitHub numbers are live per visit.
// Degrades to "last known values" — never fakes numbers, never blanks.
export function initLive(): void {
  const note = document.getElementById('live-note');
  let ok = false;
  (async () => {
    try {
      const r = await fetch('https://api.github.com/repos/aryasep-a/kawi', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (r.ok) {
        const d = await r.json();
        const stars = document.getElementById('s-stars');
        if (stars && typeof d.stargazers_count === 'number') stars.textContent = String(d.stargazers_count);
        ok = true;
        const rr = await fetch('https://api.github.com/repos/aryasep-a/kawi/actions/runs?per_page=1', {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (rr.ok) {
          const j = await rr.json();
          const run = j.workflow_runs?.[0];
          if (run) {
            const el = document.getElementById('s-ci');
            if (el) {
              const done = run.conclusion === 'success';
              el.textContent = done ? 'green ✓' : run.conclusion || run.status || '—';
              el.style.color = done ? 'var(--green)' : 'var(--amber)';
            }
          }
        }
      }
    } catch {
      ok = false;
    }
    if (!ok && note) {
      note.classList.add('stale');
      note.insertAdjacentHTML('afterbegin', '<span class="dot">●</span> live APIs unreachable or rate-limited right now — ');
    }
  })();
}
