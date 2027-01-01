"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = ["About", "Expertise", "Projects", "Lab", "Insights"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    const sections = ["home", ...navItems.map((item) => item.toLowerCase()), "contact"];
    const observers = sections.map((section) => {
      const element = document.getElementById(section);
      if (!element) return null;
      return new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActiveSection(section); }, { rootMargin: "-35% 0px -55%" });
    });
    sections.forEach((section, index) => { const element = document.getElementById(section); if (element && observers[index]) observers[index]?.observe(element); });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); observers.forEach((observer) => observer?.disconnect()); };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
    <a className="brand" href="#home" aria-label="Ashenafi home" onClick={closeMenu}><span className="brand-mark">A<span>.</span></span><span>Ashenafi</span></a>
    <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">{navItems.map((item) => { const section = item.toLowerCase(); return <a href={`#${section}`} className={activeSection === section ? "is-active" : ""} key={item} onClick={closeMenu}>{item}</a>; })}</nav>
    <a className="header-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
  </header>;
}
