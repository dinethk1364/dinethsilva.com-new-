"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import "./Navbar.css";
import Terminal from "../Terminal/Terminal";

import { FiSun, FiMoon } from "react-icons/fi";

const TerminalUI = Terminal as React.ComponentType<{
  initialState?: "docked" | "maximized" | "minimized" | "closed";
}>;

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "articles", label: "Articles" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleCloseOnScroll = () => setMenuOpen(false);
    const handleOutsideInteraction = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleCloseOnScroll, { passive: true });
    document.addEventListener("mousedown", handleOutsideInteraction);
    document.addEventListener("touchstart", handleOutsideInteraction);

    return () => {
      window.removeEventListener("scroll", handleCloseOnScroll);
      document.removeEventListener("mousedown", handleOutsideInteraction);
      document.removeEventListener("touchstart", handleOutsideInteraction);
    };
  }, [menuOpen]);

  //load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  //get active section
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      },
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  // navbar scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setMenuOpen(false);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className={`navbar ${isScrolled ? "scrolled" : ""}`} ref={navRef}>
        <div className="nav-container">
          <Link
            href="/"
            className="nav-logo magnetic"
            onClick={() => setMenuOpen(false)}
          >
            Dineth <span className="logo-accent">Silva</span>
          </Link>
          <div className="nav-right flexStart">
            <ul className={`nav-links flexStart ${menuOpen ? "open" : ""}`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className={`nav-link magnetic ${
                      activeSection === item.id ? "active" : ""
                    }`}
                    onClick={(e) => handleScroll(e, item.id)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              {/* Mobile Terminal Button*/}
              <li className="mobile-term-item">
                <button
                  type="button"
                  className="nav-term-btn"
                  data-action="open-terminal"
                  onClick={() => setMenuOpen(false)}
                >
                  Terminal
                </button>
              </li>
            </ul>

            <button
              type="button"
              className="nav-term-btn desktop-term-btn magnetic"
              data-action="open-terminal"
              aria-label="Open terminal"
              title="Open terminal (press T)"
            >
              Terminal
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-btn magnetic"
              aria-label="Toggle light/dark mode"
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* mobile nav button */}
            <button
              type="button"
              className={`hamburger ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
      <TerminalUI initialState="minimized" />
    </>
  );
}

export default Navbar;
