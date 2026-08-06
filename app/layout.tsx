import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "SMG",
    "Technology Brand",
    "DevOps",
    "Infrastructure",
    "Automation",
    "Software Development",
    "Digital Products",
    "Saman Qasempour",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  creator: SITE_CONFIG.fullName,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Technology Brand`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={geist.variable} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: SITE_CONFIG.fullName,
              url: SITE_CONFIG.url,
              jobTitle: "Founder & Engineer",
              worksFor: {
                "@type": "Organization",
                name: SITE_CONFIG.name,
                url: SITE_CONFIG.url,
              },
              sameAs: [
                SITE_CONFIG.links.github,
                SITE_CONFIG.links.linkedin,
                SITE_CONFIG.links.instagram,
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_CONFIG.name,
              url: SITE_CONFIG.url,
              description: SITE_CONFIG.description,
              publisher: {
                "@type": "Organization",
                name: SITE_CONFIG.name,
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
