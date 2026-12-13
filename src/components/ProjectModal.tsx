"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Layers, CheckCircle2, Cpu } from "lucide-react";
import GitHubMark from "./GitHubMark";
import { ProjectData } from "@/data/projects";
import styles from "./ProjectModal.module.css";

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />

          <motion.aside
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Engineering Dossier`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.topBar}>
              <div className={styles.topMeta}>
                <span
                  className={styles.langDot}
                  style={{ background: project.langColor }}
                />
                <span>ENGINEERING DOSSIER // {project.categoryLabel.toUpperCase()}</span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close dossier"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.headerBlock}>
                <div className={styles.badges}>
                  <span className={styles.primaryLang}>{project.primaryLang}</span>
                  {project.badge && (
                    <span className={styles.accentBadge}>{project.badge}</span>
                  )}
                  {project.commits && (
                    <span className={`${styles.commitBadge} mono-num`}>
                      {project.commits} COMMITS
                    </span>
                  )}
                </div>

                <h2 className={styles.title}>{project.title}</h2>
                <p className={styles.subtitle}>{project.subtitle}</p>
              </div>

              {/* Verified Benchmarks */}
              <div className={styles.metricsGrid}>
                {project.metrics.map((m) => (
                  <div key={m.label} className={styles.metricCard}>
                    <div className={`${styles.metricVal} mono-num`}>{m.value}</div>
                    <div className={styles.metricLabel}>{m.label}</div>
                    {m.context && (
                      <div className={styles.metricCtx}>{m.context}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Overview & Problem */}
              <div className={styles.block}>
                <div className={styles.blockLabel}>SYSTEM OVERVIEW</div>
                <p className={styles.prose}>{project.fullDesc}</p>
              </div>

              <div className={styles.problemBox}>
                <div className={styles.blockLabel}>WHY IT EXISTS</div>
                <p className={styles.prose}>{project.problemSolved}</p>
              </div>

              {/* Architecture Pipeline */}
              <div className={styles.block}>
                <div className={styles.blockLabel}>
                  <Layers size={13} /> EXECUTION PIPELINE
                </div>
                <div className={styles.pipeline}>
                  {project.pipeline.map((stage) => (
                    <div key={stage.name} className={styles.stageRow}>
                      <div className={styles.stageName}>{stage.name}</div>
                      <div className={styles.stageDetail}>{stage.detail}</div>
                    </div>
                  ))}
                </div>
                <div className={styles.archNote}>
                  <Cpu size={14} />
                  <span>{project.architectureSummary}</span>
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className={styles.block}>
                <div className={styles.blockLabel}>KEY VERIFIED HIGHLIGHTS</div>
                <ul className={styles.highlights}>
                  {project.highlights.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={14} className={styles.checkIcon} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className={styles.block}>
                <div className={styles.blockLabel}>TECHNOLOGY STACK</div>
                <div className={styles.techWrap}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.techChip}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.footer}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sourceBtn}
              >
                <GitHubMark size={16} />
                View Repository
              </a>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.demoBtn}
                >
                  Open Live App
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
