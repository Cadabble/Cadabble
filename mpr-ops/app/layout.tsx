import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "MPR Operations OS",
  description: "Manning Park Resort — Unified Operational Intelligence System V2.0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${poppins.variable}`}>
      <body className="flex h-full min-h-screen font-[var(--font-poppins)]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-[#1B1B2F]">{children}</main>
      </body>
    </html>
  );
}
