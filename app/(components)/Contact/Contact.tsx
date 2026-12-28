"use client";

import { useState } from "react";
import "./Contact.css";
import { FiCheck } from "react-icons/fi";

const EMAIL = "contact@dinethsilva.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section paddings">
      <div className="innerWidth flexColStart contact-container">
        {/* Header */}
        <div className="flexColStart contact-header">
          <h2 className="primaryText contact-title">Contact</h2>
          <p className="secondaryText">
            Open to internships and collaboration.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="contact-grid">
          {/* Left: Form */}
          <form className="flexColStart contact-form" onSubmit={handleSubmit}>
            <div className="flexColStart contact-field">
              <label htmlFor="contact-name" className="contact-label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                className="contact-input"
              />
            </div>

            <div className="flexColStart contact-field">
              <label htmlFor="contact-email" className="contact-label">
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="contact-input"
              />
            </div>

            <div className="flexColStart contact-field">
              <label htmlFor="contact-message" className="contact-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                className="contact-input contact-textarea"
              />
            </div>

            <button
              type="submit"
              className="button magnetic contact-submit-btn"
            >
              Send message
            </button>
          </form>

          {/* Right: Direct Links (Magnetic) */}
          <div className="flexColStart contact-links">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="contact-link magnetic contact-copy-btn"
              aria-label="Copy email address"
            >
              <span>{EMAIL}</span>
              <span className={`contact-copy-hint ${copied ? "copied" : ""}`}>
                {copied ? (
                  <>
                    <FiCheck size={12} aria-hidden="true" />
                    copied
                  </>
                ) : (
                  "click to copy"
                )}
              </span>
            </button>

            <a
              href="https://github.com/dinethk1364"
              target="_blank"
              rel="noreferrer"
              className="contact-link magnetic"
            >
              github.com/dinethk1364
            </a>

            <a
              href="https://www.linkedin.com/in/dineth-kaveeshwara-16a0a11b2"
              target="_blank"
              rel="noreferrer"
              className="contact-link magnetic"
            >
              linkedin.com/in/dineth-kaveeshwara-16a0a11b2
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
