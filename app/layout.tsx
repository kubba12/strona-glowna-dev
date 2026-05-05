import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Calantris | Strona, logo, hosting i SEO dla firm",
  description:
    "Calantris pomaga firmom wejść do internetu bez chaosu: projektujemy landing page, logo, hosting, publikację strony i podstawowe SEO w jednym spójnym projekcie.",
  keywords: [
    "Calantris",
    "landing page",
    "logo dla firmy",
    "hosting",
    "podstawowe SEO",
    "strona internetowa dla firmy",
    "web studio"
  ],
  authors: [{ name: "Calantris" }],
  creator: "Calantris",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Calantris | Kompletny start online dla firm",
    description:
      "Landing page, logo, hosting i podstawowe SEO dla firm, które chcą profesjonalnie pokazać się w internecie.",
    url: siteUrl,
    type: "website",
    locale: "pl_PL",
    siteName: "Calantris"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070d"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-HJEGQHS47R"
          strategy="afterInteractive"
        />
        <Script id="gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HJEGQHS47R');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
  
}
