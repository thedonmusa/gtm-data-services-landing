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
  title: "DataFlow GTM | Turn Raw Data Into Revenue-Ready Pipelines",
  description:
    "We help B2B teams collect, enrich, and activate their data — so every lead that hits your CRM is scored, verified, and ready to convert.",
  openGraph: {
    title: "DataFlow GTM | Turn Raw Data Into Revenue-Ready Pipelines",
    description:
      "We help B2B teams collect, enrich, and activate their data — so every lead that hits your CRM is scored, verified, and ready to convert.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DataFlow GTM | Turn Raw Data Into Revenue-Ready Pipelines",
    description:
      "We help B2B teams collect, enrich, and activate their data — so every lead that hits your CRM is scored, verified, and ready to convert.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
