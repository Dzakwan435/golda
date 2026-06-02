import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const outfit = Outfit({
  subsets: ["latin"],
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Golda Coffee — Single Origin, Brewed with Soul",
  description:
    "Golda is a premium single-origin coffee brand from the highlands of Indonesia. Experience ritual coffee, slow-brewed and sun-dried with intention.",
  keywords: [
    "coffee",
    "single origin",
    "specialty coffee",
    "Golda",
    "Indonesia",
    "Toraja",
  ],
  openGraph: {
    title: "Golda Coffee",
    description:
      "Where every cup tells a story of origin, craft, and ritual.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} antialiased`}>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}