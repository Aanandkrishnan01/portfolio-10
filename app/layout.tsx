import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Aanand Krishnan — Digital Architect & Full Stack Developer",
  description: "Crafting high-end digital ecosystems with React, Next.js, and FastAPI. Discover the portfolio of Aanand Krishnan, a Computer Science undergraduate focused on architectural precision and aesthetic elegance.",
  keywords: ["Full Stack Developer", "Aanand Krishnan", "Portfolio", "3D Web Design", "Next.js Developer", "Architectural UI"],
  authors: [{ name: "Aanand Krishnan" }],
  openGraph: {
    title: "Aanand Krishnan — Digital Architect",
    description: "Architecting scalable solutions with modern tech stacks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
