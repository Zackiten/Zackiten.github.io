import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hiigsi ICT — Websites, Systems & Apps for Modern Businesses",
  description:
    "Hiigsi ICT is a premier software engineering agency building institutional-grade websites, custom cloud systems, mobile apps, and AI workflows for high-growth businesses.",
  keywords: [
    "Hiigsi ICT",
    "software development",
    "custom systems",
    "web development",
    "mobile apps",
    "AI integration",
    "Mogadishu",
    "Somalia",
    "fintech",
    "cloud agency",
  ],
  authors: [{ name: "Hiigsi ICT" }],
  openGraph: {
    title: "Hiigsi ICT — We Build. You Grow.",
    description:
      "Enterprise websites, custom management systems, mobile apps, and AI automation built with uncompromising quality.",
    url: "https://zackten.me/site",
    siteName: "Hiigsi ICT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiigsi ICT — We Build. You Grow.",
    description:
      "Enterprise websites, custom management systems, mobile apps, and AI automation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0a0b0d] font-sans antialiased selection:bg-[#0052ff] selection:text-white">
        {children}
      </body>
    </html>
  );
}
