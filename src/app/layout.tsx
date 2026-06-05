import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { LenisProvider } from "@/components/shared/LenisProvider";
import ClientProviders from "@/components/shared/ClientProviders";
import ScrollToTop from "@/components/shared/ScrollToTop";
import PageTransition from "@/components/shared/PageTransition";

const geistSans = localFont({
  src: [
    {
      path: "../../public/Fonts/Geist/Geist-VariableFont_wght.woff2",
      style: "normal",
    },
    {
      path: "../../public/Fonts/Geist/Geist-Italic-VariableFont_wght.woff2",
      style: "italic",
    },
  ],
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jay Vasani — Product Designer",
  description: "Product Designer at GBJ Buzz. Designing impactful products that scale.",
  metadataBase: new URL("https://jayvasani.com"), // Update to actual domain
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jay Vasani — Product Designer",
    description: "Product Designer at GBJ Buzz. Designing impactful products that scale.",
    url: "/",
    siteName: "Jay Vasani Portfolio",
    images: [
      {
        url: "/images/og-image.jpg", // Make sure to add this image
        width: 1200,
        height: 630,
        alt: "Jay Vasani — Product Designer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Vasani — Product Designer",
    description: "Product Designer at GBJ Buzz. Designing impactful products that scale.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className="antialiased" suppressHydrationWarning>
      <body className={`${geistSans.variable} min-h-screen custom-cursor-active`} suppressHydrationWarning>
        <ScrollToTop />
        <ClientProviders>
          <LenisProvider>
            {children}
          </LenisProvider>
        </ClientProviders>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

