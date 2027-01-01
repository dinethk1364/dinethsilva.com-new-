"use client";

import { useState } from "react";
import { FiCheck, FiLink, FiShare2 } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import "./ArticleShare.css";

interface ArticleShareProps {
  title: string;
  url: string;
}

export default function ArticleShare({ title, url }: ArticleShareProps) {
  const [copied, setCopied] = useState<"link" | "instagram" | null>(null);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const whatsappText = encodeURIComponent(`${title}\n${url}`);

  const copyToClipboard = async (type: "link" | "instagram") => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(type);
      setTimeout(() => setCopied(null), 2200);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(type);
      setTimeout(() => setCopied(null), 2200);
    }
  };

  const shareLinks = [
    {
      name: "WhatsApp",
      href: `https://wa.me/?text=${whatsappText}`,
      icon: <FaWhatsapp size={16} />,
      className: "whatsapp",
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <FaLinkedinIn size={16} />,
      className: "linkedin",
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: <FaXTwitter size={16} />,
      className: "twitter",
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: <FaFacebookF size={16} />,
      className: "facebook",
    },
  ];

  return (
    <div className="article-share flexColStart">
      <div className="article-share-header flexStart">
        <FiShare2 size={16} />
        <span>Share this article</span>
      </div>

      <div className="article-share-buttons">
        <button
          type="button"
          onClick={() => copyToClipboard("link")}
          className={`share-btn copy ${copied === "link" ? "is-copied" : ""}`}
        >
          {copied === "link" ? <FiCheck size={16} /> : <FiLink size={16} />}
          <span>{copied === "link" ? "Copied!" : "Copy Link"}</span>
        </button>

        {shareLinks.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`share-btn ${item.className}`}
            aria-label={`Share on ${item.name}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={() => copyToClipboard("instagram")}
          className={`share-btn instagram ${
            copied === "instagram" ? "is-copied" : ""
          }`}
          aria-label="Copy link for Instagram"
        >
          {copied === "instagram" ? (
            <FiCheck size={16} />
          ) : (
            <FaInstagram size={16} />
          )}
          <span>{copied === "instagram" ? "Copied for IG!" : "Instagram"}</span>
        </button>
      </div>
    </div>
  );
}
