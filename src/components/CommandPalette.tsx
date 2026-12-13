"use client";

import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowUpRight, Copy, Check, Hash, FolderGit2 } from "lucide-react";
import { PROJECTS, ProjectData } from "@/data/projects";
import styles from "./CommandPalette.module.css";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectData) => void;
}

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const matchedProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.primaryLang.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const sections = [
    { label: "Live Algorithm Lab", href: "#lab" },
    { label: "11 Systems & Projects", href: "#projects" },
    { label: "Capability Matrix", href: "#stack" },
    { label: "Engineering Shell", href: "#terminal" },
    { label: "Contact Ansh", href: "#contact" },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("anshsuran01@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
          >
            <div className={styles.searchBar}>
              <Search size={16} className={styles.icon} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 11 repositories, stacks, or jump to section..."
                className={styles.input}
              />
              <kbd className={styles.esc}>ESC</kbd>
            </div>

            <div className={styles.list}>
              <div className={styles.groupLabel}>QUICK ACTIONS</div>
              <button
                type="button"
                className={styles.item}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} color="#10B981" /> : <Copy size={14} />}
                <span>{copied ? "Copied anshsuran01@gmail.com!" : "Copy email — anshsuran01@gmail.com"}</span>
              </button>

              {!query && (
                <>
                  <div className={styles.groupLabel}>SECTIONS</div>
                  {sections.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      className={styles.item}
                      onClick={onClose}
                    >
                      <Hash size={14} />
                      <span>{s.label}</span>
                      <ArrowUpRight size={13} className={styles.rightIcon} />
                    </a>
                  ))}
                </>
              )}

              <div className={styles.groupLabel}>
                OPEN-SOURCE REPOSITORIES ({matchedProjects.length})
              </div>
              {matchedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className={styles.item}
                  onClick={() => {
                    onSelectProject(proj);
                    onClose();
                  }}
                >
                  <FolderGit2 size={14} style={{ color: proj.langColor }} />
                  <div className={styles.projInfo}>
                    <strong>{proj.title}</strong>
                    <span>{proj.subtitle}</span>
                  </div>
                  <span className={`${styles.projMetric} mono-num`}>
                    {proj.metrics[0].value}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
