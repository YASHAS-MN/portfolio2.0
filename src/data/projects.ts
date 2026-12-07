export interface Project {
  id: string;
  title: string;
  filename: string;
  role: string;
  tagline: string;           // one-liner for collapsed card view
  description: string;
  bullets: string[];
  tags: string[];
  primaryTags: string[];     // 3 max — shown in collapsed view
  link: string;
}

export const projects: Project[] = [
  {
    id: "mnemosyne",
    title: "Mnemosyne",
    filename: "mnemosyne.ts",
    role: "Developer",
    tagline: "Linux kernel telemetry and offline forensic provenance reconstruction.",
    description:
      "A Linux forensic-readiness research tool that uses eBPF to collect observed process and filesystem activity, then reconstructs evidence of memory-backed and unlinked execution for offline investigation.",
    bullets: [
      "Privilege-separated C/libbpf capture and replay pipeline with bounded evidence records, CRC32 checks, and strict sequence validation",
      "Provenance graphs, forensic timelines, and self-contained offline HTML reports; research preview candidate with scoped kernel validation",
    ],
    tags: ["C", "Linux", "eBPF", "libbpf", "Digital Forensics", "Graphviz"],
    primaryTags: ["C", "Linux", "eBPF"],
    link: "https://github.com/YASHAS-MN/Mnemosyne",
  },
  {
    id: "nebulaverse",
    title: "NebulaVerse",
    filename: "nebulaverse.ts",
    role: "Team Lead",
    tagline: "Decentralized software marketplace with modular verification, smart contracts, and web interfaces.",
    description:
      "A decentralized digital goods marketplace evolving from a custom Proof-of-Work prototype into a modular project with a Python verification engine, Solidity trust layer, FastAPI integration foundation, and Next.js frontend.",
    bullets: [
      "Static and dynamic analysis of supported Python scripts, execution policies, and deterministic behavioral transcripts",
      "Smart contract access control, escrow, validator governance, and 204 passing Foundry tests in the documented V1 release",
    ],
    tags: ["Python", "Solidity", "FastAPI", "Next.js", "Foundry", "Cryptography", "Sandboxing"],
    primaryTags: ["Solidity", "Python", "Next.js"],
    link: "https://github.com/YASHAS-MN/NebulaVerse",
  },
  {
    id: "snapfix",
    title: "SnapFix",
    filename: "snapfix.ts",
    role: "Lead Developer",
    tagline: "AI-powered civic reporting — Telegram bot routes issues to city departments automatically.",
    description:
      "A civic reporting platform where citizens report issues via a Telegram bot or dashboard, and AI automatically classifies, prioritizes, and routes them to the right department.",
    bullets: [
      "Dual-model AI pipeline (MobileNetV2 + TF-IDF/Logistic Regression) fused for classification",
      "REST APIs, PostgreSQL/PostGIS for geo-aware routing, full web dashboard",
    ],
    tags: ["Flask", "PostgreSQL", "PostGIS", "Computer Vision", "NLP", "Telegram API"],
    primaryTags: ["Flask", "Computer Vision", "PostgreSQL"],
    link: "https://github.com/YASHAS-MN/SnapFix",
  },
  {
    id: "privwatch",
    title: "PrivWatch",
    filename: "privwatch.ts",
    role: "Lead Developer",
    tagline: "Privacy-oriented video anomaly detection with RAM-first buffering and metadata-only alerts.",
    description:
      "A video anomaly-detection research prototype designed to minimize sensitive footage retention through bounded memory buffers and event-only logging.",
    bullets: [
      "MobileNetV2 + LSTM for spatiotemporal classification (Normal / Fight / Collapse)",
      '"Sterile Room" prototype: bounded RAM buffers, in-place frame sanitization, and metadata-only alerts',
    ],
    tags: ["Python", "PyTorch", "OpenCV", "Streamlit", "Privacy Engineering"],
    primaryTags: ["PyTorch", "Computer Vision", "Privacy"],
    link: "https://github.com/YASHAS-MN/PrivWatch4.0",
  },
  {
    id: "strix",
    title: "Strix",
    filename: "strix.ts",
    role: "Developer",
    tagline: "Continuous behavioral authentication via 37-dim telemetry + anomaly detection.",
    description:
      "A real-time behavioral authentication system — captures keystroke, mouse, and scroll telemetry, extracts a 37-dimensional feature vector, and detects anomalies live through a Flask API.",
    bullets: [
      "Isolation Forest + EMA-based trust smoothing driving adaptive Full/Step-Up/Restrict/Lock access policies",
      "Argon2id password and recovery-key hashing, with fail-closed demo access policies",
    ],
    tags: ["Python", "Flask", "JavaScript", "scikit-learn", "Argon2id", "Anomaly Detection"],
    primaryTags: ["Python", "Flask", "Security"],
    link: "https://github.com/YASHAS-MN/Strix",
  },
  {
    id: "golden-hour",
    title: "Golden Hour",
    filename: "golden-hour.ts",
    role: "Team Lead",
    tagline: "Emergency corridor routing via Ant Colony Optimization over live traffic graphs.",
    description:
      "A routing platform that dynamically clears emergency traffic corridors using Ant Colony Optimization over a live, congestion-weighted traffic graph.",
    bullets: [
      "ACO pathfinding accounting for distance, speed, congestion, pheromone state",
      "SUMO/TraCI integration for real-time traffic simulation, synced via Flask APIs",
    ],
    tags: ["Optimization", "Algorithms", "Simulation", "Flask", "SUMO"],
    primaryTags: ["Optimization", "Simulation", "Flask"],
    link: "https://github.com/YASHAS-MN/Golden-hour",
  },
  {
    id: "orangefox",
    title: "OrangeFox",
    filename: "orangefox.ts",
    role: "Developer",
    tagline: "Unofficial Android recovery device tree for the Infinix Hot 10S (X689).",
    description:
      "A device-specific OrangeFox 12.1 recovery configuration for the ARM64-based Infinix Hot 10S, integrating prebuilt kernel and device tree resources with the Android recovery build system.",
    bullets: [
      "Dynamic partition and Virtual A/B configuration, recovery FSTAB, and file-based encryption support",
      "GitHub Actions workflow for building and packaging unofficial recovery images",
    ],
    tags: ["Android", "Linux", "ARM64", "Make", "GitHub Actions"],
    primaryTags: ["Android", "Linux", "GitHub Actions"],
    link: "https://github.com/YASHAS-MN/OrangeFox",
  },
];
