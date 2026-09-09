import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Vazirmatn } from "next/font/google";
import { SITE_CONFIG } from "@/lib/constants";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SMG | Reliable Systems & Digital Products",
    template: "%s | SMG",
  },
  description:
    "SMG builds reliable infrastructure, automation systems, and AI-powered digital products.",
  keywords: [
    "Saman Qasempour",
    "SMG",
    "DevOps Engineer",
    "AI Developer",
    "Full Stack Developer",
    "Linux",
    "Docker",
    "Kubernetes",
    "Infrastructure",
    "Automation",
    "Python",
    "TypeScript",
    "Cloud",
    "AWS",
    "Terraform",
    "Open Source",
    "Backend Developer",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  creator: SITE_CONFIG.fullName,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: "SMG | Reliable Systems & Digital Products",
    description:
      "Building reliable infrastructure, automation systems, and AI-powered digital products.",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "SMG - Reliable systems and digital products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMG | Reliable Systems & Digital Products",
    description:
      "Building reliable infrastructure, automation systems, and AI-powered digital products.",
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
    <html
      lang="en"
      dir="ltr"
      className={`${geist.variable} ${jetBrainsMono.variable} ${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: SITE_CONFIG.fullName,
              url: SITE_CONFIG.url,
              jobTitle: "DevOps Engineer & AI Developer",
              description: "Building reliable infrastructure, automation systems, and AI-powered digital products.",
              knowsAbout: [
                "DevOps",
                "Linux",
                "Docker",
                "Kubernetes",
                "Python",
                "TypeScript",
                "Cloud Infrastructure",
                "Artificial Intelligence",
                "Automation",
                "CI/CD",
                "Infrastructure as Code",
              ],
              worksFor: {
                "@type": "Organization",
                name: SITE_CONFIG.name,
                url: SITE_CONFIG.url,
              },
              sameAs: [
                SITE_CONFIG.links.github,
                SITE_CONFIG.links.linkedin,
                SITE_CONFIG.links.instagram,
                SITE_CONFIG.links.telegram,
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
              description: metadata.description,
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
