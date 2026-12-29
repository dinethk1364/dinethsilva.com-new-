"use client";

import { useState } from "react";
import "./Skills.css";
import { FiLayout, FiServer, FiDatabase, FiTool } from "react-icons/fi";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiNodedotjs,
  SiC,
  SiCplusplus,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiCloudflare,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";

type CategoryId = "all" | "frontend" | "backend" | "cloud" | "devops";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  id: Exclude<CategoryId, "all">;
  title: string;
  badge: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Core" },
  { id: "cloud", label: "Database & Cloud" },
  { id: "devops", label: "DevOps & Tools" },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    badge: "UI / Web",
    icon: <FiLayout size={18} />,
    skills: [
      { name: "Next.js", icon: <SiNextdotjs size={14} /> },
      { name: "React.js", icon: <SiReact size={14} /> },
      { name: "TypeScript", icon: <SiTypescript size={14} /> },
      { name: "JavaScript", icon: <SiJavascript size={14} /> },
      { name: "HTML5", icon: <SiHtml5 size={14} /> },
      //   { name: "CSS3", icon: <SiCss3 size={14} /> },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    badge: "Server / Core",
    icon: <FiServer size={18} />,
    skills: [
      { name: "Node.js", icon: <SiNodedotjs size={14} /> },
      { name: "C", icon: <SiC size={14} /> },
      { name: "C++", icon: <SiCplusplus size={14} /> },
      { name: "Python", icon: <SiPython size={14} /> },
      { name: "Java", icon: <FaJava size={14} /> },
    ],
  },
  {
    id: "cloud",
    title: "Database & Cloud",
    badge: "Data / Hosting",
    icon: <FiDatabase size={18} />,
    skills: [
      { name: "MySQL", icon: <SiMysql size={14} /> },
      { name: "PostgreSQL", icon: <SiPostgresql size={14} /> },
      { name: "MongoDB", icon: <SiMongodb size={14} /> },
      { name: "AWS", icon: <FaAws size={14} /> },
      { name: "Cloudflare", icon: <SiCloudflare size={14} /> },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    badge: "Workflow / OS",
    icon: <FiTool size={18} />,
    skills: [
      { name: "Git", icon: <SiGit size={14} /> },
      { name: "GitHub", icon: <SiGithub size={14} /> },
      { name: "Docker", icon: <SiDocker size={14} /> },
      { name: "Linux", icon: <SiLinux size={14} /> },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState<CategoryId>("all");

  const visibleCategories =
    activeTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="skills-section paddings">
      <div className="innerWidth flexColCenter skills-container">
        {/* Header */}
        <div className="flexColCenter skills-header">
          <p className="skills-eyebrow">&lt;TECHSTACK /&gt;</p>
          <h2 className="primaryText skills-title">
            My Technical{" "}
            <span className="accentText skills-title-accent">Skills</span>
          </h2>
          <p className="secondaryText skills-subtitle">
            Technologies, languages, and tools I use to build software from
            low-level systems to modern web apps.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flexCenter skills-tabs" role="tablist">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`skills-tab magnetic ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div
          className={`skills-grid ${
            visibleCategories.length === 1 ? "single" : ""
          }`}
        >
          {visibleCategories.map((category) => (
            <div key={category.id} className="flexColStart skills-card">
              <div className="flexStart skills-card-head">
                <div className="flexStart skills-card-title">
                  <span
                    className="flexCenter skills-card-icon"
                    aria-hidden="true"
                  >
                    {category.icon}
                  </span>
                  <h3>{category.title}</h3>
                </div>
                <span className="skills-card-badge">{category.badge}</span>
              </div>

              <div className="flexStart skills-chip-list">
                {category.skills.map((skill) => (
                  <span key={skill.name} className="flexStart skills-chip">
                    <span
                      className="flexCenter skills-chip-icon"
                      aria-hidden="true"
                    >
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
