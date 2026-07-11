import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const fontDisplay = localFont({
  src: "./fonts/PPMori-SemiBold.woff2",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "ybcode - Digital Engineering Studio",
  description:
    "ybcode is a software studio that designs, builds, and operates product engineering, infrastructure, and applied AI systems.",
  icons: {
    icon: [
      { url: "/favicon_io/favicon.ico", sizes: "any" },
      { url: "/favicon_io/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon_io/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
  },
  manifest: "/favicon_io/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontBody.variable} ${fontDisplay.variable}`}>
      <body className="bg-paper text-ink font-body">
        <div className="grain-far" aria-hidden="true" />
        <ScrollProgress />
        <CustomCursor />
        {children}
        <BackToTop />
        <div className="page-vignette" aria-hidden="true" />
      </body>
    </html>
  );
}