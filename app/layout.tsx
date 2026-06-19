import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Rishabh Ramachandran — AI Developer",
  description:
    "AI-focused developer with expertise in Python, FastAPI, and LLM-based applications. Building intelligent systems that solve real-world problems.",
  keywords: ["AI developer", "LLM", "FastAPI", "React", "Python", "NLP", "portfolio"],
  openGraph: {
    title: "Rishabh Ramachandran — AI Developer",
    description: "AI-focused developer building intelligent systems with Claude, OpenAI, FastAPI, and React.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08080f] text-white">
        {children}
      </body>
    </html>
  );
}
