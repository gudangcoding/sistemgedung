import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { appImages } from "@/lib/media";
import {
  organizationJsonLd,
  serializeJsonLd,
  siteDescription,
  siteName,
  siteOrigin,
  siteTitle,
  siteUrl,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: "%s | SistemGedung",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl.origin }],
  creator: siteName,
  publisher: siteName,
  category: "Building management software",
  keywords: [
    "aplikasi building management",
    "software building management",
    "aplikasi manajemen gedung",
    "sistem informasi manajemen gedung",
    "software manajemen gedung",
    "aplikasi pengelolaan apartemen",
    "aplikasi maintenance gedung",
    "sistem billing apartemen",
    "aplikasi portal tenant",
    "jasa pembuatan aplikasi gedung",
    "aplikasi building management white-label",
    "sistemgedung",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  verification: {
    google: "9YB0VXamqCEmqmiYU5w21ukFHhLTjuMKdy1TquybyBs",
    other: {
      "msvalidate.01": "F26FFF98AE2A53B2AB05210381CE26DC",
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: "/",
    images: [{ url: appImages.tenant, width: 1600, height: 893, alt: "Tampilan aplikasi BMS Tenant SistemGedung untuk penghuni apartemen dan gedung" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [appImages.tenant],
  },
  other: {
    thumbnail: `${siteOrigin}${appImages.tenant}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17382f",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(softwareApplicationJsonLd) }} />
        <Script id="google-tag-data-layer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T84HLC9D"
          strategy="afterInteractive"
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
