import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-inter", display: "swap" });

const vars = [space, inter].map(f => f.variable).join(" ");

export const metadata: Metadata = { title: "Ten Stores — E-commerce Portfolio", description: "Ten original full e-commerce stores across jewellery, fashion, beauty, home and more." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
