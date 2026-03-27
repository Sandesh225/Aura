import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import ThemeProvider from "@/components/providers/ThemeProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import ThemeToggle from "@/components/ui/ThemeToggle";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aura.dev";

export const metadata: Metadata = {
  title: "AURA | Digital Presence, Redefined",
  description:
    "AURA is a next-generation digital identity platform that redefines your online presence with cutting-edge technology.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "AURA | Digital Presence, Redefined",
    description:
      "A next-generation identity layer for the internet. Own your narrative. Amplify your signal.",
    siteName: "AURA",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURA | Digital Presence, Redefined",
    description:
      "A next-generation identity layer for the internet. Own your narrative. Amplify your signal.",
    creator: "@aaborntechnolgy",
  },
  other: {
    "theme-color": "#050505",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full">
        <ThemeProvider>
          <CustomCursor />
          <NoiseOverlay />
          <ThemeToggle />
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
