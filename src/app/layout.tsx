// src/app/layout.tsx
// Root layout — sets fonts, metadata, and global styles

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Praxis 5551 Mastery Lab",
  description:
    "Adaptive exam preparation for the Praxis 5551 Health Education certification — original ETS-style questions with intelligent progress tracking.",
  keywords: ["Praxis 5551", "health education", "CHES", "exam prep", "study"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
