import { site } from "@/content/site";

export function StatusPanel() {
  return (
    <aside className="status-panel" aria-label="Status dan lokasi">
      <div className="status-row"><span>AVAILABILITY</span><strong><i /> {site.availability.toUpperCase()}</strong></div>
      <div className="status-row"><span>LOCATION</span><strong>{site.location}</strong></div>
      <div className="status-row"><span>LOCAL TIME</span><strong className="tabular"><time data-local-time>--:--:-- WIB</time></strong></div>
    </aside>
  );
}
