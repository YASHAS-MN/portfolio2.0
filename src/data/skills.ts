export interface SkillGroup {
  category: string;
  importAlias: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    importAlias: "languages",
    skills: ["C++", "C", "Python", "JavaScript", "TypeScript", "SQL", "Solidity"],
  },
  {
    category: "Backend / Web",
    importAlias: "backend",
    skills: ["Flask", "FastAPI", "REST APIs", "React", "Next.js", "Tailwind CSS", "PostgreSQL", "PostGIS", "SQLite", "SQLAlchemy", "Streamlit"],
  },
  {
    category: "AI / ML",
    importAlias: "ai_ml",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "NumPy", "Pandas", "OpenCV"],
  },
  {
    category: "Systems",
    importAlias: "systems",
    skills: ["Git", "GitHub", "Linux", "Docker", "eBPF", "libbpf", "GCC", "Clang", "Make", "Android", "GitHub Actions", "SUMO", "TraCI"],
  },
  {
    category: "Security / Blockchain",
    importAlias: "security_blockchain",
    skills: ["Digital Forensics", "Applied Cryptography", "Argon2id", "Sandboxing", "Smart Contracts", "Foundry", "Slither"],
  },
  {
    category: "Core CS",
    importAlias: "core_cs",
    skills: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Blockchain Technology",
    ],
  },
];
