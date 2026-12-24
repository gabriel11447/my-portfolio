import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.scss";

// Overpass descends from Highway Gothic, the lettering on US road signs.
const overpass = Overpass({
  subsets: ["latin", "latin-ext"],
  variable: "--font-overpass",
  display: "swap",
});

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description: profile.description,
  manifest: "/manifest.json",
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#8fd4ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1647" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>{children}</body>
    </html>
  );
}
