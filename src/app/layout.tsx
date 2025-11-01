import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Camilo Casanova | Photography",
  description: "Interactive photography portfolio for Camilo Casanova."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-ink-900 text-white">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
