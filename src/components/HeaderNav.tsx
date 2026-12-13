"use client";

import { useEffect, useState } from "react";
import { Command, ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./HeaderNav.module.css";

interface HeaderNavProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: "Lab", href: "#lab" },
  { label: "Systems", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Shell", href: "#terminal" },
  { label: "Contact", href: "#contact" },
];

export default function HeaderNav({ onOpenCommandPalette }: HeaderNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div
        className={styles.progressBar}
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>ANSH.SURANA</span>
          <span className={styles.brandTag}>SYS/26</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className={styles.cmdBtn}
            title="Open Command Palette (Ctrl+K)"
          >
            <Command size={13} />
            <span>Jump</span>
            <kbd className={styles.kbd}>⌘K</kbd>
          </button>

          <a
            href="https://github.com/Anshsurana123"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ghBtn}
          >
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className={styles.mobileCmd}
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandPalette();
            }}
          >
            <Command size={14} /> Open Command Palette
          </button>
        </div>
      )}
    </header>
  );
}
