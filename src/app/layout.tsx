import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://sirma.io"),
  title: {
    default: "Sirma | Digital Transformation for Real Estate Developers",
    template: "%s | Sirma",
  },
  description:
    "Sirma helps real estate developer companies digitize their operations — from property management and sales pipelines to customer portals and data analytics.",
  keywords: [
    "digital transformation",
    "real estate technology",
    "proptech",
    "real estate software",
    "property management digitization",
    "real estate CRM",
    "real estate developer solutions",
  ],
  authors: [{ name: "Sirma", url: "https://sirma.io" }],
  creator: "Sirma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sirma.io",
    siteName: "Sirma",
    title: "Sirma | Digital Transformation for Real Estate Developers",
    description:
      "Sirma helps real estate developer companies digitize their operations — from property management and sales pipelines to customer portals and data analytics.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sirma — Digital Transformation for Real Estate Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sirma | Digital Transformation for Real Estate Developers",
    description:
      "Sirma helps real estate developer companies digitize their operations.",
    images: ["/og-image.png"],
    creator: "@sirma_io",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://sirma.io",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-gray-900 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
