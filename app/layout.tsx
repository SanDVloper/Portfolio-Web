import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/navbar"; // Pastikan path ini benar

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Santa Portfolio",
  description: "Web Portfolio Cyber Theme",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-cyber-black text-slate-100 overflow-x-hidden`}>
        {/* Navbar dipasang di sini */}
        <Navbar />
        
        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}