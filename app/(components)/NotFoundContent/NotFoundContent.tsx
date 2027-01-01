"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FiHome, FiTerminal } from "react-icons/fi";
import phrases from "../../data/404.json";

export default function NotFoundContent() {
  const [phrase, setPhrase] = useState(phrases[0]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    setPhrase(phrases[randomIndex]);
  }, []);

  return (
    <main className="not-found-page paddings">
      <div className="innerWidth flexColCenter not-found-container">
        <div className="flexColCenter not-found-card">
          <div className="flexCenter not-found-icon" aria-hidden="true">
            <FiTerminal size={28} />
          </div>

          <span className="not-found-eyebrow">&lt;error-404 /&gt;</span>
          <h1 className="primaryText not-found-code">404</h1>
          <h2 className="not-found-title">{phrase.title}</h2>
          <p className="secondaryText not-found-desc">{phrase.desc}</p>

          <div className="flexCenter not-found-actions">
            <Link href="/" className="button magnetic not-found-btn">
              <FiHome size={16} />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
