import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";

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
  title: {
    default: "Robby - Full-stack Developer",
    template: "%s | Robby",
  },
  description:
    "Portfolio full-stack developer dengan CMS untuk tulisan, pengalaman kerja, project, dan pesan kontak.",
  keywords: ["portfolio", "developer", "nextjs", "prisma", "cms"],
  authors: [{ name: "Robby" }],
  creator: "Robby",
  openGraph: {
    title: "Robby - Full-stack Developer",
    description:
      "Portfolio profesional dengan CMS, Prisma, dan pengalaman frontend yang halus.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
