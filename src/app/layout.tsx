import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--f-archivo", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-plexmono", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-inter", display: "swap" });

const vars = [archivo, plexMono, inter].map(f => f.variable).join(" ");

export const metadata: Metadata = { title: "Halden — Measured to ±4 seconds a day", description: "Automatic, chronograph and dress watches regulated in five positions. Brushed steel, sapphire crystal, five-year warranty." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}><link rel="preload" as="image" href="/img/hero.webp" />{children}</body></html>;
}
