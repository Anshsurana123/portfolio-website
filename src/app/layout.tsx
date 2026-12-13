import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ansh Surana — Systems Engineer, AI & Security Builder",
  description:
    "Grade 11 systems engineer building no_std Rust/WASM compressors, HNSW vector databases, zero-trust Go AI gateways, TigerGraph Web3 firewalls, and edge voice AI.",
  keywords: [
    "Ansh Surana",
    "Systems Engineer",
    "Rust",
    "WebAssembly",
    "Go",
    "Python",
    "Vector Database",
    "HNSW",
    "Kolmogorov Compression",
    "AI Security Gateway",
    "VeinPay",
    "Voice Indic RAG",
  ],
  authors: [{ name: "Ansh Surana", url: "https://github.com/Anshsurana123" }],
  openGraph: {
    title: "Ansh Surana — Systems Engineer, AI & Security Builder",
    description:
      "81.7 KiB no_std WASM compressors, sub-millisecond Rust HNSW search, zero-trust Go AI gateways, and production systems built from first principles.",
    url: "https://portfolio-website-rho-five-80.vercel.app",
    siteName: "Ansh Surana",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
