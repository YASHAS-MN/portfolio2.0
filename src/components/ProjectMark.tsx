import type { ReactNode } from "react";

/** Small, bespoke line marks for the seven engineering projects.
 *  All inherit the surrounding text color to stay within the existing visual system.
 */
const marks: Record<string, ReactNode> = {
  mnemosyne: <>
    <path d="M4 20V5l8 8 8-8v15M4 12h3m10 0h3M9 17h6"/>
    <circle cx="4" cy="5" r="1" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="5" r="1" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none"/>
  </>,
  nebulaverse: <>
    <path d="M12 3v18M3 12h18" opacity=".55"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-35 12 12)"/>
    <path d="m12 6 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill="currentColor" stroke="none"/>
    <circle cx="20" cy="5" r="1.15" fill="currentColor" stroke="none"/>
  </>,
  snapfix: <>
    <path d="M4 9V5h5M15 5h5v4M20 15v4h-5M9 19H4v-4"/>
    <path d="M12 7a4 4 0 0 0-4 4c0 3 4 6 4 6s4-3 4-6a4 4 0 0 0-4-4Z"/>
    <path d="m10.5 11.2 1 1 2-2"/>
  </>,
  privwatch: <>
    <path d="M12 3 20 6v6c0 4.5-4 7.5-8 9-4-1.5-8-4.5-8-9V6Z"/>
    <path d="M7 11.5s2-3 5-3 5 3 5 3-2 3-5 3-5-3-5-3Z"/>
    <circle cx="12" cy="11.5" r="1.2" fill="currentColor" stroke="none"/>
    <path d="m6 18 12-13"/>
  </>,
  strix: <>
    <path d="m3.5 5 5 3 3.5-2 3.5 2 5-3-1.7 9-6.8 6-6.8-6Z"/>
    <path d="m6.5 10 5.5 2 5.5-2M12 12l-1.5 3h3Z"/>
    <path d="m7.5 12 2 1m7-1-2 1"/>
  </>,
  "golden-hour": <>
    <path d="M3 15h18M5 12a7 7 0 0 1 14 0M12 2v2M4 5l2 2m14-2-2 2"/>
    <path d="m3 19 4-2 4 2 4-2 6 2"/>
    <path d="M12 7v4l2 1"/>
  </>,
  orangefox: <>
    <path d="M3 4 9 7h6l6-3-1.5 10L12 21l-7.5-7Z"/>
    <path d="m3 4 6 8 3 9 3-9 6-8M7.5 13l2.5 1m6.5-1-2.5 1"/>
  </>,
};

export default function ProjectMark({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`h-7 w-7 shrink-0 ${className}`}>
      {marks[id] ?? <path d="M5 5h14v14H5Z"/>}
    </svg>
  );
}
