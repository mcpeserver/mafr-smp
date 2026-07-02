import React from "react";
import { siteConfig } from "../src/config/site";
import "../src/index.css";

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.metadata.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body className="bg-black text-gray-100 min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
