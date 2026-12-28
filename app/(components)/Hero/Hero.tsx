"use client";

import { useState } from "react";
import "./Hero.css";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiInstagram,
  FiMessageCircle,
  FiTerminal,
} from "react-icons/fi";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";

interface HeroProps {
  onOpenTerminal?: () => void;
}

const TECH_STACK = [
  { name: "Next.js", icon: <SiNextdotjs size={14} /> },
  { name: "React.js", icon: <SiReact size={14} /> },
  { name: "TypeScript", icon: <SiTypescript size={14} /> },
  { name: "Node.js", icon: <SiNodedotjs size={14} /> },
  { name: "Java", icon: <FaJava size={14} /> },
  { name: "AWS", icon: <FaAws size={14} /> },
];

export default function Hero({ onOpenTerminal }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"json" | "neofetch">("neofetch");

  return (
    <section id="home" className="hero-section paddings">
      <div className="hero-glow" aria-hidden="true" />

      <div className="innerWidth hero-container">
        {/* Left Column */}
        <div className="flexColStart hero-left">
          <div className="hero-badge">
            <span className="status-dot" />
            <span>Open to Opportunities</span>
          </div>

          <p className="hero-greeting">Hi, I&apos;m</p>
          <h1 className="primaryText hero-name">
            <span>Dineth</span>
            <span>Kaveeshwara</span>
            <span>De Silva</span>
          </h1>

          <p className="hero-subtitle">
            Computer Science Undergraduate @ University of Colombo School of
            Computing
          </p>

          <p className="secondaryText hero-desc">
            Software Developer with expertise in full-stack web development,
            transforming ideas into scalable, secure, and user-friendly
            applications.
          </p>

          {/* Tech Stack Chips */}
          <div className="flexStart hero-chips">
            {TECH_STACK.map((tech) => (
              <span key={tech.name} className="tech-chip">
                <span className="chip-icon" aria-hidden="true">
                  {tech.icon}
                </span>
                {tech.name}
              </span>
            ))}
          </div>

          {/* Social Links + Email Pill */}
          <div className="flexStart hero-socials">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="GitHub"
            >
              <FiGithub size={16} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={16} />
            </a>

            <a
              href="mailto:contact@dinethsilva.com"
              className="social-btn magnetic"
              aria-label="Email"
            >
              <FiMail size={16} />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="Instagram"
            >
              <FiInstagram size={16} />
            </a>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="WhatsApp"
            >
              <FiMessageCircle size={16} />
            </a>

            <a
              href="mailto:contact@dinethsilva.com"
              className="email-pill magnetic"
            >
              <FiMail size={14} />
              <span>contact@dinethsilva.com</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flexStart hero-actions">
            <a href="#projects" className="button hero-btn-link magnetic">
              View Projects
            </a>
            <button
              type="button"
              className="button btn-secondary magnetic"
              onClick={onOpenTerminal}
              data-action="open-terminal"
            >
              <FiTerminal size={16} />
              <span>Open Terminal</span>
            </button>
          </div>
        </div>

        {/* Right Column: Glowing Code Profile Window */}
        <div className="hero-right">
          <div className="profile-card">
            <div className="profile-card-header">
              <div className="profile-dots" aria-hidden="true">
                <span className="p-dot p-close" />
                <span className="p-dot p-min" />
                <span className="p-dot p-max" />
              </div>

              <div className="profile-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "json"}
                  className={`profile-tab ${activeTab === "json" ? "active" : ""}`}
                  onClick={() => setActiveTab("json")}
                >
                  dineth.json
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "neofetch"}
                  className={`profile-tab ${activeTab === "neofetch" ? "active" : ""}`}
                  onClick={() => setActiveTab("neofetch")}
                >
                  neofetch.sh
                </button>
              </div>
            </div>

            <div className="profile-card-body">
              {/* Top: Neofetch */}
              <div className="neofetch-section">
                <p className="nf-cmd">
                  <span className="nf-user">dinethsilva@web</span>
                  <span className="nf-sep">:~</span>$ neofetch
                </p>

                <div className="nf-grid">
                  <pre
                    className="nf-ascii"
                    aria-hidden="true"
                  >{`⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⡠⢤⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡴⠟⠃⠀⠀⠙⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠋⠀⠀⠀⠀⠀⠀⠘⣆⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⠾⢛⠒⠀⠀⠀⠀⠀⠀⠀⢸⡆⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⣶⣄⡈⠓⢄⠠⡀⠀⠀⠀⣄⣷⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣿⣷⠀⠈⠱⡄⠑⣌⠆⠀⠀⡜⢻⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⡿⠳⡆⠐⢿⣆⠈⢿⠀⠀⡇⠘⡆⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢿⣿⣷⡇⠀⠀⠈⢆⠈⠆⢸⠀⠀⢣⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⣿⣿⣿⣧⠀⠀⠈⢂⠀⡇⠀⠀⢨⠓⣄⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣸⣿⣿⣿⣦⣤⠖⡏⡸⠀⣀⡴⠋⠀⠈⠢⡀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣾⠁⣹⣿⣿⣿⣷⣾⠽⠖⠊⢹⣀⠄⠀⠀⠀⠈⢣⡀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡟⣇⣰⢫⢻⢉⠉⠀⣿⡆⠀⠀⡸⡏⠀⠀⠀⠀⠀⠀⢇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢨⡇⡇⠈⢸⢸⢸⠀⠀⡇⡇⠀⠀⠁⠻⡄⡠⠂⠀⠀⠀⠘
⢤⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⠛⠓⡇⠀⠸⡆⢸⠀⢠⣿⠀⠀⠀⠀⣰⣿⣵⡆⠀⠀⠀⠀
⠈⢻⣷⣦⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⡿⣦⣀⡇⠀⢧⡇⠀⠀⢺⡟⠀⠀⠀⢰⠉⣰⠟⠊⣠⠂⠀⡸
⠀⠀⢻⣿⣿⣷⣦⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⢧⡙⠺⠿⡇⠀⠘⠇⠀⠀⢸⣧⠀⠀⢠⠃⣾⣌⠉⠩⠭⠍⣉⡇
⠀⠀⠀⠻⣿⣿⣿⣿⣿⣦⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣞⣋⠀⠈⠀⡳⣧⠀⠀⠀⠀⠀⢸⡏⠀⠀⡞⢰⠉⠉⠉⠉⠉⠓⢻⠃
⠀⠀⠀⠀⠹⣿⣿⣿⣿⣿⣿⣷⡄⠀⠀⢀⣀⠠⠤⣤⣤⠤⠞⠓⢠⠈⡆⠀⢣⣸⣾⠆⠀⠀⠀⠀⠀⢀⣀⡼⠁⡿⠈⣉⣉⣒⡒⠢⡼⠀
⠀⠀⠀⠀⠀⠘⣿⣿⣿⣿⣿⣿⣿⣎⣽⣶⣤⡶⢋⣤⠃⣠⡦⢀⡼⢦⣾⡤⠚⣟⣁⣀⣀⣀⣀⠀⣀⣈⣀⣠⣾⣅⠀⠑⠂⠤⠌⣩⡇⠀
⠀⠀⠀⠀⠀⠀⠘⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡁⣺⢁⣞⣉⡴⠟⡀⠀⠀⠀⠁⠸⡅⠀⠈⢷⠈⠏⠙⠀⢹⡛⠀⢉⠀⠀⠀⣀⣀⣼⡇⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠈⠻⣿⣿⣿⣿⣿⣿⣿⣿⣽⣿⡟⢡⠖⣡⡴⠂⣀⣀⣀⣰⣁⣀⣀⣸⠀⠀⠀⠀⠈⠁⠀⠀⠈⠀⣠⠜⠋⣠⠁⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⣿⣿⡟⢿⣿⣿⣷⡟⢋⣥⣖⣉⠀⠈⢁⡀⠤⠚⠿⣷⡦⢀⣠⣀⠢⣄⣀⡠⠔⠋⠁⠀⣼⠃⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠻⣿⣿⡄⠈⠻⣿⣿⢿⣛⣩⠤⠒⠉⠁⠀⠀⠀⠀⠀⠉⠒⢤⡀⠉⠁⠀⠀⠀⠀⠀⢀⡿⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⢿⣤⣤⠴⠟⠋⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠑⠤⠀⠀⠀⠀⠀⢩⠇⠀⠀⠀`}</pre>

                  <div className="nf-info">
                    <p>
                      <span>USER:</span> dineth@silva
                    </p>
                    <p>
                      <span>ROLE:</span> Full-Stack Developer
                    </p>
                    <p>
                      <span>STUDY:</span> Computer Science Undergrad
                    </p>
                    <p>
                      <span>CAMPUS:</span> University of Colombo (UCSC)
                    </p>
                    <p>
                      <span>STACK:</span> Next.js / React / Node.js / AWS
                    </p>
                    <p>
                      <span>TOOLS:</span> Git / Docker / Linux
                    </p>
                    <p>
                      <span>STATUS:</span> <i className="nf-online">●</i>{" "}
                      Available for Projects
                    </p>
                    <p>
                      <span>LOC:</span> Colombo, Sri Lanka
                    </p>
                    <p>
                      <span>INTERESTS:</span> [&quot;Web Dev&quot;,
                      &quot;DevOps&quot;, &quot;AI&quot;]
                    </p>
                    <p>
                      <span>UPTIME:</span> 24/7 building small tools
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom: JSON Box */}
              <div className="json-panel">
                <pre className="code-block">
                  <code>
                    <span className="tok-brace">{"{"}</span>
                    {"\n  "}
                    <span className="tok-key">&quot;name&quot;</span>
                    <span className="tok-punct">: </span>
                    <span className="tok-str">
                      &quot;Dineth Kaveeshwara&quot;
                    </span>
                    <span className="tok-punct">,</span>
                    {"\n  "}
                    <span className="tok-key">&quot;isUndergrad&quot;</span>
                    <span className="tok-punct">: </span>
                    <span className="tok-bool">true</span>
                    <span className="tok-punct">,</span>
                    {"\n  "}
                    <span className="tok-key">&quot;currentFocus&quot;</span>
                    <span className="tok-punct">: [</span>
                    <span className="tok-str">&quot;Next.js&quot;</span>
                    <span className="tok-punct">, </span>
                    <span className="tok-str">&quot;Cloud Dev&quot;</span>
                    <span className="tok-punct">],</span>
                    {"\n  "}
                    <span className="tok-key">&quot;openToWork&quot;</span>
                    <span className="tok-punct">: </span>
                    <span className="tok-bool">true</span>
                    {"\n"}
                    <span className="tok-brace">{"}"}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
