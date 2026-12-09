"use client";

import { useEffect, useState } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { primaryNavigation, profile } from "@/data/portfolio";

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] });
    primaryNavigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={close} aria-label="Osama Khan home"><span className="brand-mark">OK</span><span className="brand-name">Osama Khan<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        <div className={`nav-links${open ? " nav-links-open" : ""}`}>
          {primaryNavigation.map(([label, id]) => <a key={id} className={active === id ? "nav-link active" : "nav-link"} href={`#${id}`} onClick={close}>{label}</a>)}
          <a className="button button-small button-outline nav-cv" href={profile.cv} download>Download CV <ArrowDownToLine size={14} /></a>
        </div>
      </nav>
      <div className="nav-progress" aria-hidden="true" />
    </header>
  );
}
