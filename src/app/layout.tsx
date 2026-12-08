import type { Metadata } from "next";
import { Caveat, Patrick_Hand, JetBrains_Mono } from "next/font/google";
import { portfolioContent } from "@/data/content";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-patrick-hand",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioContent.seo.siteUrl),
  title: portfolioContent.seo.title,
  description: portfolioContent.seo.description,
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: portfolioContent.seo.title,
    description: portfolioContent.seo.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioContent.seo.title,
    description: portfolioContent.seo.description,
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
      className={`${caveat.variable} ${patrickHand.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full antialiased selection:bg-[#f4d35e]/70 selection:text-[#24211d]">
        {children}
      </body>
    </html>
  );
}
