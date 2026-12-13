"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { ArrowRight, Terminal as TerminalIcon } from "lucide-react";
import { PROJECTS, ProjectData } from "@/data/projects";
import styles from "./InteractiveTerminal.module.css";

interface InteractiveTerminalProps {
  onSelectProject: (project: ProjectData) => void;
}

interface TerminalEntry {
  command?: string;
  output: React.ReactNode;
}

const COMMAND_LIST = [
  "neofetch",
  "ls",
  "bench",
  "cat kolmogorov",
  "cat vectordb",
  "cat bifrost",
  "cat veinpay",
  "open kolmogorov",
  "whoami",
  "contact",
  "help",
  "clear",
];

export default function InteractiveTerminal({
  onSelectProject,
}: InteractiveTerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [logs, setLogs] = useState<TerminalEntry[]>([
    {
      command: "neofetch",
      output: (
        <div className={styles.neofetch}>
          <pre className={styles.asciiLogo}>{`   ___   _  __ _____ __ __
  / _ | / |/ // __// // /
 / __ |/    /_\\ \\ / _  / 
/_/ |_/_/|_/___//_//_/  `}</pre>
          <div className={styles.neoInfo}>
            <div><strong>ansh@systems-monolith</strong></div>
            <div className={styles.dimLine}>──────────────────────────</div>
            <div><span>Role:</span> Grade 11 Systems &amp; AI Builder (India)</div>
            <div><span>Repos:</span> 11 Public Open-Source · 4 Live Deployments</div>
            <div><span>Core:</span> Rust (#![no_std]) · Go · Python · TypeScript · Kotlin</div>
            <div><span>Peak:</span> 81.7 KiB WASM · 0.44ms HNSW · 0.68ms Indic RAG</div>
            <div><span>Hint:</span> Type <code>help</code>, <code>ls</code>, <code>bench</code>, or <code>cat kolmogorov</code></div>
          </div>
        </div>
      ),
    },
  ]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((h) => [trimmed, ...h].slice(0, 30));
    setHistoryIdx(-1);

    const [cmd, ...rest] = trimmed.toLowerCase().split(/\s+/);
    const arg = rest.join(" ");

    if (cmd === "clear") {
      setLogs([]);
      setInput("");
      return;
    }

    let output: React.ReactNode;

    switch (cmd) {
      case "help":
        output = (
          <div className={styles.helpGrid}>
            <div><code>neofetch</code> — System profile &amp; hardware telemetry</div>
            <div><code>ls</code> — List all 11 open-source repositories</div>
            <div><code>bench</code> — Verified latency &amp; compression benchmarks</div>
            <div><code>cat &lt;slug&gt;</code> — Read technical summary (e.g. <code>cat kolmogorov</code>)</div>
            <div><code>open &lt;slug&gt;</code> — Launch full Engineering Dossier drawer</div>
            <div><code>whoami</code> — Builder philosophy &amp; background</div>
            <div><code>contact</code> — Email &amp; GitHub links</div>
            <div><code>clear</code> — Wipe console buffer</div>
          </div>
        );
        break;

      case "neofetch":
        output = (
          <div className={styles.neoInfo}>
            <div><strong>ansh@systems-monolith</strong> — Kernel: First-Principles v2026.12</div>
            <div><span>Languages:</span> Rust, Go, Python, TypeScript, Kotlin, Solidity, GSQL</div>
            <div><span>Fuzzing:</span> 300,000 native+WASM inputs (0 traps) · 104 RAG tests · 124 NASA tests</div>
            <div><span>GitHub:</span> github.com/Anshsurana123</div>
          </div>
        );
        break;

      case "ls":
        output = (
          <div className={styles.lsGrid}>
            {PROJECTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={styles.lsItem}
                onClick={() => onSelectProject(p)}
              >
                <span className={styles.lsSlug}>{p.slug}/</span>
                <span className={styles.lsLang}>{p.primaryLang}</span>
                <span className={styles.lsMetric}>{p.metrics[0].value}</span>
              </button>
            ))}
          </div>
        );
        break;

      case "bench":
        output = (
          <div className={styles.benchTable}>
            <div><span>Kolmogorov v0.3</span><strong>27.85× vs zstd-19</strong><em>81.7 KiB no_std WASM · $0 SyGuS &lt;75ms</em></div>
            <div><span>Vector DB (Rust)</span><strong>0.442 ms p50</strong><em>0.954 Recall@10 · 8.00× PQ · 2,038 QPS</em></div>
            <div><span>Voice Indic RAG</span><strong>0.68 ms FAISS</strong><em>148,854 vectors · 98.0% Recall@1</em></div>
            <div><span>Bifröst Gateway</span><strong>±60s HMAC-v2</strong><em>Fail-closed · Cos ≥0.88 semantic cache</em></div>
            <div><span>VeinPay Firewall</span><strong>&lt; 50 ms BFS</strong><em>1–5 hop TigerGraph taint &amp; Sybil guard</em></div>
          </div>
        );
        break;

      case "cat":
      case "open": {
        const match = PROJECTS.find(
          (p) =>
            p.slug === arg ||
            p.id.includes(arg) ||
            p.title.toLowerCase().includes(arg)
        );
        if (!arg || !match) {
          output = (
            <span className={styles.err}>
              Target not found. Try: {PROJECTS.map((p) => p.slug).join(", ")}
            </span>
          );
        } else if (cmd === "open") {
          onSelectProject(match);
          output = (
            <span className={styles.ok}>
              Opened Engineering Dossier → <strong>{match.title}</strong>
            </span>
          );
        } else {
          output = (
            <div className={styles.catBox}>
              <div><strong>{match.title}</strong> — {match.subtitle}</div>
              <div>{match.fullDesc}</div>
              <div className={styles.catMetrics}>
                {match.metrics.map((m) => (
                  <span key={m.label}>{m.label}: <strong>{m.value}</strong></span>
                ))}
              </div>
              <button
                type="button"
                className={styles.inlineOpenBtn}
                onClick={() => onSelectProject(match)}
              >
                → Open full dossier modal
              </button>
            </div>
          );
        }
        break;
      }

      case "whoami":
        output = (
          <div>
            <strong>Ansh Surana</strong> — Grade 11 student &amp; systems engineer in India.
            I build low-level infrastructure, AI security gateways, retrieval engines, and
            edge voice systems from scratch—shipping verified, benchmarked open-source code.
          </div>
        );
        break;

      case "contact":
        output = (
          <div className={styles.contactLines}>
            <div>Email: <a href="mailto:anshsuran01@gmail.com">anshsuran01@gmail.com</a></div>
            <div>GitHub: <a href="https://github.com/Anshsurana123" target="_blank" rel="noopener noreferrer">https://github.com/Anshsurana123</a></div>
          </div>
        );
        break;

      default:
        output = (
          <span className={styles.err}>
            zsh: command not found: {cmd}. Type <code>help</code> to list available commands.
          </span>
        );
    }

    setLogs((prev) => [...prev, { command: trimmed, output }]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const hit = COMMAND_LIST.find((c) => c.startsWith(input.toLowerCase()));
      if (hit) setInput(hit);
    }
  };

  const quickChips = [
    "ls",
    "bench",
    "cat kolmogorov",
    "cat vectordb",
    "open veinpay",
    "neofetch",
    "help",
  ];

  return (
    <section id="terminal" className="section">
      <div className="section-header">
        <span className="section-eyebrow">Interactive Engineering Shell</span>
        <h2 className="section-title">Query the portfolio like a CLI.</h2>
        <p className="section-subtitle">
          Supports <code>Tab</code> autocomplete, <code>↑/↓</code> history, and
          direct project dossier launching via <code>open &lt;slug&gt;</code>.
        </p>
      </div>

      <div
        className={styles.shell}
        onClick={() => inputRef.current?.focus()}
      >
        <div className={styles.chrome}>
          <div className={styles.dots}>
            <span className={styles.dotRed} />
            <span className={styles.dotYellow} />
            <span className={styles.dotGreen} />
          </div>
          <div className={styles.chromeTitle}>
            <TerminalIcon size={12} />
            <span>ansh@systems-monolith: ~/scratch (zsh)</span>
          </div>
          <span className={styles.chromeTag}>11 REPOS MOUNTED</span>
        </div>

        <div ref={bodyRef} className={styles.consoleBody}>
          {logs.map((entry, idx) => (
            <div key={idx} className={styles.logEntry}>
              {entry.command && (
                <div className={styles.cmdRow}>
                  <span className={styles.prompt}>ansh@sys:~$</span>
                  <span className={styles.cmdText}>{entry.command}</span>
                </div>
              )}
              <div className={styles.outBlock}>{entry.output}</div>
            </div>
          ))}
        </div>

        <div className={styles.inputBar}>
          <span className={styles.prompt}>ansh@sys:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'bench', 'ls', or 'cat kolmogorov'..."
            className={styles.input}
            spellCheck={false}
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() => runCommand(input)}
            className={styles.runBtn}
            aria-label="Execute command"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className={styles.chipRow}>
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            className={styles.chip}
            onClick={() => runCommand(chip)}
          >
            $ {chip}
          </button>
        ))}
      </div>
    </section>
  );
}
