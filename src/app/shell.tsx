import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { en, type Copy } from "@/i18n/en";
import { pt } from "@/i18n/pt";
import { themeColors, themeScript } from "@/lib/theme";
import "./globals.scss";

// Overpass descends from Highway Gothic, the lettering on US road signs.
const overpass = Overpass({
  subsets: ["latin", "latin-ext"],
  variable: "--font-overpass",
  display: "swap",
});

/** What search engines and link previews are told, in the language of the page. */
export function metadataFor(copy: Copy): Metadata {
  const title = `${profile.name}, ${copy.role}`;
  return {
    metadataBase: new URL(profile.url),
    title,
    description: copy.description,
    manifest: "/manifest.json",
    alternates: {
      canonical: copy.path,
      languages: { [en.tag]: en.path, [pt.tag]: pt.path, "x-default": en.path },
    },
    openGraph: {
      type: "profile",
      url: copy.path,
      siteName: profile.name,
      locale: copy.tag.replace("-", "_"),
      title,
      description: copy.description,
      images: [
        {
          url: `/images/share-${copy.tag}.png`,
          width: 1200,
          height: 630,
          alt: copy.shareAlt,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

/** The document around each language's page. */
export function Shell({ copy, children }: { copy: Copy; children: ReactNode }) {
  return (
    // The script below may add a theme before React arrives.
    <html lang={copy.tag} className={overpass.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
