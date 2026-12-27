"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./Navbar.css";
import Terminal from "../Terminal/Terminal";

import { FiSun, FiMoon } from "react-icons/fi";

const TerminalUI = Terminal as React.ComponentType<{
  initialState?: "docked" | "maximized" | "minimized" | "closed";
}>;

const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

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

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="navbar">
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          Dineth <span className="logo-accent">Silva</span>
        </Link>
        <div className="nav-right flexCenter">
          <ul className="nav-links flexStart">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={`#${item.id}`}
                  className={`nav-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="nav-term-btn"
            data-action="open-terminal"
            aria-label="Open terminal"
            title="Open terminal (press T)"
          >
            Terminal
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="theme-btn"
            aria-label="Toggle light/dark mode"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </div>
      </div>
      <TerminalUI initialState="minimized" />
    </div>
  );
}

export default Navbar;
