import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    alternates: { canonical: "/" },
    title: {
      default: "LevelLine Pros | Foundation Repair & Basement Waterproofing Directory",
      template: "%s | LevelLine Pros",
    },
    description:
      "Compare local foundation repair, piering, slab leveling, crawlspace encapsulation, and basement waterproofing contractors. Request a free inspection with no broker spam.",
    applicationName: "LevelLine Pros",
    authors: [{ name: "LevelLine Pros" }],
    creator: "LevelLine Pros",
    publisher: "LevelLine Pros",
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${sourceSerif.variable} h-full antialiased`}>
      <head>
        <meta property="og:title" content="LevelLine Pros" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
