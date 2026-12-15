"use client";

import { useEffect, useState } from "react";

type Locale = "id" | "en";
type Destination = "top" | "work" | "about" | "contact";

const destinations: { id: Destination; icon: "home" | "work" | "profile" | "contact" }[] = [
  { id: "top", icon: "home" },
  { id: "about", icon: "profile" },
  { id: "work", icon: "work" },
  { id: "contact", icon: "contact" },
];

function DockIcon({ name }: { name: (typeof destinations)[number]["icon"] }) {
  const common = { width: 19, height: 19, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "home") return <svg {...common}><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/></svg>;
  if (name === "work") return <svg {...common}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></svg>;
  if (name === "profile") return <svg {...common}><circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/></svg>;
  return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>;
}

export function MobileDock({ locale = "id" }: { locale?: Locale }) {
  const english = locale === "en";
  const [active, setActive] = useState<Destination>("top");

  useEffect(() => {
    const ids: Destination[] = ["top", "about", "work", "contact"];
    const elements = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => element !== null);
    if (!("IntersectionObserver" in window) || elements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id as Destination);
    }, { rootMargin: "-18% 0px -62% 0px", threshold: 0 });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const labels: Record<Destination, string> = english
    ? { top: "Home", work: "Work", about: "Profile", contact: "Contact" }
    : { top: "Home", work: "Karya", about: "Profil", contact: "Kontak" };
  const homePath = english ? "/en" : "/";
  const profilePath = english ? "/en/profile" : "/profile";

  return (
    <nav className="mobile-dock" aria-label={english ? "Quick navigation" : "Navigasi cepat"}>
      {destinations.map((destination, index) => (
        <div className="dock-item-wrap" key={destination.id}>
          {index > 0 && <span className="dock-divider" aria-hidden="true" />}
          <a
            className={`dock-link${active === destination.id ? " is-active" : ""}`}
            href={destination.id === "about" ? profilePath : homePath + "#" + destination.id}
            aria-current={active === destination.id ? "location" : undefined}
            aria-label={labels[destination.id]}
            onClick={() => setActive(destination.id)}
          >
            <DockIcon name={destination.icon} />
            <span>{labels[destination.id]}</span>
          </a>
        </div>
      ))}
    </nav>
  );
}
