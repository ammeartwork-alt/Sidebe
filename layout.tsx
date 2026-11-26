import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Instrument_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getCurrentUser, isOwner } from "@/lib/auth";
import { ensureSeed } from "@/lib/seed";
import Nav from "@/components/Nav";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const grotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sideb.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SIDEB — the songs you love, in public",
  description:
    "SIDEB is a public listening room. Add the tracks that shaped you, read why other people love theirs, and follow the ears you trust. Email sign-in, phone or desktop.",
  applicationName: "SIDEB",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icons/icon.png", type: "image/png" }],
    apple: [{ url: "/icons/icon.png" }],
  },
  appleWebApp: {
    capable: true,
    title: "SIDEB",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SIDEB",
    title: "SIDEB — the songs you love, in public",
    description:
      "A public listening room. Post the track that made you and the reason behind it.",
    images: [
      {
        url: "/images/hero-records.jpg",
        width: 1200,
        height: 630,
        alt: "Records, cassettes and zines spread across a desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SIDEB — the songs you love, in public",
    description: "A public listening room for song lovers.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2ece1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  await ensureSeed();
  const user = await getCurrentUser();

  return (
    <html lang="en" className={`${anton.variable} ${instrument.variable} ${grotesk.variable}`}>
      <body className="min-h-dvh antialiased">
        <Nav
          user={
            user
              ? {
                  name: user.name,
                  handle: user.handle,
                  owner: isOwner(user),
                }
              : null
          }
        />
        <main className="pb-[76px] md:pb-0 md:pl-[46px]">{children}</main>
      </body>
    </html>
  );
}
