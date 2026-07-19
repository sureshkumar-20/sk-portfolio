import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono-timecode",
  display: "swap",
  weight: ["400", "500"],
});

const SITE_URL = "https://senthilkumar.design";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "P. Senthil Kumar — Video Editor & AI Content Creator",
    template: "%s — P. Senthil Kumar",
  },
  description:
    "P. Senthil Kumar is a video editor and AI content creator crafting cinematic commercials, YouTube content, social campaigns and wedding films that engage, inspire and convert.",
  keywords: [
    "video editor",
    "AI content creator",
    "video editing portfolio",
    "cinematic video editing",
    "Senthil Kumar",
  ],
  authors: [{ name: "P. Senthil Kumar" }],
  creator: "P. Senthil Kumar",
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "P. Senthil Kumar — Video Editor & AI Content Creator",
    description:
      "Turning ideas into cinematic stories that engage, inspire & convert.",
    siteName: "P. Senthil Kumar",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "P. Senthil Kumar — Video Editor & AI Content Creator",
    description:
      "Turning ideas into cinematic stories that engage, inspire & convert.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#141310",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} ${plexMono.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
