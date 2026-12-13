"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail } from "lucide-react";
import GitHubMark from "./GitHubMark";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "anshsuran01@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="section">
      <div className={styles.card}>
        <div className={styles.topRow}>
          <span className="section-eyebrow">Open For Collaboration</span>
          <span className={styles.availPill}>
            <span className={styles.dot} />
            RESPONSE TIME &lt; 24H · INDIA (IST)
          </span>
        </div>

        <h2 className={styles.headline}>
          Building something ambitious?
          <br />
          <span>Let&apos;s ship it.</span>
        </h2>

        <p className={styles.desc}>
          Always down to collaborate on AI agent infrastructure, low-level Rust/Go
          systems, Web3 security, edge voice models, or hackathon moonshots.
        </p>

        <div className={styles.actions}>
          <a href={`mailto:${email}`} className={styles.emailCta}>
            <Mail size={16} />
            <span>{email}</span>
            <ArrowUpRight size={15} />
          </a>

          <button type="button" onClick={copyEmail} className={styles.copyBtn}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span>{copied ? "Copied to clipboard" : "Copy Email"}</span>
          </button>

          <a
            href="https://github.com/Anshsurana123"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ghLink}
          >
            <GitHubMark size={16} />
            <span>github.com/Anshsurana123</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerLeft}>
          <strong>ANSH SURANA</strong>
          <span>·</span>
          <span>&quot;An idea is nothing until you ship it.&quot;</span>
        </div>
        <div className={`${styles.footerRight} mono-num`}>
          <span>NEXT.JS 16 · REACT 19 · FRAMER MOTION</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </section>
  );
}
