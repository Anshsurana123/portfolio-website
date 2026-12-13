"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS, ProjectData } from "@/data/projects";
import styles from "./HeroSection.module.css";

interface SystemsTopologyCanvasProps {
  onSelectProject: (project: ProjectData) => void;
}

interface GraphNode {
  id: string;
  projectId: string;
  label: string;
  metric: string;
  lang: string;
  color: string;
  baseX: number; // 0..1
  baseY: number; // 0..1
  phase: number;
  radius: number;
}

const NODES: GraphNode[] = [
  {
    id: "kol",
    projectId: "kolmogorov-compression",
    label: "KolVM v0.3",
    metric: "81.7 KiB WASM",
    lang: "Rust",
    color: "#E2FF3B",
    baseX: 0.5,
    baseY: 0.22,
    phase: 0.2,
    radius: 7.5,
  },
  {
    id: "vec",
    projectId: "vector-db-from-scratch",
    label: "Rust HNSW",
    metric: "0.44ms p50",
    lang: "Rust",
    color: "#38BDF8",
    baseX: 0.24,
    baseY: 0.37,
    phase: 1.4,
    radius: 7.5,
  },
  {
    id: "bif",
    projectId: "bifrost-gateway",
    label: "Bifröst Proxy",
    metric: "HMAC-v2 · Go",
    lang: "Go",
    color: "#22D3EE",
    baseX: 0.77,
    baseY: 0.36,
    phase: 2.3,
    radius: 7.5,
  },
  {
    id: "vein",
    projectId: "veinpay",
    label: "VeinPay Graph",
    metric: "<50ms Firewall",
    lang: "TS / GSQL",
    color: "#10B981",
    baseX: 0.5,
    baseY: 0.52,
    phase: 3.1,
    radius: 8,
  },
  {
    id: "rag",
    projectId: "voice-indic-rag",
    label: "Indic RAG",
    metric: "0.68ms FAISS",
    lang: "Python",
    color: "#F59E0B",
    baseX: 0.2,
    baseY: 0.67,
    phase: 4.0,
    radius: 6.5,
  },
  {
    id: "nasa",
    projectId: "terraloop-nasa",
    label: "TerraLoop EO",
    metric: "10+ NASA Feeds",
    lang: "Python",
    color: "#34D399",
    baseX: 0.8,
    baseY: 0.68,
    phase: 5.1,
    radius: 6.5,
  },
  {
    id: "jago",
    projectId: "jagrut",
    label: "Jagrut ONNX",
    metric: "Offline Wake",
    lang: "Kotlin",
    color: "#C084FC",
    baseX: 0.34,
    baseY: 0.84,
    phase: 2.8,
    radius: 6,
  },
  {
    id: "sync",
    projectId: "sync-suite",
    label: "Sync CRDT",
    metric: "Yjs Multiplayer",
    lang: "JS / WS",
    color: "#2DD4BF",
    baseX: 0.66,
    baseY: 0.84,
    phase: 0.9,
    radius: 6,
  },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 5],
  [2, 7],
  [3, 4],
  [3, 5],
  [3, 6],
  [3, 7],
  [4, 6],
  [5, 7],
  [6, 7],
];

