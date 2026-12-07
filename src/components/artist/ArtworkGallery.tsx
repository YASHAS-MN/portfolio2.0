"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { artworks, type Artwork, type ArtMedium } from "@/data/artwork";

const mediums: ArtMedium[] = ["Pen", "Pencil", "Colour pastel", "Mixed media"];

export default function ArtworkGallery() {
  const [filter, setFilter] = useState<ArtMedium | "All">("All");
  const [selected, setSelected] = useState<Artwork | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = filter === "All" ? artworks : artworks.filter((art) => art.medium === filter);

  function open(art: Artwork) {
    setSelected(art);
    dialog.current?.showModal();
  }

  return (
    <section id="artwork" className="relative section-padding scroll-mt-24" aria-labelledby="artwork-heading">
      <div className="site-container">
        <p className="eyebrow">// 01 — Retrospective</p>
        <h2 id="artwork-heading" className="section-heading">The Sketchbook</h2>
        {artworks.length === 0 ? (
          <div className="border-y border-[#241633] py-12">
            <p className="text-xs font-mono uppercase tracking-widest text-[#c4b5fd]">Archive in progress</p>
            <p className="mt-3 max-w-xl text-[#8f83a3]">My drawings are being collected and digitised. Pen sketches, pencil drawings and colour pastel work will find their home here.</p>
          </div>
        ) : (
          <>
            <div className="mb-8 flex flex-wrap gap-3" role="group" aria-label="Filter artwork by medium">
              {(["All", ...mediums] as const).filter((item) => item === "All" || artworks.some((art) => art.medium === item)).map((item) => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-md border px-4 py-2 text-sm transition-colors ${filter === item ? "border-violet-400 text-[#ede9f5]" : "border-[#241633] text-[#8f83a3]"}`}>{item}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((art) => (
                <button key={art.id} type="button" className="group block min-w-0 text-left focus-visible:outline-2 focus-visible:outline-violet-400" onClick={() => open(art)}>
                  <div className="flex aspect-[4/5] items-center justify-center border border-[#241633] bg-[#08060d] p-3">
                    <Image src={art.src} alt={art.alt} width={art.width} height={art.height} sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-contain" />
                  </div>
                  <span className="mt-3 block text-[#ede9f5]">{art.title}</span>
                  <span className="block text-xs text-[#8f83a3]">{art.medium}{art.year ? ` · ${art.year}` : ""}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <dialog ref={dialog} onClose={() => setSelected(null)} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,1000px)] overflow-y-auto border border-[#241633] bg-[#08060d] p-4 text-[#ede9f5] backdrop:bg-black/80" aria-label={selected?.title ?? "Artwork detail"}>
        {selected && (
          <div>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close artwork" className="mb-3 ml-auto flex p-2"><X size={20} aria-hidden="true" /></button>
            <Image src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} sizes="94vw" className="mx-auto max-h-[72dvh] w-full object-contain" />
            <h3 className="mt-4 text-xl">{selected.title}</h3>
            <p className="text-sm text-[#8f83a3]">{selected.medium}{selected.year ? ` · ${selected.year}` : ""}</p>
            {selected.notes && <p className="mt-3 text-[#8f83a3]">{selected.notes}</p>}
          </div>
        )}
      </dialog>
    </section>
  );
}
