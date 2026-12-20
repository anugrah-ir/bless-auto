import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { siteConfig } from "@/data/site-config";
import { generateAutoRepairSchema } from "@/lib/schema";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Bless Auto | Bengkel Spesialis Kaki-Kaki Mobil Surakarta",
    template: "%s | Bless Auto Surakarta",
  },
  description: siteConfig.description,
  keywords: [
    "bengkel kaki-kaki mobil solo",
    "bengkel kaki-kaki surakarta",
    "servis racksteer solo",
    "bengkel suspensi mojosongo jebres",
    "ganti shockbreaker solo",
    "engine mounting surakarta",
    "bless auto surakarta",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "Bless Auto | Bengkel Spesialis Kaki-Kaki Mobil Surakarta",
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bless Auto — Bengkel Spesialis Kaki-Kaki Mobil Surakarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bless Auto | Bengkel Spesialis Kaki-Kaki Mobil Surakarta",
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const autoRepairSchema = generateAutoRepairSchema();

  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-surface-white font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(autoRepairSchema),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
