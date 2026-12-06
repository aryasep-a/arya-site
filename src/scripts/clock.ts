export function initClock(): void {
  const el = document.getElementById('clock');
  if (!el) return;
  const tick = () => {
    try {
      el.textContent =
        'JKT ' +
        new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).format(new Date());
    } catch { /* keep placeholder */ }
  };
  tick();
  setInterval(tick, 15000);
}