export default function SystemsTopologyCanvas({
  onSelectProject,
}: SystemsTopologyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const hoveredIdxRef = useRef<number>(-1);
  const positionsRef = useRef<{ x: number; y: number }[]>([]);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const packets = EDGES.map((edge, i) => ({
      edge,
      t: (i * 0.17) % 1,
      speed: 0.0022 + (i % 4) * 0.0007,
      forward: i % 2 === 0,
    }));

    const render = (now: number) => {
      const time = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle concentric radar rings
      const cx = width * 0.5;
      const cy = height * 0.52;
      const maxR = Math.min(width, height) * 0.44;
      ctx.save();
      for (let r = 1; r <= 3; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR * r) / 3, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
        ctx.lineWidth = 1;
        ctx.setLineDash(r === 2 ? [4, 6] : []);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();

      // Compute gentle orbital positions
      const pts = NODES.map((n) => {
        const driftX = Math.sin(time * 0.7 + n.phase) * 9;
        const driftY = Math.cos(time * 0.6 + n.phase * 1.3) * 8;
        let x = n.baseX * width + driftX;
        let y = n.baseY * height + driftY;

        if (pointerRef.current.active) {
          const dx = pointerRef.current.x - x;
          const dy = pointerRef.current.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            const pull = ((150 - dist) / 150) * 10;
            x += (dx / dist) * pull;
            y += (dy / dist) * pull;
          }
        }
        return { x, y };
      });
      positionsRef.current = pts;

      // Detect hover
      let nextHovered = -1;
      if (pointerRef.current.active) {
        for (let i = 0; i < pts.length; i++) {
          const dist = Math.hypot(
            pointerRef.current.x - pts[i].x,
            pointerRef.current.y - pts[i].y
          );
          if (dist < 30) {
            nextHovered = i;
            break;
          }
        }
      }
      if (nextHovered !== hoveredIdxRef.current) {
        hoveredIdxRef.current = nextHovered;
        setHoveredNode(nextHovered >= 0 ? NODES[nextHovered] : null);
        canvas.style.cursor = nextHovered >= 0 ? "pointer" : "crosshair";
      }

      // Draw edges
      EDGES.forEach(([a, b]) => {
        const pa = pts[a];
        const pb = pts[b];
        const isLit =
          hoveredIdxRef.current === a || hoveredIdxRef.current === b;

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = isLit
          ? "rgba(226, 255, 59, 0.42)"
          : "rgba(255, 255, 255, 0.085)";
        ctx.lineWidth = isLit ? 1.5 : 1;
        ctx.stroke();
      });

      // Draw animated telemetry packets along edges
      packets.forEach((p) => {
        p.t = (p.t + p.speed) % 1;
        const [a, b] = p.edge;
        const t = p.forward ? p.t : 1 - p.t;
        const x = pts[a].x + (pts[b].x - pts[a].x) * t;
        const y = pts[a].y + (pts[b].y - pts[a].y) * t;
        const isLit =
          hoveredIdxRef.current === a || hoveredIdxRef.current === b;

        ctx.beginPath();
        ctx.arc(x, y, isLit ? 2.8 : 1.9, 0, Math.PI * 2);
        ctx.fillStyle = isLit ? "#E2FF3B" : "rgba(56, 189, 248, 0.72)";
        ctx.fill();
      });

      // Draw nodes + crisp telemetry labels
      NODES.forEach((node, idx) => {
        const { x, y } = pts[idx];
        const isHovered = hoveredIdxRef.current === idx;

        // Outer halo
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? node.radius * 2.5 : node.radius * 1.85, 0, Math.PI * 2);
        ctx.fillStyle = `${node.color}${isHovered ? "2e" : "16"}`;
        ctx.fill();

        // Outer ring
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? node.radius + 3 : node.radius + 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? node.color : `${node.color}88`;
        ctx.lineWidth = isHovered ? 1.8 : 1;
        ctx.stroke();

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, isHovered ? node.radius * 0.75 : node.radius * 0.62, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // Node text label
        ctx.font = `${isHovered ? "600" : "500"} 11px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = isHovered ? "#FFFFFF" : "rgba(243, 245, 248, 0.85)";
        ctx.fillText(node.label, x, y - node.radius - 10);

        ctx.font = `400 9.5px "JetBrains Mono", monospace`;
        ctx.fillStyle = isHovered ? node.color : "rgba(152, 162, 179, 0.72)";
        ctx.fillText(node.metric, x, y + node.radius + 15);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = () => {
    const idx = hoveredIdxRef.current;
    if (idx >= 0) {
      const node = NODES[idx];
      const project = PROJECTS.find((p) => p.id === node.projectId);
      if (project) onSelectProject(project);
    }
  };

  return (
    <div className={styles.topologyCard}>
      <div className={styles.topologyHeader}>
        <div className={styles.topologyTitleGroup}>
          <span className={styles.livePulse} />
          <span className={styles.topologyTitle}>SYSTEMS.TOPOLOGY // INTERACTIVE</span>
        </div>
        <span className={styles.topologyHint}>
          {hoveredNode ? `CLICK TO INSPECT ${hoveredNode.label.toUpperCase()}` : "HOVER OR CLICK ANY NODE"}
        </span>
      </div>

      <div className={styles.canvasWrap}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
        />
      </div>

      <div className={styles.topologyFooter}>
        <span className={styles.topoMeta}>
          NODES: <strong>{NODES.length}</strong> ACTIVE
        </span>
        <span className={styles.topoMeta}>
          EDGES: <strong>{EDGES.length}</strong> ROUTES
        </span>
        <span className={styles.topoMeta}>
          {hoveredNode ? (
            <span style={{ color: hoveredNode.color }}>
              {hoveredNode.lang} · {hoveredNode.metric}
            </span>
          ) : (
            "RUST · GO · PYTHON · TS · KOTLIN"
          )}
        </span>
      </div>
    </div>
  );
}
