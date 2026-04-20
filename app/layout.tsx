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
  title: "Augus PRO – Biurų ir kabinetų nuoma Vilniaus centre",
  description:
    "MB Augus projektai – modernūs, pilnai įrengti biurai ir kabinetai nuomai Vilniaus centre. Lankstus nuomos laikotarpis, fiksuoti mokėjimai. Paskambinkite: +370 686 23 888.",
  keywords: [
    "biurų nuoma Vilnius",
    "kabinetų nuoma Vilniaus centras",
    "darbo erdvė Vilnius",
    "biuro nuoma centre",
    "komercinės patalpos Vilnius",
    "Augus PRO",
    "MB Augus projektai",
  ],
  authors: [{ name: "MB Augus projektai" }],
  creator: "MB Augus projektai",
  openGraph: {
    type: "website",
    locale: "lt_LT",
    url: "https://augus.pro",
    siteName: "Augus PRO",
    title: "Augus PRO – Biurų ir kabinetų nuoma Vilniaus centre",
    description:
      "Modernūs, pilnai įrengti biurai ir kabinetai nuomai Vilniaus centre. Lankstus nuomos laikotarpis, fiksuoti mokėjimai.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Augus PRO – Biurų nuoma Vilniuje",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Augus PRO – Biurų ir kabinetų nuoma Vilniaus centre",
    description:
      "Modernūs biurai ir kabinetai nuomai Vilniaus centre. Skambinkite: +370 686 23 888",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "https://augus.pro",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lt" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <head>
        <meta name="theme-color" content="#0c0a09" />
      </head>
      <body className="antialiased bg-white text-stone-900">{children}</body>
    </html>
  );
}
