import Link from "next/link";

const disciplines = [
  { href: "/engineering", name: "Engineering", line: "Secure systems, software and the machines under them" },
  { href: "/artist",      name: "Artist",      line: "Pen, pencil and pastel, drawn since childhood" },
  { href: "/music",       name: "Music",       line: "Flute sessions and personal recordings" },
  { href: "/cinema",      name: "Cinema",      line: "Acting, writing and short films" },
  { href: "/editing",     name: "Editing",     line: "Cutting footage into something with a pulse" },
  { href: "/gaming",      name: "Gaming",      line: "Ranks, records and the long grind" },
] as const;

const ticker = disciplines.map((d) => d.name).join("   ✦   ");

/** Closing index of the landing page: one row per discipline, hover to focus. */
export default function DisciplinesIndex() {
  return (
    <section id="disciplines" className="relative overflow-hidden section-padding" aria-labelledby="disciplines-heading">
      <div className="disc-marquee" aria-hidden="true">
        <div className="disc-marquee-track">
          <span>{ticker}   ✦   </span>
          <span>{ticker}   ✦   </span>
        </div>
      </div>

      <div className="site-container relative">
        <p className="eyebrow">Explore</p>
        <h2 id="disciplines-heading" className="section-heading">Six disciplines</h2>

        <nav aria-label="Disciplines">
          <ul className="disc-list">
            {disciplines.map((d, i) => (
              <li key={d.href}>
                <Link href={d.href} className="disc-row" data-cursor>
                  <span className="disc-idx">{`// 0${i + 1}`}</span>
                  <span className="disc-name">{d.name}</span>
                  <span className="disc-line">{d.line}</span>
                  <span className="disc-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
