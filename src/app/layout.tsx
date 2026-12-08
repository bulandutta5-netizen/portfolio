import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistDisplay = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const interBody = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bikranta Dutta — Content Repurposing Specialist",
  description:
    "Portfolio of Bikranta Dutta, a Content Repurposing Specialist based in Kolkata, India. Transforming long-form videos, podcasts, and ideas into platform-ready LinkedIn posts, Instagram carousels, and vertical short-form videos.",
  keywords: [
    "Bikranta Dutta",
    "Content Repurposing Specialist",
    "Short-Form Video Editing",
    "Instagram Carousel Design",
    "LinkedIn Content Strategy",
    "Podcast Clipping",
    "Kolkata India",
  ],
  authors: [{ name: "Bikranta Dutta", url: "mailto:bulandutta5@gmail.com" }],
  openGraph: {
    title: "Bikranta Dutta — Content Repurposing Specialist",
    description:
      "One piece of content. Multiple possibilities. Turning long-form insights into platform-native social media posts, carousels, and vertical short-form edits.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistDisplay.variable} ${interBody.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080808] text-white antialiased selection:bg-[#356BFF]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
