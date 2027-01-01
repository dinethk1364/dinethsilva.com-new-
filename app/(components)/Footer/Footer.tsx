"use client";

import Link from "next/link";
import "./Footer.css";
import { useEffect, useState } from "react";

import socials from "../../data/socials.json";

import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiFacebook,
  FiInstagram,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const CV_REQUEST_HREF = `mailto:${socials.email}?subject=${encodeURIComponent(
  "Request for CV",
)}&body=${encodeURIComponent(
  "Hi Dineth,\n\nI visited your portfolio and would like to request a copy of your CV.\n",
)}`;

const SOCIAL_LINKS = [
  { href: socials.github, label: "GitHub", icon: <FiGithub size={16} /> },
  { href: socials.linkedin, label: "LinkedIn", icon: <FiLinkedin size={16} /> },
  {
    href: `mailto:${socials.email}`,
    label: "Email",
    icon: <FiMail size={16} />,
  },
  { href: socials.facebook, label: "Facebook", icon: <FiFacebook size={16} /> },
  {
    href: socials.instagram,
    label: "Instagram",
    icon: <FiInstagram size={16} />,
  },
  { href: socials.whatsapp, label: "WhatsApp", icon: <FaWhatsapp size={16} /> },
];

const NAVIGATE_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Articles", href: "/#articles" },
  { label: "Contact", href: "/#contact" },
];

const CONNECT_LINKS = [
  { label: "Email", href: `mailto:${socials.email}` },
  { label: "GitHub", href: socials.github },
  { label: "LinkedIn", href: socials.linkedin },
];

const RESOURCE_LINKS = [{ label: "Resume", href: CV_REQUEST_HREF }];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <footer className="footer-section paddings">
      <div className="innerWidth flexColStart footer-container">
        {/* 3-Card Grid */}
        <div className="footer-grid">
          {/* Card 1: Brand & Socials */}
          <div className="flexColStart footer-card footer-brand-card">
            <Link href="/" className="flexStart footer-logo">
              <span className="flexCenter footer-logo-badge">D</span>
              <span className="footer-logo-text">
                <strong>Dineth</strong> De Silva
              </span>
            </Link>

            <p className="secondaryText footer-desc">
              Building full-stack software and exploring cloud &amp; DevOps
              practices along the way.
            </p>

            <div className="flexStart footer-socials">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flexCenter footer-social-btn magnetic"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Card 2: Get In Touch */}
          <div className="flexColStart footer-card footer-contact-card">
            <h3 className="flexStart footer-heading">
              <span className="footer-heading-bar" aria-hidden="true" />
              Get In Touch
            </h3>

            <div className="flexColStart footer-contact-list">
              <a
                href={`mailto:${socials.email}`}
                className="flexStart footer-contact-item"
              >
                <span
                  className="flexCenter footer-contact-icon"
                  aria-hidden="true"
                >
                  <FiMail size={15} />
                </span>
                <span>{socials.email}</span>
              </a>

              <a
                href={`tel:${socials.phone.replace(/\s+/g, "")}`}
                className="flexStart footer-contact-item"
              >
                <span
                  className="flexCenter footer-contact-icon"
                  aria-hidden="true"
                >
                  <FiPhone size={15} />
                </span>
                <span>{socials.phone}</span>
              </a>

              <div className="flexStart footer-contact-item">
                <span
                  className="flexCenter footer-contact-icon"
                  aria-hidden="true"
                >
                  <FiMapPin size={15} />
                </span>
                <span>Colombo, Sri Lanka</span>
              </div>
            </div>

            <a href={CV_REQUEST_HREF} className="footer-cv-btn magnetic">
              Request CV
            </a>
          </div>

          {/* Card 3: Navigation Links */}
          <div className="footer-card footer-links-card">
            <div className="flexColStart footer-link-col">
              <h4 className="footer-col-title">NAVIGATE</h4>
              {NAVIGATE_LINKS.map((item) => (
                <Link key={item.label} href={item.href} className="footer-link">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flexColStart footer-link-col">
              <h4 className="footer-col-title">CONNECT</h4>
              {CONNECT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flexStart footer-link"
                >
                  <span>{item.label}</span>
                  <FiArrowUpRight size={13} />
                </a>
              ))}
            </div>

            <div className="flexColStart footer-link-col">
              <h4 className="footer-col-title">RESOURCES</h4>
              {RESOURCE_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flexStart footer-link"
                >
                  <span>{item.label}</span>
                  <FiArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Accent Divider & Copyright */}
        <div className="footer-divider" aria-hidden="true" />
        <p className="secondaryText footer-copy">
          &copy; {year} Dineth Kaveeshwara De Silva. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
