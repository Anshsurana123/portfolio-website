"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search, ExternalLink, Sparkles } from "lucide-react";
import GitHubMark from "./GitHubMark";
import { PROJECTS, ProjectCategory, ProjectData } from "@/data/projects";
import styles from "./ProjectShowcase.module.css";

interface ProjectShowcaseProps {
  onSelectProject: (project: ProjectData) => void;
}

const FILTER_TABS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "research", label: "Compression & Science" },
  { id: "systems", label: "Engines & DBs" },
  { id: "security", label: "Security & Web3" },
  { id: "ai", label: "AI, Voice & IR" },
  { id: "fullstack", label: "Real-Time & Web" },
];

function FlagshipVisual({ project }: { project: ProjectData }) {
  if (project.visualType === "kolmogorov") {
    const bars = [
      { label: "zstd -19", bytes: "13,117 B", pct: 100, color: "rgba(255,255,255,0.22)" },
      { label: "Gemini EXP-004e", bytes: "2,088 B", pct: 24, color: "rgba(56,189,248,0.55)" },
      { label: "L2 Lift + DSP", bytes: "1,632 B", pct: 18, color: "rgba(56,189,248,0.85)" },
      { label: "Kol v0.3 ($0 SyGuS)", bytes: "471 B", pct: 6, color: "#E2FF3B" },
    ];
    return (
      <div className={styles.visBox}>
        <div className={styles.visCaption}>
          <span>BENCHMARK // t2_bitwise_xor_glitches (40 KB)</span>
          <span style={{ color: "#E2FF3B" }}>27.85× vs zstd-19</span>
        </div>
        <div className={styles.barChart}>
          {bars.map((b) => (
            <div key={b.label} className={styles.barRow}>
              <span className={styles.barLabel}>{b.label}</span>
              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  style={{ width: `${b.pct}%`, background: b.color }}
                />
              </div>
              <span className={`${styles.barVal} mono-num`}>{b.bytes}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === "vectordb") {
    return (
      <div className={styles.visBox}>
        <div className={styles.visCaption}>
          <span>RECALL@10 vs efSearch // RUST vs FAISS</span>
          <span style={{ color: "#38BDF8" }}>0.954 R@10 · 0.442 ms</span>
        </div>
        <svg viewBox="0 0 260 88" className={styles.curveSvg}>
          <line x1="16" y1="74" x2="246" y2="74" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="16" y1="12" x2="16" y2="74" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* FAISS baseline */}
          <polyline
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            points="24,62 82,38 140,26 196,17 240,14"
          />
          {/* Rust HNSW */}
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            points="24,59 82,34 140,22 196,16 240,14.5"
          />
          {[
            [24, 59, "10"],
            [82, 34, "50"],
            [140, 22, "100"],
            [196, 16, "200"],
            [240, 14.5, "300"],
          ].map(([cx, cy, label]) => (
            <g key={String(label)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="3.2" fill="#E2FF3B" />
              <text
                x={Number(cx)}
                y="84"
                textAnchor="middle"
                fontSize="8"
                fill="#7A8499"
                fontFamily="JetBrains Mono, monospace"
              >
                ef={label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (project.visualType === "bifrost") {
    const stages = [
      { k: "AUTH", v: "HMAC-v2" },
      { k: "REPLAY", v: "±60s SetNX" },
      { k: "CACHE", v: "Cos ≥0.88" },
      { k: "BREAKER", v: "3-State" },
    ];
    return (
      <div className={styles.visBox}>
        <div className={styles.visCaption}>
          <span>FAIL-CLOSED GATEWAY PIPELINE</span>
          <span style={{ color: "#22D3EE" }}>GO 1.26 · LIVE</span>
        </div>
        <div className={styles.stageRibbon}>
          {stages.map((s) => (
            <div key={s.k} className={styles.ribbonNode}>
              <span>{s.k}</span>
              <strong>{s.v}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.visBox}>
      <div className={styles.visCaption}>
        <span>TIGERGRAPH PRE-SIGN CONTAGION GUARD</span>
        <span style={{ color: "#10B981" }}>&lt;50ms · 1–5 HOPS</span>
      </div>
      <div className={styles.veinRibbon}>
        <span className={styles.vNodeOk}>Payer 0x99B1</span>
        <span className={styles.vArrow}>→</span>
        <span className={styles.vNodeWarn}>Mule H1</span>
        <span className={styles.vArrow}>→</span>
        <span className={styles.vNodeBlock}>Drainer H2 [LOCKED]</span>
      </div>
    </div>
  );
}

export default function ProjectShowcase({
  onSelectProject,
}: ProjectShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catMatch = activeFilter === "all" || p.category === activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.primaryLang.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, query]);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Selected Engineering Work</span>
        <h2 className="section-title">11 shipped systems, zero toy clones.</h2>
        <p className="section-subtitle">
          Every repository pulled straight from{" "}
          <code>github.com/Anshsurana123</code> — backed by real benchmarks,
          fuzz harnesses, test suites, and production deployments.
        </p>
      </div>

      {/* TIER 1: FLAGSHIP BENTO SPOTLIGHT */}
      <div className={styles.tierLabel}>
        <Sparkles size={13} />
        <span>FLAGSHIP SYSTEMS // DEEP BENCHMARK SPOTLIGHT</span>
      </div>

      <div className={styles.bentoGrid}>
        {featuredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            className={styles.bentoCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            onMouseMove={handleCardMove}
            onClick={() => onSelectProject(project)}
          >
            <div className={styles.cardTopMeta}>
              <div className={styles.langPill}>
                <span
                  className={styles.langDot}
                  style={{ background: project.langColor }}
                />
                <span>{project.primaryLang}</span>
              </div>

              <div className={styles.topRightBadges}>
                {project.badge && (
                  <span className={styles.badge}>{project.badge}</span>
                )}
                <span className={`${styles.indexNum} mono-num`}>
                  0{idx + 1}
                </span>
              </div>
            </div>

            <div className={styles.bentoHead}>
              <h3 className={styles.bentoTitle}>{project.title}</h3>
              <p className={styles.bentoSubtitle}>{project.subtitle}</p>
            </div>

            <p className={styles.bentoDesc}>{project.shortDesc}</p>

            {/* Custom Data Visualization */}
            <FlagshipVisual project={project} />

            {/* 3 Verified Metrics */}
            <div className={styles.bentoMetrics}>
              {project.metrics.map((m) => (
                <div key={m.label} className={styles.bentoMetricItem}>
                  <span className={`${styles.bentoMetricVal} mono-num`}>
                    {m.value}
                  </span>
                  <span className={styles.bentoMetricLabel}>{m.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.cardFooter}>
              <div className={styles.techTags}>
                {project.tech.slice(0, 4).map((t) => (
                  <span key={t} className={styles.techTag}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.cardActions}>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveLink}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live <ExternalLink size={12} />
                  </a>
                )}
                <span className={styles.inspectLink}>
                  Dossier <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* TIER 2: FULL REPOSITORY ARCHIVE WITH FILTER + SEARCH */}
      <div className={styles.archiveHeader}>
        <div className={styles.tierLabel} style={{ marginBottom: 0 }}>
          <span>COMPLETE REPOSITORY INDEX // {filteredProjects.length} OF {PROJECTS.length}</span>
        </div>

        <div className={styles.searchWrap}>
          <Search size={14} className={styles.searchIcon} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Rust, FAISS, ONNX, NASA, CRDT..."
            className={styles.searchInput}
            aria-label="Filter projects"
          />
        </div>
      </div>

      <div className={styles.filterBar}>
        {FILTER_TABS.map((tab) => {
          const count =
            tab.id === "all"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === tab.id).length;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`${styles.filterBtn} ${
                activeFilter === tab.id ? styles.filterActive : ""
              }`}
            >
              <span>{tab.label}</span>
              <span className={`${styles.filterCount} mono-num`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.archiveGrid}>
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: (idx % 3) * 0.04 }}
            className={styles.archiveCard}
            onMouseMove={handleCardMove}
            onClick={() => onSelectProject(project)}
          >
            <div className={styles.archiveTop}>
              <div className={styles.langPill}>
                <span
                  className={styles.langDot}
                  style={{ background: project.langColor }}
                />
                <span>{project.primaryLang}</span>
              </div>
              <div className={styles.archiveLinks}>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveDotBadge}
                    onClick={(e) => e.stopPropagation()}
                    title="Open Live Site"
                  >
                    <span className={styles.greenDot} />
                    LIVE
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.iconLink}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <GitHubMark size={14} />
                </a>
              </div>
            </div>

            <h3 className={styles.archiveTitle}>{project.title}</h3>
            <p className={styles.archiveTagline}>{project.tagline}</p>

            {/* Primary Hero Metric Highlight */}
            <div className={styles.archiveMetricBar}>
              {project.metrics.slice(0, 2).map((m) => (
                <div key={m.label} className={styles.archiveMetric}>
                  <strong className="mono-num">{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.archiveBottom}>
              <span className={styles.archiveStack}>
                {project.tech.slice(0, 3).join(" · ")}
              </span>
              <span className={styles.archiveArrow}>
                <ArrowUpRight size={15} />
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className={styles.emptyState}>
          No repositories match &quot;{query}&quot;.{" "}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveFilter("all");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
