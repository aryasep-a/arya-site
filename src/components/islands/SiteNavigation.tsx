import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const links = [
  { href: "/#work", label: "Karya", id: "work" },
  { href: "/#lab", label: "Lab", id: "lab" },
  { href: "/#capabilities", label: "Fokus", id: "capabilities" },
  { href: "/#contact", label: "Kontak", id: "contact" },
];

export default function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    const syncRoute = () => {
      observer?.disconnect();
      if (window.location.pathname.startsWith("/work/")) {
        setActive(
          ["kawi-200m", "nolra"].some((slug) => window.location.pathname.includes(slug))
            ? "lab"
            : "work",
        );
        return;
      }
      const sections = links
        .map((item) => document.getElementById(item.id))
        .filter((section): section is HTMLElement => section instanceof HTMLElement);
      if (!sections.length) return;
      setActive("");
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target instanceof HTMLElement) setActive(visible.target.id);
        },
        { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.2, 0.45] },
      );
      sections.forEach((section) => {
        observer?.observe(section);
      });
    };
    let frame = 0;
    const scheduleSync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(syncRoute);
    };
    scheduleSync();
    document.addEventListener("astro:page-load", scheduleSync);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener("astro:page-load", scheduleSync);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  const duration = reducedMotion ? 0 : 0.28;

  return (
    <header className="site-header">
      <a className="brand" href="/#home" aria-label="Arya Septian Anggara, beranda">
        arya<span className="accent">.</span>
      </a>
      <nav className="header-nav" aria-label="Navigasi utama">
        {links.map((item) => (
          <a
            href={item.href}
            key={item.id}
            aria-current={active === item.id ? "location" : undefined}
          >
            {item.label}
            {active === item.id && (
              <motion.span
                className="nav-indicator"
                layoutId="active-navigation-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </a>
        ))}
      </nav>
      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <motion.span
          className="hamburger-line"
          animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          transition={{ duration }}
        />
        <motion.span
          className="hamburger-line"
          animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
          transition={{ duration }}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-drawer"
            aria-label="Navigasi mobile"
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: duration || 0.01 }}
          >
            <div className="drawer-inner">
              <p className="drawer-kicker">NAVIGASI / ARYA</p>
              {links.map((item, index) => (
                <motion.a
                  href={item.href}
                  key={item.id}
                  onClick={close}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                  transition={{ duration, delay: reducedMotion ? 0 : 0.045 * index }}
                  aria-current={active === item.id ? "location" : undefined}
                >
                  <span className="drawer-number">0{index + 1}</span>
                  <span>{item.label}</span>
                  <span className="drawer-arrow">↗</span>
                </motion.a>
              ))}
              <p className="drawer-foot">SOFTWARE / MODEL ENGINEERING</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
