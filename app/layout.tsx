import type { Metadata, Viewport } from "next";
import { product } from "@/lib/product";
import "./globals.css";

export const metadata: Metadata = {
  title: `${product.name} | ${product.brand}`,
  description: product.tagline,
  openGraph: {
    title: `${product.name} | ${product.brand}`,
    description: product.tagline,
    images: product.images.slice(0, 1).map((i) => i.src),
  },
};

export const viewport: Viewport = {
  themeColor: "#f4eff0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..600&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
