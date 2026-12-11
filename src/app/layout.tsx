import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { profile } from "@/content/portfolio";
import "./globals.css";

// Placeholder typeface until the UI/UX spec picks the final fonts.
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

const title = `${profile.shortName} | ${profile.title}`;
const description =
  "Frontend Engineer with 3+ years building Angular and React applications in TypeScript .";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { type: "website", title, description, locale: "en_US" },
  twitter: { card: "summary", title, description },
  // TODO(Phase 4): set metadataBase to the deployed URL and add an OG image.
};

export const viewport: Viewport = {
  themeColor: "#0d0a1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="min-h-dvh bg-background text-foreground font-sans">{children}</body>
    </html>
  );
}
