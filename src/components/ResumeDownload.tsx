"use client";

import { useId, useRef, useState } from "react";
import { Download, X } from "lucide-react";

type Props = {
  className: string;
  id?: string;
  iconSize?: number;
};

const optionClass = "flex w-full items-center gap-3 rounded-lg border border-[#8b5cf6]/25 px-4 py-3 text-left text-[#ede9f5] hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]";

export default function ResumeDownload({ className, id, iconSize = 16 }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  function open() {
    setError("");
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  async function downloadCyberResume(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (checking) return;
    setChecking(true);
    setError("");
    try {
      const response = await fetch("/MN_Resume_CY.pdf", { method: "HEAD", cache: "no-store" });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
        setError("The cybersecurity resume is not available yet. Please try again later.");
        return;
      }
      const link = document.createElement("a");
      link.href = "/MN_Resume_CY.pdf";
      link.download = "MN_Resume_CY.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      close();
    } catch {
      setError("Unable to download the cybersecurity resume. Please try again.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <>
      <button type="button" id={id} className={className} onClick={open} aria-haspopup="dialog" aria-label="Choose resume to download">
        <Download size={iconSize} aria-hidden="true" />
        Resume
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={headingId}
        className="card fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm border border-[#8b5cf6]/30 bg-[#0b0710] p-6 text-[#ede9f5] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="flex items-center gap-3 border-b border-[#8b5cf6]/15 pb-4 mb-4">
          <h2 id={headingId} className="font-mono text-sm uppercase tracking-wider">Download Resume</h2>
          <button type="button" onClick={close} className="ml-auto p-1 rounded text-[#8f83a3] hover:text-[#ede9f5] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]" aria-label="Close resume options">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-3">
          <a href="/resume.pdf" download="YashasMN_Resume.pdf" onClick={close} className={optionClass}>
            <Download size={16} aria-hidden="true" className="text-[#8b5cf6]" />
            Generic Resume
          </a>
          <a href="/MN_Resume_CY.pdf" download="MN_Resume_CY.pdf" onClick={downloadCyberResume} className={optionClass} aria-disabled={checking}>
            <Download size={16} aria-hidden="true" className="text-[#8b5cf6]" />
            {checking ? "Checking resume..." : "Cybersecurity-Oriented Resume"}
          </a>
          {error && <p role="status" className="text-sm text-[#8f83a3]">{error}</p>}
        </div>
      </dialog>
    </>
  );
}
