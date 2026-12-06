"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ResumeDownload from "./ResumeDownload";

const navItems = [
  { label: "~/home",     href: "/"         },
  { label: "~/projects", href: "/projects" },
  { label: "~/skills",   href: "/skills"   },
  { label: "~/about",    href: "/about"    },
  { label: "~/contact",  href: "/contact"  },
];

const resumeClass =
  "flex items-center gap-2 px-4 py-2 rounded-lg border border-[#8b5cf6]/60 text-[#8b5cf6] font-mono text-xs uppercase tracking-wider hover:bg-[#8b5cf6]/10 hover:border-[#8b5cf6] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]";

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        scrolled || open
          ? "bg-[#050308]/90 border-b border-[#241633] backdrop-blur-md"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="site-container">
        <div className="flex items-center justify-between py-5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-mono font-semibold text-[#8b5cf6] tracking-tight hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded"
            aria-label="Go to home"
          >
            YMN<span className="text-[#8f83a3]">.dev</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8" role="list">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`font-mono text-[12px] uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded px-1 ${
                      active
                        ? "text-[#8b5cf6] [text-shadow:0_0_14px_rgba(139,92,246,0.8)]"
                        : "text-[#8f83a3] hover:text-[#8b5cf6]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:block">
            <ResumeDownload className={resumeClass} iconSize={13} />
          </div>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 rounded text-[#ede9f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="md:hidden pb-6">
            <ul className="flex flex-col border-t border-[#241633]" role="list">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="border-b border-[#241633]">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block py-4 font-mono text-sm uppercase tracking-[0.12em] ${active ? "text-[#8b5cf6]" : "text-[#ede9f5]"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5">
              <ResumeDownload className={`${resumeClass} justify-center w-full`} iconSize={13} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
