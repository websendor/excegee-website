import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Execgee Estate Company Limited",
//   description: "Premier real estate development and construction services",
//   openGraph: {
//     title: "Execgee Estate Company Limited",
//     description: "Premier real estate development and construction services",
//     images: "/assets/logos/open-graph.png",
//   },
// };

export const metadata: Metadata = {
  metadataBase: new URL("https://excegee-website.vercel.app"),

  title: "Excegee Estate Company Limited",
  description: "Premier real estate development and construction services",

  openGraph: {
    title: "Excegee Estate Company Limited",
    description: "Premier real estate development and construction services",
    url: "https://excegee-website.vercel.app",
    siteName: "EXCEGEE",
    images: [
      {
        url: "/og-image.gif",
        width: 1200,
        height: 630,
        alt: "Website Preview",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Excegee Estate Company Limited",
    description: "Premier real estate development and construction services",
    images: ["/og-image.gif"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
