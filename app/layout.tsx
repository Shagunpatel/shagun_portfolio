import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shagun Patel | AI Engineer & Backend Developer",
  description:
    "Portfolio of Shagun Patel, an AI Engineer and Backend Developer building intelligent applications, RAG systems, and scalable backend platforms.",
  keywords: [
    "Shagun Patel",
    "AI Engineer",
    "Backend Developer",
    "FastAPI",
    "Python",
    "RAG",
    "LLM",
    "Next.js",
  ],
  authors: [{ name: "Shagun Patel" }],
  openGraph: {
    title: "Shagun Patel | AI Engineer & Backend Developer",
    description:
      "AI Engineer and Backend Developer focused on intelligent applications, RAG systems, and scalable backend platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}