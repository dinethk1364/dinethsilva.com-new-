"use client";

import "./About.css";
import { FiCode, FiServer, FiCpu, FiCheckCircle } from "react-icons/fi";
import Image from "next/image";

const FOCUS_AREAS = [
  {
    title: "Full-Stack Engineering",
    desc: "Building scalable, responsive web applications with Next.js, React, Node.js, and modern SQL databases.",
    icon: <FiCode size={18} />,
  },
  {
    title: "DevOps & Automation",
    desc: "Working with Linux environments, Git workflows, containerization, and cloud deployments on Cloudflare and AWS.",
    icon: <FiServer size={18} />,
  },
  {
    title: "Applied AI & Systems",
    desc: "Exploring computer vision, autonomous robotics, C systems programming, and running local LLMs offline.",
    icon: <FiCpu size={18} />,
  },
];

const KEY_STRENGTHS = [
  {
    label: "Problem Solving:",
    text: "Breaking down complex software and systems challenges into clean, maintainable solutions.",
  },
  {
    label: "Fast Learner:",
    text: "Quickly adapting to new frameworks, languages, and engineering tools across full-stack and systems dev.",
  },
  {
    label: "Systems Thinking:",
    text: "Understanding how software behaves end-to-end — from low-level memory and Linux IPC to polished UIs.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section paddings">
      <div className="innerWidth flexColStart about-container">
        {/* Section Title */}
        <div className="flexColCenter about-header">
          <span className="about-section-eyebrow">&lt;WHOAMI /&gt;</span>
          <h2 className="primaryText about-title">
            About <span className="accentText about-title-accent">Me</span>
          </h2>
          <p className="secondaryText about-subheading">
            A quick look into my background, what I build, and the technologies
            I enjoy working with.
          </p>
        </div>

        {/* Top: Photo + Bio Cards */}
        <div className="about-top-grid">
          <div className="flexCenter about-photo-card">
            <div className="about-photo-corner" aria-hidden="true" />
            <Image
              src="/images/profile.webp"
              alt="Dineth Kaveeshwara"
              fill
              sizes="(max-width: 900px) 300px, 280px"
              className="about-photo-img"
              style={{ objectFit: "cover", objectPosition: "center 40%" }}
            />
          </div>

          <div className="flexColStart about-bio-col">
            <p className="flexStart about-eyebrow">
              <span className="about-eyebrow-line" aria-hidden="true" />
              Who I Am
            </p>

            <div className="about-bio-card">
              <p className="secondaryText">
                I&apos;m Dineth Kaveeshwara, a Computer Science undergraduate at
                the University of Colombo School of Computing (UCSC). I enjoy
                building clean, high-performance web applications and exploring
                how software works under the hood — from modern full-stack
                frameworks to C systems programming and Linux.
              </p>
            </div>

            <div className="about-bio-card">
              <p className="secondaryText">
                Outside of web development, I spend time tinkering with
                robotics, local AI models, and music production tools. I&apos;m
                always looking for interesting projects where I can learn
                something new and ship practical software.
              </p>
            </div>
          </div>
        </div>

        {/* Middle: Focus Areas */}
        <div className="flexColStart about-block">
          <h3 className="about-label">FOCUS AREAS</h3>
          <div className="about-focus-grid">
            {FOCUS_AREAS.map((item) => (
              <div key={item.title} className="flexColStart about-focus-card">
                <div className="flexStart about-focus-head">
                  <span
                    className="flexCenter about-focus-icon"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <h4>{item.title}</h4>
                </div>
                <p className="secondaryText">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Key Strengths */}
        <div className="flexColStart about-block">
          <h3 className="about-label">KEY STRENGTHS</h3>
          <ul className="flexColStart about-strengths-list">
            {KEY_STRENGTHS.map((item) => (
              <li key={item.label} className="flexStart about-strength-item">
                <FiCheckCircle
                  size={15}
                  className="about-strength-icon"
                  aria-hidden="true"
                />
                <p className="secondaryText">
                  <strong>{item.label}</strong> {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
