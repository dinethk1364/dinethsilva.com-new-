"use client";

import { useEffect, useRef, useState } from "react";
import "./Hero.css";

import socials from "../../data/socials.json";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiInstagram,
  FiMessageCircle,
  FiTerminal,
  FiCopy,
  FiCheck,
  FiChevronDown,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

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

const ROLES = [
  "Computer Science Undergraduate @ UCSC",
  "Full-Stack Web Developer",
  "Linux & DevOps Enthusiast",
  "Open-Source Builder",
];

const TAB_COMMANDS = {
  neofetch: "neofetch",
  json: "cat dineth.json",
} as const;

const EMAIL_ADDRESS = "contact@dinethsilva.com";

const PROFILE_JSON = `{
  "name": "Dineth Kaveeshwara De Silva",
  "role": "Full-Stack Developer",
  "university": "University of Colombo School of Computing (UCSC)",
  "isUndergrad": true,
  "location": "Colombo, Sri Lanka",
  "stack": ["Next.js", "React", "TypeScript", "Node.js", "Java", "AWS"],
  "tools": ["Git", "Docker", "Linux"],
  "currentFocus": ["Next.js", "Cloud Dev"],
  "interests": ["Web Dev", "DevOps", "AI"],
  "openToWork": true
}`;

const ASCII_ART = `⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⡠⢤⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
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
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⢿⣤⣤⠴⠟⠋⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠑⠤⠀⠀⠀⠀⠀⢩⠇⠀⠀⠀`;

function renderJsonLine(line: string) {
  const match = line.match(/^(\s*)"([^"]+)":\s*(.+)$/);
  if (match) {
    const [, indent, key, rawVal] = match;
    const hasComma = rawVal.endsWith(",");
    const val = hasComma ? rawVal.slice(0, -1) : rawVal;

    let valClass = "tok-str";
    if (val === "true" || val === "false") valClass = "tok-bool";
    else if (val.startsWith("[")) valClass = "tok-arr";

    return (
      <>
        {indent}
        <span className="tok-key">&quot;{key}&quot;</span>
        <span className="tok-punct">: </span>
        <span className={valClass}>{val}</span>
        {hasComma && <span className="tok-punct">,</span>}
      </>
    );
  }
  return <span className="tok-brace">{line}</span>;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"json" | "neofetch">("neofetch");
  const [typedCmd, setTypedCmd] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [colomboTime, setColomboTime] = useState("--:--:--");
  const [emailCopied, setEmailCopied] = useState(false);
  const [jsonCopied, setJsonCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Replay typing + reveal animation on mount AND every tab switch
  useEffect(() => {
    const cmd = TAB_COMMANDS[activeTab];
    setTypedCmd("");
    setShowOutput(false);

    let i = 0;
    let outputTimer: ReturnType<typeof setTimeout>;

    const typeInterval = setInterval(() => {
      i += 1;
      setTypedCmd(cmd.slice(0, i));
      if (i >= cmd.length) {
        clearInterval(typeInterval);
        outputTimer = setTimeout(() => setShowOutput(true), 150);
      }
    }, 65);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(outputTimer);
    };
  }, [activeTab]);

  // Rotating role text
  useEffect(() => {
    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(roleInterval);
  }, []);

  // Live Colombo time (Asia/Colombo)
  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setColomboTime(`${formatted} IST`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_JSON);
      setJsonCopied(true);
      setTimeout(() => setJsonCopied(false), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * -7;
    const rotateY = (x / rect.width - 0.5) * 7;

    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  const neofetchInfo = [
    { label: "USER:", value: "dineth@silva" },
    { label: "ROLE:", value: "Full-Stack Developer" },
    { label: "STUDY:", value: "Computer Science Undergrad" },
    { label: "CAMPUS:", value: "University of Colombo (UCSC)" },
    { label: "STACK:", value: "Next.js / React / Node.js / AWS" },
    { label: "TOOLS:", value: "Git / Docker / Linux" },
    {
      label: "STATUS:",
      value: (
        <>
          <i className="nf-online">●</i> Available for Projects
        </>
      ),
    },
    { label: "LOC:", value: `Colombo, Sri Lanka · ${colomboTime}` },
    { label: "INTERESTS:", value: '["Web Dev", "DevOps", "AI"]' },
    { label: "UPTIME:", value: "24/7" },
  ];

  const jsonLines = PROFILE_JSON.split("\n");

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

          <p key={roleIndex} className="hero-subtitle role-rotate">
            {ROLES[roleIndex]}
          </p>

          <p className="secondaryText hero-desc">
            Software Developer with expertise in full-stack web development,
            transforming ideas into scalable, secure, and user-friendly
            applications.
          </p>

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

          <div className="flexStart hero-socials">
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="GitHub"
            >
              <FiGithub size={16} />
            </a>

            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={16} />
            </a>

            <a
              href={`mailto:${socials.email}`}
              className="social-btn magnetic"
              aria-label="Email"
            >
              <FiMail size={16} />
            </a>

            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="Instagram"
            >
              <FiInstagram size={16} />
            </a>

            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="social-btn magnetic"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={16} />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`email-pill magnetic ${emailCopied ? "copied" : ""}`}
              title="Click to copy email"
            >
              {emailCopied ? <FiCheck size={14} /> : <FiMail size={14} />}
              <span>{emailCopied ? "Copied!" : EMAIL_ADDRESS}</span>
            </button>
          </div>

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

        {/* Right Column: Fixed-Height Interactive Code Window */}
        <div className="hero-right">
          <div
            ref={cardRef}
            className="profile-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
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
              {/* Shared terminal command bar with typing effect */}
              <div className="term-cmd-row">
                <p className="nf-cmd">
                  <span className="nf-user">dinethsilva@web</span>
                  <span className="nf-sep">:~</span>$ {typedCmd}
                  <span className="term-cursor" aria-hidden="true" />
                </p>

                {activeTab === "json" && (
                  <button
                    type="button"
                    className={`copy-json-btn ${jsonCopied ? "copied" : ""}`}
                    onClick={handleCopyJson}
                    aria-label="Copy JSON"
                  >
                    {jsonCopied ? <FiCheck size={13} /> : <FiCopy size={13} />}
                    <span>{jsonCopied ? "Copied!" : "Copy"}</span>
                  </button>
                )}
              </div>

              {activeTab === "neofetch" ? (
                <div className={`nf-grid ${showOutput ? "is-visible" : ""}`}>
                  <pre
                    className={`nf-ascii ${showOutput ? "ascii-reveal" : ""}`}
                    aria-hidden="true"
                  >
                    {ASCII_ART}
                  </pre>

                  <div className="nf-info">
                    {neofetchInfo.map((item, index) => (
                      <p
                        key={item.label}
                        className={
                          showOutput ? "term-line-reveal" : "term-line-hidden"
                        }
                        style={{ animationDelay: `${index * 55}ms` }}
                      >
                        <span>{item.label}</span> {item.value}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="json-full-view">
                  <pre className="code-block json-with-lines">
                    <code>
                      {jsonLines.map((line, i) => (
                        <div
                          key={i}
                          className={`json-line ${
                            showOutput ? "term-line-reveal" : "term-line-hidden"
                          }`}
                          style={{ animationDelay: `${i * 40}ms` }}
                        >
                          <span className="line-num">{i + 1}</span>
                          <span className="line-code">
                            {renderJsonLine(line)}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to explore"
      >
        <span>Scroll to explore</span>
        <FiChevronDown size={16} className="scroll-arrow" />
      </a>
    </section>
  );
}
