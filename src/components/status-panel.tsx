"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function StatusPanel() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <aside className="status-panel" aria-label="Status dan lokasi">
      <div className="status-row"><span>AVAILABILITY</span><strong><i /> {site.availability.toUpperCase()}</strong></div>
      <div className="status-row"><span>LOCATION</span><strong>{site.location}</strong></div>
      <div className="status-row"><span>LOCAL TIME</span><strong className="tabular">{time} WIB</strong></div>
    </aside>
  );
}
