import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/components/ThemeRegistry";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import Navbar from "@/components/Navbar";
import { pageMetadata, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: "İspik | Mechatronics Engineering Student & Software Developer",
    description:
      "I'm İspik, a mechatronics engineering student with a deep passion for building backend software and system architectures. Explore my portfolio, open-source projects, and technical blog.",
    path: "/",
  }),
  metadataBase: new URL(siteUrl),
  keywords: [
    "İspik",
    "Portfolio",
    "Software Developer",
    "Backend Developer",
    "Mechatronics Engineering",
    "Open Source",
    "Discordx",
    "Stoatx",
    "TypeScript",
    "TypeScript Developer",
  ],
  authors: [{ name: "İspik", url: siteUrl }],
  creator: "İspik",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <InitColorSchemeScript attribute="class" />
        <ThemeRegistry>
          <Navbar />
          <main className="min-h-screen p-4 md:p-8 pt-24">
            {children}
          </main>
        </ThemeRegistry>
      </body>
    </html>
  );
}
