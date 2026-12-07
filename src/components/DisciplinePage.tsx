import Link from "next/link";

export default function DisciplinePage({ title, engineering = false }: { title: string; engineering?: boolean }) {
  return (
    <main className="relative min-h-screen section-padding">
      <div className="dot-grid" aria-hidden="true" />
      <div className="site-container relative pt-16">
        <Link href="/#polymath" className="btn-secondary mb-10">
          ← Return to the Polymath
        </Link>
        <p className="eyebrow">// The Polymath</p>
        <h1 className="section-heading">{title}</h1>
        {engineering ? (
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">View Projects</Link>
            <Link href="/skills" className="btn-secondary">View Skills</Link>
          </div>
        ) : (
          <p className="text-text-secondary">This retrospective is in the making.</p>
        )}
      </div>
    </main>
  );
}
