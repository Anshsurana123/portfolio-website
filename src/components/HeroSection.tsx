"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Terminal, Cpu } from "lucide-react";
import { HERO_METRICS, ProjectData } from "@/data/projects";
import SystemsTopologyCanvas from "./SystemsTopologyCanvas";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  onSelectProject: (project: ProjectData) => void;
  onOpenCommandPalette: () => void;
}

export default function HeroSection({
  onSelectProject,
  onOpenCommandPalette,
}: HeroSectionProps) {
  const [istTime, setIstTime] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("UTC+5:30");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Left Column — Editorial Identity & Value Prop */}
          <motion.div
            className={styles.copyCol}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.statusRow}>
              <span className={styles.statusBadge}>
                <span className={styles.statusDot} />
                GRADE 11 · INDIA · SHIPPING DAILY
              </span>
              <span className={`${styles.clockPill} mono-num`}>{istTime}</span>
            </div>

            <h1 className={styles.headline}>
              Building systems
              <br />
              from <span className={styles.accentWord}>first principles.</span>
            </h1>

            <p className={styles.lead}>
              I&apos;m <strong>Ansh Surana</strong> — I write{" "}
              <span className={styles.inlineLang}>Rust</span>,{" "}
              <span className={styles.inlineLang}>Go</span>,{" "}
              <span className={styles.inlineLang}>Python</span>,{" "}
              <span className={styles.inlineLang}>TypeScript</span>, and{" "}
              <span className={styles.inlineLang}>Kotlin</span> to build{" "}
              <code>#![no_std]</code> WebAssembly compressors, sub-millisecond
              HNSW vector engines, zero-trust AI gateways, and graph firewalls.
            </p>

            <div className={styles.ctaRow}>
              <a href="#projects" className={styles.primaryCta}>
                Explore 11 Systems
                <ArrowDownRight size={17} />
              </a>

              <a href="#lab" className={styles.secondaryCta}>
                <Cpu size={15} />
                Try Live Algorithm Lab
              </a>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className={styles.ghostCta}
              >
                <Terminal size={14} />
                <span>⌘K</span>
              </button>
            </div>

            <div className={styles.quickProof}>
              <span>HACKER HOUSE GOA</span>
              <span className={styles.sep}>/</span>
              <span>NASA SPACE APPS LEAD</span>
              <span className={styles.sep}>/</span>
              <a
                href="https://github.com/Anshsurana123"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineGithub}
              >
                430+ COMMITS OPEN SOURCE
                <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>

          {/* Right Column — Interactive Live Systems Topology */}
          <motion.div
            className={styles.visualCol}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <SystemsTopologyCanvas onSelectProject={onSelectProject} />
          </motion.div>
        </div>

        {/* Bottom Verified Proof-of-Work Telemetry Strip */}
        <motion.div
          className={styles.metricsStrip}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          {HERO_METRICS.map((m) => (
            <div key={m.label} className={styles.metricTile}>
              <div className={`${styles.metricValue} mono-num`}>{m.value}</div>
              <div className={styles.metricLabel}>{m.label}</div>
              <div className={styles.metricSub}>{m.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
