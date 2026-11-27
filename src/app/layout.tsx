import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "INNE — Pet Atelier",
  description: "Luxury fashion for the discerning pet. Handcrafted accessories and apparel designed in Baku.",
  keywords: ["luxury pet fashion", "pet accessories", "designer pet wear", "INNE", "Baku"],
  openGraph: {
    title: "INNE — Pet Atelier",
    description: "Luxury fashion for the discerning pet.",
    url: "https://inne.pet",
    siteName: "INNE",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
