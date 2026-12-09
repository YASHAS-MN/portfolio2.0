"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import ResumeDownload from "./ResumeDownload";

const disciplines = [
  { label: "Engineering", href: "/engineering", description: "Systems, projects & skills" },
  { label: "Artist", href: "/artist", description: "Drawings & sketches" },
  { label: "Music", href: "/music", description: "The flute & musical journey" },
  { label: "Cinema", href: "/cinema", description: "Films & theatre" },
  { label: "Editing", href: "/editing", description: "The cutting room" },
  { label: "Gaming", href: "/gaming", description: "Personal milestones" },
] as const;
const general = [{label:"Home",href:"/"},{label:"About",href:"/about"},{label:"Contact",href:"/contact"}] as const;
const focus = "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]";
const navLink = "flex min-h-11 items-center px-2 font-[family-name:var(--font-space-grotesk)] text-[14px] font-medium tracking-normal transition-colors " + focus;
const resumeClass = "flex min-h-11 items-center gap-2 px-3 py-2 rounded-lg border border-[#8b5cf6]/60 text-[#c4b5fd] font-mono text-xs uppercase tracking-wider hover:bg-[#8b5cf6]/10 " + focus;

function Navigation({ pathname }: { pathname: string }) {
  const [scrolled,setScrolled] = useState(false);
  const [menu,setMenu] = useState<"disciplines"|"mobile"|null>(null);
  const root = useRef<HTMLElement>(null);
  const disciplineTrigger = useRef<HTMLButtonElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const engineering = ["/engineering","/projects","/skills"].includes(pathname);
  const current = disciplines.find(d => d.href === pathname || (d.href === "/engineering" && engineering));
  const activeClass = (active:boolean) => active ? "text-[#e9d5ff]" : "text-[#b3a6cb] hover:text-[#e9d5ff]";
  const close = () => setMenu(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    return () => window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e:KeyboardEvent) => {
      if(e.key !== "Escape") return;
      e.preventDefault();
      (menu === "mobile" ? mobileTrigger : disciplineTrigger).current?.focus();
      setMenu(null);
    };
    const onOutside = (e:PointerEvent) => { if(!root.current?.contains(e.target as Node))setMenu(null); };
    const media = window.matchMedia("(min-width: 768px)");
    const onResize = () => setMenu(null);
    document.addEventListener("keydown",onKey);
    document.addEventListener("pointerdown",onOutside);
    media.addEventListener("change",onResize);
    return () => {document.removeEventListener("keydown",onKey);document.removeEventListener("pointerdown",onOutside);media.removeEventListener("change",onResize);};
  },[menu]);
  function generalLink(item:typeof general[number],mobile=false){
    return <Link key={item.href} href={item.href} onClick={close} aria-current={pathname===item.href?"page":undefined} className={navLink+" "+activeClass(pathname===item.href)+(mobile?" w-full border-b border-[#241633]":"")}>{item.label}</Link>;
  }
  function disciplineLinks(){
    return <ul className="grid grid-cols-2 gap-1">{disciplines.map((d,i)=><li key={d.href} className="min-w-0"><Link href={d.href} onClick={close} aria-current={pathname===d.href?"page":undefined} className={"group flex min-h-[64px] flex-col justify-center gap-1 rounded border border-transparent p-3 hover:bg-[#150d22] "+focus+(current?.href===d.href?" !border-[#8b5cf6]/50 bg-[#150d22]":"")}><span className="flex items-baseline gap-2 text-sm text-[#ede9f5]"><span className="font-mono text-[10px] text-[#a78bfa]">{String(i+1).padStart(2,"0")}</span>{d.label}</span><span className="text-[11px] leading-snug text-[#b3a6cb]">{d.description}</span></Link></li>)}</ul>;
  }
  return <nav ref={root} aria-label="Main navigation" className={"fixed top-0 left-0 right-0 z-[60] transition-colors duration-300 "+(scrolled||menu?"bg-[#050308]/95 border-b border-[#241633] backdrop-blur-md":"bg-transparent")}>
    <div className="site-container">
      <div className="flex min-h-[76px] items-center justify-between gap-4">
        <Link href="/" onClick={close} aria-label="Yashas M N — home" className={"font-mono text-lg font-semibold tracking-tight text-[#a78bfa] "+focus}>YMN<span className="text-[#b3a6cb]">.</span></Link>
        <div className="hidden items-center gap-4 md:flex lg:gap-7">
          {generalLink(general[0])}
          <div className="relative">
            <button ref={disciplineTrigger} type="button" aria-expanded={menu==="disciplines"} aria-controls="discipline-navigation" onClick={()=>setMenu(m=>m==="disciplines"?null:"disciplines")} className={navLink+" gap-2 "+activeClass(Boolean(current)||menu==="disciplines")}>Disciplines{current&&<span className="hidden text-[10px] text-[#a78bfa] xl:inline">/ {current.label}</span>}<ChevronDown size={15} aria-hidden="true" className={menu==="disciplines"?"rotate-180":""}/></button>
            {menu==="disciplines"&&<div id="discipline-navigation" className="absolute left-1/2 top-full mt-2 w-[390px] max-w-[90vw] -translate-x-1/2 rounded-lg border border-[#39264f] bg-[#08050d] p-3 shadow-2xl"><p className="px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-widest text-[#a78bfa]">Explore the polymath</p>{disciplineLinks()}{engineering&&<div className="mt-3 flex gap-3 border-t border-[#241633] px-3 pt-2"><Link href="/projects" onClick={close} aria-current={pathname==="/projects"?"page":undefined} className={navLink+" "+activeClass(pathname==="/projects")}>Projects</Link><Link href="/skills" onClick={close} aria-current={pathname==="/skills"?"page":undefined} className={navLink+" "+activeClass(pathname==="/skills")}>Skills</Link></div>}</div>}
          </div>
          {generalLink(general[1])}{generalLink(general[2])}
        </div>
        <div className="hidden md:flex min-w-0 items-center gap-3">
          {engineering?<ResumeDownload className={resumeClass} iconSize={13}/>:current?<span className="hidden lg:block font-mono text-[10px] uppercase tracking-wider text-[#a78bfa]">{current.label}</span>:<span className="hidden lg:block font-mono text-[10px] uppercase tracking-wider text-[#b3a6cb]">Personal portfolio</span>}
        </div>
        <button ref={mobileTrigger} type="button" className={"md:hidden flex min-h-11 min-w-11 items-center justify-center gap-2 text-[#ede9f5] "+focus} aria-expanded={menu==="mobile"} aria-controls="mobile-navigation" aria-label={menu==="mobile"?"Close navigation":"Open navigation"} onClick={()=>setMenu(m=>m==="mobile"?null:"mobile")}>{current&&<span className="font-mono text-[10px] uppercase text-[#a78bfa]">{current.label}</span>}{menu==="mobile"?<X size={22} aria-hidden="true"/>:<Menu size={22} aria-hidden="true"/>}</button>
      </div>
      {menu==="mobile"&&<div id="mobile-navigation" className="md:hidden max-h-[calc(100dvh-76px)] overflow-y-auto pb-5"><div className="border-t border-[#241633]">{generalLink(general[0],true)}</div><p className="px-2 pb-2 pt-4 font-mono text-[10px] uppercase tracking-widest text-[#a78bfa]">Explore disciplines</p>{disciplineLinks()}{engineering&&<div className="flex flex-wrap gap-3 border-t border-[#241633] mt-2 pt-2"><Link href="/projects" onClick={close} aria-current={pathname==="/projects"?"page":undefined} className={navLink+" "+activeClass(pathname==="/projects")}>Projects</Link><Link href="/skills" onClick={close} aria-current={pathname==="/skills"?"page":undefined} className={navLink+" "+activeClass(pathname==="/skills")}>Skills</Link></div>}<div className="mt-2 border-t border-[#241633]">{generalLink(general[1],true)}{generalLink(general[2],true)}</div>{engineering&&<div className="mt-4"><ResumeDownload className={resumeClass+" w-full justify-center"} iconSize={13}/></div>}</div>}
    </div>
  </nav>;
}
export default function Nav(){const pathname=usePathname();return <Navigation key={pathname} pathname={pathname}/>;}
