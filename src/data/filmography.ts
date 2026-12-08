export type ProductionKind = "Short film" | "Theatre" | "Reel";

export interface Production {
  id: string;
  title: string;
  kind: ProductionKind;
  date: string;
  context: string;
  roles: string[];
  logline: string;
  synopsis: string;
  productionNote: string;
  credits: { role: string; name: string }[];
  video: { provider: "drive" | "youtube"; id: string };
  poster?: string;
}

export const productions: Production[] = [
  {
    id: "dvithva",
    title: "DVITHVA",
    kind: "Short film",
    date: "2025-12-03",
    context: "Studio Zero / Coherence",
    roles: ["Co-direction", "Writing", "Lead actor"],
    logline: "When obsession becomes something else entirely.",
    synopsis: "A psychiatrist recounts one of his most disturbing cases. A psychological story about what can happen when a person's fascination develops into an all-consuming obsession.",
    productionNote: "Sanjay was keen to bring the story to life. I reworked the ending, and we shot and completed post-production within 24 hours for Coherence, a competition by Studio Zero.",
    credits: [
      { role: "Direction", name: "Yashas M N & Sanjay S" },
      { role: "Writing / ending revision", name: "Yashas M N" },
      { role: "Videography", name: "Yashas R" },
      { role: "Lead performance", name: "Yashas M N" },
    ],
    video: { provider: "drive", id: "108HHQWf6z6lbxVGu6kZycqB3m30uelWc" },
  },
  {
    id: "karna-sangathya",
    title: "Karna Sangathya",
    kind: "Theatre",
    date: "2026-06-13",
    context: "Kannada CARV / CARVinal",
    roles: ["Acting", "Co-writing", "Co-direction"],
    logline: "The relief that becomes the ruin.",
    synopsis: "Narrated by a man described as a madman, this centre-stage play explores how someone at a low point in life turns to intoxicating substances for temporary relief, unaware that the escape may ultimately destroy him.",
    productionNote: "A centre-stage production for Kannada CARV's CARVinal, co-written with Prasana Naik and Pramod Varamballi. I also performed in the play and contributed to its direction.",
    credits: [
      { role: "Script", name: "Yashas M N, Prasana Naik & Pramod Varamballi" },
      { role: "Co-direction", name: "Yashas M N" },
      { role: "Performance", name: "Yashas M N" },
      { role: "Production", name: "Kannada CARV" },
    ],
    video: { provider: "youtube", id: "-t40mprofK4" },
  },
  {
    id: "just-one-time",
    title: "JustOneTime",
    kind: "Short film",
    date: "2025-10-26",
    context: "Independent",
    roles: ["Concept", "Writing", "Direction", "Acting", "Post-production"],
    logline: "It begins with just one time.",
    synopsis: "A disciplined young man gradually loses his footing as the fear of missing out draws him towards drinking. What starts as a single exception becomes alcohol dependence, upending the life he had built.",
    productionNote: "An independent film based on my own concept. Saharsha helped bring it to the screen through videography; I wrote, directed, performed and handled post-production.",
    credits: [
      { role: "Concept, script & direction", name: "Yashas M N" },
      { role: "Performance & post-production", name: "Yashas M N" },
      { role: "Videography", name: "Saharsha" },
    ],
    video: { provider: "drive", id: "1PbrMvH1RNTDZ4yr2O5M-SNgdp3rh92DH" },
  },
  {
    id: "void",
    title: "VOID",
    kind: "Reel",
    date: "2026-03-29",
    context: "Independent",
    roles: ["Concept", "Acting"],
    logline: "A world seen through a different mind.",
    synopsis: "Inspired by Fight Club, VOID offers a glimpse into the private world of a man whose interests and way of thinking sit outside the ordinary.",
    productionNote: "An independent concept of mine, executed in collaboration with Yashas R.",
    credits: [
      { role: "Concept & performance", name: "Yashas M N" },
      { role: "Videography", name: "Yashas R" },
    ],
    video: { provider: "drive", id: "1ESbwT4mSqbFXAOxJDa50S3P9XL0QEjuM" },
  },
  {
    id: "introvert",
    title: "Introvert",
    kind: "Reel",
    date: "2025-11-12",
    context: "Kannada CARV / Promotions",
    roles: ["Acting", "Post-production"],
    logline: "Finding a place to belong.",
    synopsis: "After missing out on a medical seat, an introverted student enters an engineering college. The reel follows his perspective and how discovering Kannada CARV changes his life.",
    productionNote: "Created to promote Kannada CARV auditions. Saharsha developed the concept, wrote and directed the reel; I performed and handled post-production.",
    credits: [
      { role: "Concept, script & direction", name: "Saharsha" },
      { role: "Performance & post-production", name: "Yashas M N" },
      { role: "Production", name: "Kannada CARV" },
    ],
    video: { provider: "drive", id: "1um2QifIxVlEYsVFNBBuHZ-xMY7hqyDSL" },
  },
];

export function watchUrl(production: Production): string {
  const { provider, id } = production.video;
  return provider === "youtube" ? `https://www.youtube.com/watch?v=${id}` : `https://drive.google.com/file/d/${id}/view`;
}

export function embedUrl(production: Production): string {
  const { provider, id } = production.video;
  return provider === "youtube" ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : `https://drive.google.com/file/d/${id}/preview`;
}
