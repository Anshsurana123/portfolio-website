export type ProjectCategory =
  | "systems"
  | "ai"
  | "security"
  | "fullstack"
  | "research";

export interface BenchmarkMetric {
  label: string;
  value: string;
  context?: string;
}

export interface ArchitectureStage {
  name: string;
  detail: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  badge?: string;
  featured: boolean;
  visualType:
    | "kolmogorov"
    | "vectordb"
    | "bifrost"
    | "veinpay"
    | "indicrag"
    | "terraloop"
    | "jagrut"
    | "sentinel"
    | "facechain"
    | "syncsuite"
    | "talentradar";
  primaryLang: string;
  langColor: string;
  accentColor: string;
  shortDesc: string;
  fullDesc: string;
  problemSolved: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  commits?: number;
  metrics: BenchmarkMetric[];
  pipeline: ArchitectureStage[];
  highlights: string[];
  architectureSummary: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: "kolmogorov-compression",
    slug: "kolmogorov",
    title: "The Kolmogorov File Compressor",
    subtitle: "81.7 KiB no_std Rust/WASM Lossless Synthesis Engine",
    tagline: "Structural lifting + DSP prediction + $0 vectorized SyGuS program synthesis.",
    category: "research",
    categoryLabel: "Compression & Systems",
    year: "2026",
    badge: "300K FUZZED · 0 TRAPS",
    featured: true,
    visualType: "kolmogorov",
    primaryLang: "Rust / WASM",
    langColor: "#FF6B35",
    accentColor: "#E2FF3B",
    shortDesc:
      "Unified 81.7 KiB #![no_std] WebAssembly/native lossless decompressor combining format-aware structural lifting, FLAC-style streaming DSP residual coding, and sandboxed two-part MDL program synthesis (KolVM v0.3).",
    fullDesc:
      "An empirically rigorous lossless compression architecture with an 81.73 KiB zero-unsafe #![no_std] WebAssembly decompressor. Combines structural data lifting (BitPack12LePair, GeneralTable, FramedBinary), in-place streaming O(1)-RAM LPC/Delta + rANS residual coders, and KolVM v0.3—a 41-opcode sandboxed VM with zero-cost vectorized SyGuS program synthesis that autonomously discovers exact algebraic/bitwise laws in under 75 ms.",
    problemSolved:
      "Standard entropy coders (zstd, brotli) treat structured telemetry, algorithmic streams, and coupled physical signals as opaque byte sequences. Kol synthesizes compact executable generators with strict DoS-safe fuel bounds and 100% SHA-256 bit-exact parity.",
    tech: [
      "Rust (#![no_std])",
      "WebAssembly",
      "SyGuS Synthesis",
      "KolVM Bytecode",
      "LPC / rANS DSP",
      "Python",
      "Differential Fuzzing",
    ],
    githubUrl: "https://github.com/Anshsurana123/Kolmogorov-compression",
    commits: 18,
    metrics: [
      { label: "WASM Binary", value: "81.7 KiB", context: "Pure #![no_std], zero unsafe" },
      { label: "vs. zstd-19", value: "27.85×", context: "$0 SyGuS in <75 ms" },
      { label: "Security Fuzzing", value: "300,000", context: "Native + Wasm32, 0 traps" },
    ],
    pipeline: [
      { name: "01. Structural Lift", detail: "BitPack12LePair, GeneralTable & FramedBinary column decomposition" },
      { name: "02. Zero-Cost SyGuS", detail: "Vectorized program synthesis (<75 ms) emits 41-op KolVM bytecode" },
      { name: "03. Streaming DSP", detail: "In-place O(1)-RAM Delta / LPC + min-KL rANS residual coding" },
      { name: "04. Bit-Exact Verify", detail: "SHA-256 parity across x86 native and 81.7 KiB Wasm32 targets" },
    ],
    highlights: [
      "483.4× smaller than Lift+DSP alone on algorithmic streams (100 KB → 135 B) and 27.85× vs. zstd-19 on bitwise XOR glitches via autonomous $0 SyGuS synthesis.",
      "Beats FLAC-12 (1.07×) on real-world MIT-BIH 1.95 MB ECG waveforms and WavPack-3 (1.14×) on Boston 2025 weather telemetry.",
      "Hardened with 200,000 native fuzz inputs + 100,000 dual-Wasm32 fuzz inputs (1.63 MiB peak RAM) and 1,000-program differential compiler verification.",
      "Accompanied by an evidence-locked living research paper (v0.8) with 52 verified citations and immutable ablation matrices (EXP-000 to EXP-015).",
    ],
    architectureSummary:
      "Dual-footprint Rust/WASM universal decompressor ($C_minimal = 81.73 KiB, $C_full = 143.86 KiB) with integer-only LUT-Taylor/CORDIC math, bounded fuel/scratchpad caps, and a 10-instrument empirical attribution microscope.",
  },
  {
    id: "vector-db-from-scratch",
    slug: "vectordb",
    title: "Vector DB From Scratch",
    subtitle: "Embedded & RESTful HNSW Search Engine in Rust",
    tagline: "Sub-millisecond ANN search, 8× PQ compression & CRC32 WAL crash recovery.",
    category: "systems",
    categoryLabel: "Database Engine",
    year: "2026",
    badge: "VERIFIED VS FAISS",
    featured: true,
    visualType: "vectordb",
    primaryLang: "Rust",
    langColor: "#DEA584",
    accentColor: "#38BDF8",
    shortDesc:
      "Production-grade embedded and Axum RESTful vector database written from first principles in Rust—featuring HNSW Algorithm 4 diversity indexing, 8× Product Quantization, and sub-2s WAL crash recovery.",
    fullDesc:
      "A layered multi-crate Rust vector storage engine (`vectordb-core`, `vectordb-server`, `vectordb-bench`) engineered for ultra-low-latency approximate nearest neighbor search. Implements row-major contiguous vector buffers, lock-free concurrent HNSW search via thread-local RoaringBitmaps, 8-way manually unrolled L2/Cosine/Dot distance kernels, K-means++ Product Quantization with Asymmetric Distance Computation, and CRC32-framed Write-Ahead Logging.",
    problemSolved:
      "Modern AI retrieval stacks treat vector search as a black box. Built from scratch in Rust to master cache-aligned memory layouts, concurrent graph mutation safety, selective metadata query planning, and crash-safe durability.",
    tech: [
      "Rust",
      "HNSW Graph",
      "Product Quantization",
      "WAL + CRC32",
      "Axum REST",
      "RoaringBitmap",
      "FAISS Bench",
    ],
    githubUrl: "https://github.com/Anshsurana123/vector-db-from-scratch",
    commits: 46,
    metrics: [
      { label: "p50 Latency", value: "0.442 ms", context: "0.954 Recall@10 (ef=200)" },
      { label: "PQ Compression", value: "8.00×", context: "4.88 MB → 0.61 MB RAM" },
      { label: "Crash Recovery", value: "1.35 s", context: "100k vectors WAL + Snap" },
    ],
    pipeline: [
      { name: "01. Axum / Rust API", detail: "Structured collection routes with write-ahead validation" },
      { name: "02. WAL & Snapshots", detail: "CRC32 binary VWAL frames + atomic sync_all() Bincode snapshots" },
      { name: "03. Hybrid Planner", detail: "Samples predicate selectivity → BruteForce / Filtered / HnswFiltered" },
      { name: "04. HNSW + PQ ADC", detail: "Algorithm 4 diversity heuristic + 8-way unrolled distance kernels" },
    ],
    highlights: [
      "Outperforms FAISS IndexHNSWFlat recall at efSearch=200 (0.9540 vs 0.9460 Recall@10) at 0.442 ms p50 latency and 2,038 single-threaded QPS.",
      "Single-threaded ingestion throughput of 1,827 vectors/sec with JSON metadata; reaches 14,871 QPS at efSearch=10.",
      "Self-healing startup differentiates safe EOF partial frame truncation from intra-record CRC32 bitrot and cleans orphan .tmp snapshots.",
      "Dynamic QueryPlanner estimates metadata filter selectivity at runtime to prevent HNSW graph starvation on sparse predicates.",
    ],
    architectureSummary:
      "Three-crate Rust workspace pairing contiguous Vec<f32> flat storage and fine-grained parking_lot::RwLock HNSW graphs with CRC32 write-ahead durability and a reproducible FAISS comparison harness.",
  },
  {
    id: "bifrost-gateway",
    slug: "bifrost",
    title: "Bifröst AI Gateway",
    subtitle: "Zero-Trust Sovereign Reverse Proxy in Go",
    tagline: "9-step canonical HMAC-v2 auth, semantic caching & live tenant telemetry.",
    category: "security",
    categoryLabel: "AI Security & Infra",
    year: "2026",
    badge: "LIVE DEPLOYMENT",
    featured: true,
    visualType: "bifrost",
    primaryLang: "Go",
    langColor: "#00ADD8",
    accentColor: "#22D3EE",
    shortDesc:
      "Multi-tenant AI/API security gateway written in Go 1.26 with fail-closed canonical HMAC-SHA256 request signing, dual-layer semantic caching, 3-state circuit breaking, and tenant-isolated WebSocket telemetry.",
    fullDesc:
      "Sits transparently between client applications and upstream LLMs (Google Gemini) to eliminate client-side API key leakage, replay attacks, cross-tenant data exposure, prompt injections, and runaway token bills. Enforces a 9-step zero-fallback cryptographic identity pipeline with constant-time HMAC verification, atomic sliding-window rate limits, and real-time Next.js 16 observability.",
    problemSolved:
      "Shipping LLM apps with static keys or naive proxies exposes tenants to replay tampering, prompt injection jailbreaks, cross-tenant cache leaks, and redundant inference spend.",
    tech: [
      "Go 1.26",
      "Next.js 16",
      "HMAC-SHA256 v2",
      "Semantic Cache",
      "WebSockets",
      "Supabase",
      "Circuit Breaker",
    ],
    githubUrl: "https://github.com/Anshsurana123/Bitfrost",
    demoUrl: "https://bitfrost-eight.vercel.app",
    commits: 53,
    metrics: [
      { label: "Auth Pipeline", value: "9-Step", context: "Fail-closed, zero fallback" },
      { label: "Replay Window", value: "±60 s", context: "Atomic SetNX nonce dedup" },
      { label: "Semantic Match", value: "≥ 0.88", context: "Tenant-partitioned cosine" },
    ],
    pipeline: [
      { name: "01. Crypto Identity", detail: "Virtual key resolution + constant-time HMAC-SHA256 canonical v2" },
      { name: "02. Anti-Replay & Rate", detail: "±60s clock skew check, atomic SetNX nonces & per-tenant quotas" },
      { name: "03. L1/L2 Cache + Audit", detail: "O(1) SHA-256 hash + cosine ≥0.88 semantic hit + prompt injector shield" },
      { name: "04. Breaker & Telemetry", detail: "CLOSED→OPEN→HALF_OPEN state machine + isolated WS metrics stream" },
    ],
    highlights: [
      "Protocol v2 signs canonical HTTP Method + Path + SHA-256(Body) + Timestamp + DeviceID + Nonce evaluated via crypto/hmac.Equal.",
      "Strict tenant partitioning across L1 direct hash cache, L2 bounded in-memory semantic cache (sync.RWMutex), rate limits, and WebSocket broadcasts.",
      "Formal 3-state self-healing circuit breaker guards the synchronous prompt injection threat auditor so upstream availability never degrades.",
      "Device trust scoring automatically quarantines suspicious devices and issues 24-hour blacklists on tampering attempts.",
    ],
    architectureSummary:
      "Modular Go 1.26 proxy packages (auth, cache, circuitbreaker, limiter, threat, ws, observability) paired with a live Next.js 16 telemetry console.",
  },
  {
    id: "veinpay",
    slug: "veinpay",
    title: "VeinPay",
    subtitle: "Zero-Doxx Cross-Chain Payments & Pre-Sign Graph Firewall",
    tagline: "Sub-50ms TigerGraph taint traversal + SOCKET V3 + Cake Wallet vaults.",
    category: "security",
    categoryLabel: "Web3 & Graph Security",
    year: "2026",
    badge: "HACKER HOUSE GOA",
    featured: true,
    visualType: "veinpay",
    primaryLang: "TypeScript",
    langColor: "#3178C6",
    accentColor: "#10B981",
    shortDesc:
      "Privacy-first cross-chain payment link platform and two-sided TigerGraph pre-sign firewall that intercepts drainer taint, Sybil wash-rings, and address-poisoning attacks before a wallet ever signs.",
    fullDesc:
      "Built at Hacker House Goa. VeinPay puts a sub-50ms TigerGraph (GSQL + cycle-safe TypeScript accumulator engine) firewall in front of SOCKET Swap V3 cross-chain routing and Cake Wallet stealth destination vaults. Traverses 1–5 hops of a payer's transaction graph to hard-lock tainted funds and emit deterministic SHA-256 AIGI forensic compliance receipts before revealing any receiver vault.",
    problemSolved:
      "Web3 invoices expose receiver net worth (doxxing), accept upstream drainer/mixer contagion that freezes exchange accounts, and leave senders vulnerable to lookalike dust address poisoning.",
    tech: [
      "TypeScript",
      "Next.js",
      "TigerGraph GSQL",
      "SOCKET Swap V3",
      "Cake Wallet",
      "BIP-352 / Monero",
      "Wagmi / Reown",
    ],
    githubUrl: "https://github.com/Anshsurana123/veinpay",
    commits: 48,
    metrics: [
      { label: "Firewall Latency", value: "< 50 ms", context: "1–5 hop backward BFS" },
      { label: "Guard Engines", value: "3-in-1", context: "CleanLink · Unbundle · Poison" },
      { label: "Privacy Vaults", value: "3 Modes", context: "EVM · BTC sp1 · XMR 888" },
    ],
    pipeline: [
      { name: "01. CleanLink Taint", detail: "1–5 hop backward traversal catches PinkDrainer, Lazarus & Tornado" },
      { name: "02. Unbundle & Poison", detail: "Detects 24-wallet Sybil clusters, cyclic wash loops & 42-char lookalikes" },
      { name: "03. AIGI Receipt", detail: "Deterministic verdict + Web Crypto SHA-256 cryptographic audit hash" },
      { name: "04. Stealth Settle", detail: "Unlocks SOCKET V3 routing → Cake Wallet EVM, BIP-352 BTC, or XMR" },
    ],
    highlights: [
      "Two-sided protection: Inbound CleanLink & Unbundle protect merchants from tainted funds; Outbound PoisonGraph diffs all 42 hex chars against verified contacts.",
      "Implemented both as production TigerGraph GSQL accumulators (OrAccum, MinAccum, SetAccum) and a cycle-safe in-process TypeScript engine.",
      "Redacts native Bitcoin Silent Payment (BIP-352 sp1/tsp1) and Monero RingCT (888...) vault URIs until pre-sign firewall clearance passes.",
      "Full Mainnet + Testnet toggle across Base, Arbitrum, Ethereum, Optimism, and Polygon with live Etherscan V2 crawling and 4-persona simulator.",
    ],
    architectureSummary:
      "Next.js Web3 checkout + 2D topological contagion visualizer backed by a TigerGraph pre-flight graph firewall, deterministic AIGI compliance engine, and SOCKET V3 cross-chain router.",
  },
  {
    id: "voice-indic-rag",
    slug: "indicrag",
    title: "Voice Indic RAG",
    subtitle: "Sub-Millisecond Multilingual Retrieval & Safety DAG",
    tagline: "0.68ms FAISS HNSW across 148,854 vectors for English, Hindi & Marathi.",
    category: "ai",
    categoryLabel: "Voice AI & Retrieval",
    year: "2026",
    badge: "HACKER HOUSE GOA · 1★",
    featured: false,
    visualType: "indicrag",
    primaryLang: "Python",
    langColor: "#3572A5",
    accentColor: "#F59E0B",
    shortDesc:
      "Instrumented voice-enabled multilingual Indic RAG system (English, Hindi, Marathi) indexing 148,854 vectors with 0.68 ms FAISS HNSW search and a 4-tier neural prompt-injection defense DAG.",
    fullDesc:
      "An observable async voice-to-answer RAG architecture engineered from scratch for Indic languages with zero-code language extensibility (`config.LANGUAGES`). Streams voice input through Sarvam AI Saaras v3 STT, screens prompts via a 4-stage guardrail pipeline including Meta Prompt-Guard-86M neural DPI, queries dual FAISS HNSW indexes using INT8 multilingual-e5-small embeddings, and passes 104 automated tests.",
    problemSolved:
      "Indic voice assistants suffer from high retrieval latency, cross-lingual recall drops, and prompt-injection blind spots across non-English scripts.",
    tech: [
      "Python",
      "FAISS HNSW",
      "Sarvam AI STT",
      "Prompt-Guard-86M",
      "INT8 E5-Small",
      "FastAPI",
      "Docker",
    ],
    githubUrl: "https://github.com/Anshsurana123/RAGINGOA",
    commits: 89,
    metrics: [
      { label: "FAISS HNSW P50", value: "0.68 ms", context: "148,854 vectors in RAM" },
      { label: "Recall@1", value: "98.0%", context: "vs. brute-force ground truth" },
      { label: "Test Coverage", value: "104", context: "Adversarial, unit & E2E" },
    ],
    pipeline: [
      { name: "01. Indic Voice STT", detail: "16kHz audio normalizer + Sarvam AI Saaras v3 language routing" },
      { name: "02. 4-Tier Safety", detail: "Regex blocklist → Meta Prompt-Guard-86M → Intent → Centroid gate" },
      { name: "03. Concept Cache", detail: "Dynamic matrix cache resolves frequent hits in <0.5 ms" },
      { name: "04. Dual FAISS HNSW", detail: "Parallel search over 148,545 passage + 309 semantic chunk vectors" },
    ],
    highlights: [
      "Achieves 17.04 ms P50 / 26.30 ms P95 end-to-end retrieval latency (47.4% under the 50 ms SLA budget).",
      "Verified 98.0% Recall@1, 95.2% Recall@5, and 93.0% Recall@10 against exhaustive brute-force flat baselines.",
      "Four independent safety gates block multilingual jailbreaks, non-factual drift, and off-topic queries before generation.",
      "Containerized Docker deployment ready for Hugging Face Spaces with per-stage telemetry JSON instrumentation.",
    ],
    architectureSummary:
      "Deterministic async Python RAG DAG combining Sarvam AI speech pipelines, Meta Prompt-Guard-86M DPI, INT8 multilingual embeddings, and multi-index FAISS HNSW.",
  },
  {
    id: "terraloop-nasa",
    slug: "terraloop",
    title: "TerraLoop",
    subtitle: "NASA Space Apps Earth-Observation Crop Optimizer",
    tagline: "GRACE-FO, SMAP L4 & HLS 30m orbital data → biophysical crop rotations.",
    category: "research",
    categoryLabel: "Earth Science & AI",
    year: "2026",
    badge: "NASA SPACE APPS · LIVE",
    featured: false,
    visualType: "terraloop",
    primaryLang: "Python / Next.js",
    langColor: "#10B981",
    accentColor: "#34D399",
    shortDesc:
      "Adaptive crop-rotation decision platform fusing 8 NASA orbital satellite datasets with biophysical heat/water simulation and multi-objective optimization—validated across 11 global & Indian benchmark fields.",
    fullDesc:
      "Led Team 11 AS LVL for the NASA Space Apps Challenge. TerraLoop transforms raw Earth observations (GRACE-FO groundwater, SMAP L4 soil moisture, GPM IMERG rainfall, FIRMS fire alerts, HLS 30m, NASADEM, POWER, NEX-GDDP-CMIP6, ESA WorldCereal 10m) into burn-free, water-saving, profitable multi-season crop rotations inside a trilingual (English, Hindi, Punjabi) Next.js 16 + MapLibre 6 web platform.",
    problemSolved:
      "Farmers face compounding groundwater depletion, terminal March heatwaves, and residue-burning pressure without localized, scientifically calibrated satellite decision tools.",
    tech: [
      "Python 3.11",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "MapLibre 6",
      "NASA Earthdata",
      "Pytest (124)",
    ],
    githubUrl: "https://github.com/Anshsurana123/nasa-farm-hackathon",
    demoUrl: "https://terraloop-five.vercel.app",
    commits: 29,
    metrics: [
      { label: "Heatwave Mitigation", value: "5.9% Saved", context: "-16.7% → -10.8% wheat loss" },
      { label: "Satellite Feeds", value: "10+", context: "GRACE-FO, SMAP, HLS 30m" },
      { label: "Offline Suite", value: "124 Tests", context: "11 global benchmark fields" },
    ],
    pipeline: [
      { name: "01. Orbital Ingest", detail: "NASA POWER, GRACE-FO, SMAP L4, GPM IMERG & ESA WorldCereal 10m" },
      { name: "02. Biophysical Sim", detail: "Models grain-filling sterility (>32°C), vernalization & Happy Seeder cooling" },
      { name: "03. Multi-Obj Solver", detail: "Pareto optimization over profit, aquifer depletion, SOC & zero-burn" },
      { name: "04. Farmer UI", detail: "Trilingual Next.js 16 + MapLibre 6 geospatial explorer with govt schemes" },
    ],
    highlights: [
      "Cuts +4.5°C March heatwave wheat yield loss from -16.7% to -10.8% via Happy Seeder thermal micro-cooling and planting-window optimization.",
      "Calibrated and benchmarked across 11 golden agricultural fields spanning India and 5 global breadbaskets.",
      "Ships complete English, Hindi (हिन्दी), and Punjabi (ਪੰਜਾਬੀ) localization plus regional government subsidy mapping.",
      "124 deterministic offline pytest cases validate biophysical bounds, API schemas, and Pareto solver invariants.",
    ],
    architectureSummary:
      "FastAPI biophysical simulation & satellite ingestion engine paired with a trilingual Next.js 16 + React 19 + MapLibre 6 geospatial client.",
  },
  {
    id: "jagrut",
    slug: "jagrut",
    title: "Jagrut (Jago v2)",
    subtitle: "Offline-First Bilingual Android Voice Assistant",
    tagline: "3-stage ONNX wake-word chain, Hinglish NLU & Accessibility UI macros.",
    category: "ai",
    categoryLabel: "Edge AI & Android",
    year: "2026",
    badge: "2★ · EDGE ONNX",
    featured: false,
    visualType: "jagrut",
    primaryLang: "Kotlin",
    langColor: "#A97BFF",
    accentColor: "#C084FC",
    shortDesc:
      "Privacy-first Android voice assistant running a 3-model local ONNX Runtime wake-word pipeline ('Jaagrut'), deterministic Hinglish multi-command parsing, and Accessibility-powered UI macro automation.",
    fullDesc:
      "Built natively in Kotlin for Android 8.0–14 (API 26–34). Jagrut keeps wake-word detection 100% on-device via a sustained 3-stage ONNX Runtime audio chain (`melspectrogram` → `embedding` → `jaag_ruut` LSTM), executes local bilingual English/Hindi/Hinglish intents instantaneously, records & replays cross-app UI macros via Android AccessibilityService, and optionally routes complex queries to Gemini/Sarvam/Bhashini with AES-256-GCM Keystore encryption.",
    problemSolved:
      "Cloud voice assistants fail offline, struggle with natural code-switched Hinglish commands, and cannot automate arbitrary third-party Android app UIs without APIs.",
    tech: [
      "Kotlin",
      "Android SDK",
      "ONNX Runtime",
      "AccessibilityService",
      "AES-256-GCM Keystore",
      "Sarvam / Gemini",
      "Hinglish NLU",
    ],
    githubUrl: "https://github.com/Anshsurana123/jagrut",
    commits: 9,
    metrics: [
      { label: "Wake Pipeline", value: "3-Stage", context: "100% offline ONNX Runtime" },
      { label: "Trigger Gate", value: "3/4 Frames", context: "0.85 threshold, 16kHz PCM" },
      { label: "Key Security", value: "AES-256", context: "Android Keystore GCM" },
    ],
    pipeline: [
      { name: "01. Local Wake ONNX", detail: "16kHz PCM → melspectrogram.onnx → embedding → jaag_ruut.onnx" },
      { name: "02. Hinglish Parser", detail: "Multi-command conjunction splitting, fuzzy matching & Shunting-Yard math" },
      { name: "03. Security Policy", detail: "ActionSecurityPolicy & AccessibilitySafetyPolicy confirmation gates" },
      { name: "04. Action & Macros", detail: "Local device controls, exact alarms & Accessibility UI MacroRunner" },
    ],
    highlights: [
      "Zero cloud calls for wake-word detection; gracefully falls back to offline Android STT/TTS whenever network drops.",
      "FloatingRecorderController + JagoAccessibilityService record and replay zero-API UI automation macros safely behind policy checks.",
      "Zero embedded developer secrets in release APKs; user-supplied API keys live in hardware-backed Android Keystore AES-256-GCM with backup disabled.",
      "Rehydrates exact alarms, reminders, and deferred scheduled tasks automatically across device reboots via BootCompletedReceiver.",
    ],
    architectureSummary:
      "Persistent Android Foreground Service orchestrating an on-device ONNX keyword spotter, deterministic bilingual NLP router, encrypted credential vault, and Accessibility macro runner.",
  },
  {
    id: "sentinel",
    slug: "sentinel",
    title: "Sentinel",
    subtitle: "Academic Claim Lineage & Rosetta Physics Engine",
    tagline: "PDF citation DAGs, calculus-to-physics sims & defense-in-depth RLS.",
    category: "fullstack",
    categoryLabel: "EdTech & Verification",
    year: "2026",
    badge: "LIVE DEPLOYMENT",
    featured: false,
    visualType: "sentinel",
    primaryLang: "TypeScript / JS",
    langColor: "#F7DF1E",
    accentColor: "#60A5FA",
    shortDesc:
      "Academic verification and study intelligence platform grounding research claims to exact PDF citations via lineage DAGs, dynamic revision schedulers, and interactive Rosetta Stone physics simulations.",
    fullDesc:
      "Solves fragmented academic workflows across three engines: (1) Lineage Engine grounds research claims against uploaded primary PDFs with character-exact quotes and parent-child citation DAGs; (2) Study Intelligence converts exam timetables into day-by-day revision plans; (3) Rosetta Stone translates physics formulas into underlying calculus derivatives rendered interactively with Mafs and Matter.js.",
    problemSolved:
      "AI study tools hallucinate citations and treat physics equations as static text instead of verifiable derivation trees and interactive physical systems.",
    tech: [
      "Next.js 16",
      "React 19",
      "Prisma 7",
      "Supabase RLS",
      "Gemini 2.5 Flash",
      "Matter.js",
      "Mafs",
    ],
    githubUrl: "https://github.com/Anshsurana123/sentinel",
    demoUrl: "https://sentinel-two-flax.vercel.app",
    commits: 80,
    metrics: [
      { label: "Commits Shipped", value: "80", context: "Full production iterations" },
      { label: "Security Layers", value: "3-Tier", context: "SSR Auth + Zod + Postgres RLS" },
      { label: "Core Engines", value: "3", context: "Lineage · Planner · Rosetta" },
    ],
    pipeline: [
      { name: "01. Edge Auth Guard", detail: "Supabase SSR HTTP-only cookies + Edge middleware token refresh" },
      { name: "02. PDF Extraction", detail: "Tenant-isolated storage ({userId}/*) → Gemini 2.5 Flash JSON Schema" },
      { name: "03. Lineage & Rosetta", detail: "Claim citation DAG verification + interactive Mafs & Matter.js sims" },
      { name: "04. Prisma 7 + RLS", detail: "Ownership-scoped route handlers backed by PostgreSQL Row-Level Security" },
    ],
    highlights: [
      "Defense-in-depth multi-tenant isolation combining Supabase SSR auth, Zod request validation, ownership-scoped Prisma 7 queries, and Postgres RLS policies.",
      "Interactive SVG lineage graphs trace claims back to primary-source page numbers and character-exact quotes.",
      "Rosetta Physics Engine pairs symbolic LaTeX-to-calculus translation with live Matter.js rigid-body simulations and Mafs coordinate plots.",
      "Deployed live on Vercel with Resumable File API ingestion for large academic PDFs.",
    ],
    architectureSummary:
      "Full-stack Next.js 16 + React 19 + Prisma 7 application enforcing Supabase SSR + Postgres Row-Level Security across PDF lineage verification and physics simulation modules.",
  },
  {
    id: "hh-facechain",
    slug: "facechain",
    title: "HH-FaceChain",
    subtitle: "Biometric OSINT & On-Chain Provenance Pipeline",
    tagline: "InsightFace 512-d embeddings → 12-tool OSINT agent → Polygon Amoy.",
    category: "security",
    categoryLabel: "Vision & Blockchain",
    year: "2026",
    badge: "POLYGON AMOY",
    featured: false,
    visualType: "facechain",
    primaryLang: "Python / Solidity",
    langColor: "#F97316",
    accentColor: "#FB923C",
    shortDesc:
      "Tamper-evident biometric provenance pipeline combining InsightFace 512-d embeddings, an autonomous 12-tool multi-hop OSINT discovery agent, and cryptographic on-chain anchoring on Polygon Amoy.",
    fullDesc:
      "Accepts a facial image, extracts a 512-dimensional L2-normalized embedding via InsightFace `buffalo_l` (ONNX Runtime), executes dual-mode discovery (Google Lens / Yandex reverse search + an autonomous 12-tool LLM OSINT agent capable of solving different-photo matches via OCR, event galleries, and badges), enforces a strict cosine distance < 0.35 biometric gatekeeper, and anchors canonical SHA-256 JSON provenance records on Polygon Amoy (`PostAnchor.sol`) or a local PoW chain.",
    problemSolved:
      "Proving authentic digital media appearances across platforms requires both cross-photo biometric certainty and cryptographically verifiable, tamper-evident timestamps.",
    tech: [
      "Python",
      "InsightFace ONNX",
      "Solidity",
      "Polygon Amoy",
      "Agentic OSINT",
      "SHA-256 DAG",
      "Web3.py",
    ],
    githubUrl: "https://github.com/Anshsurana123/HHGOA-FACE-SCAN",
    commits: 40,
    metrics: [
      { label: "Embedding Space", value: "512-dim", context: "InsightFace buffalo_l ONNX" },
      { label: "Biometric Gate", value: "< 0.35", context: "Strict cosine distance cap" },
      { label: "OSINT Agent", value: "12 Tools", context: "Evidence DAG + PostAnchor.sol" },
    ],
    pipeline: [
      { name: "01. Face Embedding", detail: "InsightFace buffalo_l (ONNX CPU/CUDA) → 512-d L2-normalized vector" },
      { name: "02. Multi-Hop OSINT", detail: "12-tool autonomous research loop + Google Lens / Yandex matching" },
      { name: "03. Biometric Gate", detail: "Deterministic re-verification (cosine < 0.35) builds evidence DAG" },
      { name: "04. Chain Anchoring", detail: "Canonical SHA-256 anchored to Polygon Amoy PostAnchor.sol or local PoW" },
    ],
    highlights: [
      "Autonomous Mode B OSINT agent solves different-photo matches by correlating OCR text, event lanyards, badges, and attendee galleries.",
      "Constructs a cryptographic Directed Acyclic Graph (DAG) of evidence provenance before writing to chain.",
      "Supports both Polygon Amoy testnet smart contract anchoring (Chain ID 80002) and a pure-Python Proof-of-Work chain for air-gapped testing.",
      "Includes live `verify` re-fetch validation and a `tamper` CLI demonstration proving cryptographic invalidation upon 1-byte mutation.",
    ],
    architectureSummary:
      "Three-stage Python + Solidity provenance system bridging ONNX biometric verification, 12-tool agentic OSINT discovery, and on-chain immutable hashing.",
  },
  {
    id: "sync-suite",
    slug: "syncsuite",
    title: "Sync Suite",
    subtitle: "CRDT Multiplayer Docs, Whiteboard, Kanban & Sheets",
    tagline: "Four real-time collaborative apps unified over Yjs CRDTs & WebSockets.",
    category: "fullstack",
    categoryLabel: "Real-Time CRDT",
    year: "2026",
    badge: "LIVE DEPLOYMENT",
    featured: false,
    visualType: "syncsuite",
    primaryLang: "JavaScript / React",
    langColor: "#38BDF8",
    accentColor: "#2DD4BF",
    shortDesc:
      "Unified multiplayer workspace integrating a real-time Markdown Editor, Figma-grade Infinite Whiteboard, Dynamic Kanban Board, and 300+ formula Canvas Spreadsheet synchronized sub-millisecond via Yjs CRDTs.",
    fullDesc:
      "Engineered to bring four high-density productivity tools into a zero-friction multiplayer room. Powered by Yjs conflict-free replicated data types and a 24/7 non-sleeping Node.js WebSocket signaling server with server-side 6-character room validation, auto-garbage collection when rooms empty, echo-loop prevention for Luckysheet cells, and direct drag-and-drop from Whiteboard sketches into Kanban cards.",
    problemSolved:
      "Teams juggle separate docs, whiteboards, boards, and spreadsheets with fragile state sync. Sync Suite delivers conflict-free sub-millisecond convergence in a single lightweight workspace.",
    tech: [
      "React (Vite)",
      "Yjs CRDTs",
      "Node.js WebSockets",
      "HTML5 Canvas",
      "Luckysheet",
      "Railway / Vercel",
    ],
    githubUrl: "https://github.com/Anshsurana123/collaborative-workspace",
    demoUrl: "https://collaborative-workspace-zeta.vercel.app",
    commits: 22,
    metrics: [
      { label: "Unified Modules", value: "4-in-1", context: "Docs · Sketch · Kanban · Sheet" },
      { label: "Sheet Formulas", value: "300+", context: "Granular Yjs Map cell sync" },
      { label: "Sync Engine", value: "Yjs CRDT", context: "Sub-ms conflict-free merge" },
    ],
    pipeline: [
      { name: "01. Room Signaling", detail: "6-char room validation + dynamic clientIDs + auto-RAM GC" },
      { name: "02. Yjs CRDT State", detail: "Conflict-free shared Y.Text, Y.Map & awareness presence channels" },
      { name: "03. Canvas & Sheet", detail: "Pinch-locked Figma pan/zoom whiteboard + echo-safe Luckysheet sync" },
      { name: "04. Cross-Tool Flow", detail: "Drag infinite whiteboard sketches straight into Kanban cards" },
    ],
    highlights: [
      "Infinite HTML5 Canvas whiteboard intercepts browser trackpad pinch gestures for native Figma-grade cursor-centered zoom with auto-scaling dot grids.",
      "Granular Yjs Map synchronization for 300+ Excel formulas with deep-comparison echo-loop prevention.",
      "Backend WebSocket server automatically garbage-collects room state from RAM once all peers disconnect.",
      "Live production deployment splitting Vercel frontend and 24/7 Railway WebSocket signaling server.",
    ],
    architectureSummary:
      "React + HTML5 Canvas + Luckysheet client synchronized over y-websocket CRDT channels to an auto-GC Node.js WebSocket signaling server.",
  },
  {
    id: "talent-radar",
    slug: "talentradar",
    title: "Talent Radar",
    subtitle: "4-Stage CPU-Only IR Candidate Retrieval & Ranking",
    tagline: "Evaluates 100,000 profiles via BM25F + BGE fusion & MiniLM cross-encoder.",
    category: "ai",
    categoryLabel: "Information Retrieval",
    year: "2026",
    badge: "100K PROFILES · CPU",
    featured: false,
    visualType: "talentradar",
    primaryLang: "Python",
    langColor: "#EC4899",
    accentColor: "#F472B6",
    shortDesc:
      "CPU-only 4-stage information retrieval and candidate ranking pipeline evaluating 100,000 profiles using hybrid BM25F + BGE-small semantic fusion, trajectory scoring, and MiniLM cross-encoder re-ranking.",
    fullDesc:
      "Replaces naive keyword-matching ATS filters with a deterministic multi-stage IR stack designed to run cost-effectively on CPU. Stage 1 fuses lexical BM25F and `BAAI/bge-small-en-v1.5` embeddings (0.60/0.40 Min-Max); Stage 2 computes composite career trajectory scores with honeypot/keyword-stuffing guards; Stage 3 applies deep Cross-Encoder MiniLM re-ranking; Stage 4 generates structured deterministic reasoning.",
    problemSolved:
      "Keyword ATS tools miss strong semantic matches while getting gamed by stuffed resumes—and pure LLM-over-every-resume pipelines are prohibitively slow and expensive at 100k scale.",
    tech: [
      "Python",
      "FastAPI",
      "BM25F",
      "BAAI BGE-Small",
      "MiniLM Cross-Encoder",
      "Docker",
    ],
    githubUrl: "https://github.com/Anshsurana123/job-recruitment",
    metrics: [
      { label: "Corpus Scale", value: "100,000", context: "CPU-only multi-stage IR" },
      { label: "Hybrid Fusion", value: "60 / 40", context: "BM25F + BGE-small Min-Max" },
      { label: "Pipeline Depth", value: "4 Stages", context: "Retrieve → Guard → Rerank" },
    ],
    pipeline: [
      { name: "01. Hybrid Retrieval", detail: "Global BM25F lexical + BGE-small-en-v1.5 semantic Min-Max fusion" },
      { name: "02. Trajectory Guard", detail: "Scores experience depth, progression velocity & blocks stuffed resumes" },
      { name: "03. Cross-Encoder", detail: "Deep MiniLM pairwise re-ranking over top candidate tiers" },
      { name: "04. Explainability", detail: "Automated tie-breaking & deterministic submission reasoning output" },
    ],
    highlights: [
      "Runs full 100k-candidate evaluation purely on CPU without requiring expensive GPU inference clusters.",
      "Detects duplicate profiles, honeypot traps, and keyword-stuffed resumes before deep re-ranking.",
      "Balances experience depth, seniority progression velocity, and skill recency with transparent audit reasoning.",
      "Packaged as a clean FastAPI + Docker service for reproducible evaluation benchmarks.",
    ],
    architectureSummary:
      "Four-stage Python/FastAPI information retrieval engine combining inverted lexical indexes, dense BGE vector retrieval, heuristic trajectory guardrails, and MiniLM cross-encoders.",
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: {
    name: string;
    detail: string;
    projectIds: string[];
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Core Languages",
    description: "Low-level systems to production full-stack & mobile.",
    skills: [
      {
        name: "Rust",
        detail: "#![no_std] WASM, HNSW graphs, WAL durability, SIMD kernels",
        projectIds: ["kolmogorov-compression", "vector-db-from-scratch"],
      },
      {
        name: "Go",
        detail: "Zero-trust reverse proxies, HMAC auth, concurrency-safe rate limiters",
        projectIds: ["bifrost-gateway"],
      },
      {
        name: "Python",
        detail: "FAISS RAG, biophysical modeling, IR ranking, OSINT agents, SyGuS",
        projectIds: [
          "kolmogorov-compression",
          "voice-indic-rag",
          "terraloop-nasa",
          "hh-facechain",
          "talent-radar",
        ],
      },
      {
        name: "TypeScript",
        detail: "Next.js 16, React 19, graph firewalls, Web3 & real-time telemetry",
        projectIds: ["veinpay", "bifrost-gateway", "sentinel", "terraloop-nasa"],
      },
      {
        name: "Kotlin",
        detail: "Android Foreground Services, ONNX Runtime, Accessibility macros",
        projectIds: ["jagrut"],
      },
      {
        name: "Solidity & GSQL",
        detail: "Polygon Amoy provenance contracts & TigerGraph multi-hop traversals",
        projectIds: ["hh-facechain", "veinpay"],
      },
    ],
  },
  {
    id: "systems-ai",
    label: "Systems, Retrieval & AI",
    description: "Built from first principles, benchmarked against ground truth.",
    skills: [
      {
        name: "HNSW / FAISS",
        detail: "Sub-millisecond ANN graph search, RoaringBitmap visited markers",
        projectIds: ["vector-db-from-scratch", "voice-indic-rag"],
      },
      {
        name: "WebAssembly (#![no_std])",
        detail: "81.7 KiB universal decompressor, dual native/WASM fuzzing",
        projectIds: ["kolmogorov-compression"],
      },
      {
        name: "ONNX Runtime",
        detail: "3-stage offline wake-word LSTM & InsightFace 512-d embeddings",
        projectIds: ["jagrut", "hh-facechain"],
      },
      {
        name: "Program Synthesis & DSP",
        detail: "Zero-cost vectorized SyGuS, KolVM bytecode, LPC & rANS coding",
        projectIds: ["kolmogorov-compression"],
      },
      {
        name: "BM25F + Cross-Encoders",
        detail: "Hybrid lexical-dense fusion, BGE embeddings & MiniLM reranking",
        projectIds: ["talent-radar", "voice-indic-rag"],
      },
      {
        name: "Prompt Security & Agents",
        detail: "Meta Prompt-Guard-86M DPI, 12-tool OSINT DAGs, threat auditing",
        projectIds: ["voice-indic-rag", "bifrost-gateway", "hh-facechain"],
      },
    ],
  },
  {
    id: "security-data",
    label: "Security, Crypto & Real-Time",
    description: "Fail-closed protocols, CRDT sync, and cryptographic receipts.",
    skills: [
      {
        name: "HMAC-SHA256 & Anti-Replay",
        detail: "Canonical v2 request signing, constant-time compare, SetNX nonces",
        projectIds: ["bifrost-gateway"],
      },
      {
        name: "Yjs CRDTs & WebSockets",
        detail: "Sub-ms multiplayer state convergence & tenant-isolated WS telemetry",
        projectIds: ["sync-suite", "bifrost-gateway"],
      },
      {
        name: "TigerGraph & Graph Analysis",
        detail: "1–5 hop drainer taint BFS, Sybil cluster & wash-ring detection",
        projectIds: ["veinpay"],
      },
      {
        name: "PostgreSQL / Prisma 7 / RLS",
        detail: "Row-level tenant isolation, Supabase SSR auth, Bincode WALs",
        projectIds: ["sentinel", "bifrost-gateway", "vector-db-from-scratch"],
      },
      {
        name: "Web3 Privacy Vaults",
        detail: "SOCKET Swap V3, BIP-352 Bitcoin Silent Payments, Monero RingCT",
        projectIds: ["veinpay", "hh-facechain"],
      },
    ],
  },
  {
    id: "platforms",
    label: "Web, Geospatial & Infra",
    description: "Shipped to production with automated verification gates.",
    skills: [
      {
        name: "Next.js 16 & React 19",
        detail: "App Router, Server Components, Framer Motion, live dashboards",
        projectIds: ["bifrost-gateway", "veinpay", "terraloop-nasa", "sentinel"],
      },
      {
        name: "FastAPI & Axum",
        detail: "Async Python microservices & high-throughput Rust REST servers",
        projectIds: ["vector-db-from-scratch", "terraloop-nasa", "voice-indic-rag", "talent-radar"],
      },
      {
        name: "MapLibre & HTML5 Canvas",
        detail: "Geospatial satellite overlays, Figma-grade infinite whiteboards",
        projectIds: ["terraloop-nasa", "sync-suite", "sentinel"],
      },
      {
        name: "Docker & CI Fuzzing",
        detail: "Cross-platform GitHub Actions, 300k fuzz harnesses, Pytest suites",
        projectIds: ["kolmogorov-compression", "voice-indic-rag", "terraloop-nasa", "talent-radar"],
      },
    ],
  },
];

export const HERO_METRICS = [
  { value: "81.7 KiB", label: "no_std WASM Decompressor", sub: "300k fuzz inputs · 0 traps" },
  { value: "0.44 ms", label: "Rust HNSW p50 Search", sub: "0.954 Recall@10 vs FAISS" },
  { value: "0.68 ms", label: "Indic RAG FAISS Search", sub: "148,854 vectors · 98% R@1" },
  { value: "11", label: "Open-Source Systems", sub: "4 live production apps" },
];
