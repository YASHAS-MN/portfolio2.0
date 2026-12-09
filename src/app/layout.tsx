import type { Metadata } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Effects from "@/components/Effects";
import Preloader from "@/components/Preloader";
import "./globals.css";

// Same three typefaces as before, self-hosted (SIL OFL, licences in ./fonts) so the
// build never depends on reaching Google. Variable files cover every weight used.
const oxanium = localFont({
  src: "./fonts/oxanium-latin-wght-normal.woff2",
  variable: "--font-oxanium",
  weight: "200 800",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yashas-mn.vercel.app"),
  title: "Yashas M N — Software Engineer | Security & AI Systems",
  description:
    "Personal portfolio of Yashas M N — building systems that reason under uncertainty and defend under attack. Full-stack engineer specializing in behavioral security, applied ML, and distributed systems.",
  keywords: ["Yashas M N", "software engineer", "cybersecurity", "machine learning", "full stack", "portfolio", "RVCE"],
  authors: [{ name: "Yashas M N" }],
  creator: "Yashas M N",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yashas-mn.vercel.app",
    siteName: "Yashas M N Portfolio",
    title: "Yashas M N — Software Engineer | Security & AI Systems",
    description: "Building systems that reason under uncertainty and defend under attack. Behavioral security, applied ML, distributed systems.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Yashas M N — Software Engineer Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yashas M N — Software Engineer | Security & AI Systems",
    description: "Building systems that reason under uncertainty and defend under attack.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${oxanium.variable} ${jetBrainsMono.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script dangerouslySetInnerHTML={{ __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')" }} />
      </head>
      <body className="antialiased">
        <Preloader />
        <Effects />
        <Nav />
        {children}
      </body>
    </html>
  );
}
