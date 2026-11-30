import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = "Luckiest Fishing — Pesca Deportiva en Manzanillo";
const description =
  "Charters de pesca deportiva, snorkel y avistamiento de ballenas a bordo del Luckiest II, en Manzanillo, Colima.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Luckiest Fishing",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/images/gallery/14-boat-luckiest-ii.jpg",
        width: 600,
        height: 432,
        alt: "El Luckiest II atracado en el puerto de Manzanillo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/gallery/14-boat-luckiest-ii.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-sand text-navy-deep">
        {children}
      </body>
    </html>
  );
}
